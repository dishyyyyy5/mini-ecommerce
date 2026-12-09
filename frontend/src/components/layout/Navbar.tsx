"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectCartCount } from "@/store/slices/cartSlice";
import { selectCustomer } from "@/store/slices/customerSlice";
import { toggleMobileMenu, closeMobileMenu } from "@/store/slices/uiSlice";

export function Navbar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const customer = useAppSelector(selectCustomer);
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const navLinkClass = (href: string) => {
    const active = pathname === href;
    return `rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
      active
        ? "bg-slate-900 text-white shadow-sm"
        : "border border-slate-200/90 bg-white/90 text-slate-800 shadow-xs hover:border-sky-400 hover:bg-white hover:text-sky-700"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 shadow-sm shadow-sky-900/5 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-xl font-bold tracking-tight text-slate-900"
          onClick={() => dispatch(closeMobileMenu())}
        >
          <span className="velora-logo-badge relative flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md ring-1 ring-sky-400/40">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
            >
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
              <path d="M7.5 9.5L12 15l4.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="bg-gradient-to-r from-slate-900 via-sky-700 to-blue-700 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent transition-all duration-300 group-hover:tracking-normal">
            Velora
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link href="/products" className={navLinkClass("/products")}>
            Shop
          </Link>
          {customer.isLoggedIn ? (
            <>
              <Link href="/orders" className={navLinkClass("/orders")}>
                Orders
              </Link>
              <Link href="/profile" className={navLinkClass("/profile")}>
                Profile
              </Link>
              <Link
                href="/cart"
                className="btn-primary-glow ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-500 active:scale-95"
              >
                <span>Cart</span>
                <span
                  className={`rounded-full bg-white/25 px-2 py-0.5 text-xs font-bold ${
                    cartCount > 0 ? "animate-pulse" : ""
                  }`}
                >
                  {cartCount}
                </span>
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="btn-primary-glow ml-2 rounded-full bg-gradient-to-r from-sky-600 to-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-500 active:scale-95"
            >
              Login
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          {customer.isLoggedIn ? (
            <Link
              href="/cart"
              className="rounded-full bg-gradient-to-r from-sky-600 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
            >
              Cart ({cartCount})
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-gradient-to-r from-sky-600 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
            >
              Login
            </Link>
          )}
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="rounded-xl border border-slate-200 bg-white/80 p-2 text-slate-700 transition hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="animate-fade-in-up border-t border-slate-200/70 bg-white/95 px-4 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => dispatch(closeMobileMenu())}
              className={navLinkClass("/")}
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => dispatch(closeMobileMenu())}
              className={navLinkClass("/products")}
            >
              Shop
            </Link>
            {customer.isLoggedIn ? (
              <>
                <Link
                  href="/orders"
                  onClick={() => dispatch(closeMobileMenu())}
                  className={navLinkClass("/orders")}
                >
                  Orders
                </Link>
                <Link
                  href="/profile"
                  onClick={() => dispatch(closeMobileMenu())}
                  className={navLinkClass("/profile")}
                >
                  Profile
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => dispatch(closeMobileMenu())}
                className={navLinkClass("/login")}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
