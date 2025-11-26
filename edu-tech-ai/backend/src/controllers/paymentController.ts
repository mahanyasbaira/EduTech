import { Request, Response } from "express";
import { createStripeSession, createRazorpayOrder } from "../services/paymentService";
import { z } from "zod";

const payloadSchema = z.object({
  provider: z.enum(["stripe", "razorpay"]),
  amount: z.number().positive(),
  currency: z.string().length(3)
});

export const startPayment = async (req: Request, res: Response) => {
  const parsed = payloadSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid payment payload" });
  }
  const { provider, amount, currency } = parsed.data;
  try {
    if (provider === "stripe") {
      const session = await createStripeSession(amount, currency);
      return res.json({ provider, session });
    }
    const order = await createRazorpayOrder(amount, currency);
    return res.json({ provider, order });
  } catch (error) {
    return res.status(500).json({ message: "Payment init failed" });
  }
};
