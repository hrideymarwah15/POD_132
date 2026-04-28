/**
 * MapplsMap — dark SVG mock of the Bahalgarh–Rishihood corridor.
 *
 * HOW TO SWAP TO REAL MAPPLS SDK:
 * 1. Set NEXT_PUBLIC_MAPPLS_KEY in .env.local
 * 2. npm install mappls-web-maps
 * 3. Replace this component with:
 *    import { MapmyIndia } from "mappls-web-maps";
 *    export default function MapplsMap() {
 *      return <MapmyIndia accessToken={process.env.NEXT_PUBLIC_MAPPLS_KEY} ... />
 *    }
 * 4. Style the map container with your dark theme using Mappls style options.
 */

"use client";
import { useEffect, useRef } from "react";
import { ZONES } from "@/lib/data";

interface MapplsMapProps {
  dark?: boolean;
  showVehicle?: boolean;
  vehicleProgress?: number;
  highlight?: { from: string; to: string };
  className?: string;
}

const LANDMARKS = [
  { id: "bahalgarh",  label: "Bahalgarh Chowk",      sub: "NH-44 junction",         cx: "12%",  cy: "76%" },
  { id: "murthal",    label: "Murthal Dhaba Stop",   sub: "NH-44 service lane",     cx: "28%",  cy: "58%" },
  { id: "nh44-svc",   label: "NH-44 Service Lane",   sub: "Sonipat side",           cx: "46%",  cy: "46%" },
  { id: "kundli",     label: "Kundli Border",         sub: "Delhi-Haryana edge",     cx: "64%",  cy: "32%" },
  { id: "rishihood",  label: "Rishihood Gate",        sub: "University main gate",   cx: "84%",  cy: "20%" },
];

// Normalised SVG path points
const PATH_POINTS = [
  { x: 12, y: 76 },
  { x: 28, y: 58 },
  { x: 46, y: 46 },
  { x: 64, y: 32 },
  { x: 84, y: 20 },
];

function pathD(pts: { x: number; y: number }[]) {
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
}

export default function MapplsMap({
  dark = false,
  showVehicle = false,
  vehicleProgress = 0,
  highlight,
  className = "",
}: MapplsMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  // Animate route dash
  useEffect(() => {
    const el = svgRef.current?.querySelector(".route-animated") as SVGPathElement | null;
    if (!el) return;
    const len = el.getTotalLength?.() ?? 200;
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len}`;
    el.style.transition = "stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)";
    requestAnimationFrame(() => { el.style.strokeDashoffset = "0"; });
  }, [highlight?.from, highlight?.to]);

  // Vehicle interpolation
  const vx = PATH_POINTS[0].x + (PATH_POINTS[4].x - PATH_POINTS[0].x) * vehicleProgress;
  const vy = PATH_POINTS[0].y + (PATH_POINTS[4].y - PATH_POINTS[0].y) * vehicleProgress;

  const cyan = "#22D3EE";
  const violet = "#A855F7";
  const gridStroke = dark ? "rgba(255,255,255,0.04)" : "rgba(11,18,32,0.05)";
  const roadStroke = dark ? "rgba(255,255,255,0.10)" : "rgba(11,18,32,0.12)";
  const routeStroke = dark ? cyan : "#0fb5a6";
  const pinFill = dark ? cyan : "#0fb5a6";
  const textFill = dark ? "rgba(240,242,255,0.9)" : "#1f2a3d";
  const subFill = dark ? "rgba(107,114,128,1)" : "#5a6781";
  const bgFrom = dark ? "#0C0E18" : "#eaf3ea";
  const bgTo = dark ? "#080A12" : "#e6eef6";

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-label="Corridor map: Bahalgarh to Rishihood">
      {/* Background */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="mapBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bgFrom} />
            <stop offset="100%" stopColor={bgTo} />
          </linearGradient>
          <radialGradient id="glowCyan" cx="84%" cy="20%" r="30%">
            <stop offset="0%" stopColor={cyan} stopOpacity="0.12" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glowViolet" cx="12%" cy="76%" r="25%">
            <stop offset="0%" stopColor={violet} stopOpacity={dark ? "0.10" : "0"} />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <filter id="pinGlow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="vehicleGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapBg)" />
        {dark && <rect width="100%" height="100%" fill="url(#glowCyan)" />}
        {dark && <rect width="100%" height="100%" fill="url(#glowViolet)" />}
      </svg>

      {/* Grid */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={`v${i}`} x1={`${i * 5.26}%`} y1="0" x2={`${i * 5.26}%`} y2="100%" stroke={gridStroke} strokeWidth="1" />
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={`${i * 5.26}%`} x2="100%" y2={`${i * 5.26}%`} stroke={gridStroke} strokeWidth="1" />
        ))}
      </svg>

      {/* NH-44 highway (background) */}
      <svg ref={svgRef} viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {/* road shadow */}
        <path d={pathD(PATH_POINTS)} fill="none" stroke={roadStroke} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* dashed center */}
        <path d={pathD(PATH_POINTS)} fill="none" stroke={dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.4)"}
          strokeWidth="0.4" strokeDasharray="1.5 2" strokeLinecap="round" />
        {/* active route */}
        <path
          className="route-animated"
          d={pathD(PATH_POINTS)}
          fill="none"
          stroke={routeStroke}
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
        {/* route glow */}
        <path d={pathD(PATH_POINTS)} fill="none" stroke={routeStroke} strokeWidth="2.5"
          strokeLinecap="round" opacity="0.15" />
      </svg>

      {/* Zone pins */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {LANDMARKS.map((lm) => {
          const isHighlighted = highlight && (highlight.from === lm.id || highlight.to === lm.id);
          const isFrom = highlight?.from === lm.id;
          const pinColor = isHighlighted ? (isFrom ? routeStroke : violet) : (dark ? "rgba(255,255,255,0.4)" : "#5a6781");
          const pinRadius = isHighlighted ? 1.4 : 0.9;
          return (
            <g key={lm.id} filter="url(#pinGlow)">
              {/* pulse ring */}
              {isHighlighted && (
                <circle cx={parseFloat(lm.cx)} cy={parseFloat(lm.cy)} r={pinRadius * 2.5}
                  fill="none" stroke={pinColor} strokeWidth="0.3" opacity="0.4">
                  <animate attributeName="r" values={`${pinRadius * 1.5};${pinRadius * 3}`} dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.5;0" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={parseFloat(lm.cx)} cy={parseFloat(lm.cy)} r={pinRadius}
                fill={pinColor} opacity={isHighlighted ? 1 : 0.6} />
            </g>
          );
        })}

        {/* Vehicle dot */}
        {showVehicle && (
          <g filter="url(#vehicleGlow)">
            <circle cx={vx} cy={vy} r="1.6" fill={cyan} opacity="0.25" />
            <circle cx={vx} cy={vy} r="1.0" fill={cyan} />
          </g>
        )}
      </svg>

      {/* Labels (HTML overlay for crisp text) */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {LANDMARKS.map((lm) => {
          const isHighlighted = highlight && (highlight.from === lm.id || highlight.to === lm.id);
          return (
            <div
              key={lm.id}
              style={{
                position: "absolute",
                left: lm.cx,
                top: lm.cy,
                transform: "translate(10px, -50%)",
                transition: "opacity 0.2s",
                opacity: isHighlighted ? 1 : 0.65,
              }}
            >
              <div style={{ fontSize: 10, fontWeight: 700, color: textFill, whiteSpace: "nowrap", lineHeight: 1.2 }}>{lm.label}</div>
              <div style={{ fontSize: 8.5, color: subFill, whiteSpace: "nowrap" }}>{lm.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Powered by Mappls badge */}
      <div style={{
        position: "absolute", bottom: 8, right: 8,
        background: dark ? "rgba(13,15,23,0.80)" : "rgba(255,255,255,0.80)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 8,
        padding: "3px 8px",
        fontSize: 9,
        fontWeight: 600,
        color: dark ? "rgba(255,255,255,0.5)" : "#5a6781",
        display: "flex", alignItems: "center", gap: 4,
      }}>
        <span style={{ color: "#E8472A", fontWeight: 800 }}>M</span> Powered by Mappls
      </div>

      {/* NH-44 label */}
      <div style={{
        position: "absolute", top: "50%", left: "40%",
        transform: "rotate(-28deg) translateY(-50%)",
        fontSize: 9, fontWeight: 700, letterSpacing: "0.08em",
        color: dark ? "rgba(255,255,255,0.25)" : "rgba(11,18,32,0.2)",
        pointerEvents: "none",
      }}>
        NH-44
      </div>
    </div>
  );
}
