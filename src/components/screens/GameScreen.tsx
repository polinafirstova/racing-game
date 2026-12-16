import { useEffect, useRef, useState } from "react";
import { GAME_CONFIG } from "../../config/game";
import { useGameLoop } from "../../hooks/useGameLoop";
import { useKeyboard } from "../../hooks/useKeyboard";
import type { GameObject, GameSettings } from "../../types";
import {
  createGameObject,
  pickBonusType,
  pickObstacleType,
  resetSpawnCounter,
} from "../../utils/spawn";
import GameField from "../game/GameField";
import Hud from "../game/Hud";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

interface GameScreenProps {
  settings: GameSettings;
  onFinish: () => void;
}

export default function GameScreen({ settings, onFinish }: GameScreenProps) {
  const [paused, setPaused] = useState(false);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [carX, setCarX] = useState<number>(GAME_CONFIG.carStartX);
  const [timerSecondsLeft] = useState(settings.timerSeconds);
  const [bonusesCollected] = useState(0);
  const [score] = useState(0);
  const [livesLeft] = useState(settings.lives);

  const objectsRef = useRef<GameObject[]>([]);
  const carXRef = useRef<number>(GAME_CONFIG.carStartX);
  const bonusSpawnTimerRef = useRef<number>(0);
  const obstacleSpawnTimerRef = useRef<number>(
    GAME_CONFIG.obstacleSpawnBaseMs * 0.5,
  );
  const fallSpeedRef = useRef<number>(GAME_CONFIG.baseFallSpeed);
  const elapsedRef = useRef<number>(0);
  const keysRef = useKeyboard();

  useEffect(() => {
    resetSpawnCounter();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setPaused((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useGameLoop((dt) => {
    if (paused) {
      return;
    }

    elapsedRef.current += dt;

    const carSpeed =
      GAME_CONFIG.carSpeedBase +
      GAME_CONFIG.carSpeedGrowth * elapsedRef.current;

    let deltaX = 0;
    if (keysRef.current.left) {
      deltaX -= carSpeed * dt;
    }
    if (keysRef.current.right) {
      deltaX += carSpeed * dt;
    }
    if (deltaX !== 0) {
      carXRef.current = Math.min(
        GAME_CONFIG.carMaxX,
        Math.max(GAME_CONFIG.carMinX, carXRef.current + deltaX),
      );
      setCarX(carXRef.current);
    }

    fallSpeedRef.current =
      GAME_CONFIG.baseFallSpeed +
      GAME_CONFIG.fallSpeedGrowth * elapsedRef.current;

    const speed = fallSpeedRef.current;
    objectsRef.current = objectsRef.current
      .map((obj) => ({ ...obj, y: obj.y + speed * dt }))
      .filter((obj) => obj.y < 100 + obj.size);

    const randomFactor = () =>
      GAME_CONFIG.spawnIntervalRandomMin +
      Math.random() *
        (GAME_CONFIG.spawnIntervalRandomMax -
          GAME_CONFIG.spawnIntervalRandomMin);

    let bonusSpawnedThisFrame = false;

    // Бонусы
    bonusSpawnTimerRef.current -= dt * 1000;
    if (bonusSpawnTimerRef.current <= 0) {
      const type = pickBonusType();
      const newObj = createGameObject(type, objectsRef.current);
      if (newObj) {
        objectsRef.current = [...objectsRef.current, newObj];
      }
      const base = Math.max(
        GAME_CONFIG.bonusSpawnMinMs,
        GAME_CONFIG.bonusSpawnBaseMs -
          GAME_CONFIG.bonusSpawnDecayPerSec * elapsedRef.current,
      );
      bonusSpawnTimerRef.current = base * randomFactor();
      bonusSpawnedThisFrame = true;
    }

    // Препятствия
    obstacleSpawnTimerRef.current -= dt * 1000;
    if (obstacleSpawnTimerRef.current <= 0) {
      if (bonusSpawnedThisFrame) {
        obstacleSpawnTimerRef.current = 50 + Math.random() * 100;
      } else {
        const type = pickObstacleType();
        const newObj = createGameObject(type, objectsRef.current);
        if (newObj) {
          objectsRef.current = [...objectsRef.current, newObj];
        }
        const base = Math.max(
          GAME_CONFIG.obstacleSpawnMinMs,
          GAME_CONFIG.obstacleSpawnBaseMs -
            GAME_CONFIG.obstacleSpawnDecayPerSec * elapsedRef.current,
        );
        obstacleSpawnTimerRef.current = base * randomFactor();
      }
    }

    setObjects(objectsRef.current);
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col p-4 gap-4">
      <Hud
        settings={settings}
        timerSecondsLeft={timerSecondsLeft}
        bonusesCollected={bonusesCollected}
        score={score}
        livesLeft={livesLeft}
        onPause={() => setPaused(true)}
      />

      <GameField objects={objects} carX={carX} />

      {paused && (
        <Modal title="Пауза">
          <div className="flex flex-col gap-2">
            <Button onClick={() => setPaused(false)}>Продолжить</Button>
            <Button variant="secondary" onClick={onFinish}>
              Завершить игру
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
