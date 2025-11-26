import Stripe from "stripe";
import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

const stripeKey = process.env.STRIPE_SECRET_KEY;
const razorKey = process.env.RAZORPAY_KEY_ID;
const razorSecret = process.env.RAZORPAY_KEY_SECRET;

if (!stripeKey || !razorKey || !razorSecret) {
  throw new Error("Stripe and Razorpay credentials are required for payments");
}

const stripe = new Stripe(stripeKey, { apiVersion: "2023-08-16" });
const razorpay = new Razorpay({ key_id: razorKey, key_secret: razorSecret });

export const createStripeSession = async (amount: number, currency: string) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency,
          product_data: { name: "Edu-Tech AI subscription" },
          unit_amount: Math.round(amount * 100)
        },
        quantity: 1
      }
    ],
    success_url: "https://example.com/success",
    cancel_url: "https://example.com/cancel"
  });
  return session;
};

export const createRazorpayOrder = async (amount: number, currency: string) => {
  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency,
    receipt: `edu-tech-${Date.now()}`
  });
  return order;
};
