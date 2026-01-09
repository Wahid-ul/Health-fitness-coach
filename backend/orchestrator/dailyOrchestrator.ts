// orchestrator/dailyOrchestrator.ts
import { recoveryAgent } from "../agents/recoveryAgent";
import { fitnessAgent } from "../agents/fitnessAgent";
import { dietAgent } from "../agents/dietAgent";
import { riskAgent } from "../agents/riskAgent";
import { DailyState } from "../models/DailyState";
import { whatsappAgent } from "../agents/whatsappAgent";

export async function runDailyOrchestration(initialState: DailyState) {
    let state = initialState;

    state = await recoveryAgent(state);
    state = await fitnessAgent(state);
    state = await dietAgent(state);
    state = await riskAgent(state);

    await whatsappAgent(state);

    return state;
}
