"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Order, PaginatedProducts } from "@/types";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { formatPrice } from "@/lib/format";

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
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <AdminGuard>
      <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
        Dashboard
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        Overview of your store catalog and orders.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            Total Products
          </p>
          <p className="mt-2 text-3xl font-bold text-neutral-900">
            {totalProducts}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            Total Orders
          </p>
          <p className="mt-2 text-3xl font-bold text-neutral-900">
            {orders.length}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            Revenue
          </p>
          <p className="mt-2 text-3xl font-bold text-neutral-900">
            {formatPrice(totalRevenue)}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/admin/products"
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
        >
          Manage Products
        </Link>
        <Link
          href="/admin/orders"
          className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
        >
          Manage Orders
        </Link>
      </div>
    </AdminGuard>
  );
}
