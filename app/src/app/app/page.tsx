"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import MapplsMap from "@/components/map/MapplsMap";
import RazorpayCheckout from "@/components/payment/RazorpayCheckout";
import { ZONES, FARES, DRIVERS, RIDE_HISTORY, COPY, BRAND } from "@/lib/data";

type Screen =
  | "splash" | "otp"
  | "home" | "book" | "fares" | "match" | "tracking" | "payment"
  | "sos" | "complete" | "rate"
  | "profile" | "history" | "pass" | "safety";

const SCREENS: { id: Screen; label: string; group: string }[] = [
  { id: "splash",   label: "Splash",        group: "Onboarding" },
  { id: "otp",      label: "OTP",           group: "Onboarding" },
  { id: "home",     label: "Home / Map",    group: "Booking" },
  { id: "book",     label: "Book ride",     group: "Booking" },
  { id: "fares",    label: "Choose ride",   group: "Booking" },
  { id: "match",    label: "Driver match",  group: "Trip" },
  { id: "tracking", label: "Live tracking", group: "Trip" },
  { id: "payment",  label: "Payment",       group: "Trip" },
  { id: "sos",      label: "SOS",           group: "Trip" },
  { id: "complete", label: "Ride complete", group: "Trip" },
  { id: "rate",     label: "Rate driver",   group: "Trip" },
  { id: "profile",  label: "Profile",       group: "Account" },
  { id: "history",  label: "Ride history",  group: "Account" },
  { id: "pass",     label: "Student pass",  group: "Account" },
  { id: "safety",   label: "Safety hub",    group: "Account" },
];

export default function MobilePrototype() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [pickup, setPickup] = useState(ZONES[0].id);
  const [drop, setDrop] = useState(ZONES[4].id);
  const [fare, setFare] = useState<string>(FARES[0].id);
  const [progress, setProgress] = useState(0.18);

  useEffect(() => {
    if (screen !== "tracking") return;
    const t = setInterval(() => setProgress((p) => (p < 0.95 ? p + 0.012 : p)), 600);
    return () => clearInterval(t);
  }, [screen]);

  const grouped = useMemo(() => {
    const g: Record<string, typeof SCREENS> = {};
    SCREENS.forEach((s) => { (g[s.group] ||= []).push(s); });
    return g;
  }, []);

  return (
    <div style={{ minHeight: "100dvh", width: "100%", background: "var(--sl-bg)" }}>
      {/* Desktop header */}
      <header className="hidden sm:flex" style={{
        alignItems: "center", justifyContent: "space-between",
        padding: "12px 24px",
        borderBottom: "1px solid var(--sl-border)",
        background: "rgba(5,6,10,0.85)",
        backdropFilter: "blur(14px)",
        position: "sticky", top: 0, zIndex: 30,
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "var(--sl-ink)", textDecoration: "none" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 28, height: 28, borderRadius: 9,
            background: "linear-gradient(135deg, #22D3EE, #A855F7)",
          }}>
            <span style={{ color: "#000", fontWeight: 900, fontSize: 12 }}>S</span>
          </span>
          SafeLink
          <span className="sl-chip sl-chip-saffron" style={{ marginLeft: 4 }}>Rider prototype</span>
        </Link>
        <nav style={{ display: "flex", gap: 12, fontSize: 13 }}>
          <Link href="/" style={{ color: "var(--sl-muted)", textDecoration: "none" }}>Marketing</Link>
          <Link href="/admin" style={{ color: "var(--sl-muted)", textDecoration: "none" }}>Admin</Link>
        </nav>
      </header>

      <div style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr 280px",
        gap: 20,
        padding: "20px 24px",
        maxWidth: 1400,
        margin: "0 auto",
      }} className="sm:grid-cols-[260px_1fr_280px] hidden sm:grid">
        {/* Screen list */}
        <aside className="sl-card" style={{ padding: 16, height: "fit-content", position: "sticky", top: 76 }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--sl-muted)", marginBottom: 12, fontWeight: 700 }}>
            Flow · {SCREENS.length} screens
          </div>
          {Object.entries(grouped).map(([g, items]) => (
            <div key={g} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--sl-muted)", marginBottom: 6, textTransform: "uppercase" }}>{g}</div>
              {items.map((s) => (
                <button key={s.id} onClick={() => setScreen(s.id)} style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "7px 10px", borderRadius: 8, fontSize: 12.5, marginBottom: 2,
                  background: screen === s.id ? "var(--sl-cyan)" : "transparent",
                  color: screen === s.id ? "#000" : "var(--sl-ink-2)",
                  fontWeight: screen === s.id ? 700 : 500,
                  border: "none", cursor: "pointer",
                  transition: "background 0.15s",
                }}>
                  {s.label}
                </button>
              ))}
            </div>
          ))}
        </aside>

        {/* Phone */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
          <div className="sl-phone">
            <div className="sl-phone-island" />
            <div className="sl-phone-screen">
              <ScreenRenderer
                screen={screen} go={setScreen}
                pickup={pickup} setPickup={setPickup}
                drop={drop} setDrop={setDrop}
                fare={fare} setFare={setFare}
                progress={progress}
              />
            </div>
          </div>
        </div>

        {/* Spec panel */}
        <aside className="sl-card" style={{ padding: 16, height: "fit-content", position: "sticky", top: 76, fontSize: 12.5 }}>
          <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--sl-muted)", marginBottom: 8, fontWeight: 700 }}>Design notes</div>
          <div style={{ fontWeight: 700, color: "var(--sl-ink)", marginBottom: 6 }}>{SCREENS.find((s) => s.id === screen)?.label}</div>
          <SpecNotes screen={screen} />
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--sl-border)", color: "var(--sl-muted)", fontSize: 11 }}>
            Pilot: <strong style={{ color: "var(--sl-ink-2)" }}>{BRAND.pilot}</strong><br />
            {BRAND.corridorKm} km · {BRAND.city}
          </div>
        </aside>
      </div>

      {/* Mobile: full screen phone */}
      <div className="sm:hidden" style={{ height: "100dvh", position: "relative" }}>
        <div className="sl-phone" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <div className="sl-phone-screen">
            <ScreenRenderer
              screen={screen} go={setScreen}
              pickup={pickup} setPickup={setPickup}
              drop={drop} setDrop={setDrop}
              fare={fare} setFare={setFare}
              progress={progress}
            />
          </div>
        </div>
        {/* Mobile screen picker */}
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0,
          background: "rgba(5,6,10,0.96)", backdropFilter: "blur(12px)",
          borderTop: "1px solid var(--sl-border)",
          overflowX: "auto", whiteSpace: "nowrap",
          padding: "8px 12px", display: "flex", gap: 8, zIndex: 40,
        }}>
          {SCREENS.map((s) => (
            <button key={s.id} onClick={() => setScreen(s.id)} style={{
              padding: "5px 12px", borderRadius: 20, fontSize: 11.5, fontWeight: 600,
              background: screen === s.id ? "var(--sl-cyan)" : "var(--sl-surface-2)",
              color: screen === s.id ? "#000" : "var(--sl-ink-2)",
              border: "none", cursor: "pointer", flexShrink: 0,
            }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PER-SCREEN RENDERER
   ============================================================ */
type ScreenProps = {
  screen: Screen; go: (s: Screen) => void;
  pickup: string; setPickup: (v: string) => void;
  drop: string; setDrop: (v: string) => void;
  fare: string; setFare: (v: string) => void;
  progress: number;
};

function ScreenRenderer(p: ScreenProps) {
  switch (p.screen) {
    case "splash":   return <SplashScreen {...p} />;
    case "otp":      return <OtpScreen {...p} />;
    case "home":     return <HomeScreen {...p} />;
    case "book":     return <BookScreen {...p} />;
    case "fares":    return <FaresScreen {...p} />;
    case "match":    return <MatchScreen {...p} />;
    case "tracking": return <TrackingScreen {...p} />;
    case "payment":  return <PaymentScreen {...p} />;
    case "sos":      return <SosScreen {...p} />;
    case "complete": return <CompleteScreen {...p} />;
    case "rate":     return <RateScreen {...p} />;
    case "profile":  return <ProfileScreen {...p} />;
    case "history":  return <HistoryScreen {...p} />;
    case "pass":     return <PassScreen {...p} />;
    case "safety":   return <SafetyScreen {...p} />;
    default:         return <SplashScreen {...p} />;
  }
}

/* ─── Splash ──────────────────────────────────────────────── */
function SplashScreen({ go }: ScreenProps) {
  useEffect(() => { const t = setTimeout(() => go("otp"), 1800); return () => clearTimeout(t); }, [go]);
  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #05060A 0%, #0D1428 50%, #05060A 100%)",
    }}>
      {/* Scanning light effect */}
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none",
      }}>
        <div style={{
          position: "absolute", top: "-20%", left: "-10%", right: "-10%", height: "40%",
          background: "linear-gradient(180deg, transparent, rgba(34,211,238,0.04), transparent)",
          animation: "scan-light 2s ease-in-out infinite",
        }} />
      </div>
      <style>{`
        @keyframes scan-light {
          0%   { top: -20%; }
          100% { top: 120%; }
        }
      `}</style>
      <div className="sl-anim-bob" style={{
        width: 80, height: 80, borderRadius: 24,
        background: "rgba(34,211,238,0.08)",
        border: "1px solid rgba(34,211,238,0.25)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 40px rgba(34,211,238,0.15)",
      }}>
        <span style={{
          fontSize: 36, fontWeight: 900,
          background: "linear-gradient(135deg, #22D3EE, #A855F7)",
          WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
        }}>S</span>
      </div>
      <h1 style={{ color: "#F0F2FF", fontSize: 26, fontWeight: 900, marginTop: 20, fontFamily: "var(--font-serif)" }}>SafeLink</h1>
      <p style={{ color: "rgba(240,242,255,0.6)", fontSize: 12, marginTop: 6, textAlign: "center", padding: "0 32px" }}>
        {BRAND.tagline}
      </p>
      <p style={{ color: "rgba(240,242,255,0.35)", fontSize: 11, marginTop: 8 }}>{BRAND.taglineHi}</p>
      <div style={{ position: "absolute", bottom: 32, display: "flex", gap: 6 }}>
        <span style={{ width: 24, height: 4, borderRadius: 2, background: "var(--sl-cyan)", boxShadow: "0 0 8px var(--sl-cyan)" }} />
        <span style={{ width: 6, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)" }} />
        <span style={{ width: 6, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)" }} />
      </div>
    </div>
  );
}

/* ─── OTP ─────────────────────────────────────────────────── */
function OtpScreen({ go }: ScreenProps) {
  const [otp, setOtp] = useState("");
  const filled = otp.length === 6;
  const D = "#0B1220";
  const M = "#5A6781";
  const L = "#E5E9F2";

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: "#fff", padding: "0 20px" }}>
      <div style={{ paddingTop: 64, paddingBottom: 16 }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: D, marginBottom: 4 }}>{COPY.otpTitle}</div>
        <div style={{ fontSize: 13, color: M }}>{COPY.otpSub}</div>
      </div>
      {/* 6-digit boxes */}
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 52, borderRadius: 12,
            border: `2px solid ${otp.length === i ? "#0fb5a6" : L}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: 20, color: D, background: "#fff",
            transition: "border-color 0.15s",
            boxShadow: otp.length === i ? "0 0 0 3px rgba(15,181,166,0.12)" : "none",
          }}>{otp[i] ?? ""}</div>
        ))}
      </div>
      {/* Hidden real input */}
      <input
        style={{ position: "absolute", opacity: 0, width: 1, height: 1 }}
        autoFocus inputMode="numeric" value={otp}
        onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
      />
      <div style={{ fontSize: 11, color: M, textAlign: "center", marginBottom: 16 }}>Resend in 28s</div>
      {/* Custom numpad */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map((k, i) => (
          <button key={i} style={{
            height: 52, borderRadius: 12, fontSize: 20, fontWeight: 700,
            background: k === "" ? "transparent" : "#F6F8FC",
            color: D, border: "none", cursor: k === "" ? "default" : "pointer",
            transition: "background 0.1s, transform 0.1s",
          }}
            onMouseDown={(e) => { if (k) (e.currentTarget.style.transform = "scale(0.94)"); }}
            onMouseUp={(e) => { (e.currentTarget.style.transform = ""); }}
            onClick={() => {
              if (k === "⌫") setOtp((o) => o.slice(0, -1));
              else if (k && otp.length < 6) setOtp((o) => o + k);
            }}>
            {k}
          </button>
        ))}
      </div>
      <div style={{ marginTop: "auto", paddingBottom: 28, paddingTop: 16 }}>
        <button disabled={!filled} onClick={() => go("home")} style={{
          width: "100%", padding: 14, borderRadius: 14, fontSize: 15, fontWeight: 700,
          background: filled ? "#0B1220" : "#E5E9F2",
          color: filled ? "#fff" : "#5A6781",
          border: "none", cursor: filled ? "pointer" : "not-allowed",
          transition: "background 0.2s",
        }}>
          Verify & continue
        </button>
      </div>
    </div>
  );
}

/* ─── Home ────────────────────────────────────────────────── */
function HomeScreen({ go, pickup, drop }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
      <MapplsMap highlight={{ from: pickup, to: drop }} />
      {/* SOS fab */}
      <button onClick={() => go("sos")} style={{
        position: "absolute", top: 52, right: 12,
        width: 42, height: 42, borderRadius: "50%",
        background: "linear-gradient(135deg, #FF3B5C, #C20028)",
        color: "#fff", fontWeight: 700, fontSize: 9,
        border: "none", cursor: "pointer",
        boxShadow: "0 0 0 3px rgba(255,59,92,0.2)",
        animation: "sl-pulse-sos 2s ease-out infinite",
      }} aria-label="SOS">SOS</button>
      {/* Top chips */}
      <div style={{ position: "absolute", top: 52, left: 12, display: "flex", gap: 6 }}>
        <div className="sl-glass-light sl-chip-day" style={{ padding: "5px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
          👋 Hi, Aanya
        </div>
      </div>
      {/* User location pulse */}
      <div style={{
        position: "absolute", left: "35%", top: "60%",
        width: 14, height: 14,
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#0fb5a6", animation: "sl-ping 1.5s ease-out infinite", opacity: 0 }} />
        <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#0fb5a6", border: "2px solid #fff" }} />
      </div>
      {/* Bottom sheet */}
      <div className="sl-anim-sheet" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        <div style={{
          background: "#fff", borderRadius: "24px 24px 0 0",
          padding: "14px 18px 24px",
          boxShadow: "0 -8px 32px rgba(0,0,0,0.12)",
        }}>
          <div style={{ width: 32, height: 3, background: L, borderRadius: 99, margin: "0 auto 12px" }} />
          <h3 style={{ fontSize: 16, fontWeight: 900, color: D, marginBottom: 10 }}>{COPY.bookTitle}</h3>
          <button onClick={() => go("book")} style={{
            width: "100%", padding: "11px 14px", borderRadius: 12,
            border: `1px solid ${L}`, background: "#F6F8FC",
            display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
            fontSize: 13, color: M, textAlign: "left",
          }}>
            <span>🎯</span> Where are you going?
          </button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 10 }}>
            {[{ e: "🎓", l: "Rishihood" }, { e: "🛣️", l: "Bahalgarh" }, { e: "🍽️", l: "Murthal" }].map((s) => (
              <button key={s.l} onClick={() => go("book")} style={{
                padding: "10px 0", borderRadius: 12, border: `1px solid ${L}`,
                background: "#F6F8FC", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center",
                fontSize: 11, fontWeight: 700, color: D, gap: 2,
              }}>
                <span style={{ fontSize: 20 }}>{s.e}</span>
                {s.l}
              </button>
            ))}
          </div>
        </div>
        <BottomNav active="home" go={go} />
      </div>
    </div>
  );
}

/* ─── Book ────────────────────────────────────────────────── */
function BookScreen({ go, pickup, setPickup, drop, setDrop }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "52px 18px 14px", borderBottom: `1px solid ${L}` }}>
        <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", color: M, fontSize: 13, marginBottom: 6 }}>← Back</button>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: D }}>Plan your ride</h2>
        <p style={{ fontSize: 11, color: M, marginTop: 3 }}>Pickups only at verified zones — for your safety.</p>
      </div>
      <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
        <ZonePicker label={COPY.pickupLabel} value={pickup} onChange={setPickup} accent="#0fb5a6" />
        <ZonePicker label={COPY.dropLabel} value={drop} onChange={setDrop} accent="#A855F7" />
      </div>
      <div style={{ margin: "0 18px", height: 160, borderRadius: 16, overflow: "hidden", border: `1px solid ${L}`, position: "relative" }}>
        <MapplsMap highlight={{ from: pickup, to: drop }} />
      </div>
      <div style={{ padding: "16px 18px", marginTop: "auto" }}>
        <button onClick={() => go("fares")} style={{
          width: "100%", padding: 14, borderRadius: 14,
          background: D, color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer",
        }}>See ride options →</button>
      </div>
    </div>
  );
}

function ZonePicker({ label, value, onChange, accent }: { label: string; value: string; onChange: (v: string) => void; accent: string }) {
  const D = "#0B1220"; const L = "#E5E9F2";
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 700, color: D, marginBottom: 7 }}>{label}</div>
      <div style={{ display: "flex", gap: 7, overflowX: "auto", paddingBottom: 4 }}>
        {ZONES.map((z) => (
          <button key={z.id} onClick={() => onChange(z.id)} style={{
            padding: "7px 11px", borderRadius: 10, whiteSpace: "nowrap",
            border: `1.5px solid ${value === z.id ? accent : L}`,
            background: value === z.id ? accent : "#fff",
            color: value === z.id ? "#fff" : D,
            cursor: "pointer", fontSize: 11, fontWeight: 600,
            transition: "all 0.15s",
          }}>
            <div style={{ fontSize: 9, opacity: 0.75, marginBottom: 1 }}>{z.hint}</div>
            {z.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Fares ───────────────────────────────────────────────── */
function FaresScreen({ go, fare, setFare, pickup, drop }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  const from = ZONES.find((z) => z.id === pickup)?.name;
  const to = ZONES.find((z) => z.id === drop)?.name;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "52px 18px 12px", borderBottom: `1px solid ${L}` }}>
        <button onClick={() => go("book")} style={{ background: "none", border: "none", cursor: "pointer", color: M, fontSize: 13, marginBottom: 6 }}>← Back</button>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: D }}>{COPY.fareTitle}</h2>
        <div style={{ fontSize: 11, color: M, marginTop: 2 }}>{from} → {to}</div>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 5, marginTop: 8,
          background: "rgba(22,163,74,0.08)", color: "#16a34a", border: "1px solid rgba(22,163,74,0.2)",
          borderRadius: 20, padding: "3px 10px", fontSize: 10, fontWeight: 700,
        }}>✓ {COPY.noSurgeNote}</div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
        {FARES.map((opt) => {
          const icon = opt.id === "shared" ? "🚐" : opt.id === "private" ? "🛺" : "💗";
          const selected = fare === opt.id;
          return (
            <button key={opt.id} onClick={() => setFare(opt.id)} style={{
              padding: "14px", borderRadius: 14, textAlign: "left",
              border: `2px solid ${selected ? opt.color : L}`,
              background: selected ? `${opt.color}08` : "#fff",
              boxShadow: selected ? `0 0 0 3px ${opt.color}18` : "none",
              cursor: "pointer", display: "flex", gap: 12, alignItems: "center",
              transition: "all 0.15s",
            }}>
              <div style={{
                width: 46, height: 46, borderRadius: 12, flexShrink: 0,
                background: `${opt.color}1a`, color: opt.color,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
              }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 13.5, color: D }}>{opt.label}</strong>
                  <strong style={{ fontSize: 15, color: D }}>₹{opt.fare}</strong>
                </div>
                <div style={{ fontSize: 11, color: M, marginTop: 2 }}>{opt.sublabel}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, border: `1px solid ${L}`, background: "#F6F8FC", color: M }}>⏱ {opt.eta}</span>
                  <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, border: `1px solid ${L}`, background: "#F6F8FC", color: M }}>👥 {opt.seats}</span>
                  {opt.id === "women" && <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, border: "1px solid #fbcfe8", background: "#fce7f3", color: "#9d174d" }}>Women only</span>}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div style={{ padding: "12px 18px 24px", borderTop: `1px solid ${L}` }}>
        <button onClick={() => go("match")} style={{
          width: "100%", padding: 14, borderRadius: 14,
          background: "linear-gradient(135deg, #fb923c, #ea580c)",
          color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer",
        }}>
          Confirm ride · ₹{FARES.find((x) => x.id === fare)?.fare}
        </button>
      </div>
    </div>
  );
}

/* ─── Match ───────────────────────────────────────────────── */
function MatchScreen({ go }: ScreenProps) {
  const d = DRIVERS[0];
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  const eta = 180;
  const [seconds, setSeconds] = useState(eta);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const pct = ((eta - seconds) / eta) * 100;

  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "52px 18px 12px" }}>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: D }}>{COPY.matchTitle}</h2>
        <p style={{ fontSize: 11, color: M, marginTop: 3 }}>Arriving in {Math.ceil(seconds / 60)} min · Bahalgarh Chowk</p>
        {/* ETA ring */}
        <div style={{ display: "flex", justifyContent: "center", margin: "16px 0" }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="32" fill="none" stroke={L} strokeWidth="6" />
            <circle cx="40" cy="40" r="32" fill="none" stroke="#0fb5a6" strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 32}`}
              strokeDashoffset={`${2 * Math.PI * 32 * (1 - pct / 100)}`}
              strokeLinecap="round" transform="rotate(-90 40 40)"
              style={{ transition: "stroke-dashoffset 0.5s" }} />
            <text x="40" y="44" textAnchor="middle" fill={D} fontWeight="900" fontSize="14">{Math.ceil(seconds / 60)}m</text>
          </svg>
        </div>
      </div>
      <div style={{ padding: "0 18px", marginBottom: 10 }}>
        <div style={{ borderRadius: 14, border: `1px solid ${L}`, padding: 14, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 46, height: 46, borderRadius: "50%", background: "#F6F8FC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{d.avatar}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <strong style={{ fontSize: 13.5, color: D }}>{d.name}</strong>
              <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 20, background: "rgba(22,163,74,0.1)", color: "#16a34a", border: "1px solid rgba(22,163,74,0.2)" }}>✓ Verified</span>
            </div>
            <div style={{ fontSize: 10.5, color: M, marginTop: 2 }}>★ {d.rating} · {d.trips} trips · {d.vehicle}</div>
            <div style={{ fontSize: 10, color: D, marginTop: 1, fontFamily: "monospace" }}>{d.plate}</div>
          </div>
          <button style={{ width: 36, height: 36, borderRadius: "50%", background: "#16a34a", border: "none", cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>📞</button>
        </div>
      </div>
      {/* OTP */}
      <div style={{
        margin: "0 18px 12px",
        borderRadius: 14, padding: "12px 14px",
        background: "#fff7ec", border: "1px solid #ffd5a8",
      }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#9a3a00", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{COPY.startOtp}</div>
        <div style={{ display: "flex", gap: 8 }}>
          {["4", "8", "2", "9"].map((d, i) => (
            <span key={i} style={{
              flex: 1, height: 40, borderRadius: 10,
              background: "#fff", border: "1.5px solid #ffd5a8",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 18, color: "#0B1220",
            }}>{d}</span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, margin: "0 18px 12px", borderRadius: 14, overflow: "hidden", border: `1px solid ${L}`, position: "relative", minHeight: 120 }}>
        <MapplsMap highlight={{ from: "bahalgarh", to: "rishihood" }} showVehicle vehicleProgress={0.08} />
      </div>
      <div style={{ padding: "0 18px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        <button onClick={() => go("safety")} style={{ padding: 12, borderRadius: 12, border: `1px solid ${L}`, background: "#fff", color: D, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>↗ Share trip</button>
        <button onClick={() => go("tracking")} style={{ padding: 12, borderRadius: 12, background: D, color: "#fff", fontSize: 12, fontWeight: 600, border: "none", cursor: "pointer" }}>Track driver →</button>
      </div>
    </div>
  );
}

/* ─── Tracking ────────────────────────────────────────────── */
function TrackingScreen({ go, progress }: ScreenProps) {
  const d = DRIVERS[0];
  const eta = Math.max(1, Math.round((1 - progress) * 14));
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
      <MapplsMap highlight={{ from: "bahalgarh", to: "rishihood" }} showVehicle vehicleProgress={progress} />
      {/* SOS FAB */}
      <button onClick={() => go("sos")} style={{
        position: "absolute", top: 52, right: 12,
        padding: "7px 14px", borderRadius: 20,
        background: "linear-gradient(135deg, #FF3B5C, #C20028)",
        color: "#fff", fontWeight: 700, fontSize: 11,
        border: "none", cursor: "pointer",
        animation: "sl-pulse-sos 2s ease-out infinite",
      }}>🚨 SOS</button>
      {/* ETA bar */}
      <div style={{
        position: "absolute", top: 52, left: 12,
        background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)",
        borderRadius: 20, padding: "6px 12px", fontSize: 11, fontWeight: 600, color: D,
        border: `1px solid ${L}`,
      }}>
        🛣 Bahalgarh → Rishihood · ETA {eta} min
      </div>
      <div className="sl-anim-sheet" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        <div style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "12px 18px 20px", boxShadow: "0 -8px 32px rgba(0,0,0,0.12)" }}>
          <div style={{ width: 32, height: 3, background: L, borderRadius: 99, margin: "0 auto 10px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#F6F8FC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{d.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <strong style={{ fontSize: 13, color: D }}>{d.name}</strong>
                <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 20, background: "rgba(22,163,74,0.1)", color: "#16a34a", fontWeight: 700, border: "1px solid rgba(22,163,74,0.2)" }}>✓</span>
              </div>
              <div style={{ fontSize: 10, color: M, fontFamily: "monospace" }}>{d.plate} · {d.vehicle}</div>
            </div>
            <button style={{ width: 34, height: 34, borderRadius: "50%", background: D, color: "#fff", border: "none", cursor: "pointer", fontSize: 14 }}>💬</button>
            <button style={{ width: 34, height: 34, borderRadius: "50%", background: "#16a34a", color: "#fff", border: "none", cursor: "pointer" }}>📞</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
            <button onClick={() => go("safety")} style={{ padding: "10px 0", borderRadius: 10, background: "#F6F8FC", border: `1px solid ${L}`, fontSize: 11, fontWeight: 700, color: D, cursor: "pointer" }}>↗ Share</button>
            <button onClick={() => go("sos")} style={{ padding: "10px 0", borderRadius: 10, background: "#fee2e2", border: "none", fontSize: 11, fontWeight: 700, color: "#b91c1c", cursor: "pointer" }}>🚨 SOS</button>
            <button onClick={() => go("payment")} style={{ padding: "10px 0", borderRadius: 10, background: D, border: "none", fontSize: 11, fontWeight: 700, color: "#fff", cursor: "pointer" }}>Pay →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Payment ─────────────────────────────────────────────── */
function PaymentScreen({ go }: ScreenProps) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--sl-bg)", overflowY: "auto", padding: "52px 16px 32px" }}>
      <button onClick={() => go("tracking")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--sl-muted)", fontSize: 13, marginBottom: 16, display: "block" }}>← Back</button>
      <RazorpayCheckout amount={25} description="Shared EV · Bahalgarh → Rishihood" onSuccess={() => setTimeout(() => go("complete"), 500)} />
    </div>
  );
}

/* ─── SOS ─────────────────────────────────────────────────── */
function SosScreen({ go }: ScreenProps) {
  const [holding, setHolding] = useState(false);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    if (!holding) { setPct(0); return; }
    const t = setInterval(() => {
      setPct((p) => {
        if (p >= 100) { clearInterval(t); go("home"); return 100; }
        return p + 4;
      });
    }, 60);
    return () => clearInterval(t);
  }, [holding, go]);

  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", flexDirection: "column",
      background: "linear-gradient(180deg, #3b0a0a 0%, #7a0e0e 100%)",
    }}>
      <div style={{ padding: "52px 18px 16px" }}>
        <button onClick={() => go("tracking")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 12 }}>← Back</button>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: "#fff" }}>{COPY.sosTitle}</h2>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 4 }}>{COPY.sosSub}</p>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
        {/* Hold-to-confirm SOS button */}
        <div style={{ position: "relative", width: 140, height: 140, marginBottom: 20 }}>
          {/* outer pulse ring */}
          <div style={{
            position: "absolute", inset: -20,
            borderRadius: "50%",
            border: "2px solid rgba(255,59,92,0.3)",
            animation: "sl-pulse-sos 1.5s ease-out infinite",
          }} />
          {/* progress ring */}
          <svg width={140} height={140} style={{ position: "absolute", inset: 0 }}>
            <circle cx={70} cy={70} r={62} fill="none" stroke="rgba(255,59,92,0.2)" strokeWidth={6} />
            <circle cx={70} cy={70} r={62} fill="none" stroke="#FF3B5C" strokeWidth={6}
              strokeDasharray={`${2 * Math.PI * 62}`}
              strokeDashoffset={`${2 * Math.PI * 62 * (1 - pct / 100)}`}
              strokeLinecap="round" transform="rotate(-90 70 70)"
              style={{ transition: "stroke-dashoffset 0.06s linear" }} />
          </svg>
          <button
            onPointerDown={() => setHolding(true)}
            onPointerUp={() => setHolding(false)}
            onPointerLeave={() => setHolding(false)}
            style={{
              position: "absolute", inset: 10,
              borderRadius: "50%",
              background: pct > 0 ? `radial-gradient(circle, #FF3B5C ${pct}%, #C20028 100%)` : "linear-gradient(135deg, #FF3B5C, #C20028)",
              border: "none", cursor: "pointer",
              color: "#fff", fontWeight: 900, fontSize: 13,
              boxShadow: "0 0 40px rgba(255,59,92,0.5)",
              display: "flex", alignItems: "center", justifyContent: "center",
              userSelect: "none", touchAction: "none",
              transition: "transform 0.1s",
              transform: holding ? "scale(0.95)" : "scale(1)",
            }}
            aria-label="Hold for SOS"
          >
            {pct === 0 ? "HOLD" : pct >= 100 ? "✓ SENT" : `${pct}%`}
          </button>
        </div>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 12, textAlign: "center", maxWidth: 220, lineHeight: 1.6 }}>
          Hold the button 1.5s — alerts <strong style={{ color: "#fff" }}>Sonipat Police</strong>, <strong style={{ color: "#fff" }}>SafeLink Ops</strong> and your <strong style={{ color: "#fff" }}>3 emergency contacts</strong>.
        </p>
      </div>
      <div style={{ padding: "0 18px 32px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[{ e: "🚓", l: "Police", n: "112" }, { e: "🛡️", l: "SafeLink Ops", n: "24×7" }, { e: "👨‍👩‍👧", l: "Family", n: "Mom" }].map((c) => (
          <div key={c.l} style={{
            background: "rgba(255,255,255,0.08)", borderRadius: 14,
            padding: 12, textAlign: "center", color: "#fff",
          }}>
            <div style={{ fontSize: 24 }}>{c.e}</div>
            <div style={{ fontSize: 10, fontWeight: 700, marginTop: 4 }}>{c.l}</div>
            <div style={{ fontSize: 9, opacity: 0.65 }}>{c.n}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Complete ────────────────────────────────────────────── */
function CompleteScreen({ go }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column", padding: "52px 18px 28px" }}>
      <div className="sl-anim-fade-up" style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 64, marginBottom: 10 }}>🎉</div>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: D }}>You&apos;ve arrived</h2>
        <p style={{ fontSize: 12, color: M, marginTop: 4 }}>Rishihood University · Main gate</p>
      </div>
      <div style={{ borderRadius: 16, border: `1px solid ${L}`, padding: 18, marginBottom: 16 }}>
        {[
          { l: "Distance", v: "5.8 km" },
          { l: "Duration", v: "14 min" },
          { l: "CO₂ saved", v: "1.2 kg", color: "#16a34a" },
        ].map((r) => (
          <div key={r.l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0" }}>
            <span style={{ color: M }}>{r.l}</span>
            <strong style={{ color: (r as { color?: string }).color ?? D }}>{r.v}</strong>
          </div>
        ))}
        <div style={{ borderTop: `1px dashed ${L}`, margin: "10px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <strong style={{ color: D }}>Total</strong>
          <strong style={{ fontSize: 18, color: D }}>₹25</strong>
        </div>
        <div style={{ fontSize: 10, color: M, marginTop: 4 }}>Paid via SafeLink Wallet · Receipt #R-2914</div>
      </div>
      {/* Tip chips */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: D, marginBottom: 8 }}>Leave a tip?</div>
        <div style={{ display: "flex", gap: 8 }}>
          {["₹10", "₹20", "₹50", "Custom"].map((t) => (
            <button key={t} style={{
              padding: "7px 12px", borderRadius: 20, border: `1px solid ${L}`,
              background: "#F6F8FC", fontSize: 12, fontWeight: 600, color: D, cursor: "pointer",
            }}>{t}</button>
          ))}
        </div>
      </div>
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
        <button onClick={() => go("rate")} style={{ padding: 13, borderRadius: 14, background: D, color: "#fff", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>Rate your driver</button>
        <button onClick={() => go("home")} style={{ padding: 13, borderRadius: 14, background: "#F6F8FC", border: `1px solid ${L}`, color: D, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Back to home</button>
      </div>
    </div>
  );
}

/* ─── Rate ────────────────────────────────────────────────── */
function RateScreen({ go }: ScreenProps) {
  const [stars, setStars] = useState(0);
  const tags = ["Felt safe", "On time", "Clean EV", "Polite", "Smooth ride"];
  const [picked, setPicked] = useState<string[]>([]);
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column", padding: "52px 18px 28px" }}>
      <div style={{ textAlign: "center", marginBottom: 12 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#F6F8FC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 10px" }}>🧔</div>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: D }}>{COPY.rateTitle}</h2>
        <p style={{ fontSize: 11, color: M, marginTop: 3 }}>Rohit K. · Mahindra Treo EV</p>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, margin: "10px 0" }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => setStars(n)} style={{
            fontSize: 36, background: "none", border: "none", cursor: "pointer",
            transition: "transform 0.1s",
          }}
            onMouseDown={(e) => { e.currentTarget.style.transform = "scale(0.88)"; }}
            onMouseUp={(e) => { e.currentTarget.style.transform = ""; }}
          >
            {stars >= n ? "⭐" : "☆"}
          </button>
        ))}
      </div>
      <p style={{ textAlign: "center", fontSize: 11, color: M, marginBottom: 14 }}>{COPY.rateSub}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 14 }}>
        {tags.map((t) => (
          <button key={t} onClick={() => setPicked((p) => p.includes(t) ? p.filter((x) => x !== t) : [...p, t])} style={{
            padding: "5px 12px", borderRadius: 20, fontSize: 12,
            border: picked.includes(t) ? "1px solid rgba(22,163,74,0.3)" : `1px solid ${L}`,
            background: picked.includes(t) ? "rgba(22,163,74,0.08)" : "#F6F8FC",
            color: picked.includes(t) ? "#16a34a" : D,
            cursor: "pointer", fontWeight: 600,
          }}>{t}</button>
        ))}
      </div>
      <textarea placeholder="Tell us more (optional)" rows={3} style={{
        width: "100%", padding: "12px 14px", borderRadius: 12, border: `1px solid ${L}`,
        background: "#F6F8FC", fontSize: 13, resize: "none", fontFamily: "inherit", color: D, outline: "none",
      }} />
      <div style={{ marginTop: "auto", paddingTop: 14 }}>
        <button onClick={() => go("home")} style={{ width: "100%", padding: 13, borderRadius: 14, background: D, color: "#fff", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer" }}>Submit</button>
      </div>
    </div>
  );
}

/* ─── Profile ─────────────────────────────────────────────── */
function ProfileScreen({ go }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  const [lang, setLang] = useState<"en" | "hi">("en");
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F6F8FC", overflowY: "auto" }}>
      <div style={{ padding: "52px 18px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 60, height: 60, borderRadius: "50%",
            background: "linear-gradient(135deg, #ff7a1a, #0fb5a6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, color: "#fff", fontWeight: 900,
          }}>A</div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 900, color: D, display: "flex", alignItems: "center", gap: 6 }}>
              Aanya Sharma
              <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 20, background: "rgba(22,163,74,0.1)", color: "#16a34a", fontWeight: 700, border: "1px solid rgba(22,163,74,0.2)" }}>✓ Verified</span>
            </h2>
            <p style={{ fontSize: 11, color: M, marginTop: 2 }}>aanya.s@rishihood.edu.in</p>
          </div>
        </div>
        {/* Balance card */}
        <div style={{
          marginTop: 14, borderRadius: 16, padding: "14px 16px",
          background: "linear-gradient(135deg, #0B1220, #1f2a3d)",
          color: "#fff",
        }}>
          <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>SafeLink Wallet</div>
          <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>₹120.00</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            <div><div style={{ fontSize: 18, fontWeight: 900 }}>58</div><div style={{ fontSize: 9, opacity: 0.6 }}>TRIPS</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 900 }}>₹612</div><div style={{ fontSize: 9, opacity: 0.6 }}>SAVED</div></div>
            <div><div style={{ fontSize: 18, fontWeight: 900 }}>42 kg</div><div style={{ fontSize: 9, opacity: 0.6 }}>CO₂</div></div>
          </div>
        </div>
      </div>
      <div style={{ padding: "0 18px", display: "flex", flexDirection: "column", gap: 8 }}>
        {([
          { e: "🎫", l: "Student pass", to: "pass" as Screen, sub: "₹499/mo · active" },
          { e: "📜", l: "Ride history", to: "history" as Screen, sub: "58 trips" },
          { e: "🛡️", l: "Safety hub", to: "safety" as Screen, sub: "3 contacts" },
          { e: "💳", l: "Payments", to: "profile" as Screen, sub: "UPI · Wallet ₹120" },
        ] as { e: string; l: string; to: Screen; sub: string }[]).map((r) => (
          <button key={r.l} onClick={() => go(r.to)} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "12px 14px", borderRadius: 12,
            border: `1px solid ${L}`, background: "#fff", cursor: "pointer", textAlign: "left",
          }}>
            <span style={{ fontSize: 22 }}>{r.e}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: D }}>{r.l}</div>
              <div style={{ fontSize: 11, color: M }}>{r.sub}</div>
            </div>
            <span style={{ color: M, fontSize: 16 }}>›</span>
          </button>
        ))}
        {/* Hindi/English toggle */}
        <button onClick={() => setLang((l) => l === "en" ? "hi" : "en")} style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "12px 14px", borderRadius: 12,
          border: `1px solid ${L}`, background: "#fff", cursor: "pointer", textAlign: "left",
        }}>
          <span style={{ fontSize: 22 }}>🌐</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: D }}>Language</div>
            <div style={{ fontSize: 11, color: M }}>{lang === "en" ? "English" : "हिंदी"}</div>
          </div>
          <div style={{
            padding: "4px 10px", borderRadius: 20,
            background: "rgba(34,211,238,0.1)", color: "#0fb5a6",
            fontSize: 11, fontWeight: 700, border: "1px solid rgba(15,181,166,0.2)",
          }}>
            {lang === "en" ? "हिंदी" : "English"}
          </div>
        </button>
      </div>
      <div style={{ height: 80 }} />
      <BottomNav active="profile" go={go} />
    </div>
  );
}

/* ─── History ─────────────────────────────────────────────── */
function HistoryScreen({ go }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F6F8FC", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "52px 18px 12px", borderBottom: `1px solid ${L}`, background: "#fff" }}>
        <button onClick={() => go("profile")} style={{ background: "none", border: "none", cursor: "pointer", color: M, fontSize: 13, marginBottom: 6 }}>← Back</button>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: D }}>Your rides</h2>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
        {RIDE_HISTORY.map((r) => (
          <div key={r.id} style={{ borderRadius: 14, border: `1px solid ${L}`, padding: 14, background: "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 10, color: M }}>{r.date} · {r.id}</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: D, marginTop: 2 }}>{r.from} → {r.to}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900, fontSize: 15, color: D }}>₹{r.fare}</div>
                <div style={{ fontSize: 11, color: "#f59e0b" }}>{"⭐".repeat(r.rating)}</div>
              </div>
            </div>
            <button style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: "#0fb5a6", background: "none", border: "none", cursor: "pointer" }}>↻ Re-book</button>
          </div>
        ))}
      </div>
      <BottomNav active="profile" go={go} />
    </div>
  );
}

/* ─── Pass ────────────────────────────────────────────────── */
function PassScreen({ go }: ScreenProps) {
  const D = "#0B1220"; const M = "#5A6781";
  return (
    <div style={{ position: "absolute", inset: 0, background: D, display: "flex", flexDirection: "column", padding: "52px 18px 28px", overflowY: "auto" }}>
      <button onClick={() => go("profile")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 12, display: "block" }}>← Back</button>
      <h2 style={{ color: "#fff", fontSize: 18, fontWeight: 900, marginBottom: 16 }}>Your pass</h2>
      {/* Saffron student pass card */}
      <div style={{
        borderRadius: 24, padding: "22px 20px",
        background: "linear-gradient(135deg, #ff7a1a 0%, #0fb5a6 100%)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.15)",
        color: "#fff", position: "relative", overflow: "hidden",
      }}>
        {/* watermark */}
        <div style={{
          position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)",
          fontSize: 100, fontWeight: 900, opacity: 0.06, fontFamily: "var(--font-serif)",
        }}>S</div>
        <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.10em", opacity: 0.8 }}>{COPY.passTitle}</div>
        <div style={{ fontSize: 26, fontWeight: 900, marginTop: 6, fontFamily: "var(--font-serif)" }}>Aanya Sharma</div>
        <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>Rishihood University · BSc CS · 2024-28</div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
          <div><div style={{ fontSize: 9, opacity: 0.7, textTransform: "uppercase" }}>Valid till</div><div style={{ fontWeight: 700, fontSize: 13 }}>31 May 2026</div></div>
          <div><div style={{ fontSize: 9, opacity: 0.7, textTransform: "uppercase" }}>Member ID</div><div style={{ fontFamily: "monospace", fontSize: 12 }}>SL-RHU-00429</div></div>
        </div>
        <div style={{ marginTop: 16, background: "rgba(255,255,255,0.95)", borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 48, height: 48, borderRadius: 8, background: D, display: "grid", gridTemplateColumns: "repeat(6,1fr)", gridTemplateRows: "repeat(6,1fr)", gap: 1, padding: 4 }}>
            {Array.from({ length: 36 }).map((_, i) => (
              <span key={i} style={{ background: i % 3 === 0 || i % 7 === 0 ? "#fff" : "transparent", borderRadius: 1 }} />
            ))}
          </div>
          <div style={{ color: D, fontSize: 11 }}>Scan at zone QR<br /><span style={{ color: M }}>Auto-renews · ₹499/mo</span></div>
        </div>
      </div>
      <div style={{ marginTop: 14, borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)", padding: "14px 16px", background: "rgba(255,255,255,0.04)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "#fff", marginBottom: 10 }}>This month</div>
        {[{ l: "Rides taken", v: "22 / unlimited" }, { l: "Saved vs pay-per-ride", v: "₹321", color: "#34D399" }].map((r) => (
          <div key={r.l} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0" }}>
            <span style={{ color: "rgba(255,255,255,0.5)" }}>{r.l}</span>
            <strong style={{ color: (r as { color?: string }).color ?? "#fff" }}>{r.v}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Safety hub ──────────────────────────────────────────── */
function SafetyScreen({ go }: ScreenProps) {
  const [women, setWomen] = useState(false);
  const [share, setShare] = useState(true);
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <div style={{ position: "absolute", inset: 0, background: "#F6F8FC", overflowY: "auto" }}>
      <div style={{ padding: "52px 18px 12px", borderBottom: `1px solid ${L}`, background: "#fff" }}>
        <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", color: M, fontSize: 13, marginBottom: 8 }}>← Back</button>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: D }}>{COPY.safetyTitle}</h2>
        <p style={{ fontSize: 11, color: M, marginTop: 3 }}>Toggles you control. We never ask twice.</p>
      </div>
      <div style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
        <Toggle on={women} setOn={setWomen} title={COPY.womenToggle} sub="Match with verified women drivers + co-riders." emoji="💗" />
        <Toggle on={share} setOn={setShare} title={COPY.shareTrip} sub="Auto-share live location with 3 trusted contacts." emoji="📍" />
        {/* Verified driver */}
        <div style={{ borderRadius: 14, border: `1px solid ${L}`, padding: "12px 14px", background: "#fff" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: D, marginBottom: 8 }}>In every ride</div>
          {["Verified driver ID + photo", "Live trip recording (audio)", "One-tap SOS to police", "No surge — fare locked at booking"].map((x) => (
            <div key={x} style={{ display: "flex", alignItems: "center", gap: 7, padding: "5px 0", fontSize: 12, color: D }}>
              <span style={{ color: "#16a34a", fontWeight: 700 }}>✓</span>{x}
            </div>
          ))}
        </div>
        <div style={{ borderRadius: 14, border: `1px solid ${L}`, padding: "12px 14px", background: "#fff" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: D, marginBottom: 8 }}>Trusted contacts</div>
          {[{ n: "Mom", p: "+91 ••• ••• 1290" }, { n: "Riya (Roomie)", p: "+91 ••• ••• 8821" }, { n: "Dad", p: "+91 ••• ••• 4421" }].map((c) => (
            <div key={c.n} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${L}`, fontSize: 12 }}>
              <span style={{ color: D, fontWeight: 600 }}>{c.n}</span>
              <span style={{ color: M }}>{c.p}</span>
            </div>
          ))}
          <button style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: "#0fb5a6", background: "none", border: "none", cursor: "pointer" }}>+ Add contact</button>
        </div>
      </div>
    </div>
  );
}

/* ─── Toggle ──────────────────────────────────────────────── */
function Toggle({ on, setOn, title, sub, emoji }: { on: boolean; setOn: (v: boolean) => void; title: string; sub: string; emoji: string }) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  return (
    <button onClick={() => setOn(!on)} style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "12px 14px", borderRadius: 14,
      border: `1px solid ${L}`, background: "#fff", cursor: "pointer", textAlign: "left",
    }}>
      <span style={{ fontSize: 22 }}>{emoji}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: D }}>{title}</div>
        <div style={{ fontSize: 11, color: M, marginTop: 2 }}>{sub}</div>
      </div>
      <span style={{
        width: 40, height: 24, borderRadius: 12, position: "relative", flexShrink: 0,
        background: on ? "#16a34a" : L, transition: "background 0.2s", display: "block",
      }}>
        <span style={{
          position: "absolute", top: 2, left: on ? 18 : 2,
          width: 20, height: 20, borderRadius: 10, background: "#fff",
          boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          transition: "left 0.2s",
          display: "block",
        }} />
      </span>
    </button>
  );
}

/* ─── Bottom Nav ──────────────────────────────────────────── */
function BottomNav({ active, go }: { active: "home" | "profile"; go: (s: Screen) => void }) {
  const D = "#0B1220"; const M = "#5A6781"; const L = "#E5E9F2";
  const items = [
    { id: "home" as Screen, l: "Home", e: "🏠", key: "home" as const },
    { id: "history" as Screen, l: "Rides", e: "🧾", key: "profile" as const },
    { id: "safety" as Screen, l: "Safety", e: "🛡️", key: "profile" as const },
    { id: "profile" as Screen, l: "Profile", e: "👤", key: "profile" as const },
  ];
  return (
    <div style={{
      background: "#fff", borderTop: `1px solid ${L}`,
      display: "grid", gridTemplateColumns: "repeat(4,1fr)",
      paddingTop: 6, paddingBottom: 14,
    }}>
      {items.map((i) => {
        const isActive = (i.key === "home" && active === "home" && i.id === "home") ||
          (i.key === "profile" && active === "profile");
        return (
          <button key={i.id} onClick={() => go(i.id)} style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            fontSize: 9, fontWeight: 700, gap: 2,
            color: isActive ? D : M,
            background: "none", border: "none", cursor: "pointer",
          }}>
            <span style={{ fontSize: 18 }}>{i.e}</span>{i.l}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Spec notes ──────────────────────────────────────────── */
function SpecNotes({ screen }: { screen: Screen }) {
  const note: Record<Screen, string> = {
    splash: "Logo lockup with scan-light effect. Dynamic island on iPhone 16 Pro frame. Auto-advances after 1.8s.",
    otp: "6-digit custom numpad. Auto-advance boxes. Hold to verify. Resend timer.",
    home: "Mappls map-first. Bottom sheet 30% peek. SOS FAB persistent with pulse ring. User dot with ping.",
    book: "Zone chip selector. Mappls mini-map preview. No free-form addresses.",
    fares: "3 ride types, fixed price. No-surge chip. Selected card shows glow border.",
    match: "Driver card + OTP + animated ETA ring. Share trip CTA inline.",
    tracking: "Vehicle moves on map. ETA bar top. SOS FAB. Bottom sheet: driver + 3-action grid.",
    payment: "Razorpay checkout mock: UPI/Card/Wallet. 2s loader → success state.",
    sos: "Hold-to-confirm 1.5s with progress ring fill. 3-option grid: police/family/support.",
    complete: "Fare receipt. CO₂ saved. Tip chips. Rate CTA.",
    rate: "5-star + tag chips ('felt safe', 'on time'). Optional note.",
    profile: "Balance card dark. Student pass shortcut. Hindi/English toggle.",
    history: "Trip cards with re-book CTA.",
    pass: "Saffron gradient pass. QR code mock. Monthly stats.",
    safety: "Women-priority toggle. Share trip toggle. Trusted contacts. In-ride guarantees.",
  };
  return <p style={{ fontSize: 11.5, color: "var(--sl-ink-2)", lineHeight: 1.6 }}>{note[screen]}</p>;
}
