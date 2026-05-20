'use client';

import { useState } from 'react';
import { FilterOptions, SortOption } from '@/types/product.types';
import { SearchBar } from './SearchBar';
import { SortSelector } from './SortSelector';
import { CategoryFilter } from './CategoryFilter';
import { PriceRange } from './PriceRange';
import { ActiveFilters } from './ActiveFilters';

interface FiltersContainerProps {
  filters: FilterOptions;
  categories: string[];
  priceRange: { min: number; max: number };
  hasActiveFilters: boolean;
  onFilterChange: {
    search: (value: string) => void;
    category: (value: string | undefined) => void;
    priceRange: (min: number, max: number) => void;
    sort: (value: SortOption) => void;
    reset: () => void;
    removeFilter: (key: keyof FilterOptions) => void;
  };
  categoryLabels?: Record<string, string>;
  isLoading?: boolean;
}

export function FiltersContainer({
  filters,
  categories,
  priceRange,
  hasActiveFilters,
  onFilterChange,
  categoryLabels = {},
  isLoading = false,
}: FiltersContainerProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleRemoveFilter = (key: keyof FilterOptions) => {
    if (key === 'minPrice' || key === 'maxPrice') {
      onFilterChange.priceRange(priceRange.min, priceRange.max);
    } else {
      onFilterChange.removeFilter(key);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <SearchBar
        value={filters.search || ''}
        onChange={onFilterChange.search}
        disabled={isLoading}
      />

      {/* Desktop Filters */}
      <div className="hidden md:grid grid-cols-4 gap-4">
        {/* Category Filter */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
            Категорія
          </label>
          <CategoryFilter
            categories={categories}
            selectedCategory={filters.category}
            onChange={onFilterChange.category}
            categoryLabels={categoryLabels}
          />
        </div>

        {/* Price Range - takes 2 columns */}
        <div className="col-span-2 flex flex-col">
          <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
            Ціна (₴)
          </label>
          <PriceRange
            min={priceRange.min}
            max={priceRange.max}
            currentMin={filters.minPrice || priceRange.min}
            currentMax={filters.maxPrice || priceRange.max}
            onChange={onFilterChange.priceRange}
          />
        </div>

        {/* Sort Selector */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
            Сортування
          </label>
          <SortSelector value={filters.sortBy || 'popular'} onChange={onFilterChange.sort} />
        </div>
      </div>

      {/* Mobile Filters Toggle */}
      <div className="md:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white hover:border-[#FF8533] transition-colors font-medium"
        >
          <span className="flex items-center gap-2 text-sm">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Фільтри {hasActiveFilters && <span className="text-[#FF8533]">(активні)</span>}
          </span>
          <svg
            className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>

        {isExpanded && (
          <div className="mt-3 space-y-4 p-4 bg-gray-800 border border-gray-700 rounded-lg">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Категорія</label>
              <CategoryFilter
                categories={categories}
                selectedCategory={filters.category}
                onChange={onFilterChange.category}
                categoryLabels={categoryLabels}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Ціна (₴)</label>
              <PriceRange
                min={priceRange.min}
                max={priceRange.max}
                currentMin={filters.minPrice || priceRange.min}
                currentMax={filters.maxPrice || priceRange.max}
                onChange={onFilterChange.priceRange}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Сортування</label>
              <SortSelector
                value={filters.sortBy || 'popular'}
                onChange={onFilterChange.sort}
              />
            </div>
          </div>
        )}
      </div>

      {/* Active Filters */}
      <ActiveFilters
        filters={filters}
        categoryLabels={categoryLabels}
        onRemoveFilter={handleRemoveFilter}
        onResetAll={onFilterChange.reset}
      />
    </div>
  );
}
