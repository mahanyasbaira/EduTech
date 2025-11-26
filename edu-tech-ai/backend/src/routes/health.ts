import { Router } from "express";

export const router = Router();

router.get("/status", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString()
  });
});
