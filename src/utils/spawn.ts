import { GAME_CONFIG } from "../config/game";
import type { BonusType, GameObject, ObjectType, ObstacleType } from "../types";

let nextId = 1;

export function resetSpawnCounter(): void {
  nextId = 1;
}

export function isBonusType(type: ObjectType): type is BonusType {
  return type === "star" || type === "gem" || type === "sun";
}

export function pickBonusType(): BonusType {
  if (Math.random() < GAME_CONFIG.sunChance) {
    return "sun";
  }
  return Math.random() < 0.5 ? "star" : "gem";
}

export function pickObstacleType(): ObstacleType {
  const obstacles: ObstacleType[] = ["rock", "fire", "tree"];
  return obstacles[Math.floor(Math.random() * obstacles.length)];
}

function isXFree(x: number, existing: GameObject[]): boolean {
  const minGap = GAME_CONFIG.minGapX;
  for (const obj of existing) {
    if (obj.y > GAME_CONFIG.spawnCheckZoneY) {
      continue;
    }
    if (Math.abs(obj.x - x) < minGap) {
      return false;
    }
  }
  return true;
}

export function createGameObject(
  type: ObjectType,
  existing: GameObject[] = [],
): GameObject | null {
  const margin = GAME_CONFIG.spawnMarginX;
  const minX = margin;
  const maxX = 100 - margin;

  let x: number | null = null;

  for (let attempt = 0; attempt < GAME_CONFIG.spawnAttempts; attempt++) {
    const candidate = minX + Math.random() * (maxX - minX);
    if (isXFree(candidate, existing)) {
      x = candidate;
      break;
    }
  }

  if (x === null) {
    return null;
  }

  const kind = isBonusType(type) ? "bonus" : "obstacle";

  return {
    id: nextId++,
    type,
    kind,
    x,
    y: -GAME_CONFIG.objectSize,
    size: GAME_CONFIG.objectSize,
  };
}
