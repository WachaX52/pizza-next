/**
 * API Service - Centralized API calls
 */

import { API_ROUTES } from '@/constants';
import { Promotion } from '@/types/promotion.types';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new ApiError(
        error.message || 'API request failed',
        response.status,
        error
      );
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('Network error', 0, error);
  }
}

export const apiService = {
  // Pizzas
  async getPizzas() {
    return fetchApi<Array<{
      id: number;
      name: string;
      title: string;
      description: string;
      price: number;
      category: string;
      image: string;
    }>>(API_ROUTES.PIZZAS);
  },

  // Drinks
  async getDrinks() {
    return fetchApi<Array<{
      id: number;
      name: string;
      description: string;
      price: number;
      image: string;
      volume: string;
      category: string;
    }>>(API_ROUTES.DRINKS);
  },

  // Promotions
  async getPromotions() {
    return fetchApi<Promotion[]>(API_ROUTES.PROMOTIONS);
  },

  // AI
  async sendAiMessage(message: string, cart: unknown[]) {
    return fetchApi<{ response: { action: string; text: string; itemId?: number; type?: string } }>(
      API_ROUTES.AI,
      {
        method: 'POST',
        body: JSON.stringify({ message, cart }),
      }
    );
  },

  // Auth
  async login(email: string, password: string) {
    return fetchApi<{ user: { id: number; email: string; created_at: string } }>(
      API_ROUTES.AUTH.LOGIN,
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );
  },

  async register(email: string, password: string) {
    return fetchApi<{ user: { id: number; email: string; created_at: string } }>(
      API_ROUTES.AUTH.REGISTER,
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    );
  },

  async logout() {
    return fetchApi<{ message: string }>(API_ROUTES.AUTH.LOGOUT, {
      method: 'POST',
    });
  },

  async getMe() {
    return fetchApi<{ user: { id: number; email: string; created_at: string } | null }>(
      API_ROUTES.AUTH.ME
    );
  },
};
