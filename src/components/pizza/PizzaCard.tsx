'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AddToCartButton } from '@/components/cart/add-to-cart-button';
import { FALLBACK_PIZZA_IMAGE } from '@/lib/utils/images';

interface PizzaCardProps {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  discount?: number;
  badge?: 'new' | 'updated' | 'bonus';
}

export function PizzaCard({ id, name, description, price, image, discount = 0 }: PizzaCardProps) {
  const [imgSrc, setImgSrc] = useState(image || FALLBACK_PIZZA_IMAGE);
  const [isLoading, setIsLoading] = useState(true);

  const discountedPrice = discount > 0 ? Math.round(price * (1 - discount / 100)) : price;
  const hasDiscount = discount > 0;

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col border border-gray-700">
      {/* Image */}
      <div className="relative w-full aspect-4/3 bg-gray-700 flex items-center justify-center p-4">
        {hasDiscount && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg z-10">
            -{discount}%
          </div>
        )}
        <Image
          src={imgSrc}
          alt={name}
          fill
          className={`object-contain transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setImgSrc(FALLBACK_PIZZA_IMAGE);
            setIsLoading(false);
          }}
        />
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-[#FF8533] border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col grow">
        <h3 className="text-lg font-bold text-white mb-2">{name}</h3>
        <p className="text-sm text-gray-400 mb-4 grow">{description}</p>

        <div className="flex items-center justify-between gap-4 mt-auto">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through">{price} ₴</span>
            )}
            <span className="text-xl font-bold text-white">{discountedPrice} ₴</span>
          </div>

          <AddToCartButton
            item={{
              id,
              name,
              price: discountedPrice,
              image: imgSrc,
              type: 'pizza',
              discount,
            }}
          />
        </div>
      </div>
    </div>
  );
}
