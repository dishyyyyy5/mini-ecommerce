"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Order } from "@/types";
import { useCustomer } from "@/context/CustomerContext";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default function CustomerOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { isLoggedIn, isLoading: authLoading } = useCustomer();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.replace("/login");
    }
  }, [authLoading, isLoggedIn, router]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customer", "order", params.id],
    queryFn: () =>
      apiRequest<ApiResponse<Order>>(`/customer/orders/${params.id}`),
    enabled: isLoggedIn && Boolean(params.id),
  });

  if (authLoading || !isLoggedIn) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-slate-500">
        Loading order...
      </div>
    );
  }

  const order = data?.data;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-sky-700"
      >
        ← Back to My Orders
      </Link>

      {isLoading ? (
        <div className="mt-6 h-48 animate-pulse rounded-2xl bg-slate-100" />
      ) : isError || !order ? (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Order not found.
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="animate-fade-in-up flex flex-col justify-between gap-4 rounded-2xl border border-white/80 bg-gradient-to-br from-white via-indigo-50/70 to-sky-100/70 p-6 shadow-md backdrop-blur-md sm:flex-row sm:items-center">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Order #{order._id.slice(-6).toUpperCase()}
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Placed on {formatDate(order.createdAt)}
              </p>
            </div>
            <StatusBadge status={order.status} />
          </div>

          <div
            className="animate-fade-in-up rounded-2xl border border-white/80 bg-gradient-to-br from-white via-slate-50/95 to-indigo-50/60 p-6 shadow-md backdrop-blur-md"
            style={{ animationDelay: "80ms" }}
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Shipping Details
            </h2>
            <p className="mt-2 font-semibold text-slate-900">
              {order.customerName}
            </p>
            <p className="text-sm text-slate-600">{order.customerEmail}</p>
            <p className="mt-2 text-sm text-slate-600">
              {order.shippingAddress}
            </p>
          </div>

          <div
            className="animate-fade-in-up rounded-2xl border border-white/80 bg-gradient-to-br from-white via-slate-50/95 to-indigo-50/60 p-6 shadow-md backdrop-blur-md"
            style={{ animationDelay: "140ms" }}
          >
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Items
            </h2>
            <div className="mt-4 divide-y divide-slate-100">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-bold text-slate-900">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
