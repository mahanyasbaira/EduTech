import mongoose from "mongoose";

const ChatLogSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  userId: { type: String, required: true },
  message: { type: String, required: true },
  source: { type: String, enum: ["user", "ai"], default: "user" },
  metadata: { type: Object, default: {} }
}, { timestamps: true });

export const ChatLog = mongoose.model("ChatLog", ChatLogSchema);
