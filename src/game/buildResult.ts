import type {
  EndOutcome,
  EndReason,
  GameResult,
  GameSettings,
  ResultSnapshot,
} from "../types";

export function buildGameResult(
  outcome: EndOutcome,
  reason: EndReason,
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
