const passages = [
  "the quick brown fox jumps over the lazy dog while the sun sets behind the mountains casting long shadows across the golden fields",
  "typing fast is not just about speed but also accuracy every keystroke matters when you are building great software and clear communication",
  "practice makes perfect and every second you spend honing your skills brings you closer to mastering the keyboard like a true professional",
  "the universe is vast and full of wonders waiting to be discovered by those who are curious enough to look beyond what they already know",
  "great code is written not once but many times each iteration refining the logic until it is clean fast and easy for others to understand",
  "the art of writing lies in finding the perfect words to express a thought that feels too large and too complex to be captured in any language",
  "focus is a superpower in a world full of distractions the ability to sit down and type without losing your train of thought sets champions apart",
  "every champion was once a beginner who refused to give up keep pushing your limits and one day your fingers will dance across the keys effortlessly",
];

export function getRandomPassage() {
  return passages[Math.floor(Math.random() * passages.length)];
}
