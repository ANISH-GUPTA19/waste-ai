export type WasteCategoryId =
  | 'plastic'
  | 'paper'
  | 'cardboard'
  | 'glass'
  | 'metal'
  | 'organic'
  | 'ewaste';

export type WasteCategoryName =
  | 'Plastic'
  | 'Paper'
  | 'Cardboard'
  | 'Glass'
  | 'Metal'
  | 'Organic Waste'
  | 'E-Waste';

export type RecyclabilityStatus =
  | 'Recyclable (Facility Dependent)'
  | 'Compostable'
  | 'Specialized E-Waste Recycling Required';

export interface WasteCategoryMeta {
  id: WasteCategoryId;
  name: WasteCategoryName;
  shortTag: string;
  accentHex: string;
  badgeBg: string;
  badgeText: string;
  recyclability: RecyclabilityStatus;
  binGuidance: string;
  summary: string;
}

export interface DisposalGuideItem {
  categoryId: WasteCategoryId;
  categoryName: WasteCategoryName;
  description: string;
  commonExamples: string[];
  recyclableInSuitableFacilities: boolean;
  recyclabilityNote: string;
  preparationSteps: string[];
  correctDisposalMethod: string;
  reuseIdeas: string[];
  environmentalImpact: string;
  safetyPrecautions: string[];
}

export interface PredictionCandidate {
  categoryName: WasteCategoryName | 'Unknown';
  rawLabel: string;
  probability: number; // 0 to 1
  percentage: number; // 0 to 100
}

export interface ScanRecord {
  id: string;
  timestamp: string;
  fileName: string;
  categoryId: WasteCategoryId;
  categoryName: WasteCategoryName;
  confidence: number; // 0 to 100
  alternatives: PredictionCandidate[];
  imagePreview?: string; // Optional small thumbnail data URL (size-capped)
}

export type EcoActivityType =
  | 'segregated_waste'
  | 'reused_item'
  | 'ewaste_dropoff'
  | 'community_cleanup'
  | 'composting';

export interface EcoActivityRecord {
  id: string;
  type: EcoActivityType;
  label: string;
  notes?: string;
  points: number;
  timestamp: string;
}

export interface EcoActivityOption {
  type: EcoActivityType;
  label: string;
  description: string;
  defaultPoints: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface QuizProgress {
  bestScore: number;
  totalQuestions: number;
  attempts: number;
  lastCompletedAt: string | null;
}

export interface UserPreferences {
  confidenceThreshold: number; // percentage 40 - 95, default 65
  saveScanThumbnails: boolean;
  showLowConfidenceTips: boolean;
}

export interface WasteWiseStorageData {
  scans: ScanRecord[];
  ecoActivities: EcoActivityRecord[];
  preferences: UserPreferences;
  quizProgress: QuizProgress;
}
