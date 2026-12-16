import { GAME_CONFIG } from "../config/game";
import type { GameStepEvents, GameStepResult, StepGameParams } from "../types";
import { updateCarX } from "./carStep";
import { stepObjects } from "./objectsStep";
import { stepSpawn } from "./spawnStep";

export function stepGame({
  snapshot,
  dt,
  fieldW,
  fieldH,
  keys,
  targetBonuses,
  isTestMode,
}: StepGameParams): GameStepResult {
  const elapsed = snapshot.elapsed + dt;
  const timerSecondsLeft = isTestMode
    ? snapshot.timerSecondsLeft
    : Math.max(0, snapshot.timerSecondsLeft - dt);
  const fallSpeed =
    GAME_CONFIG.baseFallSpeed + GAME_CONFIG.fallSpeedGrowth * elapsed;

  const carX = updateCarX(snapshot.carX, elapsed, dt, keys);

  const objectsResult = stepObjects({
    objects: snapshot.objects,
    dt,
    fallSpeed,
    fieldW,
    fieldH,
    carX,
    bonusesCollected: snapshot.bonusesCollected,
    score: snapshot.score,
    stats: snapshot.stats,
    targetBonuses,
    isTestMode,
  });

  let objects = objectsResult.objects;
  const events: GameStepEvents = {
    hitObstacle: objectsResult.hitObstacle,
    bonusesGoalReached: isTestMode ? false : objectsResult.bonusesGoalReached,
    livesLost: false,
    timeOut: isTestMode ? false : timerSecondsLeft <= 0,
  };

  let livesLeft = snapshot.livesLeft;

  if (objectsResult.bonusesGoalReached && !isTestMode) {
    return {
      snapshot: {
        ...snapshot,
        elapsed,
        timerSecondsLeft,
        carX,
        fallSpeed,
        objects,
        bonusesCollected: objectsResult.bonusesCollected,
        score: objectsResult.score,
        stats: objectsResult.stats,
      },
      events,
    };
  }

  if (objectsResult.hitObstacle && !isTestMode) {
    livesLeft = snapshot.livesLeft - 1;
    objects = [];
    events.livesLost = true;
  }

  let bonusSpawnTimer = snapshot.bonusSpawnTimer;
  let obstacleSpawnTimer = snapshot.obstacleSpawnTimer;

  if (!objectsResult.hitObstacle) {
    const spawnResult = stepSpawn({
      objects,
      dt,
      elapsed,
      bonusTimer: bonusSpawnTimer,
      obstacleTimer: obstacleSpawnTimer,
    });
    objects = spawnResult.objects;
    bonusSpawnTimer = spawnResult.bonusTimer;
    obstacleSpawnTimer = spawnResult.obstacleTimer;
  }

  return {
    snapshot: {
      elapsed,
      timerSecondsLeft,
      carX,
      fallSpeed,
      objects,
      bonusesCollected: objectsResult.bonusesCollected,
      score: objectsResult.score,
      stats: objectsResult.stats,
      bonusSpawnTimer,
      obstacleSpawnTimer,
      livesLeft,
    },
    events,
  };
}
