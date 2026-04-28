"use client";
import { ZONES } from "@/lib/data";

type Props = {
  highlight?: { from?: string; to?: string };
  showVehicle?: boolean;
  vehicleProgress?: number; // 0..1 along route
  className?: string;
  dark?: boolean;
};

// Compose smooth path through normalised zone coords
function buildPath() {
  const pts = ZONES.map((z) => `${z.x * 100},${z.y * 100}`);
  // simple polyline; with rounded corners via stroke-linejoin
  return `M ${pts.join(" L ")}`;
}

export default function CorridorMap({
  highlight,
  showVehicle,
  vehicleProgress = 0.4,
  className,
  dark,
}: Props) {
  const fromZone = ZONES.find((z) => z.id === highlight?.from);
  const toZone = ZONES.find((z) => z.id === highlight?.to);

  // compute vehicle pos along straight segments
  const segs = ZONES.length - 1;
  const totalProg = Math.min(1, Math.max(0, vehicleProgress)) * segs;
  const segIdx = Math.min(Math.floor(totalProg), segs - 1);
  const t = totalProg - segIdx;
  const a = ZONES[segIdx], b = ZONES[segIdx + 1];
  const vx = (a.x + (b.x - a.x) * t) * 100;
  const vy = (a.y + (b.y - a.y) * t) * 100;

  return (
    <div className={`relative w-full h-full overflow-hidden ${className ?? ""}`} aria-label="Bahalgarh to Rishihood corridor map">
      {/* terrain layers */}
      <div className="sl-map" />
      <div className="sl-map-grid opacity-40" />

      {/* highway label */}
      <div className="absolute top-3 left-3 sl-chip" style={{ background: "#fff" }}>
        <span style={{ color: "#ff7a1a" }}>●</span> NH-44 corridor · Sonipat
      </div>

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        {/* river / land hint */}
        <path d="M 0,90 Q 30,80 60,88 T 100,82" stroke={dark ? "#1f2940" : "#cfe0d4"} strokeWidth={6} fill="none" opacity={0.6}/>
        {/* highway */}
        <path d={buildPath()} stroke={dark ? "#2a3654" : "#cdd5e6"} strokeWidth={4.6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={buildPath()} stroke={dark ? "#0fb5a6" : "#0fb5a6"} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeDasharray="2 3" style={{ animation: "sl-route-dash 2.4s linear infinite" }}/>

        {/* highlight from→to as glow */}
        {fromZone && toZone && (
          <line x1={fromZone.x*100} y1={fromZone.y*100} x2={toZone.x*100} y2={toZone.y*100}
            stroke="#ff7a1a" strokeWidth={2.2} strokeDasharray="3 2" opacity={0.9} />
        )}

        {/* zones */}
        {ZONES.map((z) => {
          const isHi = z.id === highlight?.from || z.id === highlight?.to;
          return (
            <g key={z.id}>
              <circle cx={z.x*100} cy={z.y*100} r={isHi ? 2.2 : 1.6} fill={isHi ? "#ff7a1a" : "#0b1220"} />
              <circle cx={z.x*100} cy={z.y*100} r={isHi ? 4 : 2.8} fill={isHi ? "#ff7a1a" : "#0fb5a6"} opacity={0.18} />
            </g>
          );
        })}

        {/* vehicle */}
        {showVehicle && (
          <g style={{ transition: "transform 600ms cubic-bezier(.2,.8,.2,1)" }}>
            <circle cx={vx} cy={vy} r={3.2} fill="#0b1220"/>
            <circle cx={vx} cy={vy} r={6} fill="#0b1220" opacity={0.18}>
              <animate attributeName="r" values="3;7;3" dur="1.6s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.4;0;0.4" dur="1.6s" repeatCount="indefinite"/>
            </circle>
          </g>
        )}
      </svg>

      {/* zone labels (HTML for crisp text) */}
      {ZONES.map((z) => (
        <div
          key={z.id}
          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none"
          style={{ left: `${z.x * 100}%`, top: `${z.y * 100}%`, marginTop: -8 }}
        >
          <div className="sl-chip text-[10px]" style={dark ? { background: "#111828", color: "#e8edf7", borderColor: "#1f2940" } : undefined}>
            {z.name}
          </div>
        </div>
      ))}
    </div>
  );
}
