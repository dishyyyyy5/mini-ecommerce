"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-16">
      <div className="animate-fade-in-up w-full max-w-lg rounded-3xl border border-white/80 bg-white/95 p-8 text-center shadow-xl shadow-slate-900/10 backdrop-blur-md sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-3xl text-white shadow-lg shadow-emerald-500/30">
          ✓
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">
          Order Confirmed
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Thank you for your purchase! Your order has been received and stock
          has been reserved.
        </p>

        {orderId && (
          <div className="mt-5 rounded-xl border-2 border-slate-700 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-700">
            Order ID: <span className="font-bold text-slate-900">{orderId}</span>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {orderId && (
            <Link
              href={`/orders/${orderId}`}
              className="btn-primary-glow rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:from-sky-500 hover:to-blue-500 active:scale-95"
            >
              View Order Details
            </Link>
          )}
          <Link
            href="/products"
            className="btn-primary-glow rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:from-sky-500 hover:to-blue-500 active:scale-95"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-20 text-center text-sm text-slate-600">
          Loading confirmation...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
