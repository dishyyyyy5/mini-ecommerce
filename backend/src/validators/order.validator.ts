import { z } from "zod";

export const createOrderSchema = z.object({
  customerName: z.string().min(2, "Customer name is required").max(100),
  customerEmail: z.string().email("Valid email is required"),
  shippingAddress: z.string().min(5, "Shipping address is required").max(300),
  items: z
    .array(
      z.object({
        productId: z.string().min(1, "Product ID is required"),
        quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
      })
    )
    .min(1, "Order must contain at least one item"),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(["pending", "paid", "shipped", "delivered", "cancelled"]),
});
