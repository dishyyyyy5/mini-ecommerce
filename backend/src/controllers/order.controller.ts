import { Request, Response, NextFunction } from "express";
import { createOrderSchema, updateOrderStatusSchema } from "../validators/order.validator";
import * as orderService from "../services/order.service";

export async function createOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = createOrderSchema.parse(req.body);
    const order = await orderService.createOrder(parsed);
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
}

export async function getOrders(req: Request, res: Response, next: NextFunction) {
  try {
    const status = req.query.status as string | undefined;
    const orders = await orderService.listOrders(status);
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
}

export async function getOrder(req: Request, res: Response, next: NextFunction) {
  try {
    const order = await orderService.getOrderById(String(req.params.id));
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = updateOrderStatusSchema.parse(req.body);
    const order = await orderService.updateOrderStatus(String(req.params.id), status);
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
}
