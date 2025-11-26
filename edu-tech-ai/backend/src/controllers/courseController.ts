import { Request, Response } from "express";
import { z } from "zod";
import { recommendCourses } from "../services/courseRecommendationService";
import pino from "pino";

const logger = pino();

const payloadSchema = z.object({
  career_path: z.string().min(3),
  interests: z.array(z.string()).optional()
});

export const listCourses = (req: Request, res: Response) => {
  const parsed = payloadSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid query" });
  }
  try {
    const response = recommendCourses(parsed.data.career_path, parsed.data.interests ?? []);
    res.json({ courses: response });
  } catch (error) {
    logger.error({ error }, "Course recommendation failed");
    res.status(500).json({ message: "Unable to compute courses" });
  }
};
