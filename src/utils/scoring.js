export function calcWPM(typed, passage, elapsedSeconds) {
  if (!elapsedSeconds || elapsedSeconds < 1) return 0;
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === passage[i]) correct++;
  }
  const words = correct / 5;
  const minutes = elapsedSeconds / 60;
  return Math.round(words / minutes);
}

export function calcAccuracy(typed, passage) {
  if (!typed.length) return 100;
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === passage[i]) correct++;
  }
  return Math.round((correct / typed.length) * 100);
}

export function calcLevel(totalXP) {
  return Math.floor(totalXP / 200) + 1;
}

export function calcXP(wpm, accuracy) {
  return Math.round((wpm * accuracy) / 100);
}

export function getWpmLabel(wpm) {
  if (wpm < 30) return { label: "Beginner", color: "#94a3b8" };
  if (wpm < 50) return { label: "Casual", color: "#fbbf24" };
  if (wpm < 70) return { label: "Intermediate", color: "#f97316" };
  if (wpm < 90) return { label: "Advanced", color: "#ef4444" };
  if (wpm < 120) return { label: "Expert", color: "#a855f7" };
  return { label: "Legendary", color: "#ec4899" };
}
