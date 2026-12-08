import { Request, Response, NextFunction } from "express";
import { loginSchema } from "../validators/auth.validator";
import { loginAdmin } from "../services/auth.service";

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const result = await loginAdmin(email, password);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}
