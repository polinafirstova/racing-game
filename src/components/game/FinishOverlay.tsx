interface FinishOverlayProps {
  outcome: "win" | "lose" | "aborted";
}

const CONFIG: Record<
  "win" | "lose" | "aborted",
  { bg: string; text: string; label: string }
> = {
  win: {
    bg: "bg-emerald-500/30",
    text: "text-emerald-300",
    label: "ПОБЕДА!",
  },
  lose: {
    bg: "bg-red-600/30",
    text: "text-red-300",
    label: "ПОРАЖЕНИЕ",
  },
  aborted: {
    bg: "bg-slate-500/30",
    text: "text-slate-200",
    label: "ИГРА ЗАВЕРШЕНА",
  },
};

export default function FinishOverlay({ outcome }: FinishOverlayProps) {
  const c = CONFIG[outcome];
  return (
    <div
      className={[
        "pointer-events-none absolute inset-0 z-30 flex items-center justify-center",
        c.bg,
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
