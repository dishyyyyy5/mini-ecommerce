"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Order } from "@/types";
import { useCustomer } from "@/context/CustomerContext";
import { formatDate, formatPrice } from "@/lib/format";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default function CustomerOrdersPage() {
  const router = useRouter();
  const { isLoggedIn, isLoading: authLoading } = useCustomer();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.replace("/login");
    }
  }, [authLoading, isLoggedIn, router]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customer", "orders"],
    queryFn: () => apiRequest<ApiResponse<Order[]>>("/customer/orders"),
    enabled: isLoggedIn,
  });

  if (authLoading || !isLoggedIn) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-sm text-slate-500">
        Loading orders...
      </div>
    );
  }

  const orders = data?.data || [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="animate-fade-in-up flex flex-col justify-between gap-4 rounded-3xl border border-white/80 bg-gradient-to-br from-white via-indigo-50/70 to-sky-100/70 p-6 shadow-md backdrop-blur-md sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Orders
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track your purchases and view order details.
          </p>
        </div>
        <Link
          href="/products"
          className="btn-primary-glow rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-sky-500 hover:to-blue-500 active:scale-95"
        >
          Shop More
        </Link>
      </div>

      {isLoading ? (
        <div className="mt-8 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Failed to load your orders. Please try again.
        </div>
      ) : orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center">
          <p className="text-base font-semibold text-slate-900">
            No orders yet
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Once you place an order, it will appear here.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order, idx) => (
            <Link
              key={order._id}
              href={`/orders/${order._id}`}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="animate-fade-in-up card-3d flex flex-col justify-between gap-4 rounded-2xl border border-white/80 bg-gradient-to-br from-white via-slate-50/95 to-indigo-50/60 p-5 shadow-md backdrop-blur-md transition hover:border-sky-300 hover:shadow-lg sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-xs text-slate-500">
                  Order #{order._id.slice(-6).toUpperCase()}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {order.items.reduce((s, i) => s + i.quantity, 0)}{" "}
                  {order.items.reduce((s, i) => s + i.quantity, 0) === 1
                    ? "item"
                    : "items"}
                </p>
                <p className="text-xs text-slate-500">
                  {formatDate(order.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={order.status} />
                <span className="text-base font-bold text-slate-900">
                  {formatPrice(order.totalAmount)}
                </span>
                <span className="text-xs font-semibold text-sky-600">
                  Details →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
