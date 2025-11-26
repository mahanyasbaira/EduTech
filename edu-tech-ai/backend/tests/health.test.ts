import request from "supertest";
import express from "express";
import { router as healthRouter } from "../src/routes/health";

describe("GET /api/health/status", () => {
  it("returns status ok", async () => {
    const app = express();
    app.use("/api/health", healthRouter);
    const response = await request(app).get("/api/health/status");
    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
  });
});
