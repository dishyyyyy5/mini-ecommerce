import { Router } from "express";
import { createOrder, getOrders, getOrder, updateStatus } from "../controllers/order.controller";
import { requireAdmin } from "../middleware/auth";

const router = Router();

router.post("/", createOrder);
router.get("/", requireAdmin, getOrders);
router.get("/:id", requireAdmin, getOrder);
router.patch("/:id/status", requireAdmin, updateStatus);

export default router;
