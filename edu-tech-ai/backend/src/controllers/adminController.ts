import { Request, Response } from "express";

export const getAdminSummary = (_req: Request, res: Response) => {
  res.json({
    metrics: {
      activeStudents: 1200,
      mentors: 85,
      payments: 103000
    },
    alerts: ["API latency spike", "New AI model update pending"]
  });
};
