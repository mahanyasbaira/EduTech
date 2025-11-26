import { Router } from "express";
import { listCourses } from "../controllers/courseController";
import { requireAuth } from "../middleware/auth";

export const router = Router();

router.get("/", requireAuth, listCourses);
