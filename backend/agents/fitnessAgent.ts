// agents/fitnessAgent.ts
import { DailyState } from "../models/DailyState";
export async function fitnessAgent(state: DailyState) {
  if (!state.readiness) throw new Error("Readiness missing");

  const { recoveryState, maxIntensity } = state.readiness;

  let workout;

  if (recoveryState === "poor") {
    workout = {
      type: "Mobility + Walking",
      bodyPart: "Full Body",
      intensity: "Low",
      volume: "20 min",
      duration: 20,
    };
  } else if (recoveryState === "partial") {
    workout = {
      type: "Strength",
      bodyPart: "Upper Body",
      intensity: maxIntensity,
      volume: "3x8",
      duration: 45,
    };
  } else {
    workout = {
      type: "Strength",
      bodyPart: "Lower Body",
      intensity: "High",
      volume: "4x6",
      duration: 60,
    };
  }

  state.workoutPlan = workout;
  return state;
}
