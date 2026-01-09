// jobs/dailyCron.ts
import cron from "node-cron";
import { runDailyOrchestration } from "../orchestrator/dailyOrchestrator";
import { getWearableData } from "../services/wearableService";

const wearableData = await getWearableData(userTokens);

const state = await runDailyOrchestration({
  date: new Date().toISOString(),
  wearableData,
});

cron.schedule("0 6 * * *", async () => {
  const wearableData = await getWearableData();

  const state = await runDailyOrchestration({
    date: new Date().toISOString(),
    wearableData,
  });

  console.log("Today's Plan:", state);
});
