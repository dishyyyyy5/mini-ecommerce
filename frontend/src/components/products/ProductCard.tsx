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
    <div className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.stock <= 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-neutral-900/80 px-2.5 py-1 text-xs font-medium text-white">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {categoryName && (
            <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
              {categoryName}
            </p>
          )}
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1 text-base font-semibold text-neutral-900 group-hover:underline">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-semibold text-neutral-900">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className="rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-all duration-150 hover:bg-neutral-800 active:scale-95 disabled:cursor-not-allowed disabled:bg-neutral-300"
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
