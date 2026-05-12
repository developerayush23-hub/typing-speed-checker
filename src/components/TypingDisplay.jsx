import { useRef, useEffect } from "react";

export default function TypingDisplay({ passage, typed, isActive }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isActive && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActive]);

  const chars = passage.split("").map((char, i) => {
    let state = "upcoming";
    if (i < typed.length) {
      state = typed[i] === char ? "correct" : "wrong";
    } else if (i === typed.length) {
      state = "cursor";
    }
    return { char, state };
  });

  return (
    <div className="w-full max-w-2xl">
      {/* Text display */}
      <div className="relative bg-white/3 border border-white/8 rounded-2xl p-6 mb-4 min-h-[100px]">
        <p className="font-mono text-lg leading-relaxed tracking-wide select-none">
          {chars.map(({ char, state }, i) => (
            <span
              key={i}
              className={
                state === "correct"
                  ? "text-amber-400"
                  : state === "wrong"
                  ? "text-red-500 bg-red-500/20 rounded"
                  : state === "cursor"
                  ? "text-white"
                  : "text-white/20"
              }
            >
              {state === "cursor" ? (
                <>
                  <span className="animate-blink border-l-2 border-amber-400 ml-px" />
                  {char}
                </>
              ) : (
                char
              )}
            </span>
          ))}
        </p>
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/5 rounded-b-2xl overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-200"
            style={{
              width: `${passage ? (typed.length / passage.length) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="text"
        value={typed}
        readOnly
        className="absolute opacity-0 w-0 h-0 pointer-events-none"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
}
