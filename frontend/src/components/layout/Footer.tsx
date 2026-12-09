"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="velora-logo-badge flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm ring-1 ring-sky-400/30">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  className="h-5 w-5"
                >
                  <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
                  <path d="M7.5 9.5L12 15l4.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
                Velora
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Thoughtful objects for everyday living. Curated electronics,
              organic apparel, and handcrafted home goods.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="transition hover:text-sky-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-sky-400">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/cart" className="transition hover:text-sky-400">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="transition hover:text-sky-400">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/products" className="transition hover:text-sky-400">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@velora.store"
                  className="transition hover:text-sky-400"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@velora.store"
                  className="transition hover:text-sky-400"
                >
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/products" className="transition hover:text-sky-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-sky-400">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-sky-400">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p className="font-medium text-slate-300">
            © 2026 Velora. All rights reserved.
          </p>
          <p>Prices in INR (₹) · Free shipping on all orders</p>
        </div>
      </div>
    </footer>
  );
}
