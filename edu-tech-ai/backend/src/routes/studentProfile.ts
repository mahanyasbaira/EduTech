import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getProfile, upsertProfile } from "../controllers/studentProfileController";

export const router = Router();

router.post("/", requireAuth, upsertProfile);
router.get("/me", requireAuth, getProfile);
