"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const [justAdded, setJustAdded] = useState(false);

  const categoryName =
    typeof product.category === "object" && product.category !== null
      ? product.category.name
      : "";
  const imageUrl =
    product.images?.[0] ||
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock <= 0) return;
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: imageUrl,
        quantity: 1,
        maxStock: product.stock,
      })
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div className="card-3d group flex flex-col overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br from-white via-slate-50/90 to-slate-100/80 shadow-md transition-all duration-300 hover:border-white hover:shadow-xl hover:shadow-slate-900/15">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-slate-100"
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {categoryName && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-800 shadow-sm backdrop-blur-md">
            {categoryName}
          </span>
        )}

        {product.stock <= 0 ? (
          <span className="absolute right-3 top-3 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Out of stock
          </span>
        ) : product.stock <= 5 ? (
          <span className="absolute right-3 top-3 rounded-full bg-amber-500/95 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-sm">
            Only {product.stock} left
          </span>
        ) : null}

        <span className="pointer-events-none absolute bottom-3 right-3 translate-y-2 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900 opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View Details →
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="line-clamp-1 text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-sky-700">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Price
            </p>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {formatPrice(product.price)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className="btn-primary-glow rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:from-sky-500 hover:to-blue-500 active:scale-95 disabled:cursor-not-allowed disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:shadow-none"
          >
            {product.stock <= 0
              ? "Sold Out"
              : justAdded
              ? "Added ✓"
              : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
