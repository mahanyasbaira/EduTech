import { Request, Response } from "express";
import { z } from "zod";
import { signToken } from "../utils/jwt";
import { verifyFirebaseToken } from "../services/firebaseAuth";
import { allowedRoles, UserRole } from "../models/roles";
import pino from "pino";

const logger = pino();

const registerSchema = z.object({
  firebaseToken: z.string(),
  role: z.enum(allowedRoles as [UserRole, ...UserRole[]])
});

export const registerUser = async (req: Request, res: Response) => {
  const parseResult = registerSchema.safeParse(req.body);
  if (!parseResult.success) {
    logger.warn({ issues: parseResult.error.issues }, "Validation failed");
    return res.status(400).json({ message: "Invalid payload", errors: parseResult.error.issues });
  }

  const { firebaseToken, role } = parseResult.data;

  try {
    const profile = await verifyFirebaseToken(firebaseToken);
    const payload = {
      userId: profile.userId,
      role
    };
    const token = signToken(payload);
    logger.info({ userId: profile.userId, role }, "User registered or authenticated");
    return res.status(201).json({ token, profile, role });
  } catch (error) {
    logger.error({ error }, "Firebase verification failed");
    return res.status(401).json({ message: "Firebase verification failed" });
  }
};

const loginSchema = z.object({
  firebaseToken: z.string()
});

export const loginUser = async (req: Request, res: Response) => {
  const parseResult = loginSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ message: "Validation error" });
  }

  try {
    const profile = await verifyFirebaseToken(parseResult.data.firebaseToken);
    const token = signToken({ userId: profile.userId, role: "student" });
    return res.json({ token, profile });
  } catch (error) {
    logger.error({ error }, "Firebase login failed");
    return res.status(401).json({ message: "Unable to authenticate" });
  }
};
