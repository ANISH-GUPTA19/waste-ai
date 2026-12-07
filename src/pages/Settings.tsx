import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  RotateCcw,
  Sliders,
  Trash2,
} from 'lucide-react';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { useWasteWiseStore } from '../hooks/useWasteWiseStore';
import { estimateStorageBytes } from '../services/storage/localStorage';
import { formatBytes } from '../utils/formatters';

type PendingAction = 'scans' | 'eco' | 'all' | null;

export const Settings: React.FC = () => {
  const {
    data,
    updatePreferences,
    clearScanHistory,
    clearEcoActivities,
    resetAllData,
  } = useWasteWiseStore();

  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const storageBytes = estimateStorageBytes();

  const handleConfirmAction = () => {
    if (pendingAction === 'scans') {
      clearScanHistory();
      setSavedToast('Scan history cleared.');
    } else if (pendingAction === 'eco') {
      clearEcoActivities();
      setSavedToast('Eco activity log cleared.');
    } else if (pendingAction === 'all') {
      resetAllData();
      setSavedToast('All local application data has been reset to defaults.');
    }
    setPendingAction(null);
  };

  const dialogConfig = (() => {
    switch (pendingAction) {
      case 'scans':
        return {
          title: 'Clear Scan History?',
          description: 'All locally saved waste scan records will be permanently removed.',
          confirmLabel: 'Clear Scans',
        };
      case 'eco':
        return {
          title: 'Clear Eco Points & Activities?',
          description: 'All self-reported eco actions and points will be reset to zero.',
          confirmLabel: 'Clear Eco Log',
        };
      case 'all':
        return {
          title: 'Reset All Local Data?',
          description:
            'This clears scan history, eco points, quiz progress, and resets preferences to defaults.',
          confirmLabel: 'Reset Everything',
        };
      default:
        return null;
    }
  })();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#14532D]">Settings & Data Management</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Customize AI scanner thresholds and manage your locally stored browser data.
        </p>
      </div>

      {savedToast && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-[#22C55E]/40 bg-white px-4 py-3 text-xs font-semibold text-[#166534] shadow-card"
        >
          <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
          <span>{savedToast}</span>
        </div>
      )}

      {/* AI Scanner Preferences */}
      <section className="card-surface p-6 space-y-6" aria-label="AI Scanner preferences">
        <div className="flex items-center gap-2">
          <Sliders className="h-5 w-5 text-[#166534]" aria-hidden="true" />
          <h3 className="text-base font-bold text-[#14532D]">Scanner Preferences</h3>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="confidence-threshold" className="text-sm font-semibold text-[#172B22]">
              Minimum Confidence Threshold
            </label>
            <span className="rounded-lg bg-[#F0FDF4] px-2.5 py-1 text-xs font-bold text-[#166534]">
              {data.preferences.confidenceThreshold}%
            </span>
          </div>
          <input
            id="confidence-threshold"
            type="range"
            min={40}
            max={95}
            step={5}
            value={data.preferences.confidenceThreshold}
            onChange={(e) => {
              updatePreferences({ confidenceThreshold: Number(e.target.value) });
              setSavedToast('Confidence threshold updated.');
            }}
            className="w-full accent-[#166534]"
          />
          <p className="text-xs text-[#64748B]">
            Default is 65%. Predictions below this threshold ask the user for a clearer photograph
            instead of saving an uncertain category.
          </p>
        </div>

        <div className="flex items-start justify-between gap-4 border-t border-[#E2E8F0] pt-4">
          <div>
            <label htmlFor="toggle-thumbnails" className="text-sm font-semibold text-[#172B22]">
              Save Compact Scan Thumbnails
            </label>
            <p className="text-xs text-[#64748B]">
              Stores small resized previews alongside scan history in LocalStorage.
            </p>
          </div>
          <input
            id="toggle-thumbnails"
            type="checkbox"
            checked={data.preferences.saveScanThumbnails}
            onChange={(e) => {
              updatePreferences({ saveScanThumbnails: e.target.checked });
              setSavedToast('Thumbnail preference saved.');
            }}
            className="mt-1 h-4 w-4 accent-[#166534]"
          />
        </div>

        <div className="flex items-start justify-between gap-4 border-t border-[#E2E8F0] pt-4">
          <div>
            <label htmlFor="toggle-tips" className="text-sm font-semibold text-[#172B22]">
              Show Photography Tips on Low Confidence
            </label>
            <p className="text-xs text-[#64748B]">
              Displays practical lighting and framing guidance when the model is unsure.
            </p>
          </div>
          <input
            id="toggle-tips"
            type="checkbox"
            checked={data.preferences.showLowConfidenceTips}
            onChange={(e) => {
              updatePreferences({ showLowConfidenceTips: e.target.checked });
              setSavedToast('Tips preference saved.');
            }}
            className="mt-1 h-4 w-4 accent-[#166534]"
          />
        </div>
      </section>

      {/* LocalStorage Summary & Reset Controls */}
      <section className="card-surface p-6 space-y-5" aria-label="Browser storage management">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-[#166534]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#14532D]">Local Browser Storage</h3>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-[#64748B]">
            Used: {formatBytes(storageBytes)}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3.5 text-xs">
            <span className="text-[#64748B]">Scan Records</span>
            <p className="mt-1 text-lg font-bold text-[#172B22]">{data.scans.length}</p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3.5 text-xs">
            <span className="text-[#64748B]">Eco Activities</span>
            <p className="mt-1 text-lg font-bold text-[#172B22]">{data.ecoActivities.length}</p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3.5 text-xs">
            <span className="text-[#64748B]">Quiz Attempts</span>
            <p className="mt-1 text-lg font-bold text-[#172B22]">{data.quizProgress.attempts}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={() => setPendingAction('scans')}
            disabled={data.scans.length === 0}
            className="btn-secondary text-red-600 hover:border-red-200 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            Clear Scan History
          </button>

          <button
            type="button"
            onClick={() => setPendingAction('eco')}
            disabled={data.ecoActivities.length === 0}
            className="btn-secondary text-red-600 hover:border-red-200 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
            Clear Eco Points
          </button>

          <button
            type="button"
            onClick={() => setPendingAction('all')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            <RotateCcw className="h-4 w-4" />
            Reset All Local Data
          </button>
        </div>
      </section>

      {dialogConfig && (
        <ConfirmDialog
          open={pendingAction !== null}
          title={dialogConfig.title}
          description={dialogConfig.description}
          confirmLabel={dialogConfig.confirmLabel}
          onConfirm={handleConfirmAction}
          onCancel={() => setPendingAction(null)}
        />
      )}
    </div>
  );
};
