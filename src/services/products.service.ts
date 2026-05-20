/**
 * API Products Service
 * Centralized API requests for products
 */

import { Pizza, Drink, Product, FilterOptions } from '@/types/product.types';

const API_BASE = '/api';

class ProductsService {
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private cacheTimeout = 5 * 60 * 1000; // 5 minutes

  /**
   * Get cache key based on filters
   */
  private getCacheKey(type: 'pizzas' | 'drinks', filters?: FilterOptions): string {
    return `${type}-${JSON.stringify(filters || {})}`;
  }

  /**
   * Check if cached data is still valid
   */
  private isCacheValid(cacheKey: string): boolean {
    const cached = this.cache.get(cacheKey);
    if (!cached) return false;
    return Date.now() - cached.timestamp < this.cacheTimeout;
  }

  /**
   * Fetch pizzas with optional filters
   */
  async getPizzas(filters?: FilterOptions): Promise<Pizza[]> {
    const cacheKey = this.getCacheKey('pizzas', filters);

    // Return cached data if valid
    if (this.isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey)!.data;
    }

    try {
      const query = this.buildQueryString(filters);
      const response = await fetch(`${API_BASE}/pizzas${query}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch pizzas: ${response.statusText}`);
      }

      const data: Pizza[] = await response.json();

      // Cache the result
      this.cache.set(cacheKey, { data, timestamp: Date.now() });

      return data;
    } catch (error) {
      console.error('Error fetching pizzas:', error);
      throw error;
    }
  }

  /**
   * Fetch drinks with optional filters
   */
  async getDrinks(filters?: FilterOptions): Promise<Drink[]> {
    const cacheKey = this.getCacheKey('drinks', filters);

    // Return cached data if valid
    if (this.isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey)!.data;
    }

    try {
      const query = this.buildQueryString(filters);
      const response = await fetch(`${API_BASE}/drinks${query}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch drinks: ${response.statusText}`);
      }

      const data: Drink[] = await response.json();

      // Cache the result
      this.cache.set(cacheKey, { data, timestamp: Date.now() });

      return data;
    } catch (error) {
      console.error('Error fetching drinks:', error);
      throw error;
    }
  }

  /**
   * Get single pizza by ID
   */
  async getPizzaById(id: number): Promise<Pizza | null> {
    try {
      const pizzas = await this.getPizzas();
      return pizzas.find(p => p.id === id) || null;
    } catch (error) {
      console.error(`Error fetching pizza ${id}:`, error);
      return null;
    }
  }

  /**
   * Get single drink by ID
   */
  async getDrinkById(id: number): Promise<Drink | null> {
    try {
      const drinks = await this.getDrinks();
      return drinks.find(d => d.id === id) || null;
    } catch (error) {
      console.error(`Error fetching drink ${id}:`, error);
      return null;
    }
  }

  /**
   * Get unique categories for pizzas
   */
  async getPizzaCategories(): Promise<string[]> {
    try {
      const pizzas = await this.getPizzas();
      const categories = new Set(pizzas.map(p => p.category));
      return Array.from(categories).sort();
    } catch (error) {
      console.error('Error fetching pizza categories:', error);
      return [];
    }
  }

  /**
   * Get unique categories for drinks
   */
  async getDrinkCategories(): Promise<string[]> {
    try {
      const drinks = await this.getDrinks();
      const categories = new Set(drinks.map(d => d.category));
      return Array.from(categories).sort();
    } catch (error) {
      console.error('Error fetching drink categories:', error);
      return [];
    }
  }

  /**
   * Get price range for pizzas
   */
  async getPizzaPriceRange(): Promise<{ min: number; max: number }> {
    try {
      const pizzas = await this.getPizzas();
      if (pizzas.length === 0) return { min: 0, max: 0 };

      const prices = pizzas.map(p => p.price);
      return {
        min: Math.min(...prices),
        max: Math.max(...prices),
      };
    } catch (error) {
      console.error('Error getting pizza price range:', error);
      return { min: 0, max: 1000 };
    }
  }

  /**
   * Get price range for drinks
   */
  async getDrinkPriceRange(): Promise<{ min: number; max: number }> {
    try {
      const drinks = await this.getDrinks();
      if (drinks.length === 0) return { min: 0, max: 0 };

      const prices = drinks.map(d => d.price);
      return {
        min: Math.min(...prices),
        max: Math.max(...prices),
      };
    } catch (error) {
      console.error('Error getting drink price range:', error);
      return { min: 0, max: 500 };
    }
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.clear();
  }

  /**
   * Build query string from filters
   */
  private buildQueryString(filters?: FilterOptions): string {
    if (!filters) return '';

    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    if (filters.minPrice !== undefined) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice !== undefined) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.sortBy) params.append('sortBy', filters.sortBy);

    const queryString = params.toString();
    return queryString ? `?${queryString}` : '';
  }
}

// Export singleton instance
export const productsService = new ProductsService();

// Export service class for testing
export default ProductsService;
