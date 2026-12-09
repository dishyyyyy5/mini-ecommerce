import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError";
import { Admin } from "../models/Admin";
import { Customer } from "../models/Customer";

export interface AdminJwtPayload {
  id: string;
  email: string;
  role: "admin";
}

export interface CustomerJwtPayload {
  id: string;
  email: string;
  role: "customer";
}

export interface AuthRequest extends Request {
  admin?: AdminJwtPayload;
  customer?: CustomerJwtPayload;
}

export async function requireAdmin(req: AuthRequest, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401));
  }

  const token = authHeader.slice(7);
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next(new AppError("JWT_SECRET is not configured", 500));
  }

  try {
    const decoded = jwt.verify(token, secret) as AdminJwtPayload;
    if (decoded.role !== "admin") {
      return next(new AppError("Forbidden: admin access required", 403));
    }
    const exists = await Admin.exists({ _id: decoded.id });
    if (!exists) {
      return next(new AppError("Admin account no longer exists", 401));
    }
    req.admin = decoded;
    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
}

export async function requireCustomer(
  req: AuthRequest,
  _res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401));
  }

  const token = authHeader.slice(7);
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next(new AppError("JWT_SECRET is not configured", 500));
  }

  try {
    const decoded = jwt.verify(token, secret) as CustomerJwtPayload;
    if (decoded.role !== "customer") {
      return next(new AppError("Forbidden: customer access required", 403));
    }
    const exists = await Customer.exists({ _id: decoded.id });
    if (!exists) {
      return next(new AppError("Customer account no longer exists", 401));
    }
    req.customer = decoded;
    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
}
