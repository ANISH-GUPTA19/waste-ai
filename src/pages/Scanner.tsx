import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  FileWarning,
  Info,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { DISPOSAL_GUIDE_BY_ID } from '../data/disposalGuides';
import { useWasteWiseStore } from '../hooks/useWasteWiseStore';
import {
  ClassificationResult,
  LOW_CONFIDENCE_MESSAGE,
  MODEL_NOT_CONFIGURED_MESSAGE,
  wasteClassifier,
  WasteClassifierError,
} from '../services/ai/wasteClassifier';
import { createCompactThumbnail, validateImageFile } from '../utils/fileValidation';
import { formatBytes } from '../utils/formatters';

export const Scanner: React.FC = () => {
  const { data, addScanRecord } = useWasteWiseStore();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewImgRef = useRef<HTMLImageElement | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageReady, setImageReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [modelAvailable, setModelAvailable] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [modelNotConfigured, setModelNotConfigured] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);

  useEffect(() => {
    let active = true;
    void wasteClassifier.checkModelAvailability().then((available) => {
      if (active) setModelAvailable(available);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelectFile = (file: File | undefined) => {
    setErrorBanner(null);
    setResult(null);
    setModelNotConfigured(false);

    if (!file) return;
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setErrorBanner(validation.error ?? 'Invalid image file.');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setImageReady(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleSelectFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleSelectFile(e.dataTransfer.files?.[0]);
  };

  const handleClearImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setImageReady(false);
    setResult(null);
    setErrorBanner(null);
    setModelNotConfigured(false);
  };

  const handleRunScan = async () => {
    if (!previewImgRef.current || !selectedFile) return;

    setIsScanning(true);
    setErrorBanner(null);
    setResult(null);
    setModelNotConfigured(false);

    try {
      const classification = await wasteClassifier.classifyImageElement(
        previewImgRef.current,
        data.preferences.confidenceThreshold
      );

      setModelAvailable(true);
      setResult(classification);

      if (
        classification.isConfident &&
        classification.resolvedCategoryId &&
        classification.resolvedCategoryName
      ) {
        const thumbnail = data.preferences.saveScanThumbnails
          ? createCompactThumbnail(previewImgRef.current)
          : undefined;

        addScanRecord({
          fileName: selectedFile.name,
          categoryId: classification.resolvedCategoryId,
          categoryName: classification.resolvedCategoryName,
          confidence: classification.topPrediction.percentage,
          alternatives: classification.alternatives,
          imagePreview: thumbnail,
        });
      }
    } catch (err) {
      if (err instanceof WasteClassifierError) {
        if (err.code === 'MODEL_NOT_CONFIGURED') {
          setModelAvailable(false);
          setModelNotConfigured(true);
        } else {
          setErrorBanner(err.message);
        }
      } else {
        setErrorBanner('Unexpected error while analyzing image. Please try another photograph.');
      }
    } finally {
      setIsScanning(false);
    }
  };

  const matchedGuide =
    result?.isConfident && result.resolvedCategoryId
      ? DISPOSAL_GUIDE_BY_ID[result.resolvedCategoryId]
      : null;

  return (
    <div className="space-y-6">
      {/* Page Header & Model Status */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#14532D]">AI Waste Scanner</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Upload a photograph of waste to run local TensorFlow.js image classification.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {modelAvailable === true && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#166534]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" />
              Model Ready ({data.preferences.confidenceThreshold}% threshold)
            </span>
          )}
          {modelAvailable === false && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
              <FileWarning className="h-3.5 w-3.5 text-amber-600" />
              Model Files Needed
            </span>
          )}
        </div>
      </div>

      {/* Model Not Configured Banner (Honest Status) */}
      {(modelAvailable === false || modelNotConfigured) && (
        <div
          role="status"
          className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            <div className="space-y-2 text-sm">
              <p className="font-semibold">{MODEL_NOT_CONFIGURED_MESSAGE}</p>
              <p className="text-xs leading-relaxed text-amber-900">
                To enable real predictions, export a Teachable Machine Image Model (TensorFlow.js
                format) with <code className="rounded bg-amber-100 px-1 py-0.5">model.json</code>,{' '}
                <code className="rounded bg-amber-100 px-1 py-0.5">metadata.json</code>, and{' '}
                <code className="rounded bg-amber-100 px-1 py-0.5">weights.bin</code> into{' '}
                <code className="rounded bg-amber-100 px-1 py-0.5">public/models/wastewise/</code>.
                WasteWise AI never simulates or fakes AI confidence scores.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Two-Column Scanner Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Upload & Preview */}
        <section className="card-surface p-6 lg:col-span-6" aria-label="Image upload area">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileInputChange}
            className="hidden"
            aria-label="Upload waste photograph"
          />

          {!previewUrl ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex min-h-[320px] flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
                isDragging
                  ? 'border-[#22C55E] bg-[#F0FDF4]'
                  : 'border-[#E2E8F0] bg-slate-50/70 hover:border-[#166534]/50'
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#166534]">
                <Upload className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#172B22]">
                Drag & drop a waste image here
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#64748B]">
                Supports JPG, PNG, and WebP up to 10 MB. Clear lighting and a single centered item
                improve accuracy.
              </p>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary mt-6"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                Browse Image
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-slate-900/5">
                <img
                  ref={previewImgRef}
                  src={previewUrl}
                  alt={selectedFile ? `Uploaded waste item: ${selectedFile.name}` : 'Waste preview'}
                  onLoad={() => setImageReady(true)}
                  onError={() => {
                    setImageReady(false);
                    setErrorBanner(
                      'The selected image could not be decoded. Please upload a valid JPG, PNG, or WebP photograph.'
                    );
                  }}
                  className="mx-auto max-h-[340px] w-full object-contain"
                />
              </div>

              {selectedFile && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2 text-xs text-[#64748B]">
                  <span className="min-w-0 flex-1 truncate font-medium text-[#172B22]">
                    {selectedFile.name}
                  </span>
                  <span className="shrink-0">{formatBytes(selectedFile.size)}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleRunScan()}
                  disabled={isScanning || !imageReady}
                  className="btn-primary flex-1"
                >
                  {isScanning ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Analyzing Image...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      Scan Waste Item
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isScanning}
                  className="btn-secondary"
                >
                  Replace
                </button>

                <button
                  type="button"
                  onClick={handleClearImage}
                  disabled={isScanning}
                  aria-label="Remove uploaded image"
                  className="btn-secondary text-red-600 hover:border-red-200 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{errorBanner}</span>
            </div>
          )}
        </section>

        {/* Right: Results Panel */}
        <section
          className="card-surface p-6 lg:col-span-6"
          aria-label="Classification results"
          aria-live="polite"
        >
          {isScanning && (
            <div className="space-y-4 py-6" aria-busy="true">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 animate-pulse rounded-xl bg-emerald-100" />
                <div className="space-y-2">
                  <div className="h-4 w-44 animate-pulse rounded bg-slate-200" />
                  <div className="h-3 w-28 animate-pulse rounded bg-slate-100" />
                </div>
              </div>
              <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
              <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />
              <p className="text-center text-xs font-medium text-[#64748B]">
                Loading TensorFlow.js tensors and computing category probabilities...
              </p>
            </div>
          )}

          {!isScanning && !result && (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#166534]">
                <Sparkles className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#172B22]">
                Ready for Classification
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#64748B]">
                Upload a waste photograph and click <strong>Scan Waste Item</strong> to see top
                predictions, confidence percentage, and tailored disposal steps.
              </p>
              <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F0FDF4]/60 p-3.5 text-left text-xs text-[#64748B]">
                <strong className="text-[#166534]">Supported Categories:</strong> Plastic, Paper,
                Cardboard, Glass, Metal, Organic Waste, and E-Waste.
              </div>
            </div>
          )}

          {/* Low Confidence or Unknown Category State */}
          {!isScanning && result && !result.isConfident && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h3 className="text-base font-bold text-amber-950">
                      {result.isKnownCategory ? 'Low Prediction Confidence' : 'Unrecognized Category'}
                    </h3>
                    <p className="mt-1 text-sm text-amber-900">{LOW_CONFIDENCE_MESSAGE}</p>
                    <p className="mt-2 text-xs text-amber-800">
                      {result.isKnownCategory ? (
                        <>
                          Top raw score was <strong>{result.topPrediction.percentage}%</strong>{' '}
                          (below your configured {result.thresholdUsed}% threshold).
                        </>
                      ) : (
                        <>
                          Predicted label &ldquo;{result.topPrediction.rawLabel}&rdquo; does not
                          match one of the 7 supported waste categories.
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {data.preferences.showLowConfidenceTips && (
                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-4 text-xs text-[#64748B]">
                  <p className="font-semibold text-[#172B22]">Tips for a clearer scan:</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    <li>Place a single item on a plain background with good lighting.</li>
                    <li>Move closer so the item fills most of the frame.</li>
                    <li>Or browse the Disposal Guide manually if the item is mixed material.</li>
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleClearImage} className="btn-primary">
                  <RefreshCw className="h-4 w-4" />
                  Scan Again
                </button>
                <Link to="/disposal-guide" className="btn-secondary">
                  Open Disposal Guide
                </Link>
              </div>
            </div>
          )}

          {/* Confident Classification Result */}
          {!isScanning && result && result.isConfident && result.resolvedCategoryId && matchedGuide && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Identified Category
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <h3 className="text-2xl font-extrabold text-[#14532D]">
                      {result.resolvedCategoryName}
                    </h3>
                    <CategoryBadge categoryId={result.resolvedCategoryId} />
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F0FDF4] px-4 py-2 text-right">
                  <span className="block text-[11px] font-medium text-[#64748B]">Confidence</span>
                  <span className="text-xl font-extrabold text-[#166534]">
                    {result.topPrediction.percentage}%
                  </span>
                </div>
              </div>

              {/* Alternative Predictions */}
              {result.alternatives.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Alternative Predictions
                  </p>
                  <div className="mt-2 space-y-2">
                    {result.alternatives.map((alt) => (
                      <div key={alt.rawLabel} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-[#172B22]">{alt.rawLabel}</span>
                          <span className="text-[#64748B]">{alt.percentage}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-[#22C55E]/70"
                            style={{ width: `${Math.min(100, alt.percentage)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tailored Disposal Recommendations */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F0FDF4]/60 p-4 space-y-3">
                <h4 className="text-sm font-bold text-[#14532D]">Disposal Recommendations</h4>
                <p className="text-xs leading-relaxed text-[#172B22]">
                  {matchedGuide.correctDisposalMethod}
                </p>
                <div>
                  <p className="text-xs font-semibold text-[#166534]">Preparation Steps:</p>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[#64748B]">
                    {matchedGuide.preparationSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                {matchedGuide.reuseIdeas.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-[#166534]">Reuse Idea:</p>
                    <p className="mt-1 text-xs text-[#64748B]">{matchedGuide.reuseIdeas[0]}</p>
                  </div>
                )}

                {result.resolvedCategoryId === 'ewaste' && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 p-2.5 text-xs text-red-900">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{matchedGuide.safetyPrecautions[0]}</span>
                  </div>
                )}
              </div>

              {/* Verification Disclaimer */}
              <div className="flex items-start gap-2 rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 text-xs text-[#64748B]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" />
                <span>
                  Model estimate only — high confidence does not guarantee accuracy. Saved to your
                  local scan history; always verify local municipal disposal rules. Eco Points are
                  logged manually on the Eco Points page for real-world actions.
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={handleClearImage} className="btn-primary">
                  <RefreshCw className="h-4 w-4" />
                  Scan Again
                </button>
                <Link
                  to={`/disposal-guide?category=${result.resolvedCategoryId}`}
                  className="btn-secondary"
                >
                  Full {result.resolvedCategoryName} Guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
