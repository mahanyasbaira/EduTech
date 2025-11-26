import { Request, Response } from "express";
import { z } from "zod";
import { findColleges } from "../services/collegeFinderService";
import pino from "pino";

const logger = pino();

const querySchema = z.object({
  query: z.string().min(3)
});

export const searchColleges = async (req: Request, res: Response) => {
  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ message: "Query is required" });
  }
  try {
    const colleges = await findColleges(parsed.data.query);
    res.json({ colleges });
  } catch (error) {
    logger.error({ error }, "College search failed");
    res.status(502).json({ message: "Unable to reach college finder" });
  }
};
