import { GAME_CONFIG } from "../config/game";
import type { SpawnStepParams, SpawnStepResult } from "../types";
import {
  createGameObject,
  pickBonusType,
  pickObstacleType,
} from "../utils/spawn";

function randomFactor(): number {
  return (
    GAME_CONFIG.spawnIntervalRandomMin +
    Math.random() *
      (GAME_CONFIG.spawnIntervalRandomMax - GAME_CONFIG.spawnIntervalRandomMin)
  );
}

export function stepSpawn(params: SpawnStepParams): SpawnStepResult {
  const { dt, elapsed } = params;
  let objects = params.objects;
  let bonusTimer = params.bonusTimer - dt * 1000;
  let obstacleTimer = params.obstacleTimer - dt * 1000;
  let bonusSpawnedThisFrame = false;

  if (bonusTimer <= 0) {
    const type = pickBonusType();
    const newObj = createGameObject(type, objects);
    if (newObj) {
      objects = [...objects, newObj];
    }
    const base = Math.max(
      GAME_CONFIG.bonusSpawnMinMs,
      GAME_CONFIG.bonusSpawnBaseMs -
        GAME_CONFIG.bonusSpawnDecayPerSec * elapsed,
    );
    bonusTimer = base * randomFactor();
    bonusSpawnedThisFrame = true;
  }

  if (obstacleTimer <= 0) {
    if (bonusSpawnedThisFrame) {
      obstacleTimer = 50 + Math.random() * 100;
    } else {
      const type = pickObstacleType();
      const newObj = createGameObject(type, objects);
      if (newObj) {
        objects = [...objects, newObj];
      }
      const base = Math.max(
        GAME_CONFIG.obstacleSpawnMinMs,
        GAME_CONFIG.obstacleSpawnBaseMs -
          GAME_CONFIG.obstacleSpawnDecayPerSec * elapsed,
      );
      obstacleTimer = base * randomFactor();
    }
  }

  return { objects, bonusTimer, obstacleTimer };
}
