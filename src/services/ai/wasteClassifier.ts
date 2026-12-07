import * as tf from '@tensorflow/tfjs';
import {
  CATEGORY_ID_BY_NAME,
  normalizeCategoryLabel,
} from '../../data/wasteCategories';
import { PredictionCandidate, WasteCategoryId, WasteCategoryName } from '../../types/waste';

export interface TeachableMachineMetadata {
  labels: string[];
  imageSize?: number;
  modelName?: string;
}

export interface ClassificationResult {
  isConfident: boolean;
  isKnownCategory: boolean;
  topPrediction: PredictionCandidate;
  alternatives: PredictionCandidate[];
  resolvedCategoryId: WasteCategoryId | null;
  resolvedCategoryName: WasteCategoryName | null;
  thresholdUsed: number;
  modelName: string;
}

export type ClassifierErrorCode =
  | 'MODEL_NOT_CONFIGURED'
  | 'MODEL_LOAD_FAILED'
  | 'UNSUPPORTED_IMAGE'
  | 'CLASSIFICATION_FAILED';

export class WasteClassifierError extends Error {
  public readonly code: ClassifierErrorCode;

  constructor(code: ClassifierErrorCode, message: string) {
    super(message);
    this.name = 'WasteClassifierError';
    this.code = code;
  }
}

export const MODEL_NOT_CONFIGURED_MESSAGE =
  'AI model is not configured yet. Add the exported TensorFlow.js model files to activate real waste scanning.';

export const LOW_CONFIDENCE_MESSAGE =
  'Unable to confidently identify this item. Please upload a clearer image.';

export function getModelBasePath(baseOverride?: string): string {
  const base = baseOverride ?? import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}models/wastewise/`;
}

class WasteClassifierService {
  private model: tf.LayersModel | null = null;
  private metadata: TeachableMachineMetadata | null = null;
  private loadingPromise: Promise<void> | null = null;

  public isLoaded(): boolean {
    return this.model !== null && this.metadata !== null;
  }

  public getModelInfo(): { loaded: boolean; labels: string[]; modelName: string } {
    return {
      loaded: this.isLoaded(),
      labels: this.metadata?.labels ?? [],
      modelName: this.metadata?.modelName ?? 'Teachable Machine Image Model',
    };
  }

  public async checkModelAvailability(): Promise<boolean> {
    if (this.isLoaded()) return true;
    const basePath = getModelBasePath();
    try {
      const [metaRes, modelRes] = await Promise.all([
        fetch(`${basePath}metadata.json`, { method: 'GET', cache: 'no-store' }),
        fetch(`${basePath}model.json`, { method: 'GET', cache: 'no-store' }),
      ]);

      const metaType = metaRes.headers.get('content-type') || '';
      const modelType = modelRes.headers.get('content-type') || '';

      if (!metaRes.ok || !modelRes.ok) return false;
      if (metaType.includes('text/html') || modelType.includes('text/html')) return false;

      const metaJson = (await metaRes.json()) as Partial<TeachableMachineMetadata>;
      const modelJson = (await modelRes.json()) as {
        modelTopology?: unknown;
        weightsManifest?: unknown;
      };
      return (
        Array.isArray(metaJson.labels) &&
        metaJson.labels.length > 0 &&
        Boolean(modelJson.modelTopology) &&
        Array.isArray(modelJson.weightsManifest)
      );
    } catch {
      return false;
    }
  }

  public async ensureModelLoaded(): Promise<void> {
    if (this.model && this.metadata) return;
    if (this.loadingPromise) return this.loadingPromise;

    this.loadingPromise = this.loadModelInternal().finally(() => {
      this.loadingPromise = null;
    });

    return this.loadingPromise;
  }

  private async loadModelInternal(): Promise<void> {
    const basePath = getModelBasePath();
    const metadataUrl = `${basePath}metadata.json`;
    const modelUrl = `${basePath}model.json`;

    let metaRes: Response;
    let modelHeadRes: Response;
    try {
      [metaRes, modelHeadRes] = await Promise.all([
        fetch(metadataUrl, { cache: 'no-store' }),
        fetch(modelUrl, { cache: 'no-store' }),
      ]);
    } catch {
      throw new WasteClassifierError('MODEL_NOT_CONFIGURED', MODEL_NOT_CONFIGURED_MESSAGE);
    }

    const metaContentType = metaRes.headers.get('content-type') || '';
    const modelContentType = modelHeadRes.headers.get('content-type') || '';

    if (
      !metaRes.ok ||
      !modelHeadRes.ok ||
      metaContentType.includes('text/html') ||
      modelContentType.includes('text/html')
    ) {
      throw new WasteClassifierError('MODEL_NOT_CONFIGURED', MODEL_NOT_CONFIGURED_MESSAGE);
    }

    let parsedMeta: TeachableMachineMetadata;
    try {
      const json = (await metaRes.json()) as Partial<TeachableMachineMetadata>;
      if (!Array.isArray(json.labels) || json.labels.length === 0) {
        throw new Error('Invalid metadata labels');
      }
      parsedMeta = {
        labels: json.labels.map((l) => String(l)),
        imageSize: typeof json.imageSize === 'number' && json.imageSize > 0 ? json.imageSize : 224,
        modelName: typeof json.modelName === 'string' ? json.modelName : 'Teachable Machine Model',
      };
    } catch {
      throw new WasteClassifierError(
        'MODEL_LOAD_FAILED',
        'Model metadata.json is invalid or missing class labels.'
      );
    }

    try {
      const modelJson = (await modelHeadRes.json()) as {
        modelTopology?: unknown;
        weightsManifest?: unknown;
      };
      if (!modelJson.modelTopology || !Array.isArray(modelJson.weightsManifest)) {
        throw new Error('Invalid model topology or weightsManifest');
      }
    } catch {
      throw new WasteClassifierError(
        'MODEL_LOAD_FAILED',
        'Model model.json is invalid or missing modelTopology / weightsManifest.'
      );
    }

    try {
      await tf.ready();
      const loadedModel = await tf.loadLayersModel(modelUrl);
      this.model = loadedModel;
      this.metadata = parsedMeta;
    } catch {
      this.model = null;
      this.metadata = null;
      throw new WasteClassifierError(
        'MODEL_LOAD_FAILED',
        'Could not load TensorFlow.js model weights. Verify model.json and weights.bin exist in public/models/wastewise/.'
      );
    }
  }

  public async classifyImageElement(
    imageElement: HTMLImageElement,
    confidenceThreshold = 65
  ): Promise<ClassificationResult> {
    if (!imageElement || !imageElement.complete || imageElement.naturalWidth === 0) {
      throw new WasteClassifierError(
        'UNSUPPORTED_IMAGE',
        'The selected image could not be decoded. Please try a standard JPG, PNG, or WebP photograph.'
      );
    }

    await this.ensureModelLoaded();

    if (!this.model || !this.metadata) {
      throw new WasteClassifierError('MODEL_NOT_CONFIGURED', MODEL_NOT_CONFIGURED_MESSAGE);
    }

    const imageSize = this.metadata.imageSize ?? 224;
    const labels = this.metadata.labels;

    let probabilities: Float32Array;
    try {
      probabilities = tf.tidy(() => {
        const pixels = tf.browser.fromPixels(imageElement).toFloat();
        const resized = tf.image.resizeBilinear(pixels, [imageSize, imageSize]);
        // Standard Teachable Machine v2 MobileNet normalization to [-1, 1]
        const normalized = resized.div(127.5).sub(1);
        const batched = normalized.expandDims(0);
        const prediction = this.model!.predict(batched) as tf.Tensor;
        return prediction.dataSync() as Float32Array;
      });
    } catch {
      throw new WasteClassifierError(
        'CLASSIFICATION_FAILED',
        'An error occurred while running the image through the TensorFlow.js model.'
      );
    }

    if (probabilities.length === 0) {
      throw new WasteClassifierError(
        'CLASSIFICATION_FAILED',
        'The model returned an empty prediction tensor.'
      );
    }

    const candidates: PredictionCandidate[] = labels
      .map((rawLabel, idx) => {
        const prob = Number(probabilities[idx] ?? 0);
        const clamped = Number.isFinite(prob) ? Math.max(0, Math.min(1, prob)) : 0;
        const normalized = normalizeCategoryLabel(rawLabel);
        return {
          categoryName: normalized,
          rawLabel,
          probability: clamped,
          percentage: Math.round(clamped * 1000) / 10,
        };
      })
      .sort((a, b) => b.probability - a.probability);

    const topPrediction = candidates[0] ?? {
      categoryName: 'Unknown' as const,
      rawLabel: 'Unknown',
      probability: 0,
      percentage: 0,
    };

    const alternatives = candidates.slice(1, 4);
    const isKnownCategory = topPrediction.categoryName !== 'Unknown';
    const isConfident = topPrediction.percentage >= confidenceThreshold && isKnownCategory;

    const resolvedCategoryName = isKnownCategory ? (topPrediction.categoryName as WasteCategoryName) : null;
    const resolvedCategoryId = resolvedCategoryName ? CATEGORY_ID_BY_NAME[resolvedCategoryName] : null;

    return {
      isConfident,
      isKnownCategory,
      topPrediction,
      alternatives,
      resolvedCategoryId,
      resolvedCategoryName,
      thresholdUsed: confidenceThreshold,
      modelName: this.metadata.modelName ?? 'Teachable Machine Model',
    };
  }
}

export const wasteClassifier = new WasteClassifierService();
