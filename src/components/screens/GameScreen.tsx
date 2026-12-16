import { useEffect, useRef, useState } from "react";
import { buildGameResult } from "../../game/buildResult";
import { stepGame } from "../../game/stepGame";
import { useElementSize } from "../../hooks/useElementSize";
import { useGameFinish } from "../../hooks/useGameFinish";
import { useGameLoop } from "../../hooks/useGameLoop";
import { useGameState } from "../../hooks/useGameState";
import { useHitPause } from "../../hooks/useHitPause";
import { useKeyboard } from "../../hooks/useKeyboard";
import type {
  EndOutcome,
  EndReason,
  GameResult,
  GameSettings,
} from "../../types";
import { resetSpawnCounter } from "../../utils/spawn";
import FinishOverlay from "../game/FinishOverlay";
import GameField from "../game/GameField";
import HitEffect from "../game/HitEffect";
import Hud from "../game/Hud";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

interface GameScreenProps {
  settings: GameSettings;
  onFinish: (result: GameResult) => void;
}

export default function GameScreen({ settings, onFinish }: GameScreenProps) {
  const [paused, setPaused] = useState(false);
  const [fieldRef, fieldSize] = useElementSize<HTMLDivElement>();
  const keysRef = useKeyboard();
  const game = useGameState(settings);
  const { hitEffect, startHitPause, stepHitPause } = useHitPause();
  const { finishOverlay, finishGame, stepFinish } = useGameFinish(onFinish);
  const goalReachedRef = useRef(false);

  useEffect(() => {
    resetSpawnCounter();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const makeResult = (outcome: EndOutcome, reason: EndReason) => {
    const snap = game.snapshotRef.current;
    return buildGameResult(outcome, reason, settings, {
      score: snap.score,
      bonusesCollected: snap.bonusesCollected,
      stats: snap.stats,
    });
  };

  useGameLoop((dt) => {
    if (paused) {
      return;
    }
    if (stepFinish(dt)) {
      return;
    }
    if (stepHitPause(dt)) {
      return;
    }

    if (goalReachedRef.current) {
      const result = stepGame({
        snapshot: game.snapshotRef.current,
        dt,
        fieldW: fieldSize.width,
        fieldH: fieldSize.height,
        keys: { left: false, right: false },
        targetBonuses: settings.targetBonuses,
      });
      game.commit(result.snapshot);

      const stillVanishing = result.snapshot.objects.some((o) => o.vanishing);
      if (!stillVanishing) {
        goalReachedRef.current = false;
        finishGame(makeResult("win", "bonuses-collected"));
      }
      return;
    }

    const result = stepGame({
      snapshot: game.snapshotRef.current,
      dt,
      fieldW: fieldSize.width,
      fieldH: fieldSize.height,
      keys: keysRef.current,
      targetBonuses: settings.targetBonuses,
    });
    game.commit(result.snapshot);

    if (result.events.bonusesGoalReached) {
      goalReachedRef.current = true;
      return;
    }

    if (result.events.timeOut) {
      finishGame(makeResult("lose", "time-out"));
      return;
    }

    if (result.events.hitObstacle) {
      if (result.events.livesLost && result.snapshot.livesLeft <= 0) {
        startHitPause(() => {
          finishGame(makeResult("lose", "lives-lost"));
        });
      } else {
        startHitPause();
      }
      game.resetAfterHit();
    }
  });

  const handleManualFinish = () => {
    setPaused(false);
    finishGame(makeResult("aborted", "aborted"));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col p-4 gap-4">
      <Hud
        settings={settings}
        timerSecondsLeft={game.timerSecondsLeft}
        bonusesCollected={game.bonusesCollected}
        score={game.score}
        livesLeft={game.livesLeft}
        onPause={() => setPaused(true)}
      />

      <GameField objects={game.objects} carX={game.carX} fieldRef={fieldRef} />
      {hitEffect && <HitEffect />}
      {finishOverlay && <FinishOverlay outcome={finishOverlay.outcome} />}

      {paused && (
        <Modal title="Пауза">
          <div className="flex flex-col gap-2">
            <Button onClick={() => setPaused(false)}>Продолжить</Button>
            <Button variant="secondary" onClick={handleManualFinish}>
              Завершить игру
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
