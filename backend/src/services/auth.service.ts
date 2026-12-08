import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin";
import { AppError } from "../utils/AppError";

export async function loginAdmin(email: string, password: string) {
  const admin = await Admin.findOne({ email: email.toLowerCase() });
  if (!admin) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError("JWT_SECRET is not configured", 500);
  }

  const token = jwt.sign(
    { id: admin._id.toString(), email: admin.email, role: "admin" },
    secret,
    { expiresIn: "7d" }
  );

  return {
    token,
    admin: {
      id: admin._id.toString(),
      email: admin.email,
      name: admin.name,
    },
  };
}
