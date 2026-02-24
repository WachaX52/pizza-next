'use client';

import { useCartStore } from '@/store/cart.store';
import { CartItem as CartItemType } from '@/types/cart.types';
import Image from 'next/image';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg shadow-sm border border-gray-700">
      <div className="relative w-20 h-20 flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover rounded-md"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-white">{item.name}</h3>
        <p className="text-gray-400">{item.price} ₴</p>
        {item.discount && item.discount > 0 && (
          <span className="text-xs text-green-400">Знижка {item.discount}%</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors"
        >
          −
        </button>
        <span className="w-8 text-center font-semibold text-white">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors"
        >
          +
        </button>
      </div>

      <div className="text-right min-w-[80px]">
        <p className="font-bold text-white">
          {item.price * item.quantity} ₴
        </p>
      </div>

      <button
        onClick={() => removeItem(item.id)}
        className="text-red-400 hover:text-red-300 p-2 transition-colors"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
}
