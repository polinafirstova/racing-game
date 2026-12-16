import type { FormEvent } from "react";
import { useState } from "react";
import { DEFAULTS, VALIDATION } from "../../config/validation";
import type { GameSettings } from "../../types";
import {
  validateIntInRange,
  validateName,
  validateTimer,
} from "../../utils/validation";
import HelpPopover from "../game/HelpPopover";
import Button from "../ui/Button";
import Input from "../ui/Input";
import NumberInput from "../ui/NumberInput";

interface StartScreenProps {
  onStart: (settings: GameSettings) => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [playerName, setPlayerName] = useState(DEFAULTS.playerName);
  const [targetBonuses, setTargetBonuses] = useState(DEFAULTS.targetBonuses);
  const [lives, setLives] = useState(DEFAULTS.lives);
  const [timerMinutes, setTimerMinutes] = useState(DEFAULTS.timerMinutes);
  const [timerSeconds, setTimerSeconds] = useState(DEFAULTS.timerSeconds);

  const nameError = validateName(playerName);
  const bonusesError = validateIntInRange(
    targetBonuses,
    VALIDATION.bonusesMin,
    VALIDATION.bonusesMax,
    "Бонусы",
  );
  const livesError = validateIntInRange(
    lives,
    VALIDATION.livesMin,
    VALIDATION.livesMax,
    "Жизни",
  );
  const timerError = validateTimer(timerMinutes, timerSeconds);

  const isValid = !nameError && !bonusesError && !livesError && !timerError;

  const handleStart = () => {
    if (!isValid) {
      return;
    }
    onStart({
      playerName: playerName.trim(),
      targetBonuses: Number(targetBonuses),
      lives: Number(lives),
      timerSeconds: Number(timerMinutes) * 60 + Number(timerSeconds),
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleStart();
  };

  const handleReset = () => {
    setPlayerName(DEFAULTS.playerName);
    setTargetBonuses(DEFAULTS.targetBonuses);
    setLives(DEFAULTS.lives);
    setTimerMinutes(DEFAULTS.timerMinutes);
    setTimerSeconds(DEFAULTS.timerSeconds);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-slate-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-bold text-center text-emerald-400">
          Гонки
        </h1>
        <p className="text-center text-slate-400 text-sm flex items-center justify-center gap-2">
          Уворачивайся от препятствий и собирай бонусы
          <HelpPopover />
        </p>

        <div className="space-y-4">
          <Input
            label="Имя игрока"
            type="text"
            value={playerName}
            error={nameError}
            onChange={(e) => setPlayerName(e.target.value)}
          />
          <NumberInput
            label="Бонусов для победы"
            min={VALIDATION.bonusesMin}
            max={VALIDATION.bonusesMax}
            value={targetBonuses}
            error={bonusesError}
            onChange={(e) => setTargetBonuses(e.target.value)}
          />
          <NumberInput
            label="Количество жизней"
            min={VALIDATION.livesMin}
            max={VALIDATION.livesMax}
            value={lives}
            error={livesError}
            onChange={(e) => setLives(e.target.value)}
          />

          <div>
            <span className="text-sm text-slate-300">Таймер (мм:сс)</span>
            <div className="mt-1 flex items-center gap-2">
              <NumberInput
                label=""
                min={0}
                max={VALIDATION.timerMaxMinutes}
                value={timerMinutes}
                onChange={(e) => setTimerMinutes(e.target.value)}
                className="mt-0"
              />
              <span className="text-slate-400">:</span>
              <NumberInput
                label=""
                min={0}
                max={VALIDATION.timerSecondsMax}
                value={timerSeconds}
                onChange={(e) => setTimerSeconds(e.target.value)}
                className="mt-0"
              />
            </div>
            {timerError && (
              <span className="mt-1 block text-xs text-red-400">
                {timerError}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={handleReset}
            className="flex-1"
          >
            Сбросить
          </Button>
          <Button type="submit" disabled={!isValid} className="flex-1">
            Начать игру
          </Button>
        </div>
      </form>
    </div>
  );
}
