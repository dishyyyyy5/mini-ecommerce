import { Router, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { Customer } from "../models/Customer";
import { Order } from "../models/Order";
import { AuthRequest, requireCustomer } from "../middleware/auth";
import { AppError } from "../utils/AppError";

const router = Router();

const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  phone: z.string().trim().optional().default(""),
});

const addressSchema = z.object({
  label: z.string().trim().optional().default("Home"),
  line1: z.string().trim().min(3, "Street address is required"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().optional().default(""),
  postalCode: z.string().trim().optional().default(""),
  isDefault: z.boolean().optional().default(false),
});

router.get(
  "/profile",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const customer = await Customer.findById(req.customer!.id).lean();
      if (!customer) throw new AppError("Customer not found", 404);
      res.json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  "/profile",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const parsed = updateProfileSchema.parse(req.body);
      const customer = await Customer.findByIdAndUpdate(
        req.customer!.id,
        { name: parsed.name, phone: parsed.phone },
        { new: true }
      ).lean();
      if (!customer) throw new AppError("Customer not found", 404);
      res.json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  "/addresses",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const parsed = addressSchema.parse(req.body);
      const customer = await Customer.findById(req.customer!.id);
      if (!customer) throw new AppError("Customer not found", 404);

      const makeDefault = parsed.isDefault || customer.addresses.length === 0;
      if (makeDefault) {
        customer.addresses.forEach((a) => {
          a.isDefault = false;
        });
      }

      customer.addresses.push({ ...parsed, isDefault: makeDefault });
      await customer.save();
      res.status(201).json({ success: true, data: customer.addresses });
    } catch (err) {
      next(err);
    }
  }
);

router.patch(
  "/addresses/:addressId/default",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const customer = await Customer.findById(req.customer!.id);
      if (!customer) throw new AppError("Customer not found", 404);

      let found = false;
      customer.addresses.forEach((a) => {
        const match = a._id?.toString() === String(req.params.addressId);
        a.isDefault = match;
        if (match) found = true;
      });
      if (!found) throw new AppError("Address not found", 404);

      await customer.save();
      res.json({ success: true, data: customer.addresses });
    } catch (err) {
      next(err);
    }
  }
);

router.delete(
  "/addresses/:addressId",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const customer = await Customer.findById(req.customer!.id);
      if (!customer) throw new AppError("Customer not found", 404);

      customer.addresses = customer.addresses.filter(
        (a) => a._id?.toString() !== String(req.params.addressId)
      );
      if (
        customer.addresses.length > 0 &&
        !customer.addresses.some((a) => a.isDefault)
      ) {
        customer.addresses[0].isDefault = true;
      }

      await customer.save();
      res.json({ success: true, data: customer.addresses });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/orders",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const orders = await Order.find({
        customerEmail: req.customer!.email.toLowerCase(),
      })
        .sort({ createdAt: -1 })
        .lean();
      res.json({ success: true, data: orders });
    } catch (err) {
      next(err);
    }
  }
);

router.get(
  "/orders/:id",
  requireCustomer,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const orderId = String(req.params.id);
      if (!mongoose.Types.ObjectId.isValid(orderId)) {
        throw new AppError("Invalid order ID", 400);
      }
      const order = await Order.findOne({
        _id: orderId,
        customerEmail: req.customer!.email.toLowerCase(),
      }).lean();
      if (!order) {
        throw new AppError("Order not found", 404);
      }
      res.json({ success: true, data: order });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
