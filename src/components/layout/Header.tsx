'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { CartIcon } from '@/components/cart/cart-icon';
import { ProfileDropdown } from '@/components/auth/profile-dropdown';
import { useAuth } from '@/hooks/useAuth';
import { Modal } from '@/components/common/Modal';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegistrationForm } from '@/components/auth/RegistrationForm';
import { CartModal } from '@/components/cart/cart-modal';

const categories = [
  { id: 'pizzas', label: 'Піци', href: '/' },
  { id: 'drinks', label: 'Напої', href: '/drinks' },
];

export default function Header() {
  const pathname = usePathname();
  const { user, loading, mounted } = useAuth();
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="bg-gray-800 border-b border-gray-700 transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Image
                src="/pizza_ic (2).png"
                alt="Pizza"
                width={40}
                height={40}
                priority
              />
              <span className="text-xl font-bold text-white">Pizza</span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={category.href}
                  className={`text-base font-medium transition-colors ${
                    isActive(category.href)
                      ? 'text-[#FF8533]'
                      : 'text-gray-300 hover:text-[#FF8533]'
                  }`}
                >
                  {category.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-4">
              <CartIcon />

              {mounted && !loading && user ? (
                <ProfileDropdown />
              ) : (
                <div className="hidden md:flex items-center gap-3">
                  <button
                    onClick={() => setIsLoginOpen(true)}
                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#FF8533] transition-colors"
                  >
                    Вхід
                  </button>
                  <button
                    onClick={() => setIsRegistrationOpen(true)}
                    className="px-4 py-2 text-sm font-medium text-white bg-[#FF8533] rounded-lg hover:bg-[#FF6B00] transition-colors"
                  >
                    Реєстрація
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Modals */}
      <Modal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        title="Вхід"
      >
        <LoginForm onSuccess={() => setIsLoginOpen(false)} />
      </Modal>

      <Modal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        title="Реєстрація"
      >
        <RegistrationForm onSuccess={() => setIsRegistrationOpen(false)} />
      </Modal>

      <CartModal />
    </>
  );
}
