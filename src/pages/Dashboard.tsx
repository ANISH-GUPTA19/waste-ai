import React, { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  Camera,
  History,
  Layers,
  PieChart as PieIcon,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { CATEGORY_BY_ID, WASTE_CATEGORIES } from '../data/wasteCategories';
import { useWasteWiseStore } from '../hooks/useWasteWiseStore';
import { formatShortDate, toLocalDateKey } from '../utils/formatters';

export const Dashboard: React.FC = () => {
  const { data, totalEcoPoints, clearScanHistory } = useWasteWiseStore();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const categoryStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const scan of data.scans) {
      counts.set(scan.categoryId, (counts.get(scan.categoryId) ?? 0) + 1);
    }

    return WASTE_CATEGORIES.map((cat) => ({
      id: cat.id,
      name: cat.name,
      count: counts.get(cat.id) ?? 0,
      color: cat.accentHex,
    })).filter((entry) => entry.count > 0);
  }, [data.scans]);

  const weeklyActivity = useMemo(() => {
    const days: { dateKey: string; label: string; scans: number; ecoActions: number }[] = [];
    const now = new Date();

    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const dateKey = toLocalDateKey(d);
      const label = d.toLocaleDateString(undefined, { weekday: 'short' });
      days.push({ dateKey, label, scans: 0, ecoActions: 0 });
    }

    const dayMap = new Map(days.map((d) => [d.dateKey, d]));

    for (const scan of data.scans) {
      const key = toLocalDateKey(scan.timestamp);
      const bucket = dayMap.get(key);
      if (bucket) bucket.scans += 1;
    }

    for (const act of data.ecoActivities) {
      const key = toLocalDateKey(act.timestamp);
      const bucket = dayMap.get(key);
      if (bucket) bucket.ecoActions += 1;
    }

    return days;
  }, [data.scans, data.ecoActivities]);

  const distinctCategoriesCount = categoryStats.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#14532D]">Analytics Dashboard</h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Real-time statistics computed strictly from your locally stored scans and eco actions.
          </p>
        </div>

        {data.scans.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="btn-secondary text-red-600 hover:border-red-200 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Clear Scan History
          </button>
        )}
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Total Successful Scans
            </span>
            <Camera className="h-4 w-4 text-[#166534]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#14532D]">{data.scans.length}</p>
          <p className="mt-1 text-xs text-[#64748B]">Stored locally in browser</p>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Categories Identified
            </span>
            <Layers className="h-4 w-4 text-[#166534]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#14532D]">
            {distinctCategoriesCount} <span className="text-base font-medium text-[#64748B]">/ 7</span>
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Unique waste types scanned</p>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Recorded Eco Points
            </span>
            <Award className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#166534]">{totalEcoPoints}</p>
          <p className="mt-1 text-xs text-[#64748B]">
            From {data.ecoActivities.length} logged activities
          </p>
        </div>

        <div className="card-surface p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Latest Scan
            </span>
            <History className="h-4 w-4 text-[#166534]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-lg font-bold text-[#172B22]">
            {data.scans[0] ? data.scans[0].categoryName : 'None yet'}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            {data.scans[0] ? formatShortDate(data.scans[0].timestamp) : 'Upload a photo to start'}
          </p>
        </div>
      </div>

      {/* Empty State vs Real Charts */}
      {data.scans.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#166534]">
            <BarChart3 className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-[#14532D]">No Scan History Yet</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
            WasteWise AI never invents fake activity. Once you scan items with a configured model,
            your category distribution and weekly trends will automatically appear here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/scanner" className="btn-primary">
              <Camera className="h-4 w-4" />
              Go to AI Waste Scanner
            </Link>
            <Link to="/eco-points" className="btn-secondary">
              <Award className="h-4 w-4 text-[#166534]" />
              Log an Eco Activity
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Charts Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Pie Chart: Category Distribution */}
            <section className="card-surface p-6" aria-label="Waste category distribution pie chart">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#14532D]">Category Distribution</h3>
                  <p className="text-xs text-[#64748B]">Share of scanned items by waste stream</p>
                </div>
                <PieIcon className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              </div>
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <PieChart>
                    <Pie
                      data={categoryStats}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={88}
                      paddingAngle={3}
                    >
                      {categoryStats.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-wrap gap-3">
                {categoryStats.map((entry) => (
                  <div key={entry.id} className="flex items-center gap-1.5 text-xs text-[#172B22]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: entry.color }}
                    />
                    <span>
                      {entry.name}: <strong>{entry.count}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Bar Chart: Scans by Category */}
            <section className="card-surface p-6" aria-label="Scans by category bar chart">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#14532D]">Scans per Category</h3>
                  <p className="text-xs text-[#64748B]">Total successful identifications</p>
                </div>
                <BarChart3 className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              </div>
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={categoryStats} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                    <Tooltip />
                    <Bar dataKey="count" name="Scans" radius={[8, 8, 0, 0]}>
                      {categoryStats.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Weekly Activity Chart */}
          <section className="card-surface p-6" aria-label="Weekly scan and eco activity chart">
            <div className="mb-4">
              <h3 className="text-base font-bold text-[#14532D]">Weekly Activity (Last 7 Days)</h3>
              <p className="text-xs text-[#64748B]">
                Daily scans and self-reported eco actions recorded on this device
              </p>
            </div>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={weeklyActivity} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="scans"
                    name="Scans"
                    stroke="#166534"
                    fill="#22C55E"
                    fillOpacity={0.22}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="ecoActions"
                    name="Eco Actions"
                    stroke="#0284C7"
                    fill="#0284C7"
                    fillOpacity={0.12}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Recent Scan History */}
          <section className="card-surface p-6" aria-label="Recent scan history">
            <h3 className="text-base font-bold text-[#14532D]">Recent Scan History</h3>
            <div className="mt-4 divide-y divide-[#E2E8F0]">
              {data.scans.slice(0, 10).map((scan) => {
                const catExists = Boolean(CATEGORY_BY_ID[scan.categoryId]);
                return (
                  <div
                    key={scan.id}
                    className="flex flex-wrap items-center justify-between gap-4 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      {scan.imagePreview ? (
                        <img
                          src={scan.imagePreview}
                          alt={scan.fileName}
                          className="h-11 w-11 rounded-xl border border-[#E2E8F0] object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#166534]">
                          <Camera className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#172B22]">{scan.fileName}</p>
                        <p className="text-xs text-[#64748B]">{formatShortDate(scan.timestamp)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {catExists && <CategoryBadge categoryId={scan.categoryId} />}
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#172B22]">
                        {scan.confidence}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear Scan History?"
        description="This permanently removes all locally saved waste scan records from this browser. Your Eco Points and preferences will stay intact."
        confirmLabel="Clear History"
        onConfirm={() => {
          clearScanHistory();
          setConfirmClearOpen(false);
        }}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  );
};
