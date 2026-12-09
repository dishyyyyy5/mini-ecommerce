"use client";

import { useState } from "react";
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

export default function AdminOrdersPage() {
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const queryKey = ["admin", "orders", statusFilter];

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () =>
      apiRequest<ApiResponse<Order[]>>(
        statusFilter ? `/orders?status=${statusFilter}` : "/orders"
      ),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      apiRequest<ApiResponse<Order>>(`/orders/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onMutate: async ({ id, status }) => {
      setErrorMsg(null);
      await qc.cancelQueries({ queryKey });
      const previous = qc.getQueryData<ApiResponse<Order[]>>(queryKey);

      if (previous) {
        qc.setQueryData<ApiResponse<Order[]>>(queryKey, {
          ...previous,
          data: previous.data.map((o) =>
            o._id === id ? { ...o, status } : o
          ),
        });
      }
      return { previous };
    },
    onError: (err: Error, _vars, context) => {
      if (context?.previous) {
        qc.setQueryData(queryKey, context.previous);
      }
      setErrorMsg(err.message || "Failed to update status");
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["admin", "orders"] });
    },
  });

  const orders = data?.data || [];

  return (
    <AdminGuard>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
          Orders
        </h1>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
        </select>
      </div>

      {errorMsg && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="animate-fade-in-up mt-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-neutral-500">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-neutral-500">
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="hover:bg-neutral-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-neutral-900">
                      {order.customerName}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {order.customerEmail}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={order.status} />
                      <select
                        value={order.status}
                        onChange={(e) =>
                          statusMutation.mutate({
                            id: order._id,
                            status: e.target.value as OrderStatus,
                          })
                        }
                        className="rounded border border-neutral-300 bg-white px-2 py-1 text-xs"
                        aria-label="Update order status"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="font-medium text-neutral-700 underline hover:text-neutral-900"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AdminGuard>
  );
}
