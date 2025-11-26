import mongoose from "mongoose";
import dotenv from "dotenv";
import pino from "pino";

dotenv.config();
const logger = pino({ level: process.env.LOG_LEVEL || "info" });

export const connectMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL ?? "");
    logger.info("Connected to MongoDB");
  } catch (error) {
    logger.error({ error }, "MongoDB connection failed");
    throw error;
  }
};
