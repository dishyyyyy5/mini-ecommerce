"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Category, PaginatedProducts } from "@/types";
import { Filters, FilterValues } from "@/components/products/Filters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleFilterDrawer, closeFilterDrawer } from "@/store/slices/uiSlice";

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const filterDrawerOpen = useAppSelector((state) => state.ui.filterDrawerOpen);

  const values: FilterValues = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    sort: searchParams.get("sort") || "newest",
  };
  const page = Number(searchParams.get("page") || "1");

  const updateUrl = (next: Partial<FilterValues> & { page?: number }) => {
    const params = new URLSearchParams(searchParams.toString());
    const merged = { ...values, ...next };

    Object.entries(merged).forEach(([key, val]) => {
      if (key === "page") return;
      if (val && String(val).trim() !== "" && !(key === "sort" && val === "newest")) {
        params.set(key, String(val));
      } else {
        params.delete(key);
      }
    });

    if (next.page !== undefined) {
      if (next.page > 1) params.set("page", String(next.page));
      else params.delete("page");
    } else {
      params.delete("page");
    }

    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products");
  };

  const resetFilters = () => {
    router.replace("/products");
    dispatch(closeFilterDrawer());
  };

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiRequest<ApiResponse<Category[]>>("/categories"),
  });

  const queryString = new URLSearchParams({
    page: String(page),
    limit: "9",
    ...(values.search ? { search: values.search } : {}),
    ...(values.category ? { category: values.category } : {}),
    ...(values.minPrice ? { minPrice: values.minPrice } : {}),
    ...(values.maxPrice ? { maxPrice: values.maxPrice } : {}),
    ...(values.sort ? { sort: values.sort } : {}),
  }).toString();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", queryString],
    queryFn: () =>
      apiRequest<ApiResponse<PaginatedProducts>>(`/products?${queryString}`),
  });

  const categories = categoriesData?.data || [];
  const products = data?.data?.items || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
            All Products
          </h1>
          {pagination && (
            <p className="mt-1 text-sm text-neutral-500">
              Showing {products.length} of {pagination.total} products
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => dispatch(toggleFilterDrawer())}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <span>Filters</span>
        </button>
      </div>

      {/* Bottom Sheet (All Screen Sizes) */}
      {filterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => dispatch(closeFilterDrawer())}
          />
          <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300" />
            <Filters
              categories={categories}
              values={values}
              onChange={(next) => updateUrl(next)}
              onReset={resetFilters}
            />
            <button
              type="button"
              onClick={() => dispatch(closeFilterDrawer())}
              className="btn-primary-glow mt-4 w-full rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      <div>
        <ProductGrid products={products} isLoading={isLoading} isError={isError} />

          {pagination && pagination.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => updateUrl({ page: page - 1 })}
                className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="px-3 text-sm text-neutral-600">
                Page {page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => updateUrl({ page: page + 1 })}
                className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-neutral-500">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
