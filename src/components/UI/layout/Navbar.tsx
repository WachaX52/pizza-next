"use client";

import { layoutConfig } from "@/config/layout.config";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
} from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LoginModal from "../modals/login.modal";
import RegistrationModal from "../modals/registration.modal";
import { CartIcon } from "@/components/cart/cart-icon";
import { CartModal } from "@/components/cart/cart-modal";
import { ProfileDropdown } from "@/components/auth/profile-dropdown";
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";

export const Logo = () => (
  <Image
    src="/pizza_ic (2).png"
    alt="Pizza"
    width={32}
    height={32}
    priority
  />
);

export default function Header() {
  const pathname = usePathname();
  const { user, loading, mounted } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Піци" },
    { href: "/drinks", label: "Напої" },
    { href: "/promotions", label: "Акції" },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Logo />
            <span className="text-2xl font-bold gradient-text">
              Pizza
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-base font-medium transition-colors ${
                    isActive 
                      ? 'text-[#FF6B35]' 
                      : 'text-gray-700 hover:text-[#FF6B35]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#F7931E] rounded-full" />
                  )}
                </Link>
              );
            })}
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
                  className="text-gray-700 hover:text-[#FF6B35] font-medium transition-colors"
                >
                  Вхід
                </button>
                <button
                  onClick={() => setIsRegistrationOpen(true)}
                  className="btn-primary"
                >
                  Реєстрація
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
      <CartModal />
    </header>
  );
}
