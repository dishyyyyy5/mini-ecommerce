import mongoose from "mongoose";
import { Product } from "../models/Product";
import { Category } from "../models/Category";
import { AppError } from "../utils/AppError";

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  includeInactive?: boolean;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function listProducts(params: ProductQueryParams) {
  const page = Math.max(1, Number(params.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(params.limit) || 12));
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};
  if (!params.includeInactive) {
    filter.isActive = true;
  }

  if (params.search && params.search.trim()) {
    const regex = new RegExp(params.search.trim(), "i");
    filter.$or = [{ name: regex }, { description: regex }];
  }

  if (params.category && params.category.trim()) {
    if (mongoose.Types.ObjectId.isValid(params.category)) {
      filter.category = params.category;
    } else {
      const cat = await Category.findOne({ slug: params.category.toLowerCase() }).lean();
      if (cat) {
        filter.category = cat._id;
      } else {
        return {
          items: [],
          pagination: { page, limit, total: 0, totalPages: 0 },
        };
      }
    }
  }

  if (params.minPrice !== undefined || params.maxPrice !== undefined) {
    const priceFilter: Record<string, number> = {};
    if (params.minPrice !== undefined && !Number.isNaN(Number(params.minPrice))) {
      priceFilter.$gte = Number(params.minPrice);
    }
    if (params.maxPrice !== undefined && !Number.isNaN(Number(params.maxPrice))) {
      priceFilter.$lte = Number(params.maxPrice);
    }
    if (Object.keys(priceFilter).length > 0) {
      filter.price = priceFilter;
    }
  }

  let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
  switch (params.sort) {
    case "price_asc":
      sortOption = { price: 1 };
      break;
    case "price_desc":
      sortOption = { price: -1 };
      break;
    case "name_asc":
      sortOption = { name: 1 };
      break;
    case "newest":
    default:
      sortOption = { createdAt: -1 };
      break;
  }

  const [items, total] = await Promise.all([
    Product.find(filter)
      .populate("category", "name slug")
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getProductBySlugOrId(slugOrId: string) {
  const query = mongoose.Types.ObjectId.isValid(slugOrId)
    ? { _id: slugOrId }
    : { slug: slugOrId.toLowerCase() };

  const product = await Product.findOne(query).populate("category", "name slug").lean();
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  return product;
}

export async function createProduct(data: {
  name: string;
  slug?: string;
  description: string;
  price: number;
  stock: number;
  images: string[];
  category: string;
  isActive?: boolean;
}) {
  const slug = data.slug ? slugify(data.slug) : slugify(data.name);
  const existing = await Product.findOne({ slug });
  if (existing) {
    throw new AppError("A product with this slug already exists", 409);
  }

  const product = await Product.create({
    ...data,
    slug,
  });

  return product.populate("category", "name slug");
}

export async function updateProduct(
  id: string,
  data: Partial<{
    name: string;
    slug: string;
    description: string;
    price: number;
    stock: number;
    images: string[];
    category: string;
    isActive: boolean;
  }>
) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid product ID", 400);
  }

  const updateData = { ...data };
  if (updateData.slug) {
    updateData.slug = slugify(updateData.slug);
  }

  const product = await Product.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).populate("category", "name slug");

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return product;
}

export async function deleteProduct(id: string) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid product ID", 400);
  }
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  return product;
}
