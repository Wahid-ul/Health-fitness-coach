// routes/whatsappWebhook.ts
import { Request, Response } from "express";

export async function whatsappWebhook(req: Request, res: Response) {
  const incomingMsg = req.body.Body?.trim().toUpperCase();

  const feedbackMap: Record<string, string> = {
    "DONE": "completed",
    "SKIPPED": "skipped",
    "TOO HARD": "too_hard",
    "TOO EASY": "too_easy",
    "PAIN": "pain"
  };

  const feedback = feedbackMap[incomingMsg] || "unknown";

  // Store feedback
  await saveFeedback({
    date: new Date(),
    feedback,
    rawMessage: incomingMsg,
  });

  res.send("<Response></Response>");
}
