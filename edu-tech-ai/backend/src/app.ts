import express, { Request, Response, NextFunction } from "express";
import { createServer } from "http";
import { Server, Socket } from "socket.io";
import process from "process";
import cors from "cors";
import pino from "pino";
import dotenv from "dotenv";
import { connectPostgres } from "./config/postgres";
import { connectMongo } from "./config/mongo";
import { router as authRouter } from "./routes/auth";
import { router as healthRouter } from "./routes/health";
import { router as studentProfileRouter } from "./routes/studentProfile";
import { router as collegeFinderRouter } from "./routes/collegeFinder";
import { router as courseRouter } from "./routes/course";
import { router as skillPathRouter } from "./routes/skillPath";
import { router as reportRouter } from "./routes/report";
import { router as parentDashboardRouter } from "./routes/parentDashboard";
import { router as adminDashboardRouter } from "./routes/adminDashboard";
import { router as paymentsRouter } from "./routes/payments";
import { router as chatLogsRouter } from "./routes/chatLogs";

// Load environment variables once at startup
dotenv.config();

const logger = pino({ level: process.env.LOG_LEVEL || "info" });
const app = express();
const port = Number(process.env.PORT || 4000);
const httpServer = createServer(app);
const io = new Server(httpServer, { path: "/ws", cors: { origin: "*" } });

// Global middleware
app.use(cors());
app.use(express.json());
app.use((req: Request, _res: Response, next: NextFunction) => {
  logger.info({ path: req.path, method: req.method }, "incoming request");
  next();
});

// Routes
app.get("/health", (_req, res) => {
  res.json({ 
    status: "ok", 
    service: "backend",
    timestamp: new Date().toISOString() 
  });
});
app.use("/api/health", healthRouter);
app.use("/api/auth", authRouter);
app.use("/api/student", studentProfileRouter);
app.use("/api/college", collegeFinderRouter);
app.use("/api/courses", courseRouter);
app.use("/api/skill-path", skillPathRouter);
app.use("/api/reports", reportRouter);
app.use("/api/parent", parentDashboardRouter);
app.use("/api/admin", adminDashboardRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/chat-logs", chatLogsRouter);

io.on("connection", (socket: Socket) => {
  logger.info({ socket_id: socket.id }, "Socket connected");
  socket.on("message", (payload: Record<string, unknown>) => {
    logger.info({ payload }, "Received socket message");
    socket.emit("message", { reply: "Your chat request has been queued" });
  });
});

const startServer = async () => {
  try {
    await connectPostgres();
    await connectMongo();
    httpServer.listen(port, () => {
      logger.info(`Server running on port ${port}`);
    });
  } catch (error) {
    logger.error({ error }, "Failed to start server");
    process.exit(1);
  }
};

startServer();
