import React from 'react';
import {
  BatteryCharging,
  Box,
  Cpu,
  FileText,
  Leaf,
  Milk,
  Package,
  Wine,
} from 'lucide-react';
import { CATEGORY_BY_ID } from '../../data/wasteCategories';
import { WasteCategoryId } from '../../types/waste';

export const CategoryIcon: React.FC<{ categoryId: WasteCategoryId; className?: string }> = ({
  categoryId,
  className = 'h-5 w-5',
}) => {
  switch (categoryId) {
    case 'plastic':
      return <Milk className={className} aria-hidden="true" />;
    case 'paper':
      return <FileText className={className} aria-hidden="true" />;
    case 'cardboard':
      return <Package className={className} aria-hidden="true" />;
    case 'glass':
      return <Wine className={className} aria-hidden="true" />;
    case 'metal':
      return <Box className={className} aria-hidden="true" />;
    case 'organic':
      return <Leaf className={className} aria-hidden="true" />;
    case 'ewaste':
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <BatteryCharging className={className} aria-hidden="true" />;
  }
};

export const CategoryBadge: React.FC<{ categoryId: WasteCategoryId }> = ({ categoryId }) => {
  const meta = CATEGORY_BY_ID[categoryId];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${meta.badgeBg} ${meta.badgeText}`}
    >
      <CategoryIcon categoryId={categoryId} className="h-3.5 w-3.5" />
      {meta.name}
    </span>
  );
};
