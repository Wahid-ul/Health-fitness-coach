// agents/recoveryAgent.ts
import { DailyState } from "../models/DailyState";
export async function recoveryAgent(state: DailyState) {
  const { sleepHours, hrv, restingHR } = state.wearableData;

  let score = 0.5;

  if (sleepHours >= 7) score += 0.2;
  if (hrv >= 50) score += 0.2;
  if (restingHR <= 60) score += 0.1;

  let recoveryState: "poor" | "partial" | "good" = "partial";
  let maxIntensity: "low" | "moderate" | "high" = "moderate";

  if (score < 0.5) {
    recoveryState = "poor";
    maxIntensity = "low";
  } else if (score > 0.75) {
    recoveryState = "good";
    maxIntensity = "high";
  }

  state.readiness = {
    score,
    recoveryState,
    maxIntensity,
  };

  return state;
}
