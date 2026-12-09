import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin";
import { Customer } from "../models/Customer";
import { AppError } from "../utils/AppError";

export async function loginAdmin(email: string, password: string) {
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+password");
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

export async function registerCustomer(input: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}) {
  const existing = await Customer.findOne({ email: input.email.toLowerCase() });
  if (existing) {
    throw new AppError("An account with this email already exists", 409);
  }

  const customer = await Customer.create({
    name: input.name,
    email: input.email.toLowerCase(),
    phone: input.phone || "",
    password: input.password,
  });

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError("JWT_SECRET is not configured", 500);
  }

  const token = jwt.sign(
    { id: customer._id.toString(), email: customer.email, role: "customer" },
    secret,
    { expiresIn: "7d" }
  );

  return {
    token,
    customer: {
      id: customer._id.toString(),
      name: customer.name,
      email: customer.email,
      phone: customer.phone || "",
    },
  };
}

export async function loginCustomer(email: string, password: string) {
  const customer = await Customer.findOne({ email: email.toLowerCase() }).select(
    "+password"
  );
  if (!customer) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(password, customer.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError("JWT_SECRET is not configured", 500);
  }

  const token = jwt.sign(
    { id: customer._id.toString(), email: customer.email, role: "customer" },
    secret,
    { expiresIn: "7d" }
  );

  return {
    token,
    customer: {
      id: customer._id.toString(),
      name: customer.name,
      email: customer.email,
      phone: customer.phone || "",
    },
  };
}
