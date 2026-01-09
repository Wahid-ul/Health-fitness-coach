// agents/whatsappAgent.ts
import { DailyState } from "../models/DailyState";
import { sendWhatsAppMessage } from "../services/whatsappService";

export async function whatsappAgent(state: DailyState) {
  if (!state.workoutPlan || !state.dietPlan) {
    throw new Error("Missing plan for WhatsApp delivery");
  }

  const msg = `
🏋️ *Today's Fitness Plan*

*Workout*
• ${state.workoutPlan.type}
• Body: ${state.workoutPlan.bodyPart}
• Intensity: ${state.workoutPlan.intensity}
• Volume: ${state.workoutPlan.volume}
• Duration: ${state.workoutPlan.duration} min

🥗 *Diet Focus*
• ${state.dietPlan.focus}
• Meals: ${state.dietPlan.meals.join(", ")}
• Hydration: ${state.dietPlan.hydration}

🫀 *Recovery*
• Recovery State: ${state.readiness?.recoveryState}

Reply with:
DONE ✅
SKIPPED ❌
TOO HARD 🔥
TOO EASY 😴
PAIN ⚠️
`;

  await sendWhatsAppMessage(msg.trim());
}
