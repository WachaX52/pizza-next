'use client';

import { useCartStore } from '@/store/cart.store';
import { useModalStore } from '@/store/modal.store';
import { useEffect, useState } from 'react';

export function CartIcon() {
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((state: { getTotalItems: () => number }) => state.getTotalItems());
  const openCart = useModalStore((state: { openCart: () => void }) => state.openCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
        aria-label="Кошик"
      >
        <svg
          className="w-6 h-6 text-[#1a1a1a]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      </button>
    );
  }

  return (
    <button
      onClick={openCart}
      className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors"
      aria-label="Відкрити кошик"
    >
      <svg
        className="w-6 h-6 text-[#1a1a1a]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-[#FF6B00] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </button>
  );
}
