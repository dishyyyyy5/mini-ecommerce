"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Order, OrderStatus, PaginatedProducts } from "@/types";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate, formatPrice } from "@/lib/format";

const STATUS_META: { key: OrderStatus; label: string; color: string }[] = [
  { key: "pending", label: "Pending", color: "bg-amber-500" },
  { key: "paid", label: "Paid", color: "bg-sky-500" },
  { key: "shipped", label: "Shipped", color: "bg-indigo-500" },
  { key: "delivered", label: "Delivered", color: "bg-emerald-500" },
  { key: "cancelled", label: "Cancelled", color: "bg-red-500" },
];

export default function AdminDashboardPage() {
  const { data: productsData } = useQuery({
    queryKey: ["admin", "products", "summary"],
    queryFn: () =>
      apiRequest<ApiResponse<PaginatedProducts>>(
        "/products?limit=1&includeInactive=true"
      ),
  });

  const { data: ordersData } = useQuery({
    queryKey: ["admin", "orders"],
    queryFn: () => apiRequest<ApiResponse<Order[]>>("/orders"),
  });

  const totalProducts = productsData?.data?.pagination?.total ?? 0;
  const orders = ordersData?.data || [];
  const activeOrders = orders.filter((o) => o.status !== "cancelled");
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgOrderValue =
    activeOrders.length > 0 ? totalRevenue / activeOrders.length : 0;

  const recentOrders = orders.slice(0, 7);
  const maxOrderAmount = Math.max(
    1,
    ...recentOrders.map((o) => o.totalAmount)
  );

  return (
    <AdminGuard>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Overview of your store catalog, orders, and revenue.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/products/new"
            className="btn-primary-glow rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            + Add Product
          </Link>
          <Link
            href="/admin/orders"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            View All Orders
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
            Total Products
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {totalProducts}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Total Orders
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {orders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
            Revenue
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {formatPrice(totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
            Avg Order Value
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {formatPrice(avgOrderValue)}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Orders by Status */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Orders by Status
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Distribution across {orders.length} total orders
          </p>
          <div className="mt-5 space-y-3.5">
            {STATUS_META.map((s) => {
              const count = orders.filter((o) => o.status === s.key).length;
              const pct = orders.length > 0 ? (count / orders.length) * 100 : 0;
              return (
                <div key={s.key}>
                  <div className="flex justify-between text-xs font-medium text-slate-700">
                    <span>{s.label}</span>
                    <span>
                      {count} ({Math.round(pct)}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${s.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Order Amounts Bar Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Recent Order Values
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Latest {recentOrders.length} orders
          </p>
          {recentOrders.length === 0 ? (
            <div className="flex h-44 items-center justify-center text-sm text-slate-400">
              No orders yet
            </div>
          ) : (
            <div className="mt-6 flex h-44 items-end gap-3">
              {recentOrders
                .slice()
                .reverse()
                .map((order) => {
                  const heightPct = Math.max(
                    8,
                    (order.totalAmount / maxOrderAmount) * 100
                  );
                  return (
                    <Link
                      key={order._id}
                      href={`/admin/orders/${order._id}`}
                      className="group flex flex-1 flex-col items-center gap-1.5"
                      title={`${order.customerName}: ${formatPrice(
                        order.totalAmount
                      )}`}
                    >
                      <span className="text-[10px] font-semibold text-slate-500 opacity-0 transition group-hover:opacity-100">
                        {formatPrice(order.totalAmount)}
                      </span>
                      <div
                        className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-sky-600 to-sky-400 transition-all duration-300 group-hover:from-sky-500 group-hover:to-blue-400"
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="font-mono text-[10px] text-slate-400">
                        #{order._id.slice(-4)}
                      </span>
                    </Link>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-sky-600 hover:text-sky-700"
          >
            View all →
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No orders placed yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {recentOrders.slice(0, 5).map((order) => (
              <Link
                key={order._id}
                href={`/admin/orders/${order._id}`}
                className="flex items-center justify-between py-3 text-sm transition hover:bg-slate-50"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={order.status} />
                  <span className="font-bold text-slate-900">
                    {formatPrice(order.totalAmount)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
