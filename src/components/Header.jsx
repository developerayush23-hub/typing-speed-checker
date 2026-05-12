export default function Header({ level, xp, xpNeeded, bestScore, streak, mode }) {
  const xpPercent = Math.round((xp / xpNeeded) * 100);

  return (
    <header className="w-full px-6 py-4 flex items-center justify-between border-b border-white/5">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-sm font-bold text-black">
          ⚡
        </div>
        <span className="font-bold text-lg tracking-tight text-white">
          TypeRush
        </span>
      </div>

      {/* Center — XP Bar */}
      <div className="hidden sm:flex flex-col items-center gap-1 min-w-[200px]">
        <div className="flex items-center justify-between w-full text-xs text-white/40 mb-1">
          <span className="text-amber-400 font-semibold">LVL {level}</span>
          <span>{xp} / {xpNeeded} XP</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-700"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
      </div>

      {/* Right stats */}
      <div className="flex items-center gap-4">
        {streak >= 5 && mode === "playing" && (
          <div className="flex items-center gap-1 text-orange-400 text-sm font-semibold animate-pulse">
            🔥 {streak}
          </div>
        )}
        {bestScore > 0 && (
          <div className="text-right">
            <div className="text-xs text-white/30">best</div>
            <div className="text-sm font-bold text-amber-400">{bestScore} WPM</div>
          </div>
        )}
      </div>
    </header>
  );
}
