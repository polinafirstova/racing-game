interface FinishOverlayProps {
  outcome: "win" | "lose";
}

export default function FinishOverlay({ outcome }: FinishOverlayProps) {
  const isWin = outcome === "win";
  return (
    <div
      className={[
        "pointer-events-none absolute inset-0 z-30 flex items-center justify-center",
        isWin ? "bg-emerald-500/30" : "bg-red-600/30",
      ].join(" ")}
    >
      <span
        className={[
          "finish-text text-6xl font-extrabold tracking-wider",
          isWin ? "text-emerald-300" : "text-red-300",
        ].join(" ")}
      >
        {isWin ? "ПОБЕДА!" : "ПОРАЖЕНИЕ"}
      </span>
    </div>
  );
}
