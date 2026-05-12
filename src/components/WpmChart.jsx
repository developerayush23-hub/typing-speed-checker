export default function WpmChart({ wpmHistory }) {
  if (!wpmHistory || wpmHistory.length < 2) return null;

  const max = Math.max(...wpmHistory, 10);
  const width = 300;
  const height = 80;
  const pad = 10;

  const points = wpmHistory.map((v, i) => {
    const x = pad + (i / (wpmHistory.length - 1)) * (width - pad * 2);
    const y = height - pad - (v / max) * (height - pad * 2);
    return `${x},${y}`;
  });

  const polyline = points.join(" ");
  const firstPt = points[0];
  const lastPt = points[points.length - 1];
  const areaPoints = `${pad},${height - pad} ${polyline} ${width - pad},${height - pad}`;

  return (
    <div className="w-full">
      <div className="text-xs text-white/30 mb-2 uppercase tracking-widest">WPM over time</div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        style={{ maxHeight: 80 }}
      >
        {/* Area fill */}
        <polygon
          points={areaPoints}
          fill="url(#grad)"
          opacity="0.3"
        />
        {/* Line */}
        <polyline
          points={polyline}
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Dots */}
        {points.map((pt, i) => {
          const [x, y] = pt.split(",");
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill="#fbbf24"
            />
          );
        })}
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
