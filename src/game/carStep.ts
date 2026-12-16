import { GAME_CONFIG } from "../config/game";
import type { KeysState } from "../types";

export function updateCarX(
  carX: number,
  elapsed: number,
  dt: number,
  keys: KeysState,
): number {
  const carSpeed =
    GAME_CONFIG.carSpeedBase + GAME_CONFIG.carSpeedGrowth * elapsed;

  let deltaX = 0;
  if (keys.left) {
    deltaX -= carSpeed * dt;
  }
  if (keys.right) {
    deltaX += carSpeed * dt;
  }
  if (deltaX === 0) {
    return carX;
  }
  return Math.min(
    GAME_CONFIG.carMaxX,
    Math.max(GAME_CONFIG.carMinX, carX + deltaX),
  );
}
