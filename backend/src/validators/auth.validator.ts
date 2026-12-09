import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export const customerRegisterSchema = z.object({
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Valid email is required"),
  phone: z.string().trim().optional().default(""),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
