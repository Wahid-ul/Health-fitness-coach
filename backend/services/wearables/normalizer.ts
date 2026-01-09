// services/wearables/normalizer.ts
import { WearableMetrics } from "../../models/WearableMetrics";

export function normalizeWearableData(
  googleFit?: any,
  fitbit?: any
): WearableMetrics {
  return {
    sleepHours:
      fitbit?.sleep?.summary?.totalMinutesAsleep
        ? fitbit.sleep.summary.totalMinutesAsleep / 60
        : googleFit?.sleepSessions?.[0]?.durationMillis / 3600000 || 0,

    sleepQuality: fitbit?.sleep?.summary?.efficiency,

    hrv: fitbit?.hrv?.hrv?.[0]?.value?.rmssd,

    restingHR: fitbit?.heart?.["activities-heart"]?.[0]?.value?.restingHeartRate,

    steps:
      googleFit?.stepsData?.[0]?.dataset?.[0]?.point?.[0]?.value?.[0]?.intVal || 0,

    caloriesBurned: fitbit?.activities?.summary?.caloriesOut,
  };
}
