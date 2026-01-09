// agents/riskAgent.ts
import { DailyState } from "../models/DailyState";
export async function riskAgent(state: DailyState) {
  const flags: string[] = [];

  if (state.readiness?.score && state.readiness.score < 0.4) {
    flags.push("LOW_RECOVERY_SCORE");
  }

  if (flags.length > 0) {
    state.workoutPlan = {
      type: "Rest + Mobility",
      bodyPart: "Full Body",
      intensity: "Low",
      volume: "15 min",
      duration: 15,
    };
  }

  state.safetyFlags = flags;
  return state;
}
