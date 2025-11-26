import { Request, Response } from "express";
import { z } from "zod";
import { generateReportPDF } from "../services/reportService";

const payloadSchema = z.object({
  profileId: z.string(),
  summary: z.string().min(20)
});

export const createReport = async (req: Request, res: Response) => {
  const parsed = payloadSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid report payload" });
  }
  try {
    await generateReportPDF(parsed.data.profileId, parsed.data.summary);
    res.status(201).json({ status: "uploaded" });
  } catch (error) {
    res.status(500).json({ message: "Unable to generate report" });
  }
};
