import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
        <p>© 2026 Velora. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/products" className="hover:text-neutral-900">
            Catalog
          </Link>
          <Link href="/cart" className="hover:text-neutral-900">
            Cart
          </Link>
          <Link href="/admin" className="hover:text-neutral-900">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
