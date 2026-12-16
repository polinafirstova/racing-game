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
import { isTestMode } from "../../utils/testMode";
import GameField from "../game/GameField";
import GameOverlay from "../game/GameOverlay";
import HelpPanel from "../game/HelpPanel";
import HitEffect from "../game/HitEffect";
import Hud from "../game/Hud";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

interface GameScreenProps {
  settings: GameSettings;
  onFinish: (result: GameResult) => void;
}

export default function GameScreen({ settings, onFinish }: GameScreenProps) {
  const testMode = isTestMode(settings.playerName);
  const [paused, setPaused] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [intro, setIntro] = useState(testMode);
  const [hitFlash, setHitFlash] = useState(false);
  const hitFlashTimerRef = useRef(0);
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
    if (!intro) {
      return;
    }
    const t = setTimeout(() => setIntro(false), 1800);
    return () => clearTimeout(t);
  }, [intro]);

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
    if (paused || intro || helpOpen) {
      return;
    }
    if (stepFinish(dt)) {
      return;
    }
    if (stepHitPause(dt)) {
      return;
    }

    if (hitFlashTimerRef.current > 0) {
      hitFlashTimerRef.current -= dt * 1000;
      if (hitFlashTimerRef.current <= 0) {
        setHitFlash(false);
      }
    }

    if (goalReachedRef.current) {
      const result = stepGame({
        snapshot: game.snapshotRef.current,
        dt,
        fieldW: fieldSize.width,
        fieldH: fieldSize.height,
        keys: { left: false, right: false },
        targetBonuses: settings.targetBonuses,
        isTestMode: testMode,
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
      isTestMode: testMode,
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
      if (testMode) {
        setHitFlash(true);
        hitFlashTimerRef.current = 250;
      } else if (result.events.livesLost && result.snapshot.livesLeft <= 0) {
        startHitPause(() => {
          finishGame(makeResult("lose", "lives-lost"));
        });
        game.resetAfterHit();
      } else {
        startHitPause();
        game.resetAfterHit();
      }
    }
  });

  const handleManualFinish = () => {
    setPaused(false);
    setHelpOpen(false);
    finishGame(makeResult("aborted", "aborted"));
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col p-4 gap-4">
      <Hud
        settings={settings}
        timerSecondsLeft={game.timerSecondsLeft}
        elapsed={game.elapsed}
        bonusesCollected={game.bonusesCollected}
        score={game.score}
        livesLeft={game.livesLeft}
        onPause={() => setPaused(true)}
        onHelp={() => setHelpOpen(true)}
      />

      <GameField objects={game.objects} carX={game.carX} fieldRef={fieldRef} />
      {hitEffect && <HitEffect />}
      {hitFlash && (
        <div className="pointer-events-none fixed inset-0 z-20 bg-red-500/20" />
      )}
      {intro && (
        <GameOverlay
          variant="test-intro"
          durationMs={1800}
          onDone={() => setIntro(false)}
        />
      )}
      {finishOverlay && <GameOverlay variant={finishOverlay.outcome} />}

      {helpOpen && (
        <Modal title="Правила и управление">
          <div className="max-h-[70vh] overflow-y-auto">
            <HelpPanel compact />
          </div>
          <Button onClick={() => setHelpOpen(false)} className="w-full">
            Понятно
          </Button>
        </Modal>
      )}

      {paused && !helpOpen && (
        <Modal title="Пауза">
          <div className="flex flex-col gap-2">
            <Button onClick={() => setPaused(false)}>Продолжить</Button>
            <Button variant="secondary" onClick={handleManualFinish}>
              Завершить игру
            </Button>
          </div>
          <div className="max-h-[40vh] overflow-y-auto">
            <HelpPanel compact />
          </div>
        </Modal>
      )}
    </div>
  );
}
