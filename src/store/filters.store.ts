'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { FilterOptions, SortOption } from '@/types/product.types';

interface FiltersStore {
  // Pizzas filters
  pizzaFilters: FilterOptions;
  setPizzaFilters: (filters: FilterOptions) => void;
  setPizzaSearch: (search: string) => void;
  setPizzaCategory: (category: string | undefined) => void;
  setPizzaPriceRange: (min: number, max: number) => void;
  setPizzaSort: (sort: SortOption) => void;
  resetPizzaFilters: () => void;

  // Drinks filters
  drinkFilters: FilterOptions;
  setDrinkFilters: (filters: FilterOptions) => void;
  setDrinkSearch: (search: string) => void;
  setDrinkCategory: (category: string | undefined) => void;
  setDrinkPriceRange: (min: number, max: number) => void;
  setDrinkSort: (sort: SortOption) => void;
  resetDrinkFilters: () => void;
}

const defaultFilters: FilterOptions = {
  search: undefined,
  category: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  sortBy: 'popular',
};

export const useFiltersStore = create<FiltersStore>()(
  persist(
    (set) => ({
      // Pizzas
      pizzaFilters: defaultFilters,
      setPizzaFilters: (filters) => set({ pizzaFilters: filters }),
      setPizzaSearch: (search) =>
        set((state) => ({
          pizzaFilters: { ...state.pizzaFilters, search: search || undefined },
        })),
      setPizzaCategory: (category) =>
        set((state) => ({
          pizzaFilters: { ...state.pizzaFilters, category },
        })),
      setPizzaPriceRange: (min, max) =>
        set((state) => ({
          pizzaFilters: {
            ...state.pizzaFilters,
            minPrice: min || undefined,
            maxPrice: max || undefined,
          },
        })),
      setPizzaSort: (sort) =>
        set((state) => ({
          pizzaFilters: { ...state.pizzaFilters, sortBy: sort },
        })),
      resetPizzaFilters: () => set({ pizzaFilters: defaultFilters }),

      // Drinks
      drinkFilters: defaultFilters,
      setDrinkFilters: (filters) => set({ drinkFilters: filters }),
      setDrinkSearch: (search) =>
        set((state) => ({
          drinkFilters: { ...state.drinkFilters, search: search || undefined },
        })),
      setDrinkCategory: (category) =>
        set((state) => ({
          drinkFilters: { ...state.drinkFilters, category },
        })),
      setDrinkPriceRange: (min, max) =>
        set((state) => ({
          drinkFilters: {
            ...state.drinkFilters,
            minPrice: min || undefined,
            maxPrice: max || undefined,
          },
        })),
      setDrinkSort: (sort) =>
        set((state) => ({
          drinkFilters: { ...state.drinkFilters, sortBy: sort },
        })),
      resetDrinkFilters: () => set({ drinkFilters: defaultFilters }),
    }),
    {
      name: 'pizza-filters-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
