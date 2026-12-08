import { Router, Response } from "express";
import { login } from "../controllers/auth.controller";
import { requireAdmin, AuthRequest } from "../middleware/auth";

const router = Router();

router.post("/login", login);
router.get("/me", requireAdmin, (req: AuthRequest, res: Response) => {
  res.json({ success: true, data: { admin: req.admin } });
});

export default router;
