"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", params.slug],
    queryFn: () => apiRequest<ApiResponse<Product>>(`/products/${params.slug}`),
    enabled: Boolean(params.slug),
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
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="text-sm font-medium text-neutral-500 hover:text-neutral-900"
      >
        ← Back to Shop
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            {categoryName && (
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                {categoryName}
              </p>
            )}
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-semibold text-neutral-900">
              {formatPrice(product.price)}
            </p>
            <p className="mt-4 leading-relaxed text-neutral-600">
              {product.description}
            </p>
            <p className="mt-4 text-sm text-neutral-500">
              Availability:{" "}
              <span
                className={
                  product.stock > 0
                    ? "font-medium text-emerald-700"
                    : "font-medium text-red-600"
                }
              >
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {product.stock > 0 && (
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-neutral-700">
                  Quantity
                </label>
                <div className="flex items-center rounded-lg border border-neutral-300">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-sm font-medium hover:bg-neutral-100"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-sm font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    className="px-3 py-1.5 text-sm font-medium hover:bg-neutral-100"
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
              className="w-full rounded-lg bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300"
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
