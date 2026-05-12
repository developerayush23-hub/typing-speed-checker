import { useState } from "react";

const durations = [
  { label: "15s", value: 15 },
  { label: "30s", value: 30 },
  { label: "60s", value: 60 },
  { label: "120s", value: 120 },
];

export default function DurationSelector({ onStart }) {
  const [selected, setSelected] = useState(60);

  return (
    <div className="flex flex-col items-center gap-8">
      <div>
        <h2 className="text-center text-2xl font-bold text-white/80 mb-2">
          Ready to race?
        </h2>
        <p className="text-center text-sm text-white/30">
          Choose your challenge duration and start typing
        </p>
      </div>

      {/* Duration pills */}
      <div className="flex gap-3">
        {durations.map((d) => (
          <button
            key={d.value}
            onClick={() => setSelected(d.value)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
              selected === d.value
                ? "bg-amber-400 text-black border-amber-400 scale-105"
                : "bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white/80"
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Start button */}
      <button
        onClick={() => onStart(selected)}
        className="group relative px-10 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black text-lg tracking-tight overflow-hidden transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/20"
      >
        <span className="relative z-10">Start Typing ⚡</span>
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>
    </div>
  );
}
