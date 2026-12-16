import type { GameResult, GameSettings, ResultSnapshot } from "../types";

export function buildGameResult(
  outcome: "win" | "lose",
  reason: GameResult["reason"],
  settings: GameSettings,
  snapshot: ResultSnapshot,
): GameResult {
  return {
    outcome,
    reason,
    playerName: settings.playerName,
    score: snapshot.score,
    bonusesCollected: snapshot.bonusesCollected,
    targetBonuses: settings.targetBonuses,
    stats: snapshot.stats,
  };
}
