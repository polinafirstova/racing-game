import { GAME_CONFIG } from "../../config/game";
import { SPRITES } from "../../config/sprites";
import HelpRow from "../ui/HelpRow";

interface HelpPanelProps {
  compact?: boolean;
}

export default function HelpPanel({ compact = false }: HelpPanelProps) {
  return (
    <div
      className={[
        "bg-slate-800 rounded-xl border border-slate-700 text-sm space-y-3 text-center",
        compact ? "p-3" : "p-4",
      ].join(" ")}
    >
      <div>
        <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">
          Управление
        </p>
        <p className="text-slate-300">
          ← / → или A / D — движение машины. Пробел — пауза.
        </p>
      </div>

      <div>
        <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">
          Бонусы (+1)
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <HelpRow
            sprite={SPRITES.star}
            value={`+${GAME_CONFIG.bonusScore.star}`}
          />
          <HelpRow
            sprite={SPRITES.gem}
            value={`+${GAME_CONFIG.bonusScore.gem}`}
          />
          <HelpRow
            sprite={SPRITES.sun}
            value={`+${GAME_CONFIG.bonusScore.sun}`}
          />
        </div>
      </div>

      <div>
        <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">
          Препятствия (-1 ♥)
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <HelpRow sprite={SPRITES.rock} />
          <HelpRow sprite={SPRITES.fire} />
          <HelpRow sprite={SPRITES.tree} />
        </div>
      </div>

      <div>
        <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">
          Правила
        </p>
        <ul className="text-slate-300 list-disc list-inside space-y-0.5 inline-block text-left">
          <li>Победа: собрать нужное число бонусов до конца таймера.</li>
          <li>Поражение: закончились жизни или вышло время.</li>
          <li>Столкновение с препятствием: −1 жизнь.</li>
        </ul>
      </div>

      <div>
        <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">
          Тестовый режим
        </p>
        <p className="text-slate-300">
          Введите имя{" "}
          <span className="text-fuchsia-400 font-semibold">tester</span> —
          таймер не идет, жизни бесконечны, столкновения не завершают игру.
          Выход — через паузу → «Завершить игру».
        </p>
      </div>
    </div>
  );
}
