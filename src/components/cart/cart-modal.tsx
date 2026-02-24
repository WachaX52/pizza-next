'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useModalStore } from '@/store/modal.store';
import { useCartStore } from '@/store/cart.store';
import Image from 'next/image';

export function CartModal() {
  const [mounted, setMounted] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { isCartOpen, closeCart } = useModalStore();
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isCartOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen, closeCart]);

  const handleCheckout = async () => {
    if (items.length === 0) return;

    setIsCheckingOut(true);

    try {
      // Check if user is authenticated
      const meResponse = await fetch('/api/auth/me', {
        credentials: 'include',
      });

      if (!meResponse.ok) {
        alert('Будь ласка, увійдіть, щоб оформити замовлення');
        closeCart();
        setIsCheckingOut(false);
        return;
      }

      // Create order
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          items: items.map((item) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price,
          })),
          total: getTotalPrice(),
        }),
      });

      if (!orderResponse.ok) {
        throw new Error('Failed to create order');
      }

      const result = await orderResponse.json();

      if (result.success) {
        alert(`Замовлення #${result.orderId} успішно оформлено!`);
        clearCart();
        closeCart();
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Помилка при оформленні замовлення');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (!mounted || !isCartOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={closeCart}
    >
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70" />

      <div
        className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Кошик</h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Закрыть корзину"
          >
            <svg
              className="w-6 h-6 text-gray-900 dark:text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50 dark:bg-gray-700">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-20 h-20 mx-auto text-gray-300 dark:text-gray-500 mb-4"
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
              <p className="text-gray-500 dark:text-gray-400 text-lg">Кошик порожній</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item: { id: number; image: string; name: string; price: number; quantity: number }) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 bg-white dark:bg-gray-600 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-500"
                >
                  <div className="relative w-16 h-16 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">{item.price} ₴</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 dark:bg-gray-500 hover:bg-gray-200 dark:hover:bg-gray-400 rounded-lg border border-gray-200 dark:border-gray-400 transition-colors text-gray-700 dark:text-white"
                      aria-label="Зменшити кількість"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-gray-100 dark:bg-gray-500 hover:bg-gray-200 dark:hover:bg-gray-400 rounded-lg border border-gray-200 dark:border-gray-400 transition-colors text-gray-700 dark:text-white"
                      aria-label="Збільшити кількість"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[70px]">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {item.price * item.quantity} ₴
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 p-2 transition-colors"
                    aria-label="Видалити товар"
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
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-800 space-y-4">
            <div className="flex items-center justify-between text-xl font-bold">
              <span className="text-gray-900 dark:text-white">Разом:</span>
              <span className="text-[#FF6B35] dark:text-[#FF8533]">{getTotalPrice()} ₴</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? 'Оформлення...' : 'Оформити замовлення'}
            </button>
            <button
              onClick={clearCart}
              disabled={isCheckingOut}
              className="w-full text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white disabled:text-gray-400 dark:disabled:text-gray-600 font-medium transition-colors"
            >
              Очистити кошик
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
