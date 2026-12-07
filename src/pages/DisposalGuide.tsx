import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Leaf,
  Recycle,
  Search,
  Sparkles,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CategoryBadge, CategoryIcon } from '../components/common/CategoryBadge';
import { DISPOSAL_GUIDES } from '../data/disposalGuides';
import { CATEGORY_BY_ID } from '../data/wasteCategories';
import { WasteCategoryId } from '../types/waste';

type GuideFilter = 'all' | 'recyclable' | 'compostable' | 'special';

export const DisposalGuide: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as WasteCategoryId | null;

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<GuideFilter>('all');
  const [expandedId, setExpandedId] = useState<WasteCategoryId | null>(
    initialCategory && CATEGORY_BY_ID[initialCategory] ? initialCategory : 'plastic'
  );

  useEffect(() => {
    const paramCat = searchParams.get('category') as WasteCategoryId | null;
    if (paramCat && CATEGORY_BY_ID[paramCat]) {
      setExpandedId(paramCat);
    }
  }, [searchParams]);

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISPOSAL_GUIDES.filter((guide) => {
      if (filter === 'recyclable' && !guide.recyclableInSuitableFacilities) return false;
      if (filter === 'compostable' && guide.categoryId !== 'organic') return false;
      if (filter === 'special' && guide.categoryId !== 'ewaste') return false;

      if (!q) return true;
      const haystack = [
        guide.categoryName,
        guide.description,
        guide.correctDisposalMethod,
        ...guide.commonExamples,
        ...guide.reuseIdeas,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  const handleToggle = (id: WasteCategoryId) => {
    const next = expandedId === id ? null : id;
    setExpandedId(next);
    if (next) {
      setSearchParams({ category: next });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#14532D]">Smart Disposal Guide</h2>
        <p className="mt-1 text-sm text-[#64748B]">
          Practical preparation, reuse, and disposal instructions for all 7 waste categories.
        </p>
      </div>

      {/* Important Facility Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-xs text-[#64748B] shadow-card">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
        <span>
          <strong>Local Rules Matter:</strong> Acceptance of specific plastics, glass colors, or
          paper grades varies by municipality. Always verify local collection rules before binning.
        </span>
      </div>

      {/* Search & Filter Controls */}
      <div className="card-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <label htmlFor="disposal-search" className="sr-only">
            Search disposal guides
          </label>
          <input
            id="disposal-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by item (e.g., bottle, battery, peel, box)..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-slate-50/60 py-2.5 pl-10 pr-4 text-sm text-[#172B22] placeholder:text-[#64748B] focus:border-[#166534] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter waste categories">
          {(
            [
              { id: 'all', label: 'All (7)' },
              { id: 'recyclable', label: 'Recyclable*' },
              { id: 'compostable', label: 'Compostable' },
              { id: 'special', label: 'E-Waste / Special' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                filter === tab.id
                  ? 'bg-[#166534] text-white'
                  : 'border border-[#E2E8F0] bg-white text-[#172B22] hover:bg-[#F0FDF4]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Cards */}
      {filteredGuides.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <p className="text-base font-semibold text-[#172B22]">No matching categories found</p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try clearing your search term or switching the filter to All.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="btn-secondary mt-4"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredGuides.map((guide) => {
            const meta = CATEGORY_BY_ID[guide.categoryId];
            const isOpen = expandedId === guide.categoryId;

            return (
              <article key={guide.categoryId} className="card-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => handleToggle(guide.categoryId)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-[#F0FDF4]/50"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${meta.badgeBg} ${meta.badgeText}`}
                    >
                      <CategoryIcon categoryId={guide.categoryId} className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-bold text-[#14532D]">{guide.categoryName}</h3>
                        <CategoryBadge categoryId={guide.categoryId} />
                      </div>
                      <p className="mt-1 text-sm text-[#64748B]">{guide.description}</p>
                    </div>
                  </div>
                  <div className="shrink-0 rounded-xl border border-[#E2E8F0] p-2 text-[#64748B]">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-[#E2E8F0] bg-slate-50/40 p-6 space-y-6">
                    {/* Recyclability Status & Common Examples */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#166534]">
                          <Recycle className="h-4 w-4" />
                          Facility Recyclability
                        </div>
                        <p className="mt-2 text-sm font-semibold text-[#172B22]">
                          {meta.recyclability}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                          {guide.recyclabilityNote}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#166534]">
                          Common Examples
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {guide.commonExamples.map((ex) => (
                            <span
                              key={ex}
                              className="rounded-full border border-[#E2E8F0] bg-[#F0FDF4] px-3 py-1 text-xs font-medium text-[#172B22]"
                            >
                              {ex}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Preparation & Correct Disposal */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#166534]">
                          <CheckCircle2 className="h-4 w-4" />
                          Preparation Steps
                        </div>
                        <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm text-[#172B22]">
                          {guide.preparationSteps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#166534]">
                          <Sparkles className="h-4 w-4" />
                          Correct Disposal Method
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#172B22]">
                          {guide.correctDisposalMethod}
                        </p>
                        <div className="mt-3 rounded-xl bg-[#F0FDF4] p-2.5 text-xs font-medium text-[#14532D]">
                          Recommended Stream: {meta.binGuidance}
                        </div>
                      </div>
                    </div>

                    {/* Reuse, Impact & Safety */}
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#166534]">
                          <Leaf className="h-4 w-4" />
                          Reuse Ideas
                        </div>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#64748B]">
                          {guide.reuseIdeas.map((idea) => (
                            <li key={idea}>{idea}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#166534]">
                          Environmental Impact
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                          {guide.environmentalImpact}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-900">
                          <AlertTriangle className="h-4 w-4 text-amber-600" />
                          Safety Precautions
                        </div>
                        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-amber-950">
                          {guide.safetyPrecautions.map((precaution) => (
                            <li key={precaution}>{precaution}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
