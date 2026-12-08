import mongoose from "mongoose";
import { Order, OrderStatus } from "../models/Order";
import { Product } from "../models/Product";
import { AppError } from "../utils/AppError";

export async function createOrder(input: {
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: { productId: string; quantity: number }[];
}) {
  const reservedItems: {
    product: mongoose.Types.ObjectId;
    name: string;
    price: number;
    quantity: number;
  }[] = [];

  try {
    for (const item of input.items) {
      if (!mongoose.Types.ObjectId.isValid(item.productId)) {
        throw new AppError(`Invalid product ID: ${item.productId}`, 400);
      }

      const updated = await Product.findOneAndUpdate(
        {
          _id: item.productId,
          isActive: true,
          stock: { $gte: item.quantity },
        },
        {
          $inc: { stock: -item.quantity },
        },
        { new: true }
      );

      if (!updated) {
        const exists = await Product.findById(item.productId).lean();
        if (!exists || !exists.isActive) {
          throw new AppError("One or more products are unavailable", 400);
        }
        throw new AppError(`Insufficient stock for "${exists.name}"`, 409);
      }

      reservedItems.push({
        product: updated._id as mongoose.Types.ObjectId,
        name: updated.name,
        price: updated.price,
        quantity: item.quantity,
      });
    }

    const totalAmount = reservedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      shippingAddress: input.shippingAddress,
      items: reservedItems,
      totalAmount: Math.round(totalAmount * 100) / 100,
      status: "pending",
    });

    return order;
  } catch (err) {
    // Rollback any already-reserved stock so no partial deductions remain
    for (const reserved of reservedItems) {
      await Product.findByIdAndUpdate(reserved.product, {
        $inc: { stock: reserved.quantity },
      });
    }
    throw err;
  }
}

export async function listOrders(status?: string) {
  const filter: Record<string, unknown> = {};
  if (status && status.trim()) {
    filter.status = status.trim();
  }
  return Order.find(filter).sort({ createdAt: -1 }).lean();
}

export async function getOrderById(id: string) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid order ID", 400);
  }
  const order = await Order.findById(id).lean();
  if (!order) {
    throw new AppError("Order not found", 404);
  }
  return order;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid order ID", 400);
  }
  const order = await Order.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).lean();

  if (!order) {
    throw new AppError("Order not found", 404);
  }
  return order;
}
