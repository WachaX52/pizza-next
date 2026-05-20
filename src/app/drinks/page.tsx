'use client';

import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';
import { Drink, FilterOptions, SortOption } from '@/types/product.types';
import { productsService } from '@/services/products.service';
import { useCartStore } from '@/store/cart.store';
import { useFiltersStore } from '@/store/filters.store';
import { useProductFilters, useProductCategories, useProductPriceRange } from '@/hooks/useProductFilters';
import { FiltersContainer } from '@/components/filters/FiltersContainer';
import { ProductsGridSkeleton } from '@/components/common/ProductSkeleton';
import { EmptyState } from '@/components/common/EmptyState';

const DRINK_CATEGORY_LABELS = {
  soft: 'Безалкогольні',
  juice: 'Соки',
  water: 'Вода',
  beer: 'Пиво',
  wine: 'Вино',
};

export default function DrinksPage() {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { addItem } = useCartStore();
  const { drinkFilters, setDrinkFilters, setDrinkSearch, setDrinkCategory, setDrinkPriceRange, setDrinkSort, resetDrinkFilters } = useFiltersStore();

  // Fetch drinks
  useEffect(() => {
    const fetchDrinks = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productsService.getDrinks();
        setDrinks(data);
      } catch (err) {
        console.error('Failed to fetch drinks:', err);
        setError('Не вдалось завантажити напої');
        setDrinks([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDrinks();
  }, []);

  // Apply filters
  const categories = useProductCategories(drinks);
  const priceRange = useProductPriceRange(drinks);
  const filteredDrinks = useProductFilters(drinks, drinkFilters);

  const hasActiveFilters: boolean =
    !!drinkFilters.search ||
    !!drinkFilters.category ||
    drinkFilters.minPrice !== undefined ||
    drinkFilters.maxPrice !== undefined ||
    (drinkFilters.sortBy && drinkFilters.sortBy !== 'popular') ||
    false;

  // Handlers
  const handleSearchChange = useCallback((search: string) => {
    setDrinkSearch(search);
  }, [setDrinkSearch]);

  const handleCategoryChange = useCallback((category: string | undefined) => {
    setDrinkCategory(category);
  }, [setDrinkCategory]);

  const handlePriceRangeChange = useCallback((min: number, max: number) => {
    setDrinkPriceRange(min, max);
  }, [setDrinkPriceRange]);

  const handleSortChange = useCallback((sort: SortOption) => {
    setDrinkSort(sort);
  }, [setDrinkSort]);

  const handleResetFilters = useCallback(() => {
    resetDrinkFilters();
  }, [resetDrinkFilters]);

  const handleRemoveFilter = useCallback((key: keyof FilterOptions) => {
    switch (key) {
      case 'search':
        setDrinkSearch('');
        break;
      case 'category':
        setDrinkCategory(undefined);
        break;
      case 'minPrice':
      case 'maxPrice':
        setDrinkPriceRange(priceRange.min, priceRange.max);
        break;
      case 'sortBy':
        setDrinkSort('popular');
        break;
    }
  }, [setDrinkSearch, setDrinkCategory, setDrinkPriceRange, setDrinkSort, priceRange]);

  const handleAddToCart = (drink: Drink) => {
    addItem({
      id: drink.id,
      name: drink.name,
      price: drink.price,
      image: drink.image,
      type: 'drink',
    });
  };

  if (error) {
    return (
      <div className="py-12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <EmptyState
            title="Помилка завантаження"
            description={error}
            action={{
              label: 'Спробувати ще раз',
              onClick: () => window.location.reload(),
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header with count */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">Напої</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Всього:</span>
              <span className="font-semibold text-white">{drinks.length}</span>
            </div>
            {hasActiveFilters && (
              <>
                <div className="h-4 w-px bg-gray-600" />
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Знайдено:</span>
                  <span className="font-semibold text-[#FF8533]">{filteredDrinks.length}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Filters */}
        {!loading && (
          <div className="mb-8">
            <FiltersContainer
              filters={drinkFilters}
              categories={categories}
              priceRange={priceRange}
              hasActiveFilters={hasActiveFilters}
              onFilterChange={{
                search: handleSearchChange,
                category: handleCategoryChange,
                priceRange: handlePriceRangeChange,
                sort: handleSortChange,
                reset: handleResetFilters,
                removeFilter: handleRemoveFilter,
              }}
              categoryLabels={DRINK_CATEGORY_LABELS}
            />
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <ProductsGridSkeleton count={6} />
        ) : filteredDrinks.length === 0 ? (
          <EmptyState
            title="Напої не знайдені"
            description="Спробуйте змінити фільтри або пошук"
            action={{
              label: 'Скинути фільтри',
              onClick: handleResetFilters,
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDrinks.map((drink) => (
              <div
                key={drink.id}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col border border-gray-700"
              >
                <div className="relative w-full aspect-4/3 bg-gray-700 flex items-center justify-center p-4">
                  <Image
                    src={drink.image}
                    alt={drink.name}
                    fill
                    className="object-contain"
                    priority={false}
                  />
                </div>

                <div className="p-6 flex flex-col grow">
                  <h3 className="text-lg font-bold text-white mb-1">{drink.name}</h3>
                  <p className="text-xs text-[#FF8533] font-medium mb-2">{drink.volume}</p>
                  <p className="text-sm text-gray-400 mb-4 grow">{drink.description}</p>

                  <div className="flex items-center justify-between gap-4 mt-auto">
                    <span className="text-xl font-bold text-white">{drink.price} ₴</span>
                    <button
                      onClick={() => handleAddToCart(drink)}
                      className="bg-[#FF8533] hover:bg-[#FF6B00] text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors"
                    >
                      Додати в кошик
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
