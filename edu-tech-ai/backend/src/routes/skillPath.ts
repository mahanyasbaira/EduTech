import { Router } from "express";
import { generateSkillPath } from "../controllers/skillPathController";
import { requireAuth } from "../middleware/auth";

export const router = Router();

router.get("/", requireAuth, generateSkillPath);
