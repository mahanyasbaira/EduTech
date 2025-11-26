import { Request, Response } from "express";

export const getParentDashboard = (_req: Request, res: Response) => {
  res.json({
    notifications: ["Mentor call scheduled", "Career fair on Friday"],
    insights: {
      performance: "Consistent",
      engagement: "High"
    }
  });
};
