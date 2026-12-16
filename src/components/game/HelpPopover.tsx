import { useEffect, useRef, useState } from "react";
import HelpPanel from "./HelpPanel";

export default function HelpPopover() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const visible = open || hovered || pinned;

  useEffect(() => {
    if (!pinned) {
      return;
    }
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        e.target instanceof Node &&
        !containerRef.current.contains(e.target)
      ) {
        setPinned(false);
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(false);
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  const handleClick = () => {
    setOpen((prev) => !prev);
    setPinned((prev) => !prev);
  };

  return (
    <div
      ref={containerRef}
      className="relative inline-flex"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label="Правила и управление"
        className="w-5 h-5 rounded-full border border-slate-500 text-slate-300 text-xs leading-none flex items-center justify-center hover:border-slate-300 hover:text-slate-100 transition-colors"
      >
        ?
      </button>

      {visible && (
        <div className="absolute left-1/2 -translate-x-1/2 top-7 z-40 w-[min(380px,90vw)]">
          <HelpPanel compact />
        </div>
      )}
    </div>
  );
}
