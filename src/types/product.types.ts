/**
 * Product types - unified types for pizzas and drinks
 */

export type ProductType = 'pizza' | 'drink';
export type PizzaCategory = 'classic' | 'meat' | 'cheese' | 'vegetarian' | 'spicy' | 'seafood';
export type DrinkCategory = 'soft' | 'juice' | 'water' | 'beer' | 'wine';

export interface BaseProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  discount?: number;
  created_at?: string;
}

export interface Pizza extends BaseProduct {
  title: string;
  category: PizzaCategory;
}

export interface Drink extends BaseProduct {
  volume: string;
  category: DrinkCategory;
}

export type Product = Pizza | Drink;

export interface ProductsResponse<T = Product> {
  items: T[];
  total: number;
  hasMore?: boolean;
}

export interface FilterOptions {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: SortOption;
}

export type SortOption = 'price-asc' | 'price-desc' | 'name' | 'newest' | 'popular';

export interface PriceRange {
  min: number;
  max: number;
}
