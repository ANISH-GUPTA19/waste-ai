import {
  EcoActivityRecord,
  QuizProgress,
  ScanRecord,
  UserPreferences,
  WasteWiseStorageData,
} from '../../types/waste';

const STORAGE_KEY = 'wastewise_ai_data_v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  confidenceThreshold: 65,
  saveScanThumbnails: true,
  showLowConfidenceTips: true,
};

export const DEFAULT_QUIZ_PROGRESS: QuizProgress = {
  bestScore: 0,
  totalQuestions: 0,
  attempts: 0,
  lastCompletedAt: null,
};

export const DEFAULT_STORAGE_DATA: WasteWiseStorageData = {
  scans: [],
  ecoActivities: [],
  preferences: DEFAULT_PREFERENCES,
  quizProgress: DEFAULT_QUIZ_PROGRESS,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validateScanRecord(item: unknown): item is ScanRecord {
  if (!isRecord(item)) return false;
  return (
    typeof item.id === 'string' &&
    typeof item.timestamp === 'string' &&
    typeof item.fileName === 'string' &&
    typeof item.categoryId === 'string' &&
    typeof item.categoryName === 'string' &&
    typeof item.confidence === 'number' &&
    Array.isArray(item.alternatives)
  );
}

function validateEcoActivity(item: unknown): item is EcoActivityRecord {
  if (!isRecord(item)) return false;
  return (
    typeof item.id === 'string' &&
    typeof item.type === 'string' &&
    typeof item.label === 'string' &&
    typeof item.points === 'number' &&
    item.points >= 0 &&
    typeof item.timestamp === 'string'
  );
}

function sanitizePreferences(raw: unknown): UserPreferences {
  if (!isRecord(raw)) return { ...DEFAULT_PREFERENCES };
  const threshold =
    typeof raw.confidenceThreshold === 'number' &&
    raw.confidenceThreshold >= 40 &&
    raw.confidenceThreshold <= 95
      ? Math.round(raw.confidenceThreshold)
      : DEFAULT_PREFERENCES.confidenceThreshold;

  return {
    confidenceThreshold: threshold,
    saveScanThumbnails:
      typeof raw.saveScanThumbnails === 'boolean'
        ? raw.saveScanThumbnails
        : DEFAULT_PREFERENCES.saveScanThumbnails,
    showLowConfidenceTips:
      typeof raw.showLowConfidenceTips === 'boolean'
        ? raw.showLowConfidenceTips
        : DEFAULT_PREFERENCES.showLowConfidenceTips,
  };
}

function sanitizeQuizProgress(raw: unknown): QuizProgress {
  if (!isRecord(raw)) return { ...DEFAULT_QUIZ_PROGRESS };
  return {
    bestScore: typeof raw.bestScore === 'number' && raw.bestScore >= 0 ? raw.bestScore : 0,
    totalQuestions:
      typeof raw.totalQuestions === 'number' && raw.totalQuestions >= 0 ? raw.totalQuestions : 0,
    attempts: typeof raw.attempts === 'number' && raw.attempts >= 0 ? raw.attempts : 0,
    lastCompletedAt: typeof raw.lastCompletedAt === 'string' ? raw.lastCompletedAt : null,
  };
}

export function loadStorageData(): WasteWiseStorageData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STORAGE_DATA);

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return structuredClone(DEFAULT_STORAGE_DATA);

    const scans = Array.isArray(parsed.scans) ? parsed.scans.filter(validateScanRecord) : [];
    const ecoActivities = Array.isArray(parsed.ecoActivities)
      ? parsed.ecoActivities.filter(validateEcoActivity)
      : [];

    return {
      scans,
      ecoActivities,
      preferences: sanitizePreferences(parsed.preferences),
      quizProgress: sanitizeQuizProgress(parsed.quizProgress),
    };
  } catch {
    return structuredClone(DEFAULT_STORAGE_DATA);
  }
}

export function saveStorageData(data: WasteWiseStorageData): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch (err) {
    // If quota exceeded (e.g. thumbnails), retry without thumbnails so scan records are preserved
    try {
      const compact: WasteWiseStorageData = {
        ...data,
        scans: data.scans.map(({ imagePreview: _omitted, ...rest }) => rest),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          err instanceof Error
            ? `Unable to save data locally: ${err.message}`
            : 'Unable to save data to browser storage.',
      };
    }
  }
}

export function clearAllStorageData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}

export function estimateStorageBytes(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? new Blob([raw]).size : 0;
  } catch {
    return 0;
  }
}
