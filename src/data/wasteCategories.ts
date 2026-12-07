import { WasteCategoryId, WasteCategoryMeta, WasteCategoryName } from '../types/waste';

export const WASTE_CATEGORIES: WasteCategoryMeta[] = [
  {
    id: 'plastic',
    name: 'Plastic',
    shortTag: 'Dry Recyclable*',
    accentHex: '#0284C7',
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-800',
    recyclability: 'Recyclable (Facility Dependent)',
    binGuidance: 'Dry Recycling Bin (check resin code #1, #2, #5)',
    summary: 'Bottles, containers, and packaging that need rinsing and resin sorting.',
  },
  {
    id: 'paper',
    name: 'Paper',
    shortTag: 'Clean Dry Fiber',
    accentHex: '#D97706',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    recyclability: 'Recyclable (Facility Dependent)',
    binGuidance: 'Clean & Dry Paper Recycling',
    summary: 'Office paper, newspapers, notebooks, and clean paper bags.',
  },
  {
    id: 'cardboard',
    name: 'Cardboard',
    shortTag: 'Corrugated Fiber',
    accentHex: '#B45309',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-800',
    recyclability: 'Recyclable (Facility Dependent)',
    binGuidance: 'Flattened Dry Cardboard Collection',
    summary: 'Shipping boxes, cereal cartons, and corrugated packaging.',
  },
  {
    id: 'glass',
    name: 'Glass',
    shortTag: 'Infinite Loop*',
    accentHex: '#0D9488',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-800',
    recyclability: 'Recyclable (Facility Dependent)',
    binGuidance: 'Designated Glass Bin (handle sharp shards safely)',
    summary: 'Jars and bottles that must be separated safely from other streams.',
  },
  {
    id: 'metal',
    name: 'Metal',
    shortTag: 'High-Value Scrap',
    accentHex: '#475569',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-800',
    recyclability: 'Recyclable (Facility Dependent)',
    binGuidance: 'Dry Metal & Can Recycling',
    summary: 'Aluminum beverage cans, tin food cans, and clean metal scrap.',
  },
  {
    id: 'organic',
    name: 'Organic Waste',
    shortTag: 'Biodegradable',
    accentHex: '#166534',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-800',
    recyclability: 'Compostable',
    binGuidance: 'Wet / Organic Compost Bin',
    summary: 'Fruit peels, vegetable scraps, coffee grounds, and garden trimmings.',
  },
  {
    id: 'ewaste',
    name: 'E-Waste',
    shortTag: 'Hazardous / Special',
    accentHex: '#DC2626',
    badgeBg: 'bg-red-50',
    badgeText: 'text-red-800',
    recyclability: 'Specialized E-Waste Recycling Required',
    binGuidance: 'Authorized E-Waste Drop-Off Center Only',
    summary: 'Batteries, chargers, phones, cables, and circuit-bearing electronics.',
  },
];

export const CATEGORY_BY_ID: Record<WasteCategoryId, WasteCategoryMeta> = WASTE_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<WasteCategoryId, WasteCategoryMeta>
);

export const CATEGORY_ID_BY_NAME: Record<WasteCategoryName, WasteCategoryId> = {
  Plastic: 'plastic',
  Paper: 'paper',
  Cardboard: 'cardboard',
  Glass: 'glass',
  Metal: 'metal',
  'Organic Waste': 'organic',
  'E-Waste': 'ewaste',
};

/**
 * Normalizes labels coming from Teachable Machine metadata.json into one of the 7 supported
 * WasteWise AI categories. Unrecognized labels safely map to 'Unknown'.
 */
export function normalizeCategoryLabel(rawLabel: string): WasteCategoryName | 'Unknown' {
  const cleaned = rawLabel.trim().toLowerCase().replace(/[_-]+/g, ' ');

  if (cleaned === 'plastic' || cleaned.includes('plastic')) return 'Plastic';
  if (cleaned === 'paper' || cleaned.includes('paper')) return 'Paper';
  if (cleaned === 'cardboard' || cleaned.includes('cardboard')) return 'Cardboard';
  if (cleaned === 'glass' || cleaned.includes('glass')) return 'Glass';
  if (cleaned === 'metal' || cleaned.includes('metal') || cleaned.includes('aluminum') || cleaned.includes('tin')) {
    return 'Metal';
  }
  if (cleaned === 'organic' || cleaned === 'organic waste' || cleaned.includes('organic') || cleaned.includes('compost')) {
    return 'Organic Waste';
  }
  if (cleaned === 'e waste' || cleaned === 'ewaste' || cleaned.includes('e waste') || cleaned.includes('electronic')) {
    return 'E-Waste';
  }

  return 'Unknown';
}
