"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { selectCartItems } from "@/store/slices/cartSlice";
import { CartItemRow } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";

export default function CartPage() {
  const items = useAppSelector(selectCartItems);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="animate-fade-in-up flex flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-gradient-to-br from-white via-indigo-50/70 to-sky-100/70 p-6 shadow-md backdrop-blur-md sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review your items and proceed to checkout.
          </p>
        </div>
        <Link
          href="/products"
          className="btn-primary-glow rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-sky-500 hover:to-blue-500 active:scale-95"
        >
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-12 text-center">
          <p className="text-base font-medium text-neutral-900">
            Your cart is empty
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            Add some items from our catalog to get started.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="animate-fade-in-up rounded-2xl border border-white/80 bg-gradient-to-br from-white via-indigo-50/80 to-sky-100/80 px-6 py-2 shadow-md backdrop-blur-md lg:col-span-2">
            {items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </div>
          <div className="animate-fade-in-up">
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  );
}
