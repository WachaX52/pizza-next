'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
      <div className="max-w-md w-full card p-8 text-center animate-scale-in">
        <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Дякуємо за замовлення!
        </h1>

        {orderId && (
          <p className="text-gray-700 mb-2">
            Номер замовлення: <span className="font-bold text-[#FF6B35]">#{orderId}</span>
          </p>
        )}

        <p className="text-gray-600 mb-8">
          Ми вже почали готувати ваше замовлення. Очікуйте дзвінок від кур'єра.
        </p>

        <div className="space-y-3">
          <Link
            href="/profile#orders"
            className="block w-full btn-primary"
          >
            Переглянути замовлення
          </Link>
          <Link
            href="/"
            className="block w-full btn-secondary"
          >
            Повернутися на головну
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#FF6B35] border-t-transparent"></div>
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}
