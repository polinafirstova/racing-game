import { User } from "lucide-react";
import type { GameSettings } from "../../types/game";
import { formatTime } from "../../utils/format";
import Button from "../ui/Button";

interface HudProps {
  settings: GameSettings;
  timerSecondsLeft: number;
  bonusesCollected: number;
  score: number;
  livesLeft: number;
  onPause: () => void;
}

export default function Hud({
  settings,
  timerSecondsLeft,
  bonusesCollected,
  score,
  livesLeft,
  onPause,
}: HudProps) {
  return (
    <div className="flex items-center justify-between gap-4 bg-slate-800 rounded-xl px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="text-2xl font-mono text-emerald-400">
          {formatTime(timerSecondsLeft)}
        </span>
        <Button
          variant="secondary"
          onClick={onPause}
          className="py-1.5 px-3 text-sm"
        >
          Пауза
        </Button>
      </div>

      <div className="flex items-center gap-6 text-sm">
        <span>
          Бонусы:{" "}
          <span className="text-emerald-400 font-semibold">
            {bonusesCollected} / {settings.targetBonuses}
          </span>
        </span>
        <span>
          Баллы: <span className="text-yellow-400 font-semibold">{score}</span>
        </span>
        <span>
          Жизни: <span className="text-red-400 font-semibold">{livesLeft}</span>
        </span>
        <span className="flex items-center gap-1.5 text-slate-300">
          <User size={16} />
          {settings.playerName}
        </span>
      </div>
    </div>
  );
}
