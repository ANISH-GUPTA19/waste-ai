import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Info,
  Medal,
  PlusCircle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { ECO_ACTIVITY_OPTIONS, ECO_MILESTONES } from '../data/quizQuestions';
import { useWasteWiseStore } from '../hooks/useWasteWiseStore';
import { EcoActivityType } from '../types/waste';
import { formatShortDate } from '../utils/formatters';

export const EcoPoints: React.FC = () => {
  const { data, totalEcoPoints, addEcoActivity, clearEcoActivities } = useWasteWiseStore();
  const [selectedType, setSelectedType] = useState<EcoActivityType>('segregated_waste');
  const [notes, setNotes] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const selectedOption = useMemo(
    () => ECO_ACTIVITY_OPTIONS.find((opt) => opt.type === selectedType) ?? ECO_ACTIVITY_OPTIONS[0],
    [selectedType]
  );

  const currentMilestone = useMemo(() => {
    let active = ECO_MILESTONES[0];
    for (const m of ECO_MILESTONES) {
      if (totalEcoPoints >= m.minPoints) active = m;
    }
    return active;
  }, [totalEcoPoints]);

  const nextMilestone = useMemo(
    () => ECO_MILESTONES.find((m) => m.minPoints > totalEcoPoints) ?? null,
    [totalEcoPoints]
  );

  const progressPercent = useMemo(() => {
    if (!nextMilestone) return 100;
    const span = nextMilestone.minPoints - currentMilestone.minPoints;
    if (span <= 0) return 100;
    const gained = totalEcoPoints - currentMilestone.minPoints;
    return Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  }, [currentMilestone.minPoints, nextMilestone, totalEcoPoints]);

  const handleLogActivity = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addEcoActivity(selectedType, notes);
    setNotes('');
    setFeedback(`Recorded "${record.label}" (+${record.points} Eco Points).`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#14532D]">Eco Points & Rewards</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Manually log real-world responsible waste habits and track personal milestones.
          </p>
        </div>

        {data.ecoActivities.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="btn-secondary text-red-600 hover:border-red-200 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Clear Eco Log
          </button>
        )}
      </div>

      {/* Transparency Disclosure */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#22C55E]/30 bg-white p-4 text-xs text-[#172B22] shadow-card">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
        <span>
          <strong>Honest Points Policy:</strong> Eco Points are{' '}
          <strong>locally recorded and self-reported</strong> on this browser—they are not
          independently verified, and points are never awarded automatically merely for uploading an
          image in the scanner.
        </span>
      </div>

      {/* Points Summary & Milestone Progress */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="card-surface flex flex-col justify-between bg-gradient-to-br from-[#14532D] to-[#166534] p-6 text-white lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                Total Eco Points
              </span>
              <Award className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
            </div>
            <p className="mt-3 text-5xl font-extrabold">{totalEcoPoints}</p>
            <p className="mt-2 text-sm text-emerald-100">
              Current Tier: <strong>{currentMilestone.name}</strong>
            </p>
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-xs text-emerald-100">
              <span>
                {nextMilestone
                  ? `Next milestone: ${nextMilestone.name} (${nextMilestone.minPoints} pts)`
                  : 'Highest milestone reached!'}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#22C55E] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Log Action Form */}
        <form onSubmit={handleLogActivity} className="card-surface space-y-4 p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-[#166534]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[#14532D]">Record a Responsible Action</h3>
          </div>

          <div>
            <label htmlFor="eco-activity-select" className="block text-xs font-semibold text-[#172B22]">
              Select Activity
            </label>
            <select
              id="eco-activity-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as EcoActivityType)}
              className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#172B22] focus:border-[#166534] focus:outline-none"
            >
              {ECO_ACTIVITY_OPTIONS.map((opt) => (
                <option key={opt.type} value={opt.type}>
                  {opt.label} (+{opt.defaultPoints} pts)
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#64748B]">{selectedOption.description}</p>
          </div>

          <div>
            <label htmlFor="eco-activity-notes" className="block text-xs font-semibold text-[#172B22]">
              Optional Note (e.g., dropped 2 old batteries at campus e-waste bin)
            </label>
            <input
              id="eco-activity-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              maxLength={180}
              placeholder="Describe what you did..."
              className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#172B22] placeholder:text-[#64748B] focus:border-[#166534] focus:outline-none"
            />
          </div>

          {feedback && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl bg-[#F0FDF4] px-3.5 py-2.5 text-xs font-semibold text-[#166534]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
              {feedback}
            </div>
          )}

          <button type="submit" className="btn-primary w-full sm:w-auto">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Log Activity (+{selectedOption.defaultPoints} pts)
          </button>
        </form>
      </div>

      {/* Achievement Badges */}
      <section className="card-surface p-6" aria-label="Achievement badges">
        <h3 className="text-base font-bold text-[#14532D]">Sustainability Milestones & Badges</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ECO_MILESTONES.map((milestone) => {
            const unlocked = totalEcoPoints >= milestone.minPoints;
            return (
              <div
                key={milestone.name}
                className={`rounded-2xl border p-4 transition ${
                  unlocked
                    ? 'border-[#22C55E]/50 bg-[#F0FDF4]'
                    : 'border-[#E2E8F0] bg-slate-50/70 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Medal
                    className={`h-6 w-6 ${unlocked ? 'text-[#166534]' : 'text-[#64748B]'}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      unlocked
                        ? 'bg-[#166534] text-white'
                        : 'bg-slate-200 text-[#64748B]'
                    }`}
                  >
                    {unlocked ? 'Unlocked' : `${milestone.minPoints} pts`}
                  </span>
                </div>
                <h4 className="mt-3 text-sm font-bold text-[#172B22]">{milestone.name}</h4>
                <p className="mt-1 text-xs text-[#64748B]">{milestone.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity History */}
      <section className="card-surface p-6" aria-label="Logged eco activity history">
        <h3 className="text-base font-bold text-[#14532D]">Recorded Activity History</h3>
        {data.ecoActivities.length === 0 ? (
          <p className="mt-3 text-sm text-[#64748B]">
            No activities logged yet. Use the form above after completing a responsible waste
            action.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-[#E2E8F0]">
            {data.ecoActivities.map((act) => (
              <div
                key={act.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5"
              >
                <div>
                  <p className="text-sm font-semibold text-[#172B22]">{act.label}</p>
                  {act.notes && <p className="mt-0.5 text-xs text-[#64748B]">{act.notes}</p>}
                  <p className="mt-0.5 text-[11px] text-[#64748B]">
                    {formatShortDate(act.timestamp)}
                  </p>
                </div>
                <span className="rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#166534]">
                  +{act.points} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear Eco Activity Log?"
        description="This removes all logged Eco Activities and resets your Eco Points to 0 on this browser."
        confirmLabel="Clear Log"
        onConfirm={() => {
          clearEcoActivities();
          setConfirmClearOpen(false);
          setFeedback(null);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
};
