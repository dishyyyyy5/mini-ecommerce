import { Request, Response, NextFunction } from "express";
import {
  customerRegisterSchema,
  loginSchema,
} from "../validators/auth.validator";
import {
  loginAdmin,
  loginCustomer,
  registerCustomer,
} from "../services/auth.service";

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const result = await loginAdmin(email, password);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function customerRegister(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsed = customerRegisterSchema.parse(req.body);
    const result = await registerCustomer(parsed);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

export async function customerLogin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const result = await loginCustomer(email, password);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}
