"use client";

import { useState } from "react";
import { Search, Heart, ShoppingCart, User, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function Header() {
  const { cart } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Calculate Total Items in Cart
  const totalCartItems = cart.reduce((total, item) => total + item.qty, 0);

  // Example Login State
  const isLoggedIn = false;

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 md:h-20 flex items-center justify-between gap-3 md:gap-6">
          
          {/* MOBILE MENU BUTTON & LOGO */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 md:hidden text-gray-700 hover:text-emerald-600 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/header/header.png"
                alt="Logo"
                width={140}
                height={60}
                className="w-28 md:w-44 object-contain cursor-pointer"
              />
            </Link>
          </div>

          {/* DESKTOP SEARCH BAR */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full h-11 bg-gray-50 rounded-md pl-5 pr-12 outline-none shadow-sm text-sm focus:ring-1 focus:ring-emerald-500"
            />
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          {/* RIGHT ACTION ICONS */}
          <div className="flex items-center gap-3 md:gap-5">
            
            {/* LOGIN / REGISTER / PROFILE (DESKTOP) */}
            {isLoggedIn ? (
              <Link
                href="/profile"
                className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-emerald-600 transition"
              >
                <User size={18} />
                <span className="hidden lg:inline">My Profile</span>
              </Link>
            ) : (
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
                <Link href="/login" className="hover:text-emerald-600 transition font-medium">
                  Login
                </Link>
                <span>|</span>
                <Link href="/register" className="hover:text-emerald-600 transition font-medium">
                  Register
                </Link>
              </div>
            )}

            {/* WISHLIST ICON */}
            <div className="relative cursor-pointer p-1">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-gray-700 hover:text-emerald-600 transition" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex justify-center items-center font-bold">
                0
              </span>
            </div>

            {/* DYNAMIC CART ICON */}
            <Link href="/checkout" className="relative cursor-pointer p-1">
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-gray-700 hover:text-emerald-600 transition" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] w-4 h-4 rounded-full flex justify-center items-center font-bold animate-pulse">
                  {totalCartItems}
                </span>
              )}
            </Link>

          </div>
        </div>

        {/* MOBILE SEARCH BAR (Visible only on mobile screens) */}
        <div className="pb-3 md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full h-10 bg-gray-50 rounded-md pl-4 pr-10 outline-none border border-gray-200 text-sm focus:ring-1 focus:ring-emerald-500"
            />
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>

      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 shadow-lg">
          {!isLoggedIn && (
            <div className="flex items-center gap-4 pb-3 border-b border-gray-100 text-sm font-medium text-gray-700">
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-emerald-600"
              >
                Login
              </Link>
              <span>/</span>
              <Link
                href="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-emerald-600"
              >
                Register
              </Link>
            </div>
          )}
          {isLoggedIn && (
            <Link
              href="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-emerald-600 pb-3 border-b border-gray-100"
            >
              <User size={18} />
              <span>My Profile</span>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}