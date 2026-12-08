"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useAppSelector } from "@/store/hooks";
import { selectCartCount, selectCartSubtotal } from "@/store/slices/cartSlice";

export function CartSummary({ showCheckoutButton = true }: { showCheckoutButton?: boolean }) {
  const count = useAppSelector(selectCartCount);
  const subtotal = useAppSelector(selectCartSubtotal);

  return (
    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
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
          className="mt-6 block w-full rounded-lg bg-neutral-900 px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Proceed to Checkout
        </Link>
      )}
    </div>
  );
}
