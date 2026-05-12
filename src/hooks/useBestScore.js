import { useState } from "react";

export function useBestScore() {
  const [bestScore, setBestScore] = useState(0);

  const updateBest = (wpm) => {
    if (wpm > bestScore) setBestScore(wpm);
  };

  return { bestScore, updateBest };
}
