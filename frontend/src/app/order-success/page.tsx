"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
        ✓
      </div>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-neutral-900">
        Order Confirmed
      </h1>
      <p className="mt-3 text-sm text-neutral-600">
        Thank you for your purchase! Your order has been received and stock has
        been reserved.
      </p>
      {orderId && (
        <p className="mt-3 rounded-lg bg-neutral-100 px-4 py-2 font-mono text-xs text-neutral-700">
          Order ID: {orderId}
        </p>
      )}
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/products"
          className="rounded-lg bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-neutral-300 px-6 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-20 text-center text-sm text-neutral-500">
          Loading confirmation...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
