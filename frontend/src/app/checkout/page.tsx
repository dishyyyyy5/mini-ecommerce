"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, Order } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCart, selectCartItems } from "@/store/slices/cartSlice";
import { recordCustomerOrder } from "@/store/slices/customerSlice";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCustomer } from "@/context/CustomerContext";

const checkoutSchema = z.object({
  shippingAddress: z.string().min(5, "Shipping address is required"),
});

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const { user, addresses, isLoggedIn, isLoading: authLoading } = useCustomer();

  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.replace("/login");
    }
  }, [authLoading, isLoggedIn, router]);

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddressId) {
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      setSelectedAddressId(def._id);
      setShippingAddress(
        [def.line1, def.city, def.state, def.postalCode]
          .filter(Boolean)
          .join(", ")
      );
    }
  }, [addresses, selectedAddressId]);

  const mutation = useMutation({
    mutationFn: (payload: {
      customerName: string;
      customerEmail: string;
      shippingAddress: string;
      items: { productId: string; quantity: number }[];
    }) =>
      apiRequest<ApiResponse<Order>>("/orders", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: (res) => {
      dispatch(
        recordCustomerOrder({
          orderId: res.data._id,
          totalAmount: res.data.totalAmount,
          createdAt: res.data.createdAt,
          status: res.data.status,
          itemCount: res.data.items.reduce((s, i) => s + i.quantity, 0),
        })
      );
      dispatch(clearCart());
      router.push(`/order-success?orderId=${res.data._id}`);
    },
    onError: (err: Error) => {
      setFormError(err.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!user) {
      setFormError("Please sign in to place an order.");
      return;
    }

    const parsed = checkoutSchema.safeParse({ shippingAddress });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || "Invalid input");
      return;
    }

    mutation.mutate({
      customerName: user.name,
      customerEmail: user.email,
      shippingAddress: parsed.data.shippingAddress,
      items: items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
    });
  };

  if (authLoading || !isLoggedIn) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-slate-500">
        Loading checkout...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-medium text-white"
        >
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">
        Checkout
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="animate-fade-in-up space-y-5 rounded-2xl border border-white/80 bg-gradient-to-br from-white via-indigo-50/80 to-sky-100/80 p-6 shadow-md backdrop-blur-md lg:col-span-2"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Shipping Address
              </h2>
              <p className="text-xs text-slate-500">
                Ordering as <span className="font-medium text-slate-700">{user?.name}</span> ({user?.email})
              </p>
            </div>
          </div>

          {formError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {formError}
            </div>
          )}

          {/* Saved Addresses */}
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Saved Shipping Address
            </label>
            {addresses.length > 0 ? (
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {addresses.map((addr) => {
                  const full = [addr.line1, addr.city, addr.state, addr.postalCode]
                    .filter(Boolean)
                    .join(", ");
                  const selected = selectedAddressId === addr._id;
                  return (
                    <button
                      key={addr._id}
                      type="button"
                      onClick={() => {
                        setSelectedAddressId(addr._id);
                        setShippingAddress(full);
                      }}
                      className={`rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? "border-sky-500 bg-sky-50/50 ring-2 ring-sky-500/20"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-900">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-700">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{full}</p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-800">
                No saved address found.{" "}
                <Link
                  href="/profile"
                  className="font-semibold underline hover:text-amber-900"
                >
                  Go to Profile to create an address
                </Link>{" "}
                or enter one below.
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Delivery Address
            </label>
            <textarea
              rows={3}
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              required
              placeholder="123 MG Road, Bengaluru, KA 560001"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="btn-primary-glow w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:from-sky-500 hover:to-blue-500 active:scale-[0.99] disabled:opacity-50"
          >
            {mutation.isPending ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div>
          <CartSummary showCheckoutButton={false} />
        </div>
      </div>
    </div>
  );
}
