import { Request, Response } from "express";
import { z } from "zod";
import { buildSkillPath } from "../services/skillPathService";

const payloadSchema = z.object({
  career: z.string().min(3),
  level: z.enum(["beginner", "intermediate", "advanced"])
});

export const generateSkillPath = (req: Request, res: Response) => {
  const parsed = payloadSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ message: "Career path and level required" });
  }
  const steps = buildSkillPath(parsed.data.career, parsed.data.level);
  res.json({ path: steps });
};
