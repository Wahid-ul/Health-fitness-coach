// services/wearableService.ts
import { fetchGoogleFitData } from "./wearables/googleFitService";
import { fetchFitbitData } from "./wearables/fitbitService";
import { normalizeWearableData } from "./wearables/normalizer";

export async function getWearableData(userTokens: any) {
  const googleFitData = userTokens.googleFit
    ? await fetchGoogleFitData(userTokens.googleFit)
    : null;

  const fitbitData = userTokens.fitbit
    ? await fetchFitbitData(userTokens.fitbit)
    : null;

  return normalizeWearableData(googleFitData, fitbitData);
}
