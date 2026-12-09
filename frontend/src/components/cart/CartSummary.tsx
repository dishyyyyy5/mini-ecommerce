"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useAppSelector } from "@/store/hooks";
import { selectCartCount, selectCartSubtotal } from "@/store/slices/cartSlice";

export function CartSummary({ showCheckoutButton = true }: { showCheckoutButton?: boolean }) {
  const count = useAppSelector(selectCartCount);
  const subtotal = useAppSelector(selectCartSubtotal);

  return (
    <div className="rounded-2xl border border-white/80 bg-gradient-to-br from-white via-indigo-50/80 to-sky-100/80 p-6 shadow-md backdrop-blur-md">
      <h2 className="text-lg font-semibold text-neutral-900">Order Summary</h2>
      <div className="mt-4 space-y-3 border-b border-neutral-200 pb-4 text-sm">
        <div className="flex justify-between text-neutral-600">
          <span>Items ({count})</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-neutral-600">
          <span>Shipping</span>
          <span>Free</span>
        </div>
      </div>
      <div className="mt-4 flex justify-between text-base font-semibold text-neutral-900">
        <span>Total</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      {showCheckoutButton && (
        <Link
          href="/checkout"
          className="btn-primary-glow mt-6 block w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md transition hover:from-sky-500 hover:to-blue-500 active:scale-[0.99]"
        >
          Proceed to Checkout
        </Link>
      )}
    </div>
  );
}
