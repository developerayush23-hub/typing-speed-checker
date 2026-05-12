import { useState, useEffect, useRef, useCallback } from "react";
import { getRandomPassage } from "../data/passages";
import { calcWPM, calcAccuracy, calcLevel, calcXP } from "../utils/scoring";

export function useTypingGame({ onFinish }) {
  const [passage, setPassage] = useState("");
  const [typed, setTyped] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [duration, setDuration] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [wpmHistory, setWpmHistory] = useState([]);
  const [streak, setStreak] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [xp, setXP] = useState(120);
  const [xpNeeded] = useState(200);
  const intervalRef = useRef(null);
  const lastCorrectRef = useRef(0);
  const historyIntervalRef = useRef(null);

  const wpm = isRunning || typed.length > 0
    ? calcWPM(typed, passage, duration - timeLeft)
    : 0;

  const accuracy = typed.length > 0
    ? calcAccuracy(typed, passage)
    : 100;

  const level = calcLevel(xp + calcXP(wpm, accuracy));

  const startGame = useCallback((dur = 60) => {
    const p = getRandomPassage();
    setPassage(p);
    setTyped("");
    setTimeLeft(dur);
    setDuration(dur);
    setIsRunning(true);
    setStartTime(Date.now());
    setWpmHistory([]);
    setStreak(0);
    setErrorCount(0);
    lastCorrectRef.current = 0;
  }, []);

  const resetGame = useCallback(() => {
    clearInterval(intervalRef.current);
    clearInterval(historyIntervalRef.current);
    setIsRunning(false);
    setTyped("");
    setPassage("");
    setWpmHistory([]);
    setStreak(0);
    setErrorCount(0);
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          clearInterval(historyIntervalRef.current);
          setIsRunning(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning) return;
    historyIntervalRef.current = setInterval(() => {
      setWpmHistory((h) => [...h, wpm]);
    }, 2000);
    return () => clearInterval(historyIntervalRef.current);
  }, [isRunning, wpm]);

  useEffect(() => {
    if (timeLeft === 0 && !isRunning) {
      const finalWpm = calcWPM(typed, passage, duration);
      const finalAcc = calcAccuracy(typed, passage);
      setXP((x) => x + calcXP(finalWpm, finalAcc));
      onFinish({ wpm: finalWpm, accuracy: finalAcc });
    }
  }, [timeLeft, isRunning]);

  const handleInput = useCallback(
    (value) => {
      if (!isRunning) return;
      const newTyped = value;
      const prevLen = typed.length;
      const newLen = newTyped.length;

      if (newLen > prevLen) {
        const idx = newLen - 1;
        if (passage[idx] === newTyped[idx]) {
          setStreak((s) => s + 1);
        } else {
          setStreak(0);
          setErrorCount((e) => e + 1);
        }
      }

      setTyped(newTyped);

      if (newTyped.length >= passage.length) {
        clearInterval(intervalRef.current);
        clearInterval(historyIntervalRef.current);
        setIsRunning(false);
        const elapsed = (Date.now() - startTime) / 1000;
        const finalWpm = calcWPM(newTyped, passage, elapsed);
        const finalAcc = calcAccuracy(newTyped, passage);
        setXP((x) => x + calcXP(finalWpm, finalAcc));
        onFinish({ wpm: finalWpm, accuracy: finalAcc });
      }
    },
    [isRunning, typed, passage, startTime, onFinish]
  );

  return {
    passage,
    typed,
    wpm,
    accuracy,
    timeLeft,
    duration,
    streak,
    level,
    xp: xp % xpNeeded,
    xpNeeded,
    errorCount,
    wpmHistory,
    startGame,
    handleInput,
    resetGame,
  };
}
