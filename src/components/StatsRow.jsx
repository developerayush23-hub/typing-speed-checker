export default function StatsRow({ accuracy, streak, errorCount }) {
  return (
    <div className="flex items-center gap-4 w-full max-w-2xl justify-center">
      <StatPill
        icon="🎯"
        value={`${accuracy}%`}
        label="accuracy"
        color={accuracy >= 90 ? "text-green-400" : accuracy >= 70 ? "text-yellow-400" : "text-red-400"}
      />
      <StatPill
        icon="🔥"
        value={streak}
        label="streak"
        color={streak >= 20 ? "text-pink-400" : streak >= 10 ? "text-orange-400" : "text-white/60"}
      />
      <StatPill
        icon="❌"
        value={errorCount}
        label="errors"
        color={errorCount === 0 ? "text-green-400" : errorCount < 5 ? "text-yellow-400" : "text-red-400"}
      />
    </div>
  );
}

function StatPill({ icon, value, label, color }) {
  return (
    <div className="flex flex-col items-center bg-white/4 border border-white/8 rounded-xl px-5 py-3 min-w-[80px]">
      <span className="text-base mb-1">{icon}</span>
      <span className={`text-xl font-black tabular-nums ${color}`}>{value}</span>
      <span className="text-[10px] text-white/25 uppercase tracking-widest mt-0.5">{label}</span>
    </div>
  );
}
