import { useState } from "react";
import EndScreen from "./components/screens/EndScreen";
import GameScreen from "./components/screens/GameScreen";
import StartScreen from "./components/screens/StartScreen";
import type { GameResult, GameSettings, Screen } from "./types/game";

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [settings, setSettings] = useState<GameSettings | null>(null);
  const [result, setResult] = useState<GameResult | null>(null);

  const handleStart = (s: GameSettings) => {
    setSettings(s);
    setResult(null);
    setScreen("game");
  };

  const handleFinish = () => {
    if (!settings) {
      return;
    }
    setResult({
      outcome: "lose",
      reason: "time-out",
      playerName: settings.playerName,
      score: 0,
      bonusesCollected: 0,
      targetBonuses: settings.targetBonuses,
      stats: {
        collected: { star: 0, gem: 0, sun: 0 },
        hit: { rock: 0, fire: 0, log: 0 },
      },
    });
    setScreen("end");
  };

  return (
    <>
      {screen === "start" && <StartScreen onStart={handleStart} />}
      {screen === "game" && settings && (
        <GameScreen settings={settings} onFinish={handleFinish} />
      )}
      {screen === "end" && result && (
        <EndScreen result={result} onRestart={() => setScreen("start")} />
      )}
    </>
  );
}
