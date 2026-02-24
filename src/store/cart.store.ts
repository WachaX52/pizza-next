'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem } from '@/types/cart.types';
import { AppliedPromotion } from '@/types/promotion.types';
import { calculateCartTotal } from '@/lib/promotions/engine';

interface CartStore {
  items: CartItem[];
  appliedPromotion: AppliedPromotion | null;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  applyPromotion: (promotion: AppliedPromotion) => void;
  removePromotion: () => void;
  getCartWithPromotion: () => ReturnType<typeof calculateCartTotal>;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      appliedPromotion: null,

      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);

          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }

          return {
            items: [...state.items, { ...item, quantity: 1 }],
          };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], appliedPromotion: null });
      },

      getTotalPrice: () => {
        const state = get();
        return state.items.reduce((total, item) => {
          // Price already includes discount
          return total + item.price * item.quantity;
        }, 0);
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      applyPromotion: (promotion) => {
        set({ appliedPromotion: promotion });
      },

      removePromotion: () => {
        set({ appliedPromotion: null });
      },

      getCartWithPromotion: () => {
        const state = get();
        return calculateCartTotal(state.items, state.appliedPromotion);
      },
    }),
    {
      name: 'pizza-cart-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
