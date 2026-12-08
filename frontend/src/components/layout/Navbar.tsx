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
          className="text-lg font-bold tracking-tight text-neutral-900"
          onClick={() => dispatch(closeMobileMenu())}
        >
          Velora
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
