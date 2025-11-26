import { Router } from "express";
import { searchColleges } from "../controllers/collegeController";
import { requireAuth } from "../middleware/auth";

export const router = Router();

router.get("/", requireAuth, searchColleges);
