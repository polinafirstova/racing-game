export type Screen = "start" | "game" | "end";

export interface GameSettings {
  playerName: string;
  targetBonuses: number;
  lives: number;
  timerSeconds: number;
}

export type BonusType = "star" | "gem" | "sun";
export type ObstacleType = "rock" | "fire" | "log";
export type ObjectType = BonusType | ObstacleType;

export interface GameStats {
  collected: Record<BonusType, number>;
  hit: Record<ObstacleType, number>;
}

export type EndReason = "bonuses-collected" | "lives-lost" | "time-out";

export interface GameResult {
  outcome: "win" | "lose";
  reason: EndReason;
  playerName: string;
  score: number;
  bonusesCollected: number;
  targetBonuses: number;
  stats: GameStats;
}
