// agents/feedbackAgent.ts
import { DailyState } from "../models/DailyState";
export async function feedbackAgent(feedback: string, state: DailyState) {
  if (feedback === "too_hard") {
    state.readiness!.score -= 0.1;
  }

  if (feedback === "too_easy") {
    state.readiness!.score += 0.05;
  }

  if (feedback === "pain") {
    state.safetyFlags = [...(state.safetyFlags || []), "USER_REPORTED_PAIN"];
  }

  return state;
}
