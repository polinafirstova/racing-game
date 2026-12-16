import { SPRITES } from "../../config/sprites";
import type { GameResult } from "../../types";
import { isTestMode } from "../../utils/testMode";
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
  aborted: "Игра прервана",
};

export default function EndScreen({ result, onRestart }: EndScreenProps) {
  const testMode = isTestMode(result.playerName);
  const isWin = result.outcome === "win";
  const isAborted = result.outcome === "aborted";

  const headerText =
    testMode || isAborted ? "Игра завершена" : isWin ? "Победа!" : "Поражение";

  const headerClass =
    testMode || isAborted
      ? "text-slate-300"
      : isWin
        ? "text-emerald-400"
        : "text-red-400";

  const bonusItems: StatItem[] = [
    { iconSrc: SPRITES.star, value: result.stats.collected.star },
    { iconSrc: SPRITES.gem, value: result.stats.collected.gem },
    { iconSrc: SPRITES.sun, value: result.stats.collected.sun },
  ];

  const obstacleItems: StatItem[] = [
    { iconSrc: SPRITES.rock, value: result.stats.hit.rock },
    { iconSrc: SPRITES.fire, value: result.stats.hit.fire },
    { iconSrc: SPRITES.tree, value: result.stats.hit.tree },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-100 p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className={["text-3xl font-bold", headerClass].join(" ")}>
            {headerText}
          </h1>
          {!isAborted && !testMode && (
            <p className="text-slate-400 text-sm">
              {REASON_LABELS[result.reason]}
            </p>
          )}
          {testMode && (
            <p className="text-fuchsia-400 text-sm">Тестовый режим</p>
          )}
        </div>

        <div className="text-center space-y-1">
          <p className="text-slate-400 text-sm">
            Игрок:{" "}
            <span className="text-slate-200">
              {testMode ? "tester" : result.playerName}
            </span>
          </p>
          <p className="text-slate-400 text-sm">
            Баллы:{" "}
            <span className="text-yellow-400 font-semibold">
              {result.score}
            </span>
          </p>
          <p className="text-slate-400 text-sm">
            Бонусы:{" "}
            {testMode || isAborted ? (
              <span className="text-slate-200 font-semibold">
                {result.bonusesCollected}
              </span>
            ) : (
              <span
                className={
                  result.bonusesCollected >= result.targetBonuses
                    ? "text-emerald-400 font-semibold"
                    : "text-slate-200 font-semibold"
                }
              >
                {result.bonusesCollected} / {result.targetBonuses}
              </span>
            )}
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
