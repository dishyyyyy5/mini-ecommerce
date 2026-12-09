"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Order, OrderStatus } from "@/types";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate, formatPrice } from "@/lib/format";

const STATUSES: OrderStatus[] = [
  "pending",
  "paid",
  "shipped",
  "delivered",
  "cancelled",
];

export default function AdminOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const qc = useQueryClient();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const queryKey = ["admin", "order", params.id];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => apiRequest<ApiResponse<Order>>(`/orders/${params.id}`),
    enabled: Boolean(params.id),
  });

  const statusMutation = useMutation({
    mutationFn: (status: OrderStatus) =>
      apiRequest<ApiResponse<Order>>(`/orders/${params.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onMutate: async (status) => {
      setErrorMsg(null);
      await qc.cancelQueries({ queryKey });
      const previous = qc.getQueryData<ApiResponse<Order>>(queryKey);
      if (previous) {
        qc.setQueryData<ApiResponse<Order>>(queryKey, {
          ...previous,
          data: { ...previous.data, status },
        });
      }
      return { previous };
    },
    onError: (err: Error, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(queryKey, context.previous);
      }
      setErrorMsg(err.message || "Failed to update order status");
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey });
      qc.invalidateQueries({ queryKey: ["admin", "orders"] });
    },
  });

  const order = data?.data;

  return (
    <AdminGuard>
      <Link
        href="/admin/orders"
        className="text-sm font-medium text-neutral-500 hover:text-neutral-900"
      >
        ← Back to Orders
      </Link>

      {isLoading || !order ? (
        <p className="mt-6 text-sm text-neutral-500">Loading order details...</p>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <div>
              <h1 className="text-xl font-bold text-neutral-900">
                Order #{order._id.slice(-6).toUpperCase()}
              </h1>
              <p className="mt-1 text-xs text-neutral-500">
                Placed on {formatDate(order.createdAt)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={order.status} />
              <select
                value={order.status}
                onChange={(e) =>
                  statusMutation.mutate(e.target.value as OrderStatus)
                }
                className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Customer
            </h2>
            <p className="mt-2 font-medium text-neutral-900">
              {order.customerName}
            </p>
            <p className="text-sm text-neutral-600">{order.customerEmail}</p>
            <p className="mt-2 text-sm text-neutral-600">
              {order.shippingAddress}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Items
            </h2>
            <div className="mt-4 divide-y divide-neutral-200">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-neutral-900">{item.name}</p>
                    <p className="text-xs text-neutral-500">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-neutral-900">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-base font-bold text-neutral-900">
              <span>Total</span>
              <span>{formatPrice(order.totalAmount)}</span>
            </div>
          </div>
        </div>
      )}
    </AdminGuard>
  );
}
