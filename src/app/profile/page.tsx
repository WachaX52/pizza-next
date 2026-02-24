'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

interface Order {
  id: number;
  total: number;
  status: string;
  created_at: string;
  items: Array<{
    pizza_name: string;
    quantity: number;
    price: number;
  }>;
}

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setOrdersLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center py-24">
      <div className="text-lg text-[#666666] dark:text-gray-400">Завантаження...</div>
    </div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="py-12">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 mb-8 transition-colors">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-[#FF6B00] dark:bg-[#FF8533] flex items-center justify-center text-white text-3xl font-bold">
              {user.email[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[#1a1a1a] dark:text-white mb-2">Профіль</h1>
              <p className="text-base text-[#666666] dark:text-gray-400 mb-1">{user.email}</p>
              <p className="text-sm text-[#666666] dark:text-gray-400">
                Зареєстровано: {new Date(user.created_at).toLocaleDateString('uk-UA', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        <div id="orders">
          <h2 className="text-2xl font-bold text-[#1a1a1a] dark:text-white mb-6">Історія замовлень</h2>

          {ordersLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="text-lg text-[#666666] dark:text-gray-400">Завантаження замовлень...</div>
            </div>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-gray-50 dark:bg-gray-800 rounded-xl transition-colors">
              <svg className="w-16 h-16 text-[#666666] dark:text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-lg font-semibold text-[#1a1a1a] dark:text-white mb-2">Ще немає замовлень</p>
              <p className="text-base text-[#666666] dark:text-gray-400">Замовте свою першу піцу!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden transition-colors">
                  <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-[#1a1a1a] dark:text-white">Замовлення #{order.id}</p>
                        <p className="text-sm text-[#666666] dark:text-gray-400">
                          {new Date(order.created_at).toLocaleDateString('uk-UA', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-[#1a1a1a] dark:text-white">{order.total} ₴</p>
                        <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 text-sm font-medium rounded-full">
                          {order.status || 'Виконано'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 dark:bg-gray-900/50">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between py-2">
                        <span className="text-base text-[#1a1a1a] dark:text-white">{item.pizza_name} × {item.quantity}</span>
                        <span className="text-base font-semibold text-[#1a1a1a] dark:text-white">{item.price * item.quantity} ₴</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
