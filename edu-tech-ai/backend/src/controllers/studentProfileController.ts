import { Response } from "express";
import { z } from "zod";
import { createStudentProfile, fetchStudentProfile } from "../services/studentProfileService";
import { UserRole } from "../models/roles";
import pino from "pino";
import { AuthRequest } from "../middleware/auth";

const logger = pino();

const upsertSchema = z.object({
  name: z.string().min(1),
  grade: z.number().int().min(8).max(12),
  interests: z.array(z.string().min(3)),
  role: z.enum(["student", "parent", "mentor", "admin"] as [UserRole, ...UserRole[]])
});

export const upsertProfile = async (req: AuthRequest, res: Response) => {
  const payload = upsertSchema.safeParse(req.body);
  if (!payload.success) {
    logger.warn({ issues: payload.error.issues }, "Profile validation failed");
    return res.status(400).json({ message: "Invalid payload", errors: payload.error.issues });
  }
  try {
    const stored = await createStudentProfile({
      userId: req.user?.userId ?? payload.data.name,
      ...payload.data
    });
    res.status(201).json(stored);
  } catch (error) {
    logger.error({ error }, "Could not upsert profile");
    res.status(500).json({ message: "Unable to persist profile" });
  }
};

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const profile = await fetchStudentProfile(req.user?.userId ?? "");
    if (!profile) {
      return res.status(404).json({ message: "Profile missing" });
    }
    res.json(profile);
  } catch (error) {
    logger.error({ error }, "Failed to fetch profile");
    res.status(500).json({ message: "Unable to fetch profile" });
  }
};
