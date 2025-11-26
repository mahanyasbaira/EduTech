import { Router } from "express";
import { aiClient } from "../utils/aiClient";

export const router = Router();

// Simple health check
router.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "backend",
    timestamp: new Date().toISOString()
  });
});

// Detailed health check with dependencies
router.get("/status", async (_req, res) => {
  const health = {
    status: "ok",
    service: "backend",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    dependencies: {
      aiEngine: aiClient.getHealthStatus() ? "healthy" : "unhealthy",
      // Add more dependency checks here if needed
    }
  };

  const isHealthy = health.dependencies.aiEngine === "healthy";
  const statusCode = isHealthy ? 200 : 503;

  res.status(statusCode).json(health);
});
