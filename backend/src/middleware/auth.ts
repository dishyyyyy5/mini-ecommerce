import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError";

export interface AdminJwtPayload {
  id: string;
  email: string;
  role: "admin";
}

export interface AuthRequest extends Request {
  admin?: AdminJwtPayload;
}

export function requireAdmin(req: AuthRequest, _res: Response, next: NextFunction) {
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
    req.admin = decoded;
    next();
  } catch {
    next(new AppError("Invalid or expired token", 401));
  }
}
