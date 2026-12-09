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
    <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
          Filters
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-sky-600 transition hover:text-sky-800"
        >
          Reset all
        </button>
      </div>

      <div>
        <label
          htmlFor="filter-search"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Search
        </label>
        <input
          id="filter-search"
          type="text"
          value={values.search}
          onChange={(e) => onChange({ search: e.target.value })}
          placeholder="Search products..."
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
        />
      </div>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Category
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChange({ category: "" })}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              values.category === ""
                ? "bg-sky-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              type="button"
              onClick={() => onChange({ category: cat.slug })}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                values.category === cat.slug
                  ? "bg-sky-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Price Range (₹)
        </span>
        <div className="mt-2 flex items-center gap-2">
          <input
            type="number"
            min="0"
            value={values.minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value })}
            placeholder="Min"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
          <span className="text-slate-400">—</span>
          <input
            type="number"
            min="0"
            value={values.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            placeholder="Max"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="filter-sort"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Sort By
        </label>
        <select
          id="filter-sort"
          value={values.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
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
