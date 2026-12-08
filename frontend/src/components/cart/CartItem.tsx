"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import {
  CartItem as CartItemType,
  removeFromCart,
  updateQuantity,
} from "@/store/slices/cartSlice";

export function CartItemRow({ item }: { item: CartItemType }) {
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col gap-4 border-b border-neutral-200 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <Link
          href={`/products/${item.slug}`}
          className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-neutral-100"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        </Link>
        <div>
          <Link
            href={`/products/${item.slug}`}
            className="text-base font-semibold text-neutral-900 hover:underline"
          >
            {item.name}
          </Link>
          <p className="mt-1 text-sm text-neutral-500">
            {formatPrice(item.price)} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 sm:justify-end">
        <div className="flex items-center rounded-lg border border-neutral-300">
          <button
            type="button"
            onClick={() =>
              dispatch(
                updateQuantity({
                  productId: item.productId,
                  quantity: item.quantity - 1,
                })
              )
            }
            className="px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="px-3 py-1.5 text-sm font-medium text-neutral-900">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() =>
              dispatch(
                updateQuantity({
                  productId: item.productId,
                  quantity: item.quantity + 1,
                })
              )
            }
            disabled={item.quantity >= item.maxStock}
            className="px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <span className="w-24 text-right text-base font-semibold text-neutral-900">
          {formatPrice(item.price * item.quantity)}
        </span>

        <button
          type="button"
          onClick={() => dispatch(removeFromCart(item.productId))}
          className="text-xs font-medium text-red-600 hover:text-red-800"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
