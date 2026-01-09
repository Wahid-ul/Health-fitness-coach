// services/wearables/googleFitService.ts
import axios from "axios";

export async function fetchGoogleFitData(accessToken: string) {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
  };

  const sleepRes = await axios.post(
    "https://www.googleapis.com/fitness/v1/users/me/sessions",
    {
      activityType: 72, // sleep
    },
    { headers }
  );

  const stepsRes = await axios.post(
    "https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate",
    {
      aggregateBy: [{ dataTypeName: "com.google.step_count.delta" }],
      bucketByTime: { durationMillis: 86400000 },
    },
    { headers }
  );

  return {
    sleepSessions: sleepRes.data.session,
    stepsData: stepsRes.data.bucket,
  };
}
