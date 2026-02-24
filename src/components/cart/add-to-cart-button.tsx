'use client';

import { useCartStore } from '@/store/cart.store';
import { CartItem } from '@/types/cart.types';

interface AddToCartButtonProps {
  item: Omit<CartItem, 'quantity'>;
  className?: string;
}

export function AddToCartButton({ item, className = '' }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleClick = () => {
    addItem(item);
  };

  return (
    <button
      onClick={handleClick}
      className={`bg-[#FF6B00] hover:bg-[#e56000] text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors ${className}`}
    >
      Додати в кошик
    </button>
  );
}
