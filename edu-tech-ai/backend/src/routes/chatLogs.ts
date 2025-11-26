import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { ChatLog } from "../models/chatLog";

export const router = Router();

router.get("/", requireAuth, async (req, res) => {
  const logs = await ChatLog.find({ userId: req.user?.userId }).limit(50).lean();
  res.json({ logs });
});
