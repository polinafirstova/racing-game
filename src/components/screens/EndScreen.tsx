import { Flame, Gem, Mountain, Star, Sun, TreePine } from "lucide-react";
import type { GameResult } from "../../types/game";
import Button from "../ui/Button";
import type { StatItem } from "../ui/StatTable";
import StatTable from "../ui/StatTable";

interface EndScreenProps {
  result: GameResult;
  onRestart: () => void;
}

const REASON_LABELS: Record<GameResult["reason"], string> = {
  "bonuses-collected": "Собрано нужное количество бонусов",
  "lives-lost": "Закончились жизни",
  "time-out": "Вышло время",
};

export default function EndScreen({ result, onRestart }: EndScreenProps) {
  const isWin = result.outcome === "win";

  const bonusItems: StatItem[] = [
    { icon: Star, value: result.stats.collected.star },
    { icon: Gem, value: result.stats.collected.gem },
    { icon: Sun, value: result.stats.collected.sun },
  ];

  const obstacleItems: StatItem[] = [
    { icon: Mountain, value: result.stats.hit.rock },
    { icon: Flame, value: result.stats.hit.fire },
    { icon: TreePine, value: result.stats.hit.log },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-100 p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1
            className={[
              "text-3xl font-bold",
              isWin ? "text-emerald-400" : "text-red-400",
            ].join(" ")}
          >
            {isWin ? "Победа!" : "Поражение"}
          </h1>
          <p className="text-slate-400 text-sm">
            {REASON_LABELS[result.reason]}
          </p>
        </div>

        <div className="text-center space-y-1">
          <p className="text-slate-400 text-sm">
            Игрок: <span className="text-slate-200">{result.playerName}</span>
          </p>
          <p className="text-slate-400 text-sm">
            Баллы:{" "}
            <span className="text-yellow-400 font-semibold">
              {result.score}
            </span>
          </p>
          <p className="text-slate-400 text-sm">
            Бонусы:{" "}
            <span
              className={
                result.bonusesCollected >= result.targetBonuses
                  ? "text-emerald-400 font-semibold"
                  : "text-slate-200 font-semibold"
              }
            >
              {result.bonusesCollected} / {result.targetBonuses}
            </span>
          </p>
        </div>

        <div className="bg-slate-700/50 rounded-lg p-4 space-y-4">
          <StatTable title="Собрано бонусов" items={bonusItems} />
          <StatTable
            title="Столкновения с препятствиями"
            items={obstacleItems}
          />
        </div>

        <Button onClick={onRestart} className="w-full">
          На старт
        </Button>
      </div>
    </div>
  );
}
