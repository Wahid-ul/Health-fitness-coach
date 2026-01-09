// models/UserAdaptationProfile.ts
export interface UserAdaptationProfile {
  intensityTolerance: number;   // 0.5 → 1.5
  recoverySpeed: number;        // 0.5 → 1.5
  consistencyScore: number;     // 0 → 1
  injuryRiskBias: number;       // 0 → 1
}
