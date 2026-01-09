// services/whatsappService.ts
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
);

export async function sendWhatsAppMessage(message: string) {
  return client.messages.create({
    from: process.env.TWILIO_WHATSAPP_NUMBER,
    to: process.env.USER_WHATSAPP_NUMBER,
    body: message,
  });
}
