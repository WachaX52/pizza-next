'use client';

import { create } from 'zustand';

interface ModalStore {
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  isCartOpen: false,
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state: ModalStore) => ({ isCartOpen: !state.isCartOpen })),
}));
