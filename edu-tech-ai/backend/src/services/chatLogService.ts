import { ChatLog } from "../models/chatLog";

export const persistChatMessage = async (payload: {
  sessionId: string;
  userId: string;
  message: string;
  source: "user" | "ai";
  metadata?: Record<string, unknown>;
}) => {
  const log = new ChatLog(payload);
  await log.save();
  return log;
};
