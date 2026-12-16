import { useRef, useState } from "react";
import { GAME_CONFIG } from "../config/game";
import type { GameResult } from "../types";

export function useGameFinish(onFinish: (result: GameResult) => void) {
  const [finishOverlay, setFinishOverlay] = useState<GameResult | null>(null);
  const finishTimerRef = useRef(0);
  const pendingRef = useRef<GameResult | null>(null);

  const finishGame = (result: GameResult) => {
    if (pendingRef.current) {
      return;
    }
    pendingRef.current = result;
    finishTimerRef.current = GAME_CONFIG.finishOverlayMs;
    setFinishOverlay(result);
  };

  const stepFinish = (dt: number): boolean => {
    if (!pendingRef.current) {
      return false;
    }
    finishTimerRef.current -= dt * 1000;
    if (finishTimerRef.current <= 0) {
      const r = pendingRef.current;
      pendingRef.current = null;
      onFinish(r);
    }
    return true;
  };

  return { finishOverlay, finishGame, stepFinish };
}
