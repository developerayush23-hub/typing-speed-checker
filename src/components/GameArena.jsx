import { useEffect, useCallback } from "react";
import RadialMeter from "./RadialMeter";
import TypingDisplay from "./TypingDisplay";
import StatsRow from "./StatsRow";
import DurationSelector from "./DurationSelector";

export default function GameArena({
  mode,
  passage,
  typed,
  wpm,
  accuracy,
  timeLeft,
  duration,
  streak,
  errorCount,
  onStart,
  onInput,
}) {
  // Handle keyboard input
  const handleKeyDown = useCallback(
    (e) => {
      if (mode !== "playing") return;

      if (e.key === "Backspace") {
        onInput(typed.slice(0, -1));
        return;
      }

      if (e.key.length === 1) {
        onInput(typed + e.key);
      }
    },
    [mode, typed, onInput]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (mode === "idle") {
    return (
      <div className="flex flex-col items-center justify-center gap-12">
        {/* Decorative idle meter */}
        <div className="opacity-30">
          <RadialMeter wpm={0} timeLeft={60} duration={60} />
        </div>
        <DurationSelector onStart={onStart} />
      </div>
    );
  }

  const streakBonusActive = streak >= 10;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-3xl">
      {/* Streak celebration */}
      {streakBonusActive && (
        <div className="animate-bounce text-sm font-bold text-orange-400 tracking-widest uppercase">
          🔥 Combo x{streak} — Keep going!
        </div>
      )}

      {/* Radial meter */}
      <RadialMeter wpm={wpm} timeLeft={timeLeft} duration={duration} />

      {/* Typing area */}
      <TypingDisplay passage={passage} typed={typed} isActive={mode === "playing"} />

      {/* Stats */}
      <StatsRow accuracy={accuracy} streak={streak} errorCount={errorCount} />

      <p className="text-xs text-white/20 mt-2">
        Just start typing — no need to click anywhere
      </p>
    </div>
  );
}
