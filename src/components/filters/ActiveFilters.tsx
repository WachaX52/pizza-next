'use client';

import { FilterOptions } from '@/types/product.types';

interface ActiveFiltersProps {
  filters: FilterOptions;
  categoryLabels?: Record<string, string>;
  onRemoveFilter: (key: keyof FilterOptions) => void;
  onResetAll: () => void;
  className?: string;
}

const DEFAULT_LABELS: Record<string, string> = {
  classic: 'Класичні',
  meat: 'М\'ясні',
  cheese: 'Сирні',
  vegetarian: 'Вегетаріанські',
  spicy: 'Гострі',
  seafood: 'Морські',
  soft: 'Безалкогольні',
  juice: 'Соки',
  water: 'Вода',
  beer: 'Пиво',
  wine: 'Вино',
};

export function ActiveFilters({
  filters,
  categoryLabels = DEFAULT_LABELS,
  onRemoveFilter,
  onResetAll,
  className = '',
}: ActiveFiltersProps) {
  const activeFilters: Array<{
    key: keyof FilterOptions;
    label: string;
  }> = [];

  if (filters.search) {
    activeFilters.push({
      key: 'search',
      label: `Пошук: "${filters.search}"`,
    });
  }

  if (filters.category) {
    activeFilters.push({
      key: 'category',
      label: `${categoryLabels[filters.category] || filters.category}`,
    });
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const min = filters.minPrice || '0';
    const max = filters.maxPrice || '∞';
    activeFilters.push({
      key: 'minPrice',
      label: `Ціна: ${min}₴ - ${max}₴`,
    });
  }

  if (filters.sortBy && filters.sortBy !== 'popular') {
    const sortLabels: Record<string, string> = {
      'price-asc': 'Ціна: від низької',
      'price-desc': 'Ціна: від високої',
      name: 'За назвою',
      newest: 'Новинки',
    };
    activeFilters.push({
      key: 'sortBy',
      label: sortLabels[filters.sortBy] || filters.sortBy,
    });
  }

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap items-center justify-between gap-2 md:gap-4 pt-4 pb-2 border-t border-gray-700 ${className}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Активні:</span>
        {activeFilters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onRemoveFilter(filter.key)}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FF8533]/15 border border-[#FF8533]/50 rounded-full text-xs sm:text-sm text-[#FF8533] font-medium hover:bg-[#FF8533]/25 hover:border-[#FF8533] transition-colors"
            title={`Видалити фільтр: ${filter.label}`}
          >
            {filter.label}
            <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          </button>
        ))}
      </div>
      {activeFilters.length > 0 && (
        <button
          onClick={onResetAll}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-700/50 border border-gray-600 rounded-lg text-xs sm:text-sm text-gray-300 font-medium hover:bg-gray-700 hover:border-[#FF8533] hover:text-[#FF8533] transition-colors shrink-0"
          title="Скинути всі фільтри"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Скинути
        </button>
      )}
    </div>
  );
}
