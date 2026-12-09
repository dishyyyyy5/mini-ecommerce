"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, setCustomerToken } from "@/lib/api";
import type { ApiResponse } from "@/types";
import { useCustomer } from "@/context/CustomerContext";

interface CustomerAuthResponse {
  token: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
}

export default function CustomerLoginPage() {
  const router = useRouter();
  const { isLoggedIn, refreshProfile } = useCustomer();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoggedIn) {
      router.replace("/profile");
    }
  }, [isLoggedIn, router]);

  const mutation = useMutation({
    mutationFn: (payload: { email: string; password: string }) =>
      apiRequest<ApiResponse<CustomerAuthResponse>>("/auth/customer/login", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: async (res) => {
      setCustomerToken(res.data.token);
      const profile = await refreshProfile();
      if (profile && profile.addresses && profile.addresses.length > 0) {
        router.replace("/");
      } else {
        router.replace("/profile");
      }
    },
    onError: (err: Error) => {
      setError(err.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    mutation.mutate({ email: email.trim(), password });
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12">
      <div className="animate-fade-in-up w-full max-w-md rounded-2xl border border-sky-300/70 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100/80 p-8 shadow-xl shadow-sky-900/15">
        <div className="flex flex-col items-center text-center">
          <span className="velora-logo-badge flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md ring-1 ring-sky-400/40">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-6 w-6"
            >
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
              <path d="M7.5 9.5L12 15l4.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Sign In to Velora
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Enter your email and password to continue.
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              disabled={mutation.isPending}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                disabled={mutation.isPending}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-14 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-sky-700"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-sky-700 active:scale-[0.99] disabled:opacity-60"
          >
            {mutation.isPending && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            )}
            {mutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-sky-600 hover:text-sky-700">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
