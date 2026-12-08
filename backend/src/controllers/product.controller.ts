import { Request, Response, NextFunction } from "express";
import { createProductSchema, updateProductSchema } from "../validators/product.validator";
import * as productService from "../services/product.service";

export async function getProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await productService.listProducts({
      page: req.query.page ? Number(req.query.page) : undefined,
      limit: req.query.limit ? Number(req.query.limit) : undefined,
      search: req.query.search as string | undefined,
      category: req.query.category as string | undefined,
      minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
      sort: req.query.sort as string | undefined,
      includeInactive: req.query.includeInactive === "true",
    });
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await productService.getProductBySlugOrId(String(req.params.slug));
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createProductSchema.parse(req.body);
    const product = await productService.createProduct(parsed);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = updateProductSchema.parse(req.body);
    const product = await productService.updateProduct(String(req.params.id), parsed);
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  try {
    await productService.deleteProduct(String(req.params.id));
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
}
