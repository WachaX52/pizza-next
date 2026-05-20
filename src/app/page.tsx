'use client';

import { useEffect, useState, useCallback } from 'react';
import { PizzaCard } from '@/components/pizza/PizzaCard';
import { FiltersContainer } from '@/components/filters/FiltersContainer';
import { ProductsGridSkeleton } from '@/components/common/ProductSkeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { Pizza, FilterOptions, SortOption } from '@/types/product.types';
import { productsService } from '@/services/products.service';
import { useFiltersStore } from '@/store/filters.store';
import { useProductFilters, useProductCategories, useProductPriceRange } from '@/hooks/useProductFilters';

const PIZZA_CATEGORY_LABELS = {
  classic: 'Класичні',
  meat: 'М\'ясні',
  cheese: 'Сирні',
  vegetarian: 'Вегетаріанські',
  spicy: 'Гострі',
  seafood: 'Морські',
};

export default function Home() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { pizzaFilters, setPizzaFilters, setPizzaSearch, setPizzaCategory, setPizzaPriceRange, setPizzaSort, resetPizzaFilters } = useFiltersStore();

  // Fetch pizzas
  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productsService.getPizzas();
        setPizzas(data);
      } catch (err) {
        console.error('Failed to fetch pizzas:', err);
        setError('Не вдалось завантажити піци');
        setPizzas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPizzas();
  }, []);

  // Apply filters
  const categories = useProductCategories(pizzas);
  const priceRange = useProductPriceRange(pizzas);
  const filteredPizzas = useProductFilters(pizzas, pizzaFilters);

  const hasActiveFilters: boolean =
    !!pizzaFilters.search ||
    !!pizzaFilters.category ||
    pizzaFilters.minPrice !== undefined ||
    pizzaFilters.maxPrice !== undefined ||
    (pizzaFilters.sortBy && pizzaFilters.sortBy !== 'popular') ||
    false;

  // Handlers
  const handleSearchChange = useCallback((search: string) => {
    setPizzaSearch(search);
  }, [setPizzaSearch]);

  const handleCategoryChange = useCallback((category: string | undefined) => {
    setPizzaCategory(category);
  }, [setPizzaCategory]);

  const handlePriceRangeChange = useCallback((min: number, max: number) => {
    setPizzaPriceRange(min, max);
  }, [setPizzaPriceRange]);

  const handleSortChange = useCallback((sort: SortOption) => {
    setPizzaSort(sort);
  }, [setPizzaSort]);

  const handleResetFilters = useCallback(() => {
    resetPizzaFilters();
  }, [resetPizzaFilters]);

  const handleRemoveFilter = useCallback((key: keyof FilterOptions) => {
    switch (key) {
      case 'search':
        setPizzaSearch('');
        break;
      case 'category':
        setPizzaCategory(undefined);
        break;
      case 'minPrice':
      case 'maxPrice':
        setPizzaPriceRange(priceRange.min, priceRange.max);
        break;
      case 'sortBy':
        setPizzaSort('popular');
        break;
    }
  }, [setPizzaSearch, setPizzaCategory, setPizzaPriceRange, setPizzaSort, priceRange]);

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
          <h1 className="text-4xl font-bold text-white mb-3">Піци</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">Всього:</span>
              <span className="font-semibold text-white">{pizzas.length}</span>
            </div>
            {hasActiveFilters && (
              <>
                <div className="h-4 w-px bg-gray-600" />
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Знайдено:</span>
                  <span className="font-semibold text-[#FF8533]">{filteredPizzas.length}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Filters */}
        {!loading && (
          <div className="mb-8">
            <FiltersContainer
              filters={pizzaFilters}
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
              categoryLabels={PIZZA_CATEGORY_LABELS}
            />
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <ProductsGridSkeleton count={6} />
        ) : filteredPizzas.length === 0 ? (
          <EmptyState
            title="Піци не знайдені"
            description="Спробуйте змінити фільтри або пошук"
            action={{
              label: 'Скинути фільтри',
              onClick: handleResetFilters,
            }}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPizzas.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                id={pizza.id}
                name={pizza.name}
                description={pizza.description}
                price={pizza.price}
                image={pizza.image}
                discount={pizza.discount}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
