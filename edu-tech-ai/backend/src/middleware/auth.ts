import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import pino from "pino";

const logger = pino();

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    logger.warn("Missing authorization header");
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const token = authHeader.split(" ")[1];
    req.user = verifyToken(token);
    next();
  } catch (error) {
    logger.error({ error }, "Invalid JWT token");
    res.status(401).json({ message: "Invalid token" });
  }
};
