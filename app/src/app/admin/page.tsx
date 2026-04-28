"use client";
import { useState, useEffect, useRef } from "react";
import {
  LineChart, Line, AreaChart, Area, ResponsiveContainer,
  XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import { DRIVERS, ZONES } from "@/lib/data";

/* ─── Palette tokens ─────────────────────────────────────────── */
const C = {
  bg:     "#05060A",
  panel:  "#0D0F17",
  border: "rgba(255,255,255,0.07)",
  cyan:   "#22D3EE",
  violet: "#A855F7",
  lime:   "#BEF264",
  sos:    "#FF3B5C",
  muted:  "#6B7280",
  text:   "#F0F2FF",
  sub:    "#9CA3AF",
};

/* ─── Synthetic data ─────────────────────────────────────────── */
const ridesData = [
  { t:"06:00", rides:4 }, { t:"07:00", rides:18 }, { t:"08:00", rides:34 },
  { t:"09:00", rides:29 }, { t:"10:00", rides:16 }, { t:"11:00", rides:11 },
  { t:"12:00", rides:14 }, { t:"13:00", rides:22 }, { t:"14:00", rides:19 },
  { t:"15:00", rides:15 }, { t:"16:00", rides:21 }, { t:"17:00", rides:38 },
  { t:"18:00", rides:44 }, { t:"19:00", rides:31 }, { t:"20:00", rides:18 },
  { t:"21:00", rides:9 },
];

const revenueData = ridesData.map(d => ({ ...d, rev: d.rides * 45 + Math.floor(Math.random()*200) }));

const zoneData = [
  { zone:"Bahalgarh",  pickups:38 },
  { zone:"Murthal",    pickups:24 },
  { zone:"NH-44",      pickups:17 },
  { zone:"Kundli",     pickups:29 },
  { zone:"Rishihood",  pickups:41 },
];

const SOS_EVENTS = [
  { id:"SOS-001", rider:"Priya S.",  zone:"Kundli Border",     time:"18:42", status:"active",   lat:64, lng:32 },
  { id:"SOS-002", rider:"Ananya R.", zone:"Murthal Dhaba",     time:"17:55", status:"resolved", lat:28, lng:58 },
  { id:"SOS-003", rider:"Meera T.",  zone:"NH-44 Service",     time:"17:12", status:"resolved", lat:46, lng:46 },
];

const FLEET = [
  { id:"EV-01", driver:"Ramesh K.",  battery:87, status:"on-duty",  zone:"Rishihood",  trips:12 },
  { id:"EV-02", driver:"Suresh V.",  battery:62, status:"on-duty",  zone:"Kundli",     trips:9  },
  { id:"EV-03", driver:"Amit P.",    battery:41, status:"on-duty",  zone:"Murthal",    trips:11 },
  { id:"EV-04", driver:"Kavya M.",   battery:94, status:"off-duty", zone:"Bahalgarh",  trips:0  },
  { id:"EV-05", driver:"Deepak J.",  battery:15, status:"charging", zone:"Depot",      trips:7  },
  { id:"EV-06", driver:"Neha S.",    battery:73, status:"on-duty",  zone:"NH-44",      trips:8  },
];

type Tab = "overview" | "live" | "sos" | "fleet" | "analytics";

/* ─── Root ───────────────────────────────────────────────────── */
export default function Admin() {
  const [tab, setTab] = useState<Tab>("overview");

  return (
    <div style={{ display:"flex", minHeight:"100dvh", background: C.bg, fontFamily:"var(--font-geist, ui-sans-serif)", color: C.text }}>
      <Sidebar tab={tab} setTab={setTab} />
      <div style={{ flex:1, display:"flex", flexDirection:"column", minWidth:0, overflow:"hidden" }}>
        <TopBar />
        <main style={{ flex:1, overflowY:"auto", padding:"24px 28px" }}>
          {tab === "overview"  && <Overview setTab={setTab} />}
          {tab === "live"      && <LiveOps />}
          {tab === "sos"       && <SosFeed />}
          {tab === "fleet"     && <Fleet />}
          {tab === "analytics" && <Analytics />}
        </main>
      </div>
      <style>{`
        @keyframes adm-spin { to { transform: rotate(360deg); } }
        @keyframes adm-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.15)} }
        @keyframes adm-sos-row { 0%,100%{background:rgba(255,59,92,0.06)} 50%{background:rgba(255,59,92,0.13)} }
        @keyframes adm-ping { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.2);opacity:0} }
        @keyframes adm-vehicle { 0%{transform:translateX(0px)} 50%{transform:translateX(18px)} 100%{transform:translateX(0px)} }
        @keyframes adm-shimmer { 0%{backgroundPosition:-200% 0} 100%{backgroundPosition:200% 0} }
        * { box-sizing: border-box; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.1) transparent; }
      `}</style>
    </div>
  );
}

/* ─── Sidebar ────────────────────────────────────────────────── */
const NAV = [
  { id:"overview",  label:"Overview",   icon:"◉" },
  { id:"live",      label:"Live Ops",   icon:"⊛" },
  { id:"sos",       label:"SOS Feed",   icon:"⚠" },
  { id:"fleet",     label:"Fleet",      icon:"⬡" },
  { id:"analytics", label:"Analytics",  icon:"▲" },
];

function Sidebar({ tab, setTab }: { tab: Tab; setTab:(t:Tab)=>void }) {
  return (
    <aside style={{
      width:220, background: C.panel,
      borderRight:`1px solid ${C.border}`,
      display:"flex", flexDirection:"column", gap:0,
      flexShrink:0,
    }}>
      {/* Logo */}
      <div style={{ padding:"20px 20px 16px", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ fontSize:17, fontWeight:800, letterSpacing:"-0.02em", color: C.text }}>
          Safe<span style={{ color: C.cyan }}>Link</span>
        </div>
        <div style={{ fontSize:10, color: C.muted, marginTop:2 }}>Admin Console</div>
      </div>

      {/* Nav */}
      <nav style={{ padding:"12px 10px", flex:1 }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setTab(n.id as Tab)}
            style={{
              width:"100%", textAlign:"left",
              display:"flex", alignItems:"center", gap:10,
              padding:"9px 12px", borderRadius:10, marginBottom:2,
              background: tab === n.id ? "rgba(34,211,238,0.1)" : "transparent",
              border: tab === n.id ? `1px solid rgba(34,211,238,0.2)` : "1px solid transparent",
              color: tab === n.id ? C.cyan : C.sub,
              fontSize:13, fontWeight: tab === n.id ? 600 : 500,
              cursor:"pointer", transition:"all 0.15s",
            }}>
            <span style={{ fontSize:14, opacity:0.8 }}>{n.icon}</span>
            {n.label}
            {n.id === "sos" && <span style={{
              marginLeft:"auto", fontSize:10, fontWeight:700,
              background: C.sos, color:"#fff", borderRadius:10, padding:"1px 6px",
              animation:"adm-pulse 2s infinite",
            }}>1</span>}
          </button>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding:"14px 16px", borderTop:`1px solid ${C.border}`, fontSize:12, color: C.muted }}>
        <div style={{ fontWeight:600, color: C.text, marginBottom:2 }}>Ops Manager</div>
        ops@safelink.in
      </div>
    </aside>
  );
}

/* ─── TopBar ─────────────────────────────────────────────────── */
function TopBar() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <header style={{
      height:56, background: C.panel, borderBottom:`1px solid ${C.border}`,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 28px", flexShrink:0,
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <span style={{ fontSize:11, color: C.muted }}>Live Dashboard</span>
        <span style={{
          fontSize:10, fontWeight:700, color:"#1A1D2E",
          background: C.lime, borderRadius:8, padding:"2px 8px",
        }}>BETA</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:20 }}>
        <LiveBadge />
        <div style={{ fontSize:12, color: C.muted, fontVariantNumeric:"tabular-nums" }}>
          {time.toLocaleTimeString("en-IN")}
        </div>
      </div>
    </header>
  );
}

function LiveBadge() {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color: C.lime }}>
      <span style={{ width:7, height:7, borderRadius:"50%", background: C.lime, display:"inline-block", animation:"adm-pulse 1.5s infinite" }} />
      LIVE
    </div>
  );
}

/* ─── Stat card ──────────────────────────────────────────────── */
function Stat({ label, value, unit, accent, delta }:
  { label:string; value:number|string; unit?:string; accent?:string; delta?:string }) {
  return (
    <div style={{
      background: C.panel, border:`1px solid ${C.border}`,
      borderRadius:16, padding:"18px 20px",
      boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
    }}>
      <div style={{ fontSize:11, color: C.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:8 }}>{label}</div>
      <div style={{ fontSize:28, fontWeight:800, color: accent ?? C.text, lineHeight:1, letterSpacing:"-0.02em" }}>
        {value}<span style={{ fontSize:14, fontWeight:500, color: C.muted, marginLeft:4 }}>{unit}</span>
      </div>
      {delta && <div style={{ fontSize:11, color: C.lime, marginTop:6 }}>{delta}</div>}
    </div>
  );
}

/* ─── Overview ───────────────────────────────────────────────── */
function Overview({ setTab }: { setTab:(t:Tab)=>void }) {
  const [counts, setCounts] = useState({ rides:0, drivers:0, revenue:0, rating:0 });
  useEffect(() => {
    const targets = { rides:247, drivers:14, revenue:11115, rating:487 };
    const dur = 1400, steps = 50, iv = dur/steps;
    let s = 0;
    const t = setInterval(() => {
      s++;
      const p = s/steps;
      const e = 1 - Math.pow(1-p, 3);
      setCounts({
        rides:   Math.round(targets.rides * e),
        drivers: Math.round(targets.drivers * e),
        revenue: Math.round(targets.revenue * e),
        rating:  Math.round(targets.rating * e),
      });
      if (s >= steps) clearInterval(t);
    }, iv);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
      {/* KPI grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:16 }}>
        <Stat label="Rides today"    value={counts.rides}   delta="↑ 12% vs yesterday" accent={C.cyan} />
        <Stat label="Active drivers" value={counts.drivers} unit="/ 18"                accent={C.lime} />
        <Stat label="Revenue today"  value={`₹${(counts.revenue/100).toFixed(0)}k`}   delta="↑ 8% vs yesterday" />
        <Stat label="Avg rating"     value={(counts.rating/100).toFixed(1)}           unit="/ 5.0" accent={C.violet} />
      </div>

      {/* Bento row */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
        {/* Mini rides chart */}
        <div style={{
          gridColumn:"1 / 3", background: C.panel, border:`1px solid ${C.border}`,
          borderRadius:16, padding:"18px 20px", boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}>
          <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:14 }}>Rides / hour</div>
          <ResponsiveContainer width="100%" height={120}>
            <AreaChart data={ridesData}>
              <defs>
                <linearGradient id="rideGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.cyan} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={C.cyan} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize:9, fill: C.muted }} tickLine={false} axisLine={false} interval={3} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: C.panel, border:`1px solid ${C.border}`, borderRadius:8, fontSize:11 }} />
              <Area type="monotone" dataKey="rides" stroke={C.cyan} strokeWidth={1.5} fill="url(#rideGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* SOS summary */}
        <div
          onClick={() => setTab("sos")}
          style={{
            background: C.panel, border:`1px solid rgba(255,59,92,0.25)`,
            borderRadius:16, padding:"18px 20px",
            boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
            cursor:"pointer",
          }}>
          <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:12 }}>SOS Feed</div>
          {SOS_EVENTS.slice(0,3).map(e => (
            <div key={e.id} style={{
              display:"flex", alignItems:"center", gap:8,
              padding:"6px 0", borderBottom:`1px solid ${C.border}`,
            }}>
              <span style={{
                width:7, height:7, borderRadius:"50%",
                background: e.status==="active" ? C.sos : "#34D399",
                flexShrink:0,
                animation: e.status==="active" ? "adm-pulse 1.5s infinite" : "none",
              }} />
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:11, fontWeight:600, color: C.text, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{e.rider}</div>
                <div style={{ fontSize:10, color: C.muted }}>{e.zone} · {e.time}</div>
              </div>
              <span style={{
                fontSize:9, fontWeight:700,
                color: e.status==="active" ? C.sos : "#34D399",
                textTransform:"uppercase",
              }}>{e.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Driver roster quick view */}
      <div style={{ background: C.panel, border:`1px solid ${C.border}`, borderRadius:16, padding:"18px 20px", boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)` }}>
        <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:14 }}>Driver Roster</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
          {FLEET.map(d => (
            <div key={d.id} style={{
              display:"flex", flexDirection:"column", alignItems:"center", gap:6,
              background:"rgba(255,255,255,0.03)", border:`1px solid ${C.border}`,
              borderRadius:12, padding:"12px 14px", minWidth:100,
            }}>
              <div style={{
                width:36, height:36, borderRadius:"50%",
                background: d.status==="on-duty" ? `rgba(34,211,238,0.15)` : "rgba(255,255,255,0.05)",
                border: `2px solid ${d.status==="on-duty" ? C.cyan : d.status==="charging" ? C.lime : C.muted}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:14, fontWeight:700, color: C.text,
              }}>
                {d.driver.split(" ").map(w=>w[0]).join("")}
              </div>
              <div style={{ fontSize:10, fontWeight:600, color: C.text, textAlign:"center", lineHeight:1.2 }}>{d.driver.split(" ")[0]}</div>
              <div style={{ fontSize:9, color: C.muted }}>{d.id}</div>
              <div style={{
                fontSize:9, fontWeight:700, borderRadius:8, padding:"1px 6px",
                background: d.status==="on-duty" ? "rgba(34,211,238,0.12)" : d.status==="charging" ? "rgba(190,242,100,0.12)" : "rgba(107,114,128,0.12)",
                color: d.status==="on-duty" ? C.cyan : d.status==="charging" ? C.lime : C.muted,
              }}>{d.status}</div>
              {/* Battery bar */}
              <div style={{ width:"100%", height:3, background:"rgba(255,255,255,0.07)", borderRadius:2 }}>
                <div style={{
                  height:"100%", borderRadius:2,
                  width:`${d.battery}%`,
                  background: d.battery > 50 ? C.lime : d.battery > 20 ? "#FBBF24" : C.sos,
                  transition:"width 1s",
                }} />
              </div>
              <div style={{ fontSize:9, color: C.muted }}>{d.battery}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── LiveOps ────────────────────────────────────────────────── */
function LiveOps() {
  const [progress, setProgress] = useState(0.3);
  useEffect(() => {
    const t = setInterval(() => {
      setProgress(p => {
        const n = p + 0.005;
        return n > 1 ? 0 : n;
      });
    }, 80);
    return () => clearInterval(t);
  }, []);

  // Vehicle positions (normalized 0-100)
  const vehicles = [
    { id:"EV-01", x: 12 + (84-12)*progress,        y: 76 + (20-76)*progress,        label:"R.Kumar" },
    { id:"EV-02", x: 12 + (84-12)*(progress*0.6),   y: 76 + (20-76)*(progress*0.6),  label:"S.Verma" },
    { id:"EV-03", x: 84 - (84-12)*progress*0.4,     y: 20 + (76-20)*progress*0.4,    label:"A.Pal" },
  ];

  const PATH = "M 12 76 L 28 58 L 46 46 L 64 32 L 84 20";

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ fontSize:16, fontWeight:700, color: C.text }}>Live Operations Map</div>

      <div style={{
        background: C.panel, border:`1px solid ${C.border}`,
        borderRadius:20, overflow:"hidden", height:400,
        position:"relative",
        boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}>
        {/* Map SVG */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" style={{ position:"absolute", inset:0 }}>
          <defs>
            <linearGradient id="mapBg2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C0E18" />
              <stop offset="100%" stopColor="#080A12" />
            </linearGradient>
            <filter id="vGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapBg2)" />
          {/* Grid */}
          {Array.from({length:20}).map((_,i) => (
            <line key={`v${i}`} x1={`${i*5.26}%`} y1="0" x2={`${i*5.26}%`} y2="100%" stroke="rgba(255,255,255,0.03)" strokeWidth="0.4" />
          ))}
          {Array.from({length:20}).map((_,i) => (
            <line key={`h${i}`} x1="0" y1={`${i*5.26}%`} x2="100%" y2={`${i*5.26}%`} stroke="rgba(255,255,255,0.03)" strokeWidth="0.4" />
          ))}
          {/* Road */}
          <path d={PATH} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3.5" strokeLinecap="round" />
          <path d={PATH} fill="none" stroke={C.cyan} strokeWidth="0.7" strokeLinecap="round" opacity="0.8" />
          <path d={PATH} fill="none" stroke={C.cyan} strokeWidth="2.5" strokeLinecap="round" opacity="0.12" />

          {/* Zone pins */}
          {[{cx:12,cy:76},{cx:28,cy:58},{cx:46,cy:46},{cx:64,cy:32},{cx:84,cy:20}].map((p,i) => (
            <g key={i} filter="url(#vGlow)">
              <circle cx={p.cx} cy={p.cy} r="1.2" fill={C.cyan} opacity="0.9" />
              <circle cx={p.cx} cy={p.cy} r="2.5" fill="none" stroke={C.cyan} strokeWidth="0.3" opacity="0.3">
                <animate attributeName="r" values="1.5;3.5" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0" dur="2s" repeatCount="indefinite" />
              </circle>
            </g>
          ))}

          {/* Moving vehicles */}
          {vehicles.map(v => (
            <g key={v.id} filter="url(#vGlow)">
              <circle cx={v.x} cy={v.y} r="1.8" fill={C.violet} opacity="0.3" />
              <circle cx={v.x} cy={v.y} r="1.1" fill={C.violet} />
              <circle cx={v.x} cy={v.y} r="2.8" fill="none" stroke={C.violet} strokeWidth="0.25" opacity="0.4">
                <animate attributeName="r" values="2;4" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.4;0" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </g>
          ))}

          {/* SOS pin */}
          <g filter="url(#vGlow)">
            <circle cx="64" cy="32" r="1.8" fill={C.sos}>
              <animate attributeName="r" values="1.8;3" dur="0.8s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>

        {/* Labels overlay */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none" }}>
          {[
            { label:"Bahalgarh",  left:"12%", top:"76%" },
            { label:"Murthal",    left:"28%", top:"58%" },
            { label:"NH-44",      left:"46%", top:"46%" },
            { label:"Kundli",     left:"64%", top:"32%" },
            { label:"Rishihood",  left:"84%", top:"20%" },
          ].map(l => (
            <div key={l.label} style={{
              position:"absolute", left:l.left, top:l.top,
              transform:"translate(10px,-50%)",
              fontSize:9, fontWeight:700, color:"rgba(240,242,255,0.8)", whiteSpace:"nowrap",
            }}>{l.label}</div>
          ))}
          {/* Vehicle labels */}
          {vehicles.map(v => (
            <div key={v.id} style={{
              position:"absolute",
              left:`${v.x}%`,
              top:`${v.y}%`,
              transform:"translate(8px,-100%)",
              fontSize:8, fontWeight:700, color: C.violet, whiteSpace:"nowrap",
            }}>{v.id} · {v.label}</div>
          ))}
        </div>

        {/* Legend */}
        <div style={{
          position:"absolute", bottom:12, left:12,
          background:"rgba(13,15,23,0.85)", backdropFilter:"blur(8px)",
          border:`1px solid ${C.border}`, borderRadius:10, padding:"8px 12px",
          fontSize:10, display:"flex", flexDirection:"column", gap:5,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background: C.violet, display:"inline-block" }} />
            <span style={{ color: C.sub }}>Active vehicle</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background: C.cyan, display:"inline-block" }} />
            <span style={{ color: C.sub }}>Zone pin</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background: C.sos, display:"inline-block" }} />
            <span style={{ color: C.sub }}>Active SOS</span>
          </div>
        </div>
      </div>

      {/* Active rides */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
        {vehicles.map((v,i) => (
          <div key={v.id} style={{
            background: C.panel, border:`1px solid ${C.border}`,
            borderRadius:14, padding:"14px 16px",
            boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
              <span style={{ fontSize:12, fontWeight:700, color: C.text }}>{v.id}</span>
              <span style={{ fontSize:10, color: C.cyan, fontWeight:600 }}>● On Duty</span>
            </div>
            <div style={{ fontSize:11, color: C.sub, marginBottom:8 }}>Driver: {v.label}</div>
            <div style={{ fontSize:10, color: C.muted, marginBottom:6 }}>Progress along NH-44</div>
            <div style={{ height:4, background:"rgba(255,255,255,0.07)", borderRadius:2 }}>
              <div style={{
                height:"100%", borderRadius:2,
                width:`${(progress*(1/(i+1)*2))*100}%`,
                background:`linear-gradient(90deg, ${C.cyan}, ${C.violet})`,
                transition:"width 0.3s",
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── SOS Feed ───────────────────────────────────────────────── */
function SosFeed() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ fontSize:16, fontWeight:700, color: C.text }}>SOS Feed</div>
        <span style={{
          fontSize:11, fontWeight:700, background: C.sos, color:"#fff",
          borderRadius:10, padding:"2px 8px", animation:"adm-pulse 1.5s infinite",
        }}>1 ACTIVE</span>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {SOS_EVENTS.map(e => (
          <div key={e.id} style={{
            background: e.status==="active" ? "rgba(255,59,92,0.07)" : C.panel,
            border: `1px solid ${e.status==="active" ? "rgba(255,59,92,0.35)" : C.border}`,
            borderRadius:16, padding:"18px 20px",
            boxShadow: e.status==="active" ? "0 0 24px rgba(255,59,92,0.12)" : `inset 0 1px 0 rgba(255,255,255,0.06)`,
            animation: e.status==="active" ? "adm-sos-row 2s infinite" : "none",
            display:"flex", alignItems:"center", gap:16,
          }}>
            {/* Ping */}
            <div style={{ position:"relative", width:40, height:40, flexShrink:0 }}>
              {e.status==="active" && (
                <div style={{
                  position:"absolute", inset:0, borderRadius:"50%",
                  border:`2px solid ${C.sos}`, opacity:0,
                  animation:"adm-ping 1.2s ease-out infinite",
                }} />
              )}
              <div style={{
                position:"absolute", inset:4, borderRadius:"50%",
                background: e.status==="active" ? `rgba(255,59,92,0.2)` : "rgba(52,211,153,0.15)",
                border: `2px solid ${e.status==="active" ? C.sos : "#34D399"}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:16,
              }}>
                {e.status==="active" ? "⚠" : "✓"}
              </div>
            </div>

            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color: C.text, marginBottom:4 }}>{e.rider}</div>
              <div style={{ fontSize:12, color: C.sub }}>{e.zone}</div>
            </div>

            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:12, color: C.muted, marginBottom:6 }}>{e.time}</div>
              <div style={{
                fontSize:11, fontWeight:700,
                color: e.status==="active" ? C.sos : "#34D399",
                textTransform:"uppercase",
                background: e.status==="active" ? "rgba(255,59,92,0.1)" : "rgba(52,211,153,0.1)",
                border: `1px solid ${e.status==="active" ? "rgba(255,59,92,0.3)" : "rgba(52,211,153,0.3)"}`,
                borderRadius:8, padding:"3px 10px",
              }}>{e.status}</div>
            </div>

            {e.status==="active" && (
              <button style={{
                padding:"8px 16px", borderRadius:10,
                background:`linear-gradient(135deg, ${C.sos}, #D91A3C)`,
                color:"#fff", fontSize:12, fontWeight:700,
                border:"none", cursor:"pointer",
              }}>Respond</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Fleet ──────────────────────────────────────────────────── */
function Fleet() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ fontSize:16, fontWeight:700, color: C.text }}>Fleet Management</div>
      <div style={{
        background: C.panel, border:`1px solid ${C.border}`,
        borderRadius:16, overflow:"hidden",
        boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}>
        {/* Table header */}
        <div style={{
          display:"grid", gridTemplateColumns:"80px 1fr 1fr 1fr 100px 80px",
          padding:"10px 20px",
          borderBottom:`1px solid ${C.border}`,
          fontSize:10, fontWeight:700, color: C.muted, textTransform:"uppercase", letterSpacing:"0.07em",
        }}>
          <span>Vehicle</span><span>Driver</span><span>Zone</span><span>Status</span><span>Battery</span><span>Trips</span>
        </div>

        {FLEET.map((d, i) => (
          <div key={d.id} style={{
            display:"grid", gridTemplateColumns:"80px 1fr 1fr 1fr 100px 80px",
            padding:"14px 20px", alignItems:"center",
            borderBottom: i < FLEET.length-1 ? `1px solid ${C.border}` : "none",
            background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
          }}>
            <span style={{ fontSize:12, fontWeight:700, color: C.cyan }}>{d.id}</span>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{
                width:28, height:28, borderRadius:"50%",
                background: d.status==="on-duty" ? "rgba(34,211,238,0.15)" : "rgba(255,255,255,0.05)",
                border: `1.5px solid ${d.status==="on-duty" ? C.cyan : C.muted}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:10, fontWeight:700, color: C.text, flexShrink:0,
              }}>
                {d.driver.split(" ").map(w=>w[0]).join("")}
              </div>
              <span style={{ fontSize:12, color: C.text }}>{d.driver}</span>
            </div>
            <span style={{ fontSize:11, color: C.sub }}>{d.zone}</span>
            <span style={{
              fontSize:10, fontWeight:700,
              color: d.status==="on-duty" ? C.cyan : d.status==="charging" ? C.lime : C.muted,
              background: d.status==="on-duty" ? "rgba(34,211,238,0.08)" : d.status==="charging" ? "rgba(190,242,100,0.08)" : "rgba(107,114,128,0.08)",
              borderRadius:8, padding:"3px 8px",
              display:"inline-block", width:"fit-content",
              textTransform:"capitalize",
            }}>{d.status}</span>
            <div>
              <div style={{ height:5, background:"rgba(255,255,255,0.07)", borderRadius:3, marginBottom:3 }}>
                <div style={{
                  height:"100%", borderRadius:3,
                  width:`${d.battery}%`,
                  background: d.battery > 50 ? C.lime : d.battery > 20 ? "#FBBF24" : C.sos,
                  transition:"width 1s",
                }} />
              </div>
              <div style={{ fontSize:10, color: C.muted }}>{d.battery}%</div>
            </div>
            <span style={{ fontSize:12, color: C.text, fontVariantNumeric:"tabular-nums" }}>{d.trips}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Analytics ──────────────────────────────────────────────── */
function Analytics() {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ fontSize:16, fontWeight:700, color: C.text }}>Analytics</div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {/* Rides/hour line */}
        <div style={{
          background: C.panel, border:`1px solid ${C.border}`,
          borderRadius:16, padding:"18px 20px",
          boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}>
          <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:14 }}>Rides / hour (today)</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={ridesData}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize:9, fill: C.muted }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize:9, fill: C.muted }} tickLine={false} axisLine={false} width={24} />
              <Tooltip contentStyle={{ background: C.panel, border:`1px solid ${C.border}`, borderRadius:8, fontSize:11 }} />
              <Line type="monotone" dataKey="rides" stroke={C.cyan} strokeWidth={2} dot={false} activeDot={{ r:4, fill: C.cyan }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue area */}
        <div style={{
          background: C.panel, border:`1px solid ${C.border}`,
          borderRadius:16, padding:"18px 20px",
          boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}>
          <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:14 }}>Revenue ₹ (today)</div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.violet} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={C.violet} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize:9, fill: C.muted }} tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize:9, fill: C.muted }} tickLine={false} axisLine={false} width={32} />
              <Tooltip contentStyle={{ background: C.panel, border:`1px solid ${C.border}`, borderRadius:8, fontSize:11 }} />
              <Area type="monotone" dataKey="rev" stroke={C.violet} strokeWidth={1.5} fill="url(#revGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Zone heatmap */}
        <div style={{
          background: C.panel, border:`1px solid ${C.border}`,
          borderRadius:16, padding:"18px 20px",
          boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}>
          <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:14 }}>Zone pickups heatmap</div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {zoneData.map(z => {
              const pct = (z.pickups / 50) * 100;
              const col = pct > 70 ? C.sos : pct > 50 ? "#FBBF24" : C.cyan;
              return (
                <div key={z.zone}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:11, color: C.text }}>{z.zone}</span>
                    <span style={{ fontSize:11, fontWeight:700, color: col }}>{z.pickups}</span>
                  </div>
                  <div style={{ height:6, background:"rgba(255,255,255,0.06)", borderRadius:3 }}>
                    <div style={{ height:"100%", width:`${pct}%`, borderRadius:3, background: col, transition:"width 1s" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Acceptance gauge */}
        <div style={{
          background: C.panel, border:`1px solid ${C.border}`,
          borderRadius:16, padding:"18px 20px",
          boxShadow:`inset 0 1px 0 rgba(255,255,255,0.06)`,
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
        }}>
          <div style={{ fontSize:12, fontWeight:600, color: C.sub, marginBottom:20 }}>Ride acceptance rate</div>
          {/* SVG donut */}
          <svg viewBox="0 0 100 100" width={130} height={130}>
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" />
            <circle cx="50" cy="50" r="40" fill="none" stroke={C.lime} strokeWidth="10"
              strokeDasharray={`${0.97 * 2 * Math.PI * 40} ${2 * Math.PI * 40}`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
              style={{ transition:"stroke-dasharray 1s" }}
            />
            <text x="50" y="54" textAnchor="middle" fill={C.text} fontSize="18" fontWeight="800">97%</text>
          </svg>
          <div style={{ fontSize:12, color: C.sub, marginTop:8 }}>All-time acceptance</div>
        </div>
      </div>
    </div>
  );
}
