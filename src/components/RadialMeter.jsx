export default function RadialMeter({ wpm, maxWpm = 150, timeLeft, duration }) {
  const radius = 80;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;

  // 270 degree arc (from 135deg to 45deg going clockwise)
  const arcFraction = 0.75;
  const arcLength = circumference * arcFraction;
  const gapLength = circumference * (1 - arcFraction);

  const progress = Math.min(wpm / maxWpm, 1);
  const filledArc = arcLength * progress;
  const emptyArc = arcLength - filledArc;

  // Color stops based on WPM
  const getColor = () => {
    if (wpm < 30) return "#94a3b8";
    if (wpm < 50) return "#fbbf24";
    if (wpm < 70) return "#f97316";
    if (wpm < 90) return "#ef4444";
    if (wpm < 120) return "#a855f7";
    return "#ec4899";
  };

  const color = getColor();
  const timerProgress = timeLeft / duration;

  return (
    <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-[135deg]">
        {/* Outer timer ring */}
        <circle
          cx="100"
          cy="100"
          r={normalizedRadius + 16}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="4"
          strokeDasharray={`${arcLength} ${gapLength}`}
          strokeLinecap="round"
        />
        <circle
          cx="100"
          cy="100"
          r={normalizedRadius + 16}
          fill="none"
          stroke="rgba(251,191,36,0.25)"
          strokeWidth="4"
          strokeDasharray={`${arcLength * timerProgress} ${circumference - arcLength * timerProgress}`}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />

        {/* Background arc */}
        <circle
          cx="100"
          cy="100"
          r={normalizedRadius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          strokeDasharray={`${arcLength} ${gapLength}`}
          strokeLinecap="round"
        />

        {/* WPM fill arc */}
        <circle
          cx="100"
          cy="100"
          r={normalizedRadius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${filledArc} ${emptyArc + gapLength}`}
          strokeLinecap="round"
          className="transition-all duration-300"
          style={{ filter: `drop-shadow(0 0 8px ${color}88)` }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div
          className="text-5xl font-black tabular-nums transition-colors duration-300"
          style={{ color }}
        >
          {wpm}
        </div>
        <div className="text-xs font-semibold text-white/30 tracking-[0.2em] uppercase mt-1">
          WPM
        </div>
        <div className="text-xs text-white/20 mt-1 tabular-nums">
          {timeLeft}s
        </div>
      </div>
    </div>
  );
}
