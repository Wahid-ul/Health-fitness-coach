// models/WearableMetrics.ts
export interface WearableMetrics {
  sleepHours: number;        // hours
  sleepQuality?: number;     // 0–100
  hrv?: number;              // ms
  restingHR?: number;        // bpm
  steps: number;
  caloriesBurned?: number;
  workoutsYesterday?: number;
  lastWorkoutIntensity?: "low" | "moderate" | "high";
}
