// services/wearables/fitbitService.ts
import axios from "axios";

export async function fetchFitbitData(token: string) {
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const sleep = await axios.get(
    "https://api.fitbit.com/1.2/user/-/sleep/date/today.json",
    { headers }
  );

  const hrv = await axios.get(
    "https://api.fitbit.com/1/user/-/hrv/date/today.json",
    { headers }
  );

  const rhr = await axios.get(
    "https://api.fitbit.com/1/user/-/activities/heart/date/today/1d.json",
    { headers }
  );

  return {
    sleep: sleep.data,
    hrv: hrv.data,
    heart: rhr.data,
  };
}
