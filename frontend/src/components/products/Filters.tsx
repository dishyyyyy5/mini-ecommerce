"use client";

import type { Category } from "@/types";

export interface FilterValues {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  sort: string;
}

export function Filters({
  categories,
  values,
  onChange,
  onReset,
}: {
  categories: Category[];
  values: FilterValues;
  onChange: (next: Partial<FilterValues>) => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-5 rounded-xl border border-neutral-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
          Filters
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-neutral-500 hover:text-neutral-900"
        >
          Reset
        </button>
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-600">Search</label>
        <input
          type="text"
          value={values.search}
          onChange={(e) => onChange({ search: e.target.value })}
          placeholder="Search products..."
          className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-600">Category</label>
        <select
          value={values.category}
          onChange={(e) => onChange({ category: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-600">Price Range</label>
        <div className="mt-1.5 flex items-center gap-2">
          <input
            type="number"
            min="0"
            value={values.minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value })}
            placeholder="Min"
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
          />
          <span className="text-neutral-400">-</span>
          <input
            type="number"
            min="0"
            value={values.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            placeholder="Max"
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-neutral-600">Sort By</label>
        <select
          value={values.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="name_asc">Name: A to Z</option>
        </select>
      </div>
    </div>
  );
}
