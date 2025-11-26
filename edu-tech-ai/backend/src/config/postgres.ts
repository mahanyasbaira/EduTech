import { Pool } from "pg";
import dotenv from "dotenv";
import pino from "pino";

dotenv.config();
const logger = pino({ level: process.env.LOG_LEVEL || "info" });

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  idleTimeoutMillis: 30000,
  max: 20
});

export const connectPostgres = async () => {
  try {
    await pool.connect();
    logger.info("Connected to PostgreSQL");
  } catch (error) {
    logger.error({ error }, "Postgres connection failed");
    throw error;
  }
};

export const getPostgresPool = () => pool;
