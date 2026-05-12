import WpmChart from "./WpmChart";
import { getWpmLabel } from "../utils/scoring";

export default function ResultScreen({
  wpm,
  accuracy,
  streak,
  errorCount,
  wpmHistory,
  bestScore,
  duration,
  onRestart,
}) {
  const { label, color } = getWpmLabel(wpm);
  const isNewBest = wpm >= bestScore && wpm > 0;

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-lg animate-fadeIn">
      {/* Title */}
      <div className="text-center">
        {isNewBest && (
          <div className="text-sm font-bold text-amber-400 tracking-widest uppercase mb-2 animate-bounce">
            🏆 New Personal Best!
          </div>
        )}
        <h2 className="text-4xl font-black text-white">Test Complete</h2>
        <div
          className="text-sm font-semibold mt-1 tracking-widest uppercase"
          style={{ color }}
        >
          {label}
        </div>
      </div>

      {/* Main score card */}
      <div className="w-full bg-white/4 border border-white/8 rounded-3xl p-8 text-center">
        <div
          className="text-8xl font-black tabular-nums"
          style={{ color, textShadow: `0 0 40px ${color}55` }}
        >
          {wpm}
        </div>
        <div className="text-white/30 text-sm uppercase tracking-widest mt-2">
          words per minute
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4 w-full">
        <ResultStat label="Accuracy" value={`${accuracy}%`} icon="🎯"
          color={accuracy >= 90 ? "#4ade80" : accuracy >= 70 ? "#fbbf24" : "#f87171"} />
        <ResultStat label="Best Streak" value={streak} icon="🔥"
          color={streak >= 20 ? "#ec4899" : streak >= 10 ? "#f97316" : "#94a3b8"} />
        <ResultStat label="Errors" value={errorCount} icon="❌"
          color={errorCount === 0 ? "#4ade80" : errorCount < 5 ? "#fbbf24" : "#f87171"} />
      </div>

      {/* Chart */}
      <div className="w-full bg-white/4 border border-white/8 rounded-2xl p-5">
        <WpmChart wpmHistory={wpmHistory} />
      </div>

      {/* CTA */}
      <div className="flex gap-4">
        <button
          onClick={onRestart}
          className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black text-base hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-amber-500/20"
        >
          Play Again ⚡
        </button>
      </div>
    </div>
  );
}

function ResultStat({ label, value, icon, color }) {
  return (
    <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-2xl p-4">
      <span className="text-xl mb-2">{icon}</span>
      <span className="text-2xl font-black" style={{ color }}>{value}</span>
      <span className="text-[10px] text-white/25 uppercase tracking-widest mt-1">{label}</span>
    </div>
  );
}
