'use client';

import { create } from 'zustand';

interface AiStore {
  isAiOpen: boolean;
  openAi: () => void;
  closeAi: () => void;
  toggleAi: () => void;
}

export const useAiStore = create<AiStore>((set) => ({
  isAiOpen: false,
  openAi: () => set({ isAiOpen: true }),
  closeAi: () => set({ isAiOpen: false }),
  toggleAi: () => set((state: AiStore) => ({ isAiOpen: !state.isAiOpen })),
}));
