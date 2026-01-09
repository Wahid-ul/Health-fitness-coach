// models/DailyState.ts
export interface DailyState {
  date: string;

  wearableData: {
    sleepHours: number;
    hrv: number;
    restingHR: number;
    steps: number;
  };

  readiness?: {
    score: number;
    recoveryState: "poor" | "partial" | "good";
    maxIntensity: "low" | "moderate" | "high";
  };

  workoutPlan?: {
    type: string;
    bodyPart: string;
    intensity: string;
    volume: string;
    duration: number;
  };

  dietPlan?: {
    focus: string;
    hydration: string;
    meals: string[];
  };

  safetyFlags?: string[];
}
