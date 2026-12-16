import { User } from "lucide-react";
import type { GameSettings } from "../../types";
import { formatTime } from "../../utils/format";
import { isTestMode } from "../../utils/testMode";
import Button from "../ui/Button";

interface HudProps {
  settings: GameSettings;
  timerSecondsLeft: number;
  elapsed: number;
  bonusesCollected: number;
  score: number;
  livesLeft: number;
  onPause: () => void;
  onHelp: () => void;
}

export default function Hud({
  settings,
  timerSecondsLeft,
  elapsed,
  bonusesCollected,
  score,
  livesLeft,
  onPause,
  onHelp,
}: HudProps) {
  const testMode = isTestMode(settings.playerName);
  const timeValue = testMode ? elapsed : timerSecondsLeft;

  return (
    <div className="flex items-center justify-between gap-4 bg-slate-800 rounded-xl px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="text-2xl font-mono text-emerald-400">
          {formatTime(timeValue)}
        </span>
        <Button
          variant="secondary"
          onClick={onPause}
          className="py-1.5 px-3 text-sm"
        >
          Пауза
        </Button>
        <Button
          variant="secondary"
          onClick={onHelp}
          className="py-1.5 px-3 text-sm"
          aria-label="Правила и управление"
        >
          ?
        </Button>
      </div>

      <div className="flex items-center gap-6 text-sm">
        <span>
          Бонусы:{" "}
          <span className="text-emerald-400 font-semibold">
            {testMode
              ? bonusesCollected
              : `${bonusesCollected} / ${settings.targetBonuses}`}
          </span>
        </span>
        <span>
          Баллы: <span className="text-yellow-400 font-semibold">{score}</span>
        </span>
        <span>
          Жизни:{" "}
          <span className="text-red-400 font-semibold">
            {testMode ? "∞" : livesLeft}
          </span>
        </span>
        {testMode ? (
          <span className="text-fuchsia-400">TEST MODE</span>
        ) : (
          <span className="flex items-center gap-1.5 text-slate-300">
            <User size={16} />
            {settings.playerName}
          </span>
        )}
      </div>
    </div>
  );
}
