"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="velora-logo-badge flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-md ring-1 ring-sky-400/30">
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
              <span className="bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
                Velora
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Thoughtful objects for everyday living. Curated electronics,
              organic apparel, and handcrafted home goods.
            </p>
            <div className="flex gap-2 pt-1">
              <a
                href="mailto:support@velora.store"
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-500/50 hover:text-sky-400"
              >
                support@velora.store
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/cart" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/products" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@velora.store"
                  className="inline-block transition hover:translate-x-1 hover:text-sky-400"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@velora.store"
                  className="inline-block transition hover:translate-x-1 hover:text-sky-400"
                >
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/products" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/products" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/products" className="inline-block transition hover:translate-x-1 hover:text-sky-400">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row">
          <p className="font-medium text-slate-300">
            © 2026 Velora. All rights reserved.
          </p>
          <p>Prices in INR (₹) · Free shipping on all orders</p>
        </div>
      </div>
    </footer>
  );
}
