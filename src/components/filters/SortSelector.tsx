'use client';

import { FilterOptions, SortOption } from '@/types/product.types';

interface SortSelectorProps {
  value: SortOption;
  onChange: (sort: SortOption) => void;
  className?: string;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Популярні' },
  { value: 'newest', label: 'Новинки' },
  { value: 'price-asc', label: 'Ціна: від низької' },
  { value: 'price-desc', label: 'Ціна: від високої' },
  { value: 'name', label: 'За назвою' },
];

export function SortSelector({ value, onChange, className = '' }: SortSelectorProps) {
  const currentLabel = SORT_OPTIONS.find(o => o.value === value)?.label || 'Популярні';

  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm appearance-none cursor-pointer hover:border-[#FF8533]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8533] focus:border-transparent"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  );
}
