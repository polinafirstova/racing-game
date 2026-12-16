import { useRef, useState } from "react";
import { GAME_CONFIG } from "../config/game";
import type { GameObject, GameSettings, GameSnapshot } from "../types";

export function useGameState(settings: GameSettings) {
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [carX, setCarX] = useState<number>(GAME_CONFIG.carStartX);
  const [bonusesCollected, setBonusesCollected] = useState(0);
  const [score, setScore] = useState(0);
  const [livesLeft, setLivesLeft] = useState(settings.lives);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(
    settings.timerSeconds,
  );
  const [elapsedState, setElapsedState] = useState(0);

  const snapshotRef = useRef<GameSnapshot>({
    elapsed: 0,
    carX: GAME_CONFIG.carStartX,
    fallSpeed: GAME_CONFIG.baseFallSpeed,
    objects: [],
    bonusesCollected: 0,
    score: 0,
    stats: {
      collected: { star: 0, gem: 0, sun: 0 },
      hit: { rock: 0, fire: 0, tree: 0 },
    },
    bonusSpawnTimer: 0,
    obstacleSpawnTimer: GAME_CONFIG.obstacleSpawnBaseMs * 0.5,
    livesLeft: settings.lives,
    timerSecondsLeft: settings.timerSeconds,
  });

  const commit = (snap: GameSnapshot) => {
    snapshotRef.current = snap;
    setObjects(snap.objects);
    setCarX(snap.carX);
    setBonusesCollected(snap.bonusesCollected);
    setScore(snap.score);
    setLivesLeft(snap.livesLeft);
    setTimerSecondsLeft(snap.timerSecondsLeft);
    setElapsedState(snap.elapsed);
  };

  const resetAfterHit = () => {
    commit({
      ...snapshotRef.current,
      objects: [],
      bonusSpawnTimer: 0,
      obstacleSpawnTimer: GAME_CONFIG.obstacleSpawnBaseMs * 0.5,
    });
  };

  return {
    snapshotRef,
    commit,
    resetAfterHit,
    objects,
    carX,
    bonusesCollected,
    score,
    livesLeft,
    timerSecondsLeft,
    elapsed: elapsedState,
  };
}
