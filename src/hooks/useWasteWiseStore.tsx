import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ECO_ACTIVITY_OPTIONS } from '../data/quizQuestions';
import {
  clearAllStorageData,
  DEFAULT_STORAGE_DATA,
  loadStorageData,
  saveStorageData,
} from '../services/storage/localStorage';
import {
  EcoActivityRecord,
  EcoActivityType,
  ScanRecord,
  UserPreferences,
  WasteWiseStorageData,
} from '../types/waste';
import { createId, sanitizePlainText } from '../utils/formatters';

interface WasteWiseContextValue {
  data: WasteWiseStorageData;
  totalEcoPoints: number;
  storageError: string | null;
  addScanRecord: (record: Omit<ScanRecord, 'id' | 'timestamp'>) => void;
  clearScanHistory: () => void;
  addEcoActivity: (type: EcoActivityType, notes?: string) => EcoActivityRecord;
  clearEcoActivities: () => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  recordQuizResult: (score: number, totalQuestions: number) => void;
  resetAllData: () => void;
}

const WasteWiseContext = createContext<WasteWiseContextValue | null>(null);

export const WasteWiseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<WasteWiseStorageData>(() => loadStorageData());
  const [storageError, setStorageError] = useState<string | null>(null);

  const persist = useCallback((updater: (prev: WasteWiseStorageData) => WasteWiseStorageData) => {
    setData((prev) => {
      const next = updater(prev);
      const res = saveStorageData(next);
      setStorageError(res.ok ? null : res.error ?? 'Storage error');
      return next;
    });
  }, []);

  const addScanRecord = useCallback(
    (record: Omit<ScanRecord, 'id' | 'timestamp'>) => {
      const entry: ScanRecord = {
        ...record,
        id: createId('scan'),
        timestamp: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        scans: [entry, ...prev.scans].slice(0, 100),
      }));
    },
    [persist]
  );

  const clearScanHistory = useCallback(() => {
    persist((prev) => ({
      ...prev,
      scans: [],
    }));
  }, [persist]);

  const addEcoActivity = useCallback(
    (type: EcoActivityType, notes?: string): EcoActivityRecord => {
      const option = ECO_ACTIVITY_OPTIONS.find((opt) => opt.type === type);
      const entry: EcoActivityRecord = {
        id: createId('eco'),
        type,
        label: option?.label ?? 'Responsible Eco Action',
        notes: notes ? sanitizePlainText(notes, 180) : undefined,
        points: option?.defaultPoints ?? 10,
        timestamp: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        ecoActivities: [entry, ...prev.ecoActivities].slice(0, 200),
      }));
      return entry;
    },
    [persist]
  );

  const clearEcoActivities = useCallback(() => {
    persist((prev) => ({
      ...prev,
      ecoActivities: [],
    }));
  }, [persist]);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      persist((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          ...patch,
        },
      }));
    },
    [persist]
  );

  const recordQuizResult = useCallback(
    (score: number, totalQuestions: number) => {
      persist((prev) => ({
        ...prev,
        quizProgress: {
          bestScore: Math.max(prev.quizProgress.bestScore, score),
          totalQuestions,
          attempts: prev.quizProgress.attempts + 1,
          lastCompletedAt: new Date().toISOString(),
        },
      }));
    },
    [persist]
  );

  const resetAllData = useCallback(() => {
    clearAllStorageData();
    setData(structuredClone(DEFAULT_STORAGE_DATA));
    setStorageError(null);
  }, []);

  const totalEcoPoints = useMemo(
    () => data.ecoActivities.reduce((sum, item) => sum + item.points, 0),
    [data.ecoActivities]
  );

  const value = useMemo<WasteWiseContextValue>(
    () => ({
      data,
      totalEcoPoints,
      storageError,
      addScanRecord,
      clearScanHistory,
      addEcoActivity,
      clearEcoActivities,
      updatePreferences,
      recordQuizResult,
      resetAllData,
    }),
    [
      data,
      totalEcoPoints,
      storageError,
      addScanRecord,
      clearScanHistory,
      addEcoActivity,
      clearEcoActivities,
      updatePreferences,
      recordQuizResult,
      resetAllData,
    ]
  );

  return <WasteWiseContext.Provider value={value}>{children}</WasteWiseContext.Provider>;
};

export function useWasteWiseStore(): WasteWiseContextValue {
  const ctx = useContext(WasteWiseContext);
  if (!ctx) {
    throw new Error('useWasteWiseStore must be used inside WasteWiseProvider');
  }
  return ctx;
}
