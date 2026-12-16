import type { RefObject } from "react";
import { GAME_CONFIG } from "../../config/game";
import { CAR_SPRITE, SPRITES } from "../../config/sprites";
import type { GameObject } from "../../types";

interface GameFieldProps {
  objects?: GameObject[];
  carX?: number;
  fieldRef?: RefObject<HTMLDivElement | null>;
}

export default function GameField({
  objects = [],
  carX = 50,
  fieldRef,
}: GameFieldProps) {
  return (
    <div
      ref={fieldRef}
      className="flex-1 relative bg-slate-950 rounded-xl border border-slate-700 overflow-hidden"
    >
      {objects.map((obj) => {
        const progress = obj.vanishing ? (obj.vanishProgress ?? 0) : 0;
        const scale = 1 - progress;
        const opacity = 1 - progress;
        return (
          <img
            key={obj.id}
            src={SPRITES[obj.type]}
            alt=""
            draggable={false}
            className="absolute select-none"
            style={{
              left: `${obj.x}%`,
              top: `${obj.y}%`,
              width: `${obj.size}%`,
              height: "auto",
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity,
            }}
          />
        );
      })}

      <img
        src={CAR_SPRITE}
        alt="Машина игрока"
        draggable={false}
        className="absolute select-none"
        style={{
          left: `${carX}%`,
          bottom: "4%",
          width: `${GAME_CONFIG.carSize}%`,
          height: "auto",
          transform: "translateX(-50%)",
        }}
      />
    </div>
  );
}
