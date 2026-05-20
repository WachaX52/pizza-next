'use client';

import { useMemo } from 'react';
import { Product, Pizza, Drink, FilterOptions, SortOption } from '@/types/product.types';

/**
 * Hook for filtering and sorting products
 */
export function useProductFilters<T extends Product>(
  products: T[],
  filters: FilterOptions
) {
  return useMemo(() => {
    let filtered = [...products];

    // Filter by search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // Filter by category
    if (filters.category && filters.category !== 'all') {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    // Filter by price range
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }

    // Sort
    const sortBy = filters.sortBy || 'popular';
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name, 'uk');
        case 'newest':
          return (
            (new Date(b.created_at || 0).getTime() || 0) -
            (new Date(a.created_at || 0).getTime() || 0)
          );
        case 'popular':
        default:
          return 0; // Keep original order (from DB)
      }
    });

    return filtered;
  }, [products, filters]);
}

/**
 * Hook for getting unique categories from products
 */
export function useProductCategories<T extends Product>(products: T[]): string[] {
  return useMemo(() => {
    const categories = new Set(products.map((p) => p.category));
    return Array.from(categories).sort((a, b) => a.localeCompare(b, 'uk'));
  }, [products]);
}

/**
 * Hook for getting price range from products
 */
export function useProductPriceRange<T extends Product>(
  products: T[]
): { min: number; max: number } {
  return useMemo(() => {
    if (products.length === 0) return { min: 0, max: 0 };
    const prices = products.map((p) => p.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [products]);
}

/**
 * Hook for applying all filters at once
 */
export function useApplyFilters<T extends Product>(
  products: T[],
  filters: FilterOptions
) {
  const filtered = useProductFilters(products, filters);
  const categories = useProductCategories(products);
  const priceRange = useProductPriceRange(products);

  return {
    filtered,
    categories,
    priceRange,
    hasActiveFilters:
      !!filters.search ||
      !!filters.category ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined ||
      (filters.sortBy && filters.sortBy !== 'popular'),
  };
}
