import { useState } from "react";
import EndScreen from "./components/screens/EndScreen";
import GameScreen from "./components/screens/GameScreen";
import StartScreen from "./components/screens/StartScreen";
import type { GameResult, GameSettings, Screen } from "./types";

export default function App() {
  const [screen, setScreen] = useState<Screen>("start");
  const [settings, setSettings] = useState<GameSettings | null>(null);
  const [result, setResult] = useState<GameResult | null>(null);

  const handleStart = (s: GameSettings) => {
    setSettings(s);
    setResult(null);
    setScreen("game");
  };

  const handleFinish = (result: GameResult) => {
    setResult(result);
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
