import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getParentDashboard } from "../controllers/parentController";

export const router = Router();

router.get("/", requireAuth, getParentDashboard);
