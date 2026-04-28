"use client";
import { useState, useRef } from "react";

type Props = {
  variant?: "fab" | "inline";
  className?: string;
};

export default function SOSButton({ variant = "fab", className }: Props) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<number | null>(null);

  const start = () => {
    setHolding(true);
    const t0 = Date.now();
    const tick = () => {
      const p = Math.min(1, (Date.now() - t0) / 1500);
      setProgress(p);
      if (p < 1) ref.current = window.requestAnimationFrame(tick);
      else { setDone(true); window.setTimeout(() => { setDone(false); setProgress(0); setHolding(false); }, 2400); }
    };
    ref.current = window.requestAnimationFrame(tick);
  };
  const stop = () => {
    if (ref.current) cancelAnimationFrame(ref.current);
    if (!done) { setHolding(false); setProgress(0); }
  };

  if (variant === "inline") {
    return (
      <button
        onMouseDown={start} onMouseUp={stop} onMouseLeave={stop}
        onTouchStart={start} onTouchEnd={stop}
        className={`sl-btn sl-btn-emergency w-full sl-anim-pulse-ring ${className ?? ""}`}
        aria-label="Hold SOS for 1.5 seconds to call emergency help"
      >
        {done ? "✓ Help is on the way" : holding ? `Hold… ${Math.round(progress * 100)}%` : "🚨 Hold for SOS"}
      </button>
    );
  }

  return (
    <button
      onMouseDown={start} onMouseUp={stop} onMouseLeave={stop}
      onTouchStart={start} onTouchEnd={stop}
      className={`absolute right-4 bottom-28 z-40 w-14 h-14 rounded-full flex items-center justify-center sl-btn-emergency sl-anim-pulse-ring ${className ?? ""}`}
      aria-label="Emergency SOS — hold to call help"
      style={{ overflow: "hidden" }}
    >
      <span className="font-extrabold text-sm relative z-10">{done ? "✓" : "SOS"}</span>
      {holding && (
        <span aria-hidden style={{
          position: "absolute", inset: 0,
          background: `conic-gradient(#fff ${progress*360}deg, transparent 0)`,
          opacity: 0.35,
        }}/>
      )}
    </button>
  );
}
