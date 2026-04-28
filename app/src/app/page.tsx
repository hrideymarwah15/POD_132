"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import MapplsMap from "@/components/map/MapplsMap";
import { BRAND, FARES, ZONES } from "@/lib/data";

/* ============================================================
   COUNTER HOOK
   ============================================================ */
function useCounter(target: number, duration = 1800, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const steps = 60;
    const inc = target / steps;
    let current = 0;
    const t = setInterval(() => {
      current = Math.min(current + inc, target);
      setValue(Math.round(current));
      if (current >= target) clearInterval(t);
    }, duration / steps);
    return () => clearInterval(t);
  }, [target, duration, start]);
  return value;
}

/* ============================================================
   MARKETING PAGE
   ============================================================ */
export default function Marketing() {
  return (
    <div className="min-h-dvh" style={{ background: "var(--sl-bg)" }}>
      <Nav />
      <Hero />
      <TrustBar />
      <HowItWorks />
      <MapSection />
      <SafetySection />
      <Pricing />
      <PilotTimeline />
      <TestimonialMarquee />
      <FaqSection />
      <FooterSection />
    </div>
  );
}

/* ─── Nav ─────────────────────────────────────────────────── */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: scrolled ? "rgba(5,6,10,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        transition: "background 0.3s, border-color 0.3s",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 py-3.5">
        <Link href="/" className="flex items-center gap-2 font-black text-base" style={{ color: "var(--sl-ink)" }}>
          <span
            style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 32, height: 32, borderRadius: 10,
              background: "linear-gradient(135deg, #22D3EE, #A855F7)",
              boxShadow: "0 0 16px rgba(34,211,238,0.35)",
            }}
          >
            <span style={{ color: "#000", fontWeight: 900, fontSize: 14 }}>S</span>
          </span>
          SafeLink
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium" style={{ color: "var(--sl-ink-2)" }}>
          {[["#how", "How it works"], ["#map", "Map"], ["#safety", "Safety"], ["#pricing", "Pricing"], ["#faq", "FAQ"]].map(([href, label]) => (
            <a key={href} href={href} style={{ color: "var(--sl-ink-2)", transition: "color 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--sl-cyan)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--sl-ink-2)")}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/admin" className="hidden md:inline-flex sl-btn sl-btn-ghost text-xs">Ops console</Link>
          <Link href="/app" className="sl-btn sl-btn-cyan text-xs">Open app ↗</Link>
          <button className="md:hidden sl-btn sl-btn-ghost p-2.5" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            ≡
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-3 text-sm"
          style={{ background: "rgba(5,6,10,0.96)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {[["#how", "How it works"], ["#map", "Map"], ["#safety", "Safety"], ["#pricing", "Pricing"], ["#faq", "FAQ"]].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} style={{ color: "var(--sl-ink-2)" }}>{label}</a>
          ))}
          <Link href="/admin" style={{ color: "var(--sl-ink-2)" }}>Ops console</Link>
          <Link href="/app" className="sl-btn sl-btn-cyan text-xs self-start">Open app ↗</Link>
        </div>
      )}
    </header>
  );
}

/* ─── Hero ────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const c1 = useCounter(5, 1400, visible);
  const c2 = useCounter(100, 1600, visible);
  const c3 = useCounter(30, 1200, visible);
  const c4 = useCounter(341, 2000, visible);

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ minHeight: "90vh", display: "flex", alignItems: "center" }}>
      {/* BG bloom */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        background: "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(34,211,238,0.07) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 30% 70%, rgba(168,85,247,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center relative z-10" style={{ width: "100%" }}>
        {/* Left */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "opacity 0.6s, transform 0.6s" }}>
          <div className="sl-chip sl-chip-cyan" style={{ marginBottom: 20 }}>
            🇮🇳 Pilot · Sonipat, Haryana · June 2026
          </div>
          <h1
            className="sl-display"
            style={{
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              color: "var(--sl-ink)",
              marginBottom: 16,
            }}
          >
            The safest{" "}
            <span style={{
              fontStyle: "italic",
              background: "linear-gradient(120deg, var(--sl-cyan) 0%, var(--sl-violet) 60%)",
              WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
            }}>6 km</span>{" "}
            of your day.
          </h1>
          <p style={{ fontSize: 17, color: "var(--sl-ink-2)", lineHeight: 1.65, maxWidth: 460, marginBottom: 28 }}>
            Electric shared rides on the <strong style={{ color: "var(--sl-cyan)" }}>Bahalgarh ↔ Rishihood</strong> corridor.
            Fixed fares from <strong style={{ color: "var(--sl-ink)" }}>₹25</strong>. Verified EVs. SOS in under 30 seconds.
            Built for students, women riders, and daily commuters.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
            <Link href="/app" className="sl-btn sl-btn-cyan" style={{ fontSize: 15, padding: "13px 24px" }}>
              Try the rider app
            </Link>
            <Link href="/admin" className="sl-btn sl-btn-ghost" style={{ fontSize: 15, padding: "13px 24px" }}>
              See ops dashboard →
            </Link>
          </div>
          {/* Live counters */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4, maxWidth: 480 }}>
            {[
              { value: `<${c1}m`, label: "wait time", color: "var(--sl-cyan)" },
              { value: `${c2}%`, label: "acceptance", color: "var(--sl-lime)" },
              { value: `${c3}s`, label: "SOS response", color: "var(--sl-sos)" },
              { value: `${c4}kg`, label: "CO₂ saved", color: "var(--sl-trust)" },
            ].map((s) => (
              <div key={s.label} style={{
                background: "var(--sl-surface)",
                border: "1px solid var(--sl-border)",
                borderRadius: 14,
                padding: "12px 10px",
                textAlign: "center",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)",
              }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: 10, color: "var(--sl-muted)", marginTop: 4, fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — floating phone mock */}
        <div className="sl-anim-bob" style={{
          display: "flex", justifyContent: "center", alignItems: "flex-start",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.8s 0.2s",
        }}>
          <div style={{
            width: "min(340px, 90vw)",
            aspectRatio: "390/844",
            background: "#08090F",
            borderRadius: 48,
            padding: 12,
            boxShadow: "0 0 0 1.5px rgba(255,255,255,0.07), 0 40px 100px rgba(0,0,0,0.5), 0 0 60px rgba(34,211,238,0.10)",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Dynamic island */}
            <div style={{
              position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)",
              width: 100, height: 28, background: "#000", borderRadius: 20, zIndex: 10,
            }} />
            {/* Screen */}
            <div style={{ width: "100%", height: "100%", borderRadius: 36, overflow: "hidden", position: "relative" }}>
              <MapplsMap
                dark={false}
                showVehicle
                vehicleProgress={0.45}
                highlight={{ from: "bahalgarh", to: "rishihood" }}
              />
              {/* Bottom sheet preview */}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                background: "#fff",
                borderRadius: "28px 28px 0 0",
                padding: "14px 16px 20px",
                boxShadow: "0 -8px 32px rgba(0,0,0,0.15)",
              }}>
                <div style={{ width: 32, height: 3, background: "#e5e9f2", borderRadius: 99, margin: "0 auto 10px" }} />
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0b1220", marginBottom: 8 }}>Where to?</div>
                <div style={{
                  background: "#f6f8fc", borderRadius: 10, padding: "10px 12px",
                  fontSize: 12, color: "#5a6781", display: "flex", alignItems: "center", gap: 6,
                }}>
                  🎯 <span>Rishihood University gate</span>
                </div>
                <div style={{
                  marginTop: 8, display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: "linear-gradient(135deg, #22D3EE, #0891B2)",
                  borderRadius: 10, padding: "10px 14px",
                }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#000" }}>3 EVs nearby · ETA 4 min</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#000" }}>₹25 →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Trust bar ───────────────────────────────────────────── */
function TrustBar() {
  const partners = ["Rishihood University", "Sonipat District Admin", "Haryana EV Policy 2022", "Mahindra Treo EV", "Bajaj RE EV", "112 India"];
  return (
    <div style={{
      borderTop: "1px solid var(--sl-border)",
      borderBottom: "1px solid var(--sl-border)",
      background: "var(--sl-surface)",
      padding: "14px 0",
      overflow: "hidden",
    }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.10em", color: "var(--sl-muted)", textTransform: "uppercase" }}>Built with</div>
        {partners.map((p) => (
          <div key={p} style={{ fontSize: 13, fontWeight: 600, color: "var(--sl-ink-2)" }}>{p}</div>
        ))}
      </div>
    </div>
  );
}

/* ─── Bento "How it works" ────────────────────────────────── */
function HowItWorks() {
  const steps = [
    { n: "01", icon: "📍", title: "Walk to a verified zone", body: "Bahalgarh Chowk, Murthal stop, NH-44 service lane, or Rishihood gate. No street pickups — by design.", accent: "var(--sl-cyan)" },
    { n: "02", icon: "📱", title: "Book in 10 seconds", body: "Pick destination zone, choose Shared / Private / Pink Pod, see fixed fare upfront. No surge, ever.", accent: "var(--sl-violet)" },
    { n: "03", icon: "🚐", title: "Match with verified EV", body: "Driver photo, plate, ratings, OTP. EV arrives in under 5 minutes.", accent: "var(--sl-lime)" },
    { n: "04", icon: "🛡️", title: "Ride watched end-to-end", body: "Live tracking with 3 trusted contacts, in-cabin audio recording, one-tap SOS to 112 + ops.", accent: "var(--sl-trust)" },
    { n: "05", icon: "⭐", title: "Rate & repeat", body: "After every ride: rate, drop feedback chips, add tip. Keeps drivers accountable.", accent: "var(--sl-saffron)" },
    { n: "06", icon: "📊", title: "Ops never sleeps", body: "SafeLink control room watches every ride. 22s median SOS response. 24×7.", accent: "var(--sl-sos)" },
  ];
  return (
    <section id="how" style={{ padding: "100px 0" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="How it works" title="From doorway to gate,&#10;in four taps." />
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 16,
          marginTop: 48,
        }}>
          {steps.map((s, i) => (
            <div key={s.n} className="sl-card" style={{
              padding: "24px 22px",
              position: "relative",
              overflow: "hidden",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.transform = "translateY(-3px)";
                el.style.boxShadow = `inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px ${s.accent}22, 0 12px 40px rgba(0,0,0,0.4)`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.transform = "";
                el.style.boxShadow = "";
              }}
            >
              {/* bg accent blob */}
              <div style={{
                position: "absolute", top: -30, right: -30,
                width: 100, height: 100, borderRadius: "50%",
                background: s.accent, opacity: 0.06,
                filter: "blur(20px)",
              }} />
              <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: s.accent, letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: 6 }}>{s.n}</div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "var(--sl-ink)", marginBottom: 6 }}>{s.title}</h3>
              <p style={{ fontSize: 12.5, color: "var(--sl-muted)", lineHeight: 1.6 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Map section ─────────────────────────────────────────── */
function MapSection() {
  return (
    <section id="map" style={{ padding: "80px 0" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="The Corridor" title="Bahalgarh ↔ Rishihood" sub="6 km · NH-44 · 5 verified zones" />
        <div style={{
          marginTop: 40,
          borderRadius: 24,
          overflow: "hidden",
          height: 480,
          position: "relative",
          border: "1px solid var(--sl-border)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04), 0 0 60px rgba(34,211,238,0.06)",
        }}>
          <MapplsMap dark showVehicle vehicleProgress={0.55} highlight={{ from: "bahalgarh", to: "rishihood" }} />
          <div style={{
            position: "absolute", top: 16, left: 16,
            display: "flex", flexWrap: "wrap", gap: 8,
          }}>
            <div className="sl-chip sl-chip-cyan">📡 Live · NH-44 corridor</div>
            <div className="sl-chip" style={{ background: "rgba(13,15,23,0.8)", backdropFilter: "blur(8px)" }}>3 EVs active</div>
          </div>
          <div style={{
            position: "absolute", bottom: 16, left: 16,
            display: "grid", gridTemplateColumns: "1fr",
            gap: 6,
          }}>
            {ZONES.map((z) => (
              <div key={z.id} style={{
                background: "rgba(5,6,10,0.85)", backdropFilter: "blur(10px)",
                border: "1px solid rgba(34,211,238,0.15)",
                borderRadius: 10, padding: "5px 10px",
                display: "flex", alignItems: "center", gap: 6,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--sl-cyan)", display: "inline-block", boxShadow: "0 0 6px var(--sl-cyan)" }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: "var(--sl-ink-2)" }}>{z.name}</span>
                <span style={{ fontSize: 10, color: "var(--sl-muted)" }}>{z.hint}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Pilot stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginTop: 20 }}>
          {[
            { v: "6 km", l: "Corridor length" },
            { v: "5", l: "Verified zones" },
            { v: "10 EVs", l: "Pilot fleet" },
            { v: "₹25", l: "Flat shared fare" },
            { v: "Jun 2026", l: "Launch date" },
          ].map((s) => (
            <div key={s.l} className="sl-card" style={{ padding: "16px 18px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: "var(--sl-cyan)" }}>{s.v}</div>
              <div style={{ fontSize: 11, color: "var(--sl-muted)", marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Safety ──────────────────────────────────────────────── */
function SafetySection() {
  const items = [
    { icon: "🪪", title: "Verified drivers", body: "Aadhaar + DL + police verification + behavioural training.", accent: "var(--sl-cyan)" },
    { icon: "📡", title: "Live trip share", body: "Auto-share location with 3 trusted contacts, every ride.", accent: "var(--sl-violet)" },
    { icon: "🚨", title: "One-tap SOS", body: "Hold 1.5s — 112 Police + SafeLink Ops + family alerted instantly.", accent: "var(--sl-sos)" },
    { icon: "💗", title: "Pink Pod", body: "Women-only ride, women driver, verified co-riders. Toggleable.", accent: "#EC4899" },
    { icon: "🎙️", title: "In-cabin audio", body: "Encrypted recording. Auto-deleted after 30 days unless flagged.", accent: "var(--sl-lime)" },
    { icon: "🛣️", title: "Verified zones", body: "No street pickups. Lit, mapped, surveilled SafeLink zones only.", accent: "var(--sl-trust)" },
  ];
  return (
    <section id="safety" style={{ padding: "100px 0", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 60% at 20% 40%, rgba(168,85,247,0.06) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 80% 60%, rgba(255,59,92,0.05) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <SectionHeader eyebrow="Safety" title="Built like a public-safety system, not an afterthought." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14, marginTop: 48 }}>
          {items.map((it) => (
            <div key={it.title} className="sl-card" style={{
              padding: "22px 20px",
              borderColor: `${it.accent}18`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 16px rgba(0,0,0,0.3)`,
            }}>
              <div style={{ fontSize: 26, marginBottom: 10 }}>{it.icon}</div>
              <h3 style={{ fontSize: 14, fontWeight: 800, color: "var(--sl-ink)", marginBottom: 5 }}>{it.title}</h3>
              <p style={{ fontSize: 12.5, color: "var(--sl-muted)", lineHeight: 1.6 }}>{it.body}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, justifyContent: "space-between" }}>
          <p style={{ fontSize: 12.5, color: "var(--sl-muted)", maxWidth: 480 }}>
            Aligned with the <strong style={{ color: "var(--sl-ink-2)" }}>Haryana State Women Safety Policy</strong> and Nirbhaya guidelines.
          </p>
          <Link href="/admin" className="sl-btn sl-btn-violet" style={{ fontSize: 13 }}>See live ops dashboard →</Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─────────────────────────────────────────────── */
function Pricing() {
  return (
    <section id="pricing" style={{ padding: "100px 0" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="Pricing" title="Fixed fares. No surge. No surprises." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16, marginTop: 48 }}>
          {FARES.map((f, i) => {
            const isMiddle = i === 1;
            const icon = f.id === "shared" ? "🚐" : f.id === "private" ? "🛺" : "💗";
            const accentColor = f.id === "shared" ? "var(--sl-cyan)" : f.id === "private" ? "var(--sl-violet)" : "#EC4899";
            return (
              <div key={f.id} className="sl-card" style={{
                padding: "28px 24px",
                position: "relative",
                overflow: "hidden",
                ...(isMiddle ? {
                  border: "1px solid rgba(168,85,247,0.35)",
                  boxShadow: "inset 0 1px 0 rgba(168,85,247,0.10), 0 0 0 1px rgba(168,85,247,0.15), 0 12px 50px rgba(168,85,247,0.15)",
                } : {}),
              }}>
                {isMiddle && (
                  <div style={{
                    position: "absolute", top: 16, right: 16,
                    fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 99,
                    background: "rgba(168,85,247,0.15)", color: "var(--sl-violet)", border: "1px solid rgba(168,85,247,0.3)",
                  }}>Most popular</div>
                )}
                <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%", background: accentColor, opacity: 0.08, filter: "blur(24px)" }} />
                <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: "var(--sl-ink)", marginBottom: 4 }}>{f.label}</h3>
                <p style={{ fontSize: 12, color: "var(--sl-muted)", marginBottom: 14 }}>{f.sublabel}</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 16 }}>
                  <span style={{ fontSize: 38, fontWeight: 900, color: accentColor, lineHeight: 1 }}>₹{f.fare}</span>
                  <span style={{ fontSize: 12, color: "var(--sl-muted)" }}>/ride</span>
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
                  {f.perks.map((p) => (
                    <li key={p} style={{ fontSize: 12.5, color: "var(--sl-ink-2)", display: "flex", alignItems: "center", gap: 7 }}>
                      <span style={{ color: "var(--sl-trust)", fontWeight: 700 }}>✓</span> {p}
                    </li>
                  ))}
                </ul>
                <Link href="/app" className="sl-btn" style={{
                  marginTop: 20, width: "100%",
                  background: isMiddle ? "var(--sl-violet)" : "var(--sl-surface-2)",
                  color: isMiddle ? "#fff" : "var(--sl-ink-2)",
                  border: isMiddle ? "none" : "1px solid var(--sl-border-bright)",
                  borderRadius: 12, fontSize: 13,
                }}>
                  Book now →
                </Link>
              </div>
            );
          })}
        </div>
        {/* Student pass */}
        <div style={{
          marginTop: 20,
          borderRadius: 20,
          padding: "28px 28px",
          background: "linear-gradient(135deg, rgba(249,115,22,0.08) 0%, rgba(168,85,247,0.08) 100%)",
          border: "1px solid rgba(249,115,22,0.20)",
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16,
          boxShadow: "inset 0 1px 0 rgba(249,115,22,0.06)",
        }}>
          <div>
            <div className="sl-chip sl-chip-saffron" style={{ marginBottom: 10 }}>🎓 Student offer</div>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: "var(--sl-ink)", marginBottom: 6 }}>Rishihood Student Pass · ₹999/month</h3>
            <p style={{ fontSize: 13, color: "var(--sl-muted)" }}>Unlimited Shared rides on the Bahalgarh corridor. Cancel anytime.</p>
          </div>
          <Link href="/app" className="sl-btn sl-btn-saffron" style={{ fontSize: 14, padding: "13px 24px" }}>Get pass →</Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Pilot timeline ──────────────────────────────────────── */
function PilotTimeline() {
  const events = [
    { date: "Mar 2026", label: "Route survey & zone mapping", done: true },
    { date: "Apr 2026", label: "Driver onboarding + EV fleet delivery", done: true },
    { date: "May 2026", label: "Beta ride testing with Rishihood students", done: false },
    { date: "Jun 2026", label: "Public pilot launch — bookings open", done: false },
    { date: "Sep 2026", label: "Expand to 20 EVs + 6 more zones", done: false },
  ];
  return (
    <section style={{ padding: "80px 0", borderTop: "1px solid var(--sl-border)" }}>
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="Pilot timeline" title="From idea to launch." />
        <div style={{ marginTop: 48, position: "relative" }}>
          {/* vertical line */}
          <div style={{
            position: "absolute", left: 11, top: 8, bottom: 8,
            width: 1, background: "linear-gradient(to bottom, var(--sl-cyan), var(--sl-violet))",
            opacity: 0.3,
          }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {events.map((ev) => (
              <div key={ev.date} style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                  background: ev.done ? "var(--sl-cyan)" : "var(--sl-surface-2)",
                  border: ev.done ? "2px solid var(--sl-cyan)" : "2px solid var(--sl-border-bright)",
                  boxShadow: ev.done ? "0 0 10px rgba(34,211,238,0.4)" : "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, color: ev.done ? "#000" : "var(--sl-muted)", fontWeight: 700,
                }}>
                  {ev.done ? "✓" : ""}
                </div>
                <div>
                  <div style={{ fontSize: 11, color: ev.done ? "var(--sl-cyan)" : "var(--sl-muted)", fontWeight: 700, marginBottom: 3 }}>{ev.date}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: ev.done ? "var(--sl-ink)" : "var(--sl-ink-2)" }}>{ev.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonial marquee ─────────────────────────────────── */
const TESTIMONIALS = [
  { name: "Aanya S.", role: "BSc CS · Rishihood", quote: "Finally a safe way to get back to Bahalgarh after evening labs. The SOS button gives me peace of mind." },
  { name: "Priya M.", role: "Pink Pod driver", quote: "I was hesitant to drive at night. SafeLink's zone system and verified rider policy made it possible." },
  { name: "Rajan K.", role: "Daily commuter · NH-44", quote: "₹25 flat is incredible. No bargaining, no surge. Just reliable rides." },
  { name: "Dr. Anil V.", role: "Faculty · Rishihood", quote: "The ops dashboard is impressive. Real-time monitoring of every vehicle — unheard of in last-mile." },
  { name: "Sonal T.", role: "MBA student", quote: "Late night returns used to be scary. Pink Pod with auto trip-share changed everything." },
  { name: "Imran A.", role: "EV driver · SafeLink", quote: "Better earnings, fixed hours, and I feel proud driving for a safety-first company." },
];

function TestimonialMarquee() {
  return (
    <section style={{ padding: "80px 0", overflow: "hidden", borderTop: "1px solid var(--sl-border)" }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10">
        <SectionHeader eyebrow="Testimonials" title="What people are saying." />
      </div>
      <div style={{
        display: "flex", gap: 16,
        animation: "marquee-scroll 30s linear infinite",
        width: "max-content",
      }}>
        {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
          <div key={i} className="sl-card" style={{
            width: 280, flexShrink: 0,
            padding: "20px 18px",
          }}>
            <p style={{ fontSize: 13, color: "var(--sl-ink-2)", lineHeight: 1.6, marginBottom: 14, fontStyle: "italic" }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--sl-ink)" }}>{t.name}</div>
            <div style={{ fontSize: 11, color: "var(--sl-muted)" }}>{t.role}</div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="marquee-scroll"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────── */
function FaqSection() {
  const qs = [
    { q: "Where can I get picked up?", a: "Only at four verified zones — Bahalgarh Chowk, Murthal stop, NH-44 service lane, Rishihood gate. We don't do street pickups; it keeps everyone safer." },
    { q: "Are the fares really fixed?", a: "Yes. ₹25 Shared, ₹35 Pink Pod, ₹80 Private — locked at booking. No surge, no 'peak hour', no time-of-day pricing." },
    { q: "How does SOS actually work?", a: "Hold the SOS button 1.5 seconds. We alert Sonipat Police 112, our 24×7 ops centre, and your 3 trusted contacts simultaneously, with your live location." },
    { q: "Are the EVs really electric?", a: "100%. We run Mahindra Treo, Bajaj RE EV, and Piaggio Ape E-City. Charging infra is shared with the Rishihood campus solar grid." },
    { q: "What about late nights?", a: "Pink Pod with women drivers operates till midnight. After midnight, only Private EVs run with mandatory in-cabin audio." },
    { q: "Will it work in Hindi?", a: "Yes. The full app is bilingual (हिंदी / English) and our drivers speak Haryanvi, Hindi and basic English." },
  ];
  return (
    <section id="faq" style={{ padding: "100px 0", borderTop: "1px solid var(--sl-border)" }}>
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <SectionHeader eyebrow="FAQ" title="Things people ask us." />
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 8 }}>
          {qs.map((q) => (
            <details key={q.q} className="sl-card" style={{ padding: "18px 20px" }}>
              <summary style={{
                fontWeight: 700, cursor: "pointer", listStyle: "none",
                display: "flex", justifyContent: "space-between", alignItems: "center",
                color: "var(--sl-ink)", fontSize: 14,
              }}>
                {q.q}
                <span style={{ color: "var(--sl-muted)", fontSize: 18, flexShrink: 0, marginLeft: 12 }}>+</span>
              </summary>
              <p style={{ fontSize: 13.5, color: "var(--sl-muted)", marginTop: 12, lineHeight: 1.65 }}>{q.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────────────── */
function FooterSection() {
  return (
    <footer style={{ borderTop: "1px solid var(--sl-border)", background: "var(--sl-surface)" }}>
      {/* Big wordmark */}
      <div style={{ padding: "60px 20px 0", textAlign: "center", overflow: "hidden" }}>
        <div className="sl-display" style={{
          fontSize: "clamp(3.5rem, 12vw, 9rem)",
          fontStyle: "italic",
          background: "linear-gradient(120deg, rgba(34,211,238,0.15) 0%, rgba(168,85,247,0.15) 100%)",
          WebkitBackgroundClip: "text", backgroundClip: "text",
          color: "transparent",
          lineHeight: 1,
          userSelect: "none",
        }}>
          SafeLink
        </div>
      </div>

      {/* Newsletter */}
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "40px 20px 48px", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: "var(--sl-muted)", marginBottom: 16 }}>
          Drop your number — we&apos;ll text you when bookings open at the Rishihood gate kiosk.
        </p>
        <form
          style={{ display: "flex", gap: 8 }}
          onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll be in touch!"); }}
        >
          <input className="sl-input" placeholder="+91 10-digit number" inputMode="numeric"
            style={{ flex: 1, borderRadius: 12 }} />
          <button className="sl-btn sl-btn-cyan" type="submit" style={{ flexShrink: 0 }}>Notify me</button>
        </form>
      </div>

      <div style={{ borderTop: "1px solid var(--sl-border)", padding: "28px 20px" }}>
        <div className="max-w-7xl mx-auto" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 24 }}>
          <div>
            <div style={{ fontWeight: 900, display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "var(--sl-ink)", fontSize: 14 }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: 9, background: "linear-gradient(135deg, #22D3EE, #A855F7)" }}>
                <span style={{ color: "#000", fontWeight: 900, fontSize: 12 }}>S</span>
              </span>
              SafeLink
            </div>
            <p style={{ fontSize: 11, color: "var(--sl-muted)" }}>Last-mile EV mobility. Sonipat, Haryana.</p>
          </div>
          {[
            { title: "Product", links: [["Rider app", "/app"], ["Ops dashboard", "/admin"], ["Pricing", "#pricing"], ["Pitch deck →", "/pitch"]] },
            { title: "Pilot", links: [["Bahalgarh Chowk", "#map"], ["Rishihood University", "#map"], ["Murthal · NH-44", "#map"]] },
            { title: "Legal", links: [["Terms", "#"], ["Privacy", "#"], ["Safety charter", "#"]] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontWeight: 700, fontSize: 12, color: "var(--sl-ink-2)", marginBottom: 10 }}>{col.title}</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 6 }}>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} style={{ fontSize: 12, color: "var(--sl-muted)", textDecoration: "none" }}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", fontSize: 11, color: "var(--sl-muted)", marginTop: 32 }}>
          © 2026 SafeLink Mobility Pvt Ltd · ops@safelink.in · Made for India 🇮🇳
        </div>
      </div>
    </footer>
  );
}

/* ─── Shared components ───────────────────────────────────── */
function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", color: "var(--sl-cyan)", marginBottom: 10 }}>{eyebrow}</div>
      <h2 className="sl-display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", color: "var(--sl-ink)", whiteSpace: "pre-line" }}>{title}</h2>
      {sub && <p style={{ fontSize: 14, color: "var(--sl-muted)", marginTop: 6 }}>{sub}</p>}
    </div>
  );
}
