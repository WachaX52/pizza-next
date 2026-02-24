'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/cart.store';
import { CartItem } from '@/components/cart/cart-item';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { 
    items, 
    clearCart, 
    getTotalPrice 
  } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="flex items-center justify-center py-24">
      <div className="text-lg text-gray-400">Завантаження...</div>
    </div>;
  }

  if (items.length === 0) {
    return (
      <div className="py-12">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <h1 className="text-4xl font-bold text-white mb-10">Кошик</h1>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <svg className="w-24 h-24 text-gray-400 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-2">Кошик порожній</h2>
            <p className="text-base text-gray-400 mb-6">Додайте піцу, щоб зробити замовлення</p>
            <Link href="/" className="px-6 py-3 bg-[#FF8533] hover:bg-[#FF6B00] text-white font-semibold rounded-lg transition-colors">
              Перейти до меню
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalPrice = getTotalPrice();
  const totalDiscount = items.reduce((sum, item) => {
    if (item.discount && item.discount > 0) {
      const originalPrice = Math.round(item.price / (1 - item.discount / 100));
      return sum + (originalPrice - item.price) * item.quantity;
    }
    return sum;
  }, 0);

  return (
    <div className="py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-white">Кошик</h1>
          <button 
            onClick={clearCart}
            className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-[#FF8533] transition-colors"
          >
            Очистити кошик
          </button>
        </div>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          {/* Discount */}
          {totalDiscount > 0 && (
            <div className="flex items-center justify-between text-lg text-green-400 mb-3">
              <span>Знижка:</span>
              <span>-{totalDiscount} ₴</span>
            </div>
          )}

          {/* Total */}
          <div className="flex items-center justify-between text-2xl font-bold text-white mb-6 pt-4 border-t border-gray-700">
            <span>Разом:</span>
            <span>{totalPrice} ₴</span>
          </div>

          <button className="w-full py-4 bg-[#FF8533] hover:bg-[#FF6B00] text-white font-semibold rounded-lg transition-colors mb-4">
            Оформити замовлення
          </button>
          <Link href="/" className="block text-center text-base text-gray-400 hover:text-[#FF8533] transition-colors">
            Продовжити покупки
          </Link>
        </div>
      </div>
    </div>
  );
}
