import { GAME_CONFIG } from "../config/game";
import { CAR_HITBOX, HITBOX_POLYGONS } from "../config/hitboxes";
import type {
  BonusType,
  GameObject,
  GameStats,
  ObjectsStepResult,
  ObstacleType,
} from "../types";
import { polygonsIntersect, transformPolygon } from "../utils/sat";

export function stepObjects(params: {
  objects: GameObject[];
  dt: number;
  fallSpeed: number;
  fieldW: number;
  fieldH: number;
  carX: number;
  bonusesCollected: number;
  score: number;
  stats: GameStats;
  targetBonuses: number;
  isTestMode: boolean;
}): ObjectsStepResult {
  const { dt, fallSpeed, fieldW, fieldH, carX, targetBonuses, isTestMode } =
    params;

  const carSizePx = (GAME_CONFIG.carSize / 100) * fieldW;
  const carCenterX = (carX / 100) * fieldW;
  const carCenterY =
    fieldH - (GAME_CONFIG.carBottom / 100) * fieldH - carSizePx / 2;
  const carPoly =
    fieldW > 0 && fieldH > 0
      ? transformPolygon(CAR_HITBOX, carCenterX, carCenterY, carSizePx)
      : null;

  let bonusesCollected = params.bonusesCollected;
  let bonusesGoalReached = false;
  let score = params.score;
  let hitObstacle = false;
  let hitObstacleType: ObstacleType | null = null;

  const stats: GameStats = {
    collected: { ...params.stats.collected },
    hit: { ...params.stats.hit },
  };

  const objects = params.objects
    .map((obj) => {
      if (obj.vanishing) {
        const progress =
          (obj.vanishProgress ?? 0) +
          (dt * 1000) / GAME_CONFIG.bonusVanishDurationMs;
        if (progress >= 1) {
          return null;
        }
        return { ...obj, vanishProgress: progress };
      }

      const moved = { ...obj, y: obj.y + fallSpeed * dt };

      if (moved.y > 0 && carPoly) {
        const ox = (moved.x / 100) * fieldW;
        const oy = (moved.y / 100) * fieldH;
        const os = (moved.size / 100) * fieldW;

        const objPoly = transformPolygon(
          HITBOX_POLYGONS[moved.type],
          ox,
          oy,
          os,
        );

        if (polygonsIntersect(carPoly, objPoly)) {
          if (moved.kind === "bonus") {
            const bonusType = moved.type as BonusType;
            stats.collected[bonusType] += 1;
            score += GAME_CONFIG.bonusScore[bonusType];
            bonusesCollected += 1;
            if (bonusesCollected >= targetBonuses) {
              bonusesGoalReached = true;
            }
            return { ...moved, vanishing: true, vanishProgress: 0 };
          } else {
            hitObstacle = true;
            hitObstacleType = moved.type as ObstacleType;
            stats.hit[moved.type as ObstacleType] += 1;
            if (isTestMode) {
              return { ...moved, vanishing: true, vanishProgress: 0 };
            }
            return null;
          }
        }
      }

      return moved;
    })
    .filter((obj): obj is GameObject => obj !== null && obj.y < 100 + obj.size);

  return {
    objects,
    bonusesCollected,
    score,
    stats,
    hitObstacle,
    hitObstacleType,
    bonusesGoalReached,
  };
}
