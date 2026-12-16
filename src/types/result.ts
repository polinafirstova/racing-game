import type { BonusType, ObstacleType } from "./objects";

export type EndReason =
  | "bonuses-collected"
  | "lives-lost"
  | "time-out"
  | "aborted";
export type EndOutcome = "win" | "lose" | "aborted";

export interface GameStats {
  collected: Record<BonusType, number>;
  hit: Record<ObstacleType, number>;
}

export interface GameResult {
  outcome: EndOutcome;
  reason: EndReason;
  playerName: string;
  score: number;
  bonusesCollected: number;
  targetBonuses: number;
  stats: GameStats;
}
