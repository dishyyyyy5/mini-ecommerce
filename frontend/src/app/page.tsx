"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Category, PaginatedProducts } from "@/types";
import { ProductGrid } from "@/components/products/ProductGrid";

export default function HomePage() {
  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiRequest<ApiResponse<Category[]>>("/categories"),
  });

  const {
    data: productsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: () =>
      apiRequest<ApiResponse<PaginatedProducts>>("/products?limit=6&sort=newest"),
  });

  const categories = categoriesData?.data || [];
  const products = productsData?.data?.items || [];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-neutral-200 bg-neutral-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Curated Essentials
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Thoughtful objects for everyday living.
            </h1>
            <p className="mt-4 text-base text-neutral-300 sm:text-lg">
              Explore our collection of minimalist electronics, organic apparel,
              and handcrafted home goods.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-200"
              >
                Shop All Products
              </Link>
              <Link
                href="/cart"
                className="rounded-lg border border-neutral-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-900"
              >
                View Cart
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold tracking-tight text-neutral-900">
            Shop by Category
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/products?category=${cat.slug}`}
                className="group rounded-xl border border-neutral-200 bg-neutral-50 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-neutral-900 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-neutral-900">{cat.name}</h3>
                  <span className="text-xs text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-neutral-900">
                    →
                  </span>
                </div>
                {cat.description && (
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-500">
                    {cat.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-neutral-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
          >
            View all →
          </Link>
        </div>
        <ProductGrid products={products} isLoading={isLoading} isError={isError} />
      </section>
    </div>
  );
}
