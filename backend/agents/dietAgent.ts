// agents/dietAgent.ts
import { DailyState } from "../models/DailyState";
export async function dietAgent(state: DailyState) {
  if (!state.workoutPlan) return state;

  const intensity = state.workoutPlan.intensity;

  let meals = ["eggs", "vegetables", "curd"];
  let hydration = "3L";
  let focus = "maintenance";

  if (intensity === "High") {
    meals.push("rice", "banana");
    hydration = "4L";
    focus = "performance";
  } else if (intensity === "Low") {
    focus = "recovery";
  }

  state.dietPlan = {
    focus,
    hydration,
    meals,
  };

  return state;
}
