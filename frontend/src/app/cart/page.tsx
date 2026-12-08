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
      <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
        Shopping Cart
      </h1>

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
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </div>
          <div>
            <CartSummary />
          </div>
        </div>
      )}
    </div>
  );
}
