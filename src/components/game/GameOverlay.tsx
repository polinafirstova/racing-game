import { useEffect, useRef, useState } from "react";
import { GAME_CONFIG } from "../../config/game";

export type OverlayVariant = "win" | "lose" | "aborted" | "test-intro";

interface GameOverlayProps {
  variant: OverlayVariant;
  durationMs?: number;
  onDone?: () => void;
}

const CONFIG: Record<
  OverlayVariant,
  { bg: string; text: string; label: string }
> = {
  win: { bg: "bg-emerald-500/30", text: "text-emerald-300", label: "ПОБЕДА!" },
  lose: { bg: "bg-red-600/30", text: "text-red-300", label: "ПОРАЖЕНИЕ" },
  aborted: {
    bg: "bg-slate-500/30",
    text: "text-slate-200",
    label: "ИГРА ЗАВЕРШЕНА",
  },
  "test-intro": {
    bg: "bg-fuchsia-500/30",
    text: "text-fuchsia-300",
    label: "ТЕСТОВЫЙ РЕЖИМ",
  },
};

const FADE_MS = 400;

export default function GameOverlay({
  variant,
  durationMs = GAME_CONFIG.finishOverlayMs,
  onDone,
}: GameOverlayProps) {
  const [fading, setFading] = useState(false);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const fadeTimer = setTimeout(
      () => setFading(true),
      Math.max(0, durationMs - FADE_MS),
    );
    const doneTimer = setTimeout(() => onDoneRef.current?.(), durationMs);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [durationMs]);

  const c = CONFIG[variant];
  return (
    <div
      className={[
        "pointer-events-none absolute inset-0 z-30 flex items-center justify-center",
        c.bg,
        fading ? "overlay-fade-out" : "",
      ].join(" ")}
    >
      <span
        className={[
          "finish-text text-6xl font-extrabold tracking-wider",
          c.text,
        ].join(" ")}
      >
        {c.label}
      </span>
    </div>
  );
}
