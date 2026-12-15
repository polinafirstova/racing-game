import { CAR_SPRITE, SPRITES } from "../../config/sprites";
import type { GameObject } from "../../types";

interface GameFieldProps {
  objects?: GameObject[];
  carX?: number;
}

const CAR_SIZE = 12;

export default function GameField({ objects = [], carX = 50 }: GameFieldProps) {
  return (
    <div className="flex-1 relative bg-slate-950 rounded-xl border border-slate-700 overflow-hidden">
      {objects.map((obj) => (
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
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}

      <img
        src={CAR_SPRITE}
        alt="Машина игрока"
        draggable={false}
        className="absolute select-none"
        style={{
          left: `${carX}%`,
          bottom: "4%",
          width: `${CAR_SIZE}%`,
          height: "auto",
          transform: "translateX(-50%)",
        }}
      />
    </div>
  );
}
