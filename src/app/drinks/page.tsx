'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useCartStore } from '@/store/cart.store';

interface Drink {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  volume: string;
  category: string;
}

export default function DrinksPage() {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    fetchDrinks();
  }, []);

  const fetchDrinks = async () => {
    try {
      const response = await fetch('/api/drinks');
      if (response.ok) {
        const data = await response.json();
        setDrinks(data);
      }
    } catch (error) {
      console.error('Failed to fetch drinks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (drink: Drink) => {
    addItem({
      id: drink.id,
      name: drink.name,
      price: drink.price,
      image: drink.image,
      type: 'drink',
    });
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
        <h1 className="text-4xl font-bold text-[#1a1a1a] dark:text-white mb-10">Напої</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {drinks.map((drink) => (
            <div key={drink.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200 h-full flex flex-col">
              <div className="relative w-full aspect-4/3 bg-gray-50 dark:bg-gray-700">
                <Image 
                  src={drink.image} 
                  alt={drink.name} 
                  fill 
                  className="object-cover"
                />
              </div>

              <div className="p-6 flex flex-col grow">
                <h3 className="text-lg font-bold text-[#1a1a1a] dark:text-white mb-1">{drink.name}</h3>
                <p className="text-xs text-[#FF6B00] dark:text-[#FF8533] font-medium mb-2">{drink.volume}</p>
                <p className="text-sm text-[#666666] dark:text-gray-400 mb-4 grow">{drink.description}</p>

                <div className="flex items-center justify-between gap-4 mt-auto">
                  <span className="text-xl font-bold text-[#1a1a1a] dark:text-white">{drink.price} ₴</span>
                  <button 
                    onClick={() => handleAddToCart(drink)}
                    className="bg-[#FF6B00] hover:bg-[#e56000] dark:bg-[#FF8533] dark:hover:bg-[#FF6B00] text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors"
                  >
                    Додати в кошик
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
