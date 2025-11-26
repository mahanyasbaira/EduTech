import { Router } from "express";
import { createReport } from "../controllers/reportController";
import { requireAuth } from "../middleware/auth";

export const router = Router();

router.post("/", requireAuth, createReport);
