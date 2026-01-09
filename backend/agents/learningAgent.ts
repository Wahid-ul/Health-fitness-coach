// agents/learningAgent.ts
import { UserAdaptationProfile } from "../models/UserAdaptationProfile";

export function learningAgent(
  profile: UserAdaptationProfile,
  feedback: string
): UserAdaptationProfile {

  switch (feedback) {
    case "too_hard":
      profile.intensityTolerance -= 0.05;
      profile.injuryRiskBias += 0.05;
      break;

    case "too_easy":
      profile.intensityTolerance += 0.05;
      break;

    case "pain":
      profile.injuryRiskBias += 0.1;
      profile.intensityTolerance -= 0.1;
      break;

    case "done":
      profile.consistencyScore += 0.03;
      break;

    case "skipped":
      profile.consistencyScore -= 0.05;
      break;
  }

  // Clamp values
  profile.intensityTolerance = Math.min(1.5, Math.max(0.5, profile.intensityTolerance));
  profile.consistencyScore = Math.min(1, Math.max(0, profile.consistencyScore));
  profile.injuryRiskBias = Math.min(1, Math.max(0, profile.injuryRiskBias));

  return profile;
}
