import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(2, "Product name is required").max(150),
  slug: z
    .string()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens")
    .optional(),
  description: z.string().min(5, "Description must be at least 5 characters"),
  price: z.coerce.number().min(0, "Price must be >= 0"),
  stock: z.coerce.number().int().min(0, "Stock must be >= 0"),
  images: z.array(z.string().url("Each image must be a valid URL")).default([]),
  category: z.string().min(1, "Category ID is required"),
  isActive: z.boolean().optional().default(true),
});

export const updateProductSchema = createProductSchema.partial();
