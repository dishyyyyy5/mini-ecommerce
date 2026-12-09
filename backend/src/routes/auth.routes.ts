import { Router, Response } from "express";
import {
  customerLogin,
  customerRegister,
  login,
} from "../controllers/auth.controller";
import { requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

router.post("/login", login);
router.post("/customer/register", customerRegister);
router.post("/customer/login", customerLogin);
router.get("/me", requireAdmin, (req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { admin: req.admin } });
});

export default router;
