import type { RefObject } from "react";
import { useEffect, useRef } from "react";
import type { KeysState } from "../types";

export function useKeyboard(): RefObject<KeysState> {
  const keysRef = useRef<KeysState>({ left: false, right: false });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowLeft" ||
        e.key === "a" ||
        e.key === "A" ||
        e.key === "ф" ||
        e.key === "Ф"
      ) {
        keysRef.current.left = true;
        e.preventDefault();
      }
      if (
        e.key === "ArrowRight" ||
        e.key === "d" ||
        e.key === "D" ||
        e.key === "в" ||
        e.key === "В"
      ) {
        keysRef.current.right = true;
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowLeft" ||
        e.key === "a" ||
        e.key === "A" ||
        e.key === "ф" ||
        e.key === "Ф"
      ) {
        keysRef.current.left = false;
      }
      if (
        e.key === "ArrowRight" ||
        e.key === "d" ||
        e.key === "D" ||
        e.key === "в" ||
        e.key === "В"
      ) {
        keysRef.current.right = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return keysRef;
}
