import { useState, useCallback } from "react";
import Header from "./components/Header";
import GameArena from "./components/GameArena";
import ResultScreen from "./components/ResultScreen";
import { useTypingGame } from "./hooks/useTypingGame";
import { useBestScore } from "./hooks/useBestScore";

export default function App() {
  const [mode, setMode] = useState("idle"); // idle | playing | result
  const { bestScore, updateBest } = useBestScore();

  const {
    passage,
    typed,
    wpm,
    accuracy,
    timeLeft,
    duration,
    streak,
    level,
    xp,
    xpNeeded,
    errorCount,
    wpmHistory,
    startGame,
    handleInput,
    resetGame,
  } = useTypingGame({
    onFinish: (stats) => {
      updateBest(stats.wpm);
      setMode("result");
    },
  });

  const handleStart = useCallback(
    (dur) => {
      startGame(dur);
      setMode("playing");
    },
    [startGame]
  );

  const handleRestart = useCallback(() => {
    resetGame();
    setMode("idle");
  }, [resetGame]);

  return (
    <div className="min-h-screen bg-[#0f0a1e] text-white font-display overflow-x-hidden">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-orange-600/10 blur-[100px]" />
        <div className="absolute top-[40%] left-[40%] w-[30vw] h-[30vw] rounded-full bg-yellow-400/5 blur-[80px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          level={level}
          xp={xp}
          xpNeeded={xpNeeded}
          bestScore={bestScore}
          streak={streak}
          mode={mode}
        />

        <main className="flex-1 flex items-center justify-center px-4 py-8">
          {mode === "result" ? (
            <ResultScreen
              wpm={wpm}
              accuracy={accuracy}
              streak={streak}
              errorCount={errorCount}
              wpmHistory={wpmHistory}
              bestScore={bestScore}
              duration={duration}
              onRestart={handleRestart}
            />
          ) : (
            <GameArena
              mode={mode}
              passage={passage}
              typed={typed}
              wpm={wpm}
              accuracy={accuracy}
              timeLeft={timeLeft}
              duration={duration}
              streak={streak}
              errorCount={errorCount}
              onStart={handleStart}
              onInput={handleInput}
            />
          )}
        </main>
      </div>
    </div>
  );
}
