import { useState } from "react";
import type { GameSettings } from "../../types/game";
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

      <GameField />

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
