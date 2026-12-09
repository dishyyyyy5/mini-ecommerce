"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { clearAdminToken } from "@/lib/api";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/products/new", label: "Add Product" },
  { href: "/admin/orders", label: "Orders" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    clearAdminToken();
    queryClient.clear();
    router.replace("/admin/login");
  };

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between rounded-2xl bg-slate-950 p-5 text-slate-300 shadow-lg md:min-h-[calc(100vh-4rem)] md:w-60">
      <div>
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <span className="velora-logo-badge flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="h-5 w-5"
            >
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" strokeLinejoin="round" />
              <path d="M7.5 9.5L12 15l4.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <p className="text-sm font-bold text-white">Velora</p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-sky-400">
              Admin
            </p>
          </div>
        </div>

        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-sky-600 text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-8 border-t border-slate-800 pt-4">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
