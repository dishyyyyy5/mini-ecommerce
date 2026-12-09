"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Category, PaginatedProducts } from "@/types";
import { ProductGrid } from "@/components/products/ProductGrid";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ScrollReveal } from "@/components/home/ScrollReveal";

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
      <div className="animate-fade-in-up">
        <HeroCarousel />
      </div>

      {/* Storefront Trust & Perks Strip */}
      <ScrollReveal delayMs={50}>
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="card-3d flex items-center gap-4 rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur-md">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-lg text-sky-700">
                ⚡
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Fast Delivery</p>
                <p className="text-xs text-slate-500">Free shipping on all orders</p>
              </div>
            </div>
            <div className="card-3d flex items-center gap-4 rounded-2xl border border-white/60 bg-white/85 p-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-md">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-lg text-indigo-700">
                🔄
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Easy Returns</p>
                <p className="text-xs text-slate-500">30-day hassle-free returns</p>
              </div>
            </div>
            <div className="card-3d flex items-center gap-4 rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur-md">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-lg text-teal-700">
                ✨
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Curated Quality</p>
                <p className="text-xs text-slate-500">Handpicked everyday essentials</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Categories */}
      {categories.length > 0 && (
        <ScrollReveal delayMs={100}>
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="group mb-6">
            <h2 className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
              Shop by Category
            </h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-300 group-hover:w-28" />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, idx) => {
              const cardThemes = [
                "from-sky-50 via-blue-50/70 to-white border-sky-200/80 hover:border-sky-400",
                "from-indigo-50 via-sky-50/70 to-white border-indigo-200/80 hover:border-indigo-400",
                "from-teal-50 via-emerald-50/70 to-white border-teal-200/80 hover:border-teal-400",
                "from-amber-50 via-orange-50/70 to-white border-amber-200/80 hover:border-amber-400",
              ];
              const badgeThemes = [
                "bg-sky-600 text-white",
                "bg-indigo-600 text-white",
                "bg-teal-600 text-white",
                "bg-amber-600 text-white",
              ];
              const theme = cardThemes[idx % cardThemes.length];
              const badge = badgeThemes[idx % badgeThemes.length];

              return (
                <Link
                  key={cat._id}
                  href={`/products?category=${cat.slug}`}
                  className={`card-3d group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 shadow-sm transition-all duration-300 hover:shadow-lg ${theme}`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold shadow-sm ${badge}`}
                    >
                      {cat.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm transition-transform duration-200 group-hover:translate-x-1">
                      Explore →
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                    {cat.name}
                  </h3>
                  {cat.description && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
          </section>
        </ScrollReveal>
      )}

      {/* Featured Products */}
      <ScrollReveal delayMs={150}>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="group mb-6 flex items-end justify-between">
          <div>
            <h2 className="bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
              Featured Products
            </h2>
            <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-300 group-hover:w-28" />
          </div>
          <Link
            href="/products"
            className="rounded-full bg-white/85 px-4 py-1.5 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur-sm transition-all duration-200 hover:translate-x-0.5 hover:bg-white hover:shadow-md"
          >
            View all →
          </Link>
        </div>
          <ProductGrid products={products} isLoading={isLoading} isError={isError} />
        </section>
      </ScrollReveal>
    </div>
  );
}
