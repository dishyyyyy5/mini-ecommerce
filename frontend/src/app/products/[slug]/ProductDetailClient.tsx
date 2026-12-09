"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";

export function ProductDetailClient({ slug }: { slug: string }) {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => apiRequest<ApiResponse<Product>>(`/products/${slug}`),
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-xl bg-neutral-100" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-neutral-100" />
            <div className="h-6 w-1/4 animate-pulse rounded bg-neutral-100" />
            <div className="h-24 w-full animate-pulse rounded bg-neutral-100" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-neutral-900">Product not found</h1>
        <Link
          href="/products"
          className="mt-4 inline-block text-sm font-medium text-neutral-600 underline"
        >
          Back to catalog
        </Link>
      </div>
    );
  }

  const product = data.data;
  const categoryName =
    typeof product.category === "object" && product.category !== null
      ? product.category.name
      : "";
  const imageUrl =
    product.images?.[0] ||
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: imageUrl,
        quantity,
        maxStock: product.stock,
      })
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-sky-700"
      >
        ← Back to Shop
      </Link>

      <div className="animate-fade-in-up mt-6 grid grid-cols-1 gap-8 rounded-3xl border border-white/80 bg-white/95 p-6 shadow-xl shadow-slate-900/10 backdrop-blur-md sm:p-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-sm">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            {categoryName && (
              <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-700">
                {categoryName}
              </span>
            )}
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {product.name}
            </h1>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {formatPrice(product.price)}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              {product.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold">
              <span
                className={`h-2 w-2 rounded-full ${
                  product.stock > 0 ? "bg-emerald-500" : "bg-red-500"
                }`}
              />
              <span
                className={
                  product.stock > 0 ? "text-emerald-700" : "text-red-600"
                }
              >
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-4 border-t border-slate-100 pt-6">
            {product.stock > 0 && (
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold text-slate-700">
                  Quantity
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-sm font-bold text-slate-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="btn-primary-glow w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-sky-500 hover:to-blue-500 active:scale-95 disabled:cursor-not-allowed disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400"
            >
              {product.stock <= 0
                ? "Out of Stock"
                : added
                ? "Added to Cart ✓"
                : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
