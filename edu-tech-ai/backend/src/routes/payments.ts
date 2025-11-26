import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { startPayment } from "../controllers/paymentController";

export const router = Router();

router.post("/initiate", requireAuth, startPayment);
