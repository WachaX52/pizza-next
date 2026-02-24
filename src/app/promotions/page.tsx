'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Promotion } from '@/types/promotion.types';
import { useCartStore } from '@/store/cart.store';
import { validatePromotion, applyPromotion } from '@/lib/promotions/engine';

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const { items, appliedPromotion, applyPromotion: applyToCart, removePromotion } = useCartStore();

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      const response = await fetch('/api/promotions');
      if (response.ok) {
        const data = await response.json();
        setPromotions(data);
      }
    } catch (error) {
      console.error('Failed to fetch promotions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleActivatePromotion = (promotion: Promotion) => {
    const applied = applyPromotion(promotion, items);
    if (applied) {
      applyToCart(applied);
    }
  };

  const handleDeactivatePromotion = () => {
    removePromotion();
  };

  const getPromotionStatus = (promotion: Promotion) => {
    // Check if this promotion is currently applied
    if (appliedPromotion?.promotion.id === promotion.id) {
      return { type: 'active' as const, message: 'Активна' };
    }

    // Check if another promotion is active
    if (appliedPromotion && appliedPromotion.promotion.id !== promotion.id) {
      return { type: 'blocked' as const, message: 'Інша акція активна' };
    }

    // Validate if can be applied
    const validation = validatePromotion(promotion, items);
    
    if (validation.valid) {
      return { type: 'available' as const, message: 'Активувати' };
    }

    return { 
      type: 'unavailable' as const, 
      message: 'Недоступно',
      reason: validation.reason 
    };
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-lg text-[#666666] dark:text-gray-400">Завантаження...</div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-[#1a1a1a] dark:text-white mb-3">Акції</h1>
          {appliedPromotion && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-lg text-sm font-medium">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Активна акція: {appliedPromotion.promotion.title}
            </div>
          )}
        </div>

        {promotions.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-[#666666] dark:text-gray-400">Наразі немає активних акцій</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.map((promo) => {
              const status = getPromotionStatus(promo);
              
              return (
                <div key={promo.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                  <div className="relative w-full aspect-video bg-gray-50 dark:bg-gray-700">
                    <Image 
                      src={promo.image} 
                      alt={promo.title} 
                      fill 
                      className="object-cover"
                    />
                    {promo.discount_percent > 0 && (
                      <div className="absolute top-4 right-4 bg-[#FF6B00] dark:bg-[#FF8533] text-white text-lg font-bold px-4 py-2 rounded-lg">
                        -{promo.discount_percent}%
                      </div>
                    )}
                    {promo.discount_amount > 0 && (
                      <div className="absolute top-4 right-4 bg-[#FF6B00] dark:bg-[#FF8533] text-white text-lg font-bold px-4 py-2 rounded-lg">
                        -{promo.discount_amount}₴
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-[#1a1a1a] dark:text-white mb-3">{promo.title}</h2>
                    <p className="text-base text-[#666666] dark:text-gray-400 mb-4">{promo.description}</p>

                    {/* Status and reason */}
                    {status.type === 'unavailable' && status.reason && (
                      <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                        <p className="text-sm text-amber-800 dark:text-amber-300">
                          <span className="font-semibold">Умова:</span> {status.reason}
                        </p>
                      </div>
                    )}

                    {/* Action button */}
                    <div className="flex gap-3">
                      {status.type === 'active' ? (
                        <button
                          onClick={handleDeactivatePromotion}
                          className="flex-1 py-3 px-6 bg-green-500 dark:bg-green-600 text-white font-semibold rounded-lg hover:bg-green-600 dark:hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {status.message}
                        </button>
                      ) : status.type === 'available' ? (
                        <button
                          onClick={() => handleActivatePromotion(promo)}
                          className="flex-1 py-3 px-6 bg-[#FF6B00] dark:bg-[#FF8533] text-white font-semibold rounded-lg hover:bg-[#e56000] dark:hover:bg-[#FF6B00] transition-colors"
                        >
                          {status.message}
                        </button>
                      ) : (
                        <button
                          disabled
                          className="flex-1 py-3 px-6 bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 font-semibold rounded-lg cursor-not-allowed"
                        >
                          {status.message}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
