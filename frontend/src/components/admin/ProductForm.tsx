"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import type { Category, Product } from "@/types";

const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  price: z.coerce.number().min(0, "Price must be >= 0"),
  stock: z.coerce.number().int().min(0, "Stock must be >= 0"),
  category: z.string().min(1, "Category is required"),
  imageUrl: z.string().url("Must be a valid image URL").or(z.literal("")),
  isActive: z.boolean(),
});

export interface ProductFormValues {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  isActive: boolean;
}

export function ProductForm({
  initialData,
  categories,
  onSubmit,
  isSubmitting,
  submitLabel,
  serverError,
}: {
  initialData?: Product;
  categories: Category[];
  onSubmit: (values: ProductFormValues) => void;
  isSubmitting: boolean;
  submitLabel: string;
  serverError?: string | null;
}) {
  const initialCategory =
    initialData && typeof initialData.category === "object"
      ? initialData.category._id
      : (initialData?.category as string) || categories[0]?._id || "";

  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [price, setPrice] = useState(
    initialData ? String(initialData.price) : ""
  );
  const [stock, setStock] = useState(
    initialData ? String(initialData.stock) : "0"
  );
  const [category, setCategory] = useState(initialCategory);
  const [imageUrl, setImageUrl] = useState(initialData?.images?.[0] || "");
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!category && categories.length > 0) {
      setCategory(categories[0]._id);
    }
  }, [category, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = productSchema.safeParse({
      name,
      description,
      price,
      stock,
      category,
      imageUrl,
      isActive,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Invalid form input");
      return;
    }

    onSubmit({
      name: parsed.data.name,
      description: parsed.data.description,
      price: parsed.data.price,
      stock: parsed.data.stock,
      category: parsed.data.category,
      images: parsed.data.imageUrl ? [parsed.data.imageUrl] : [],
      isActive: parsed.data.isActive,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
    >
      {(error || serverError) && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error || serverError}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Product Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Description
        </label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Price (₹)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Stock
          </label>
          <input
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
            className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700">
          Image URL
        </label>
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://images.unsplash.com/..."
          className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2 text-sm focus:border-neutral-900 focus:outline-none"
        />
        {imageUrl && (
          <div className="mt-3 h-32 w-32 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
            <img
              src={imageUrl}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          id="isActive"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 rounded border-neutral-300"
        />
        <label htmlFor="isActive" className="text-sm font-medium text-neutral-700">
          Active (visible in storefront)
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary-glow rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-sky-500 hover:to-blue-500 active:scale-95 disabled:opacity-50"
      >
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
