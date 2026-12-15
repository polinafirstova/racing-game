import { useState } from "react";
import type { GameObject, GameSettings } from "../../types";
import GameField from "../game/GameField";
import Hud from "../game/Hud";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

interface GameScreenProps {
  settings: GameSettings;
  onFinish: () => void;
}

const DEMO_OBJECTS: GameObject[] = [
  { id: 1, type: "star", kind: "bonus", x: 20, y: 15, size: 10 },
  { id: 2, type: "gem", kind: "bonus", x: 50, y: 25, size: 10 },
  { id: 3, type: "sun", kind: "bonus", x: 80, y: 20, size: 10 },
  { id: 4, type: "rock", kind: "obstacle", x: 30, y: 45, size: 10 },
  { id: 5, type: "fire", kind: "obstacle", x: 65, y: 55, size: 10 },
  { id: 6, type: "tree", kind: "obstacle", x: 45, y: 65, size: 10 },
];

export default function GameScreen({ settings, onFinish }: GameScreenProps) {
  const [paused, setPaused] = useState(false);
  const [timerSecondsLeft] = useState(settings.timerSeconds);
  const [bonusesCollected] = useState(0);
  const [score] = useState(0);
  const [livesLeft] = useState(settings.lives);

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

      <GameField objects={DEMO_OBJECTS} carX={50} />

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
