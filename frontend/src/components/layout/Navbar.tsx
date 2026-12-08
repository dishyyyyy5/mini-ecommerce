"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectCartCount } from "@/store/slices/cartSlice";
import { toggleMobileMenu, closeMobileMenu } from "@/store/slices/uiSlice";

export function Navbar() {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-neutral-900"
          onClick={() => dispatch(closeMobileMenu())}
        >
          <span className="velora-logo-badge relative flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm ring-1 ring-neutral-900/10 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
            >
              <path d="M4 6l8 12L20 6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
            Velora
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
          >
            Shop
          </Link>
          <Link
            href="/admin"
            className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
          >
            Admin
          </Link>
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            <span>Cart</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
              {cartCount}
            </span>
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/cart"
            className="rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white"
          >
            Cart ({cartCount})
          </Link>
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="rounded-md border border-neutral-200 p-2 text-neutral-700 hover:bg-neutral-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => dispatch(closeMobileMenu())}
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => dispatch(closeMobileMenu())}
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
            >
              Shop
            </Link>
            <Link
              href="/admin"
              onClick={() => dispatch(closeMobileMenu())}
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
