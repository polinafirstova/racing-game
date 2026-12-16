import { useRef, useState } from "react";
import { GAME_CONFIG } from "../config/game";

export function useHitPause() {
  const hitPausedRef = useRef(false);
  const hitPauseTimerRef = useRef(0);
  const onDoneRef = useRef<(() => void) | null>(null);
  const [hitEffect, setHitEffect] = useState(false);

  const startHitPause = (onDone?: () => void) => {
    onDoneRef.current = onDone ?? null;
    hitPausedRef.current = true;
    hitPauseTimerRef.current = GAME_CONFIG.hitPauseMs;
    setHitEffect(true);
  };

  const stepHitPause = (dt: number): boolean => {
    if (!hitPausedRef.current) {
      return false;
    }
    hitPauseTimerRef.current -= dt * 1000;
    if (hitPauseTimerRef.current <= 0) {
      hitPausedRef.current = false;
      setHitEffect(false);
      const cb = onDoneRef.current;
      onDoneRef.current = null;
      if (cb) {
        cb();
      }
    }
    return true;
  };

  return { hitEffect, startHitPause, stepHitPause };
}
