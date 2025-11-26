import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getAdminSummary } from "../controllers/adminController";

export const router = Router();

router.get("/", requireAuth, getAdminSummary);
