'use client';

import { useEffect, useState } from 'react';
import { PizzaCard } from '@/components/pizza/PizzaCard';

interface Pizza {
  id: number;
  name: string;
  title: string;
  description: string;
  price: number;
  cost: number;
  image: string;
  category: string;
  discount?: number;
}

export default function Home() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/pizzas')
      .then(res => res.json())
      .then(data => {
        setPizzas(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-lg text-gray-400">Завантаження...</div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <h1 className="text-4xl font-bold text-white mb-10">Піци</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pizzas.map((pizza) => (
            <PizzaCard
              key={pizza.id}
              id={pizza.id}
              name={pizza.name}
              description={pizza.description}
              price={pizza.price}
              image={pizza.image}
              discount={pizza.discount}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
