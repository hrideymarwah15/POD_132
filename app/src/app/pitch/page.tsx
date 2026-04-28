"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const MapplsMap = dynamic(() => import("@/components/map/MapplsMap"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "rgba(34,211,238,0.03)",
        borderRadius: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(34,211,238,0.3)",
        fontSize: 13,
        fontFamily: "var(--font-geist)",
      }}
    >
      Loading corridor map…
    </div>
  ),
});

/* ─── Constants ──────────────────────────────────────────────── */
const TOTAL_SECTIONS = 12;
const CYAN = "#22D3EE";
const VIOLET = "#A855F7";
const LIME = "#BEF264";
const SOS = "#FF3B5C";
const BG = "#05060A";
const SURFACE = "#0D0F17";
const SURFACE2 = "#131520";
const BORDER = "rgba(255,255,255,0.07)";
const INK = "#F0F2FF";
const INK2 = "#C4CADD";
const MUTED = "#6B7280";

/* ─── Fade-up variant ─────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

/* ─── Animated Counter ───────────────────────────────────────── */
function AnimCounter({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) { setVal(target); return; }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        let start = 0;
        const steps = 60;
        const inc = target / steps;
        const t = setInterval(() => {
          start = Math.min(start + inc, target);
          setVal(start);
          if (start >= target) clearInterval(t);
        }, 1800 / steps);
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ─── FV — Fade-up wrapper ───────────────────────────────────── */
function FV({
  children,
  delay = 0,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      custom={delay}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section wrapper ────────────────────────────────────────── */
function Section({
  id,
  idx,
  children,
  style,
}: {
  id: string;
  idx: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      data-section={idx}
      className="snap-start"
      style={{
        height: "100dvh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: BG,
        ...style,
      }}
    >
      {children}
    </section>
  );
}

/* ─── Eye brow label ─────────────────────────────────────────── */
function Eyebrow({ children, color = CYAN }: { children: string; color?: string }) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color,
        marginBottom: 10,
        fontFamily: "var(--font-geist)",
      }}
    >
      {children}
    </div>
  );
}

/* ─── Pill ───────────────────────────────────────────────────── */
function Pill({ children, color = CYAN }: { children: string; color?: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "5px 14px",
        borderRadius: 999,
        border: `1px solid ${color}44`,
        background: `${color}10`,
        fontSize: 12,
        color,
        fontFamily: "var(--font-geist)",
      }}
    >
      {children}
    </span>
  );
}

/* ─── Check / Cross ──────────────────────────────────────────── */
function Check({ yes }: { yes: boolean }) {
  return yes ? (
    <span style={{ color: CYAN, fontSize: 16 }}>✓</span>
  ) : (
    <span style={{ color: MUTED, fontSize: 14 }}>—</span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════════ */
export default function PitchPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  /* ── Progress bar + active dot ─────────────────────────────── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const pct = scrollTop / (scrollHeight - clientHeight);
      setProgress(Math.min(pct * 100, 100));
      // find the visible section
      const sections = el.querySelectorAll("[data-section]");
      sections.forEach((s) => {
        const rect = s.getBoundingClientRect();
        if (rect.top <= clientHeight / 2 && rect.bottom >= clientHeight / 2) {
          setCurrent(Number((s as HTMLElement).dataset.section));
        }
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Keyboard navigation ────────────────────────────────────── */
  const goTo = useCallback(
    (idx: number) => {
      const el = containerRef.current;
      if (!el) return;
      const target = el.querySelector(`[data-section="${idx}"]`);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    },
    []
  );

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown"].includes(e.key)) {
        e.preventDefault();
        goTo(Math.min(current + 1, TOTAL_SECTIONS - 1));
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        goTo(Math.max(current - 1, 0));
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [current, goTo]);

  return (
    <>
      {/* ── Print styles ─────────────────────────────────────── */}
      <style>{`
        @media print {
          .pitch-scroll { overflow: visible !important; scroll-snap-type: none !important; }
          .pitch-section { height: auto !important; min-height: 100vh; page-break-inside: avoid; }
          .pitch-nav { display: none !important; }
          .pitch-progress { display: none !important; }
          .pitch-pdf-btn { display: none !important; }
          body { background: #05060A !important; color: #F0F2FF !important; }
        }
        .pitch-scroll { scrollbar-width: none; }
        .pitch-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ── Progress bar ─────────────────────────────────────── */}
      <div
        className="pitch-progress"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: 2,
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${CYAN}, ${VIOLET})`,
          zIndex: 100,
          transition: "width 0.1s",
          boxShadow: `0 0 8px ${CYAN}88`,
        }}
      />

      {/* ── Dot navigator ────────────────────────────────────── */}
      <nav
        className="pitch-nav"
        style={{
          position: "fixed",
          right: 20,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          zIndex: 99,
        }}
      >
        {Array.from({ length: TOTAL_SECTIONS }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            title={`Slide ${i + 1}`}
            style={{
              width: i === current ? 10 : 7,
              height: i === current ? 10 : 7,
              borderRadius: "50%",
              background: i === current ? CYAN : BORDER,
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.25s",
              boxShadow: i === current ? `0 0 8px ${CYAN}` : "none",
            }}
          />
        ))}
      </nav>

      {/* ── PDF button ───────────────────────────────────────── */}
      <button
        className="pitch-pdf-btn"
        onClick={() => window.print()}
        style={{
          position: "fixed",
          top: 18,
          right: 60,
          zIndex: 99,
          padding: "7px 16px",
          borderRadius: 8,
          border: `1px solid ${BORDER}`,
          background: SURFACE2,
          color: INK2,
          fontSize: 12,
          fontFamily: "var(--font-geist)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
          backdropFilter: "blur(12px)",
        }}
      >
        ⬇ Print / PDF
      </button>

      {/* ── Scroll container ─────────────────────────────────── */}
      <div
        ref={containerRef}
        className="pitch-scroll"
        style={{
          height: "100dvh",
          overflowY: "scroll",
          scrollSnapType: "y mandatory",
          scrollBehavior: "smooth",
          background: BG,
        }}
      >
        <S01Cover idx={0} />
        <S02Problem idx={1} />
        <S03Solution idx={2} />
        <S04Market idx={3} />
        <S05Corridor idx={4} />
        <S06Product idx={5} />
        <S07Competition idx={6} />
        <S08Pricing idx={7} />
        <S09Traction idx={8} />
        <S10Stack idx={9} />
        <S11Roadmap idx={10} />
        <S12Ask idx={11} />
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S01 — COVER
═══════════════════════════════════════════════════════════════ */
function S01Cover({ idx }: { idx: number }) {
  return (
    <Section id="cover" idx={idx}>
      {/* Blurred corridor map behind */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: "blur(40px) saturate(0.4)",
          opacity: 0.35,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <MapplsMap />
      </div>

      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 60% 55% at 50% 45%, rgba(34,211,238,0.08) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <FV delay={0}>
          <Pill color={CYAN}>Bahalgarh ↔ Rishihood University · Pilot 2026</Pill>
        </FV>

        <FV delay={1}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(4rem, 11vw, 9rem)",
              fontWeight: 400,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              background: `linear-gradient(140deg, ${INK} 30%, ${CYAN} 65%, ${VIOLET} 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              margin: 0,
            }}
          >
            SafeLink
          </h1>
        </FV>

        <FV delay={2}>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
              color: INK2,
              fontFamily: "var(--font-geist)",
              fontWeight: 300,
              letterSpacing: "0.01em",
              margin: 0,
            }}
          >
            The safest 6 km of your day.
          </p>
        </FV>

        <FV delay={3}>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            {["Safety-first EVs", "Fixed fares", "SOS in 30s"].map((t) => (
              <span
                key={t}
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  border: `1px solid ${BORDER}`,
                  background: SURFACE,
                  fontSize: 12,
                  color: MUTED,
                  fontFamily: "var(--font-geist)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S02 — PROBLEM
═══════════════════════════════════════════════════════════════ */
function S02Problem({ idx }: { idx: number }) {
  const stats = [
    {
      label: "Ride refusals",
      value: "40%",
      sub: "of informal e-rickshaw trips refused\nor overloaded — no recourse",
      color: SOS,
    },
    {
      label: "Surge pricing",
      value: "2×",
      sub: "Rapido Auto peaks at 1.5–2× during\n8–10 AM exams. Students can't budget.",
      color: VIOLET,
    },
    {
      label: "Zero safe options",
      value: "0",
      sub: "Formal women-safe transport options\nin the Bahalgarh–Rishihood corridor",
      color: LIME,
    },
  ];

  return (
    <Section id="problem" idx={idx}>
      <div
        style={{
          maxWidth: 960,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 48,
        }}
      >
        <FV>
          <Eyebrow>The Problem</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)",
              fontWeight: 400,
              lineHeight: 1,
              color: INK,
              margin: 0,
            }}
          >
            Last-mile is broken.
          </h2>
        </FV>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {stats.map((s, i) => (
            <FV key={s.label} delay={i + 1}>
              <div
                style={{
                  background: SURFACE,
                  border: `1px solid ${s.color}28`,
                  borderRadius: 18,
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  boxShadow: `0 0 0 1px ${s.color}10, 0 8px 32px ${s.color}08`,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: s.color,
                    fontFamily: "var(--font-geist)",
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                    fontWeight: 400,
                    color: s.color,
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: MUTED,
                    fontFamily: "var(--font-geist)",
                    lineHeight: 1.55,
                    whiteSpace: "pre-line",
                    margin: 0,
                  }}
                >
                  {s.sub}
                </p>
              </div>
            </FV>
          ))}
        </div>

        <FV delay={4}>
          <p
            style={{
              fontSize: 14,
              color: MUTED,
              fontFamily: "var(--font-geist)",
              maxWidth: 560,
              lineHeight: 1.7,
            }}
          >
            13,000–20,000 daily commuters on the Bahalgarh–Rishihood–Murthal–Kundli
            corridor. No reliable, safe, app-based EV shared transport exists.{" "}
            <span style={{ color: INK2 }}>Until now.</span>
          </p>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S03 — SOLUTION
═══════════════════════════════════════════════════════════════ */
function S03Solution({ idx }: { idx: number }) {
  const pillars = [
    {
      icon: "📍",
      title: "Fixed Zones",
      desc: "5 verified pickup/drop points. No chasing drivers.",
      color: CYAN,
    },
    {
      icon: "⚡",
      title: "Shared EVs",
      desc: "3–6 seater electric fleet. Clean, quiet, modern.",
      color: LIME,
    },
    {
      icon: "₹",
      title: "Fixed Fares",
      desc: "₹15–₹25 per trip. Zero surge. Ever.",
      color: VIOLET,
    },
    {
      icon: "🛡",
      title: "Safety-First",
      desc: "SOS in 30s · Verified drivers · Live tracking.",
      color: SOS,
    },
  ];

  return (
    <Section id="solution" idx={idx}>
      <div
        style={{
          maxWidth: 960,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 48,
        }}
      >
        <FV>
          <Eyebrow>Our Solution</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            We fix the last 6 km.
          </h2>
        </FV>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 16,
          }}
        >
          {pillars.map((p, i) => (
            <FV key={p.title} delay={i + 1}>
              <div
                style={{
                  background: SURFACE,
                  border: `1px solid ${p.color}22`,
                  borderRadius: 18,
                  padding: "28px 22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  height: "100%",
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `${p.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  } as React.CSSProperties}
                >
                  {p.icon}
                </span>
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontWeight: 700,
                    fontSize: 15,
                    color: p.color,
                  }}
                >
                  {p.title}
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: MUTED,
                    fontFamily: "var(--font-geist)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {p.desc}
                </p>
              </div>
            </FV>
          ))}
        </div>

        <FV delay={5}>
          <div
            style={{
              display: "flex",
              gap: 24,
              flexWrap: "wrap",
              padding: "20px 24px",
              background: `linear-gradient(135deg, ${CYAN}08, ${VIOLET}08)`,
              borderRadius: 14,
              border: `1px solid ${BORDER}`,
            }}
          >
            {[
              { v: "< 5 min", l: "Wait time" },
              { v: "100%", l: "Acceptance rate" },
              { v: "₹0", l: "Surge pricing" },
              { v: "> 60%", l: "Target repeat usage" },
              { v: "< 30s", l: "SOS response" },
            ].map((k) => (
              <div key={k.l}>
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontWeight: 800,
                    fontSize: 18,
                    color: CYAN,
                  }}
                >
                  {k.v}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: MUTED,
                    fontFamily: "var(--font-geist)",
                  }}
                >
                  {k.l}
                </div>
              </div>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S04 — MARKET
═══════════════════════════════════════════════════════════════ */
function S04Market({ idx }: { idx: number }) {
  return (
    <Section id="market" idx={idx}>
      <div
        style={{
          maxWidth: 960,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        <FV>
          <Eyebrow>Market Opportunity</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            A $13.5B market on a&nbsp;24%&nbsp;CAGR.
          </h2>
        </FV>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {[
            {
              label: "TAM",
              note: "India urban last-mile (2028)",
              target: 13.5,
              suffix: "B",
              prefix: "USD ",
              color: CYAN,
              sub: "↑ from $7.1B in 2023 · CAGR 13.7%",
            },
            {
              label: "SAM",
              note: "NCR + Haryana shared e-mobility",
              target: 240,
              suffix: "M",
              prefix: "USD ",
              color: VIOLET,
              sub: "Growing ~20% CAGR to $500M by 2030",
            },
            {
              label: "SOM",
              note: "SafeLink Y3 ARR target",
              target: 5,
              suffix: " Cr ARR",
              prefix: "₹",
              color: LIME,
              sub: "20% corridor capture · ₹30 avg fare",
            },
          ].map((m, i) => (
            <FV key={m.label} delay={i + 1}>
              <div
                style={{
                  background: SURFACE,
                  border: `1px solid ${m.color}22`,
                  borderRadius: 18,
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: m.color,
                      fontFamily: "var(--font-geist)",
                    }}
                  >
                    {m.label}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      color: MUTED,
                      fontFamily: "var(--font-geist)",
                    }}
                  >
                    {m.note}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                    fontWeight: 400,
                    color: m.color,
                    lineHeight: 1,
                  }}
                >
                  <AnimCounter
                    target={m.target}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.label === "SAM" ? 0 : 1}
                  />
                </div>
                <p
                  style={{
                    fontSize: 12,
                    color: MUTED,
                    fontFamily: "var(--font-geist)",
                    margin: 0,
                  }}
                >
                  {m.sub}
                </p>
              </div>
            </FV>
          ))}
        </div>

        <FV delay={4}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
            }}
          >
            {[
              { v: "839,000", l: "e-3W units sold FY24 (SIAM)", c: CYAN },
              { v: "+36%", l: "YoY e-3W growth", c: VIOLET },
              { v: "₹10,900 Cr", l: "PM e-DRIVE scheme corpus", c: LIME },
              { v: "₹50,000", l: "FAME II subsidy per e-3W", c: "#F97316" },
            ].map((s) => (
              <div
                key={s.l}
                style={{
                  background: SURFACE2,
                  borderRadius: 12,
                  padding: "14px 18px",
                  border: `1px solid ${BORDER}`,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontWeight: 800,
                    fontSize: 18,
                    color: s.c,
                  }}
                >
                  {s.v}
                </div>
                <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-geist)" }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S05 — CORRIDOR
═══════════════════════════════════════════════════════════════ */
function S05Corridor({ idx }: { idx: number }) {
  const stats = [
    { v: "13–20K", l: "daily commuters" },
    { v: "5", l: "verified zones" },
    { v: "6 km", l: "corridor length" },
    { v: "~5,000", l: "Rishihood campus pop." },
    { v: "85–95K", l: "PCUs/day at Bahalgarh" },
  ];

  return (
    <Section id="corridor" idx={idx}>
      <div
        style={{
          maxWidth: 1100,
          width: "100%",
          height: "100%",
          padding: "40px 24px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <FV>
          <Eyebrow>The Corridor</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
            }}
          >
            Bahalgarh ↔ Rishihood University
          </h2>
        </FV>

        {/* Map */}
        <FV
          delay={1}
          style={{ flex: 1, minHeight: 0, borderRadius: 18, overflow: "hidden" }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              minHeight: 260,
              borderRadius: 18,
              overflow: "hidden",
              border: `1px solid ${BORDER}`,
            }}
          >
            <MapplsMap />
          </div>
        </FV>

        {/* Stat strip */}
        <FV delay={2}>
          <div
            style={{
              display: "flex",
              gap: 0,
              background: SURFACE,
              borderRadius: 14,
              border: `1px solid ${BORDER}`,
              overflow: "hidden",
            }}
          >
            {stats.map((s, i) => (
              <div
                key={s.l}
                style={{
                  flex: 1,
                  padding: "14px 12px",
                  borderRight:
                    i < stats.length - 1 ? `1px solid ${BORDER}` : "none",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontWeight: 800,
                    fontSize: 15,
                    color: CYAN,
                  }}
                >
                  {s.v}
                </div>
                <div style={{ fontSize: 10, color: MUTED, fontFamily: "var(--font-geist)" }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S06 — PRODUCT
═══════════════════════════════════════════════════════════════ */
const phoneScreens = [
  {
    label: "Home",
    bg: "linear-gradient(160deg, #0D0F17 0%, #131520 100%)",
    accent: CYAN,
    content: (
      <>
        <div style={{ fontSize: 9, color: "#22D3EE", fontWeight: 700, letterSpacing: "0.08em", marginBottom: 8 }}>
          GOOD MORNING
        </div>
        <div style={{ fontSize: 13, color: "#F0F2FF", fontWeight: 700, lineHeight: 1.3, marginBottom: 10 }}>
          Bahalgarh Chowk → Rishihood
        </div>
        <div
          style={{
            background: "linear-gradient(135deg,#22D3EE22,#A855F722)",
            borderRadius: 10,
            padding: "8px 10px",
            fontSize: 11,
            color: "#C4CADD",
            lineHeight: 1.5,
          }}
        >
          Next ride: <span style={{ color: CYAN, fontWeight: 700 }}>08:15 AM</span>
          <br />
          ₹25 · 4 seats left
        </div>
      </>
    ),
  },
  {
    label: "Book",
    bg: "linear-gradient(160deg, #0D0F17 0%, #1A1D2E 100%)",
    accent: VIOLET,
    content: (
      <>
        <div style={{ fontSize: 9, color: VIOLET, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 8 }}>
          BOOK A RIDE
        </div>
        {["Bahalgarh Chowk", "Murthal Stop", "NH-44 Lane", "Rishihood Gate"].map(
          (z, i) => (
            <div
              key={z}
              style={{
                padding: "5px 8px",
                borderRadius: 7,
                background: i === 0 ? `${VIOLET}22` : "rgba(255,255,255,0.04)",
                border: i === 0 ? `1px solid ${VIOLET}44` : "1px solid transparent",
                fontSize: 10,
                color: i === 0 ? VIOLET : "#6B7280",
                marginBottom: 4,
              }}
            >
              {z}
            </div>
          )
        )}
      </>
    ),
  },
  {
    label: "Tracking",
    bg: "linear-gradient(160deg, #0D0F17 0%, #101618 100%)",
    accent: LIME,
    content: (
      <>
        <div style={{ fontSize: 9, color: LIME, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 8 }}>
          LIVE TRACKING
        </div>
        <div
          style={{
            height: 64,
            background: "rgba(190,242,100,0.06)",
            borderRadius: 8,
            border: `1px solid ${LIME}22`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            marginBottom: 8,
          }}
        >
          🗺
        </div>
        <div style={{ fontSize: 10, color: "#C4CADD" }}>
          Driver <span style={{ color: LIME, fontWeight: 700 }}>Rajesh K.</span>
          <br />
          ETA: <span style={{ color: LIME, fontWeight: 700 }}>3 min</span>
        </div>
      </>
    ),
  },
  {
    label: "SOS",
    bg: "linear-gradient(160deg, #0D0F17 0%, #1a0508 100%)",
    accent: SOS,
    content: (
      <>
        <div style={{ fontSize: 9, color: SOS, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 8 }}>
          EMERGENCY SOS
        </div>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: `${SOS}22`,
            border: `2px solid ${SOS}66`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            margin: "0 auto 10px",
          }}
        >
          🆘
        </div>
        <div style={{ fontSize: 10, color: MUTED, textAlign: "center", lineHeight: 1.5 }}>
          Press for <span style={{ color: SOS }}>immediate</span>
          <br />
          emergency response
        </div>
      </>
    ),
  },
];

function IPhoneFrame({ screen }: { screen: (typeof phoneScreens)[0] }) {
  return (
    <div
      style={{
        width: 160,
        borderRadius: 28,
        background: "#1a1a1f",
        border: "2px solid rgba(255,255,255,0.12)",
        boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05), 0 0 40px ${screen.accent}18`,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      {/* Notch */}
      <div
        style={{
          height: 22,
          background: "#111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 48,
            height: 10,
            borderRadius: 8,
            background: "#000",
          }}
        />
      </div>
      {/* Screen */}
      <div
        style={{
          background: screen.bg,
          padding: "12px 12px 16px",
          minHeight: 240,
        }}
      >
        {screen.content}
      </div>
      {/* Label */}
      <div
        style={{
          height: 28,
          background: "#111",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 32,
            height: 4,
            borderRadius: 4,
            background: "rgba(255,255,255,0.2)",
          }}
        />
      </div>
    </div>
  );
}

function S06Product({ idx }: { idx: number }) {
  return (
    <Section id="product" idx={idx}>
      <div
        style={{
          maxWidth: 1000,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        <FV>
          <Eyebrow>The Product</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            Built for commuters, not tourists.
          </h2>
        </FV>

        <div
          style={{
            display: "flex",
            gap: 24,
            overflowX: "auto",
            paddingBottom: 8,
            scrollbarWidth: "none",
          }}
        >
          {phoneScreens.map((s, i) => (
            <FV key={s.label} delay={i}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <IPhoneFrame screen={s} />
                <div
                  style={{
                    fontSize: 11,
                    color: s.accent,
                    fontFamily: "var(--font-geist)",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.label}
                </div>
              </div>
            </FV>
          ))}
        </div>

        <FV delay={4}>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {[
              "Mobile app (PWA)",
              "QR at zones",
              "Kiosk at Rishihood gate",
              "UPI / Razorpay",
              "Live Mappls tracking",
              "SMS via MSG91",
            ].map((f) => (
              <span
                key={f}
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  border: `1px solid ${BORDER}`,
                  background: SURFACE,
                  fontSize: 12,
                  color: INK2,
                  fontFamily: "var(--font-geist)",
                }}
              >
                {f}
              </span>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S07 — COMPETITION
═══════════════════════════════════════════════════════════════ */
const compRows = [
  {
    name: "SafeLink",
    isUs: true,
    fixedFare: true,
    noSurge: true,
    safety: true,
    womenPriority: true,
    ev: true,
    sonipat: true,
  },
  {
    name: "SmartE",
    isUs: false,
    fixedFare: true,
    noSurge: true,
    safety: false,
    womenPriority: false,
    ev: true,
    sonipat: false,
  },
  {
    name: "Rapido Auto",
    isUs: false,
    fixedFare: false,
    noSurge: false,
    safety: false,
    womenPriority: false,
    ev: false,
    sonipat: true,
  },
  {
    name: "Local Auto",
    isUs: false,
    fixedFare: false,
    noSurge: true,
    safety: false,
    womenPriority: false,
    ev: false,
    sonipat: true,
  },
  {
    name: "Yulu",
    isUs: false,
    fixedFare: false,
    noSurge: false,
    safety: false,
    womenPriority: false,
    ev: true,
    sonipat: false,
  },
];

const colHeaders = [
  "Fixed fare",
  "No surge",
  "Safety",
  "Women-priority",
  "EV",
  "In Sonipat",
];

function S07Competition({ idx }: { idx: number }) {
  return (
    <Section id="competition" idx={idx}>
      <div
        style={{
          maxWidth: 860,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 36,
        }}
      >
        <FV>
          <Eyebrow>Competition</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
            }}
          >
            Nobody checks all the boxes.
          </h2>
        </FV>

        <FV delay={1}>
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "separate",
                borderSpacing: "0 6px",
                fontFamily: "var(--font-geist)",
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: "left",
                      fontSize: 11,
                      fontWeight: 700,
                      color: MUTED,
                      padding: "0 16px 8px 16px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Operator
                  </th>
                  {colHeaders.map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "center",
                        fontSize: 11,
                        fontWeight: 700,
                        color: MUTED,
                        padding: "0 8px 8px",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compRows.map((r) => (
                  <tr
                    key={r.name}
                    style={{
                      background: r.isUs ? `${CYAN}10` : SURFACE,
                      outline: r.isUs ? `1px solid ${CYAN}44` : "none",
                      borderRadius: 12,
                    }}
                  >
                    <td
                      style={{
                        padding: "12px 16px",
                        borderRadius: "12px 0 0 12px",
                        fontSize: 14,
                        fontWeight: r.isUs ? 700 : 400,
                        color: r.isUs ? CYAN : INK2,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {r.isUs && (
                        <span
                          style={{
                            display: "inline-flex",
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: CYAN,
                            marginRight: 8,
                            boxShadow: `0 0 6px ${CYAN}`,
                          }}
                        />
                      )}
                      {r.name}
                    </td>
                    {[
                      r.fixedFare,
                      r.noSurge,
                      r.safety,
                      r.womenPriority,
                      r.ev,
                      r.sonipat,
                    ].map((v, i) => (
                      <td
                        key={i}
                        style={{
                          textAlign: "center",
                          padding: "12px 8px",
                          borderRadius:
                            i === 5 ? "0 12px 12px 0" : undefined,
                        }}
                      >
                        <Check yes={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FV>

        <FV delay={2}>
          <p style={{ fontSize: 13, color: MUTED, fontFamily: "var(--font-geist)", lineHeight: 1.7 }}>
            No national player has the local corridor trust, university integration,
            women-safety chain, and EV-only fleet SafeLink provides in Bahalgarh.
            Rapido & Uber's unit economics will never serve a 6 km peri-urban route.
          </p>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S08 — PRICING
═══════════════════════════════════════════════════════════════ */
function S08Pricing({ idx }: { idx: number }) {
  const slabs = [
    { range: "0 – 2 km", shared: "₹15", private: "₹35", color: LIME },
    { range: "2 – 4 km", shared: "₹20", private: "₹45", color: CYAN },
    { range: "4 – 6 km", shared: "₹25", private: "₹55", color: VIOLET },
  ];

  const costItems = [
    { label: "Energy (₹9 ÷ 4 pax)", val: 2.25, color: CYAN },
    { label: "Driver (₹700 ÷ 80 rides)", val: 8.75, color: VIOLET },
    { label: "Depreciation", val: 2.4, color: LIME },
    { label: "Insurance", val: 0.83, color: "#F97316" },
    { label: "Maintenance", val: 1.0, color: "#34D399" },
    { label: "Platform ops", val: 1.5, color: MUTED },
  ];

  return (
    <Section id="pricing" idx={idx}>
      <div
        style={{
          maxWidth: 900,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        <FV>
          <Eyebrow>Pricing & Unit Economics</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
            }}
          >
            Fair fares. Healthy margins.
          </h2>
        </FV>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
          }}
        >
          {/* Fare slabs */}
          <FV delay={1}>
            <div
              style={{
                background: SURFACE,
                borderRadius: 18,
                border: `1px solid ${BORDER}`,
                padding: "22px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: MUTED,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-geist)",
                  marginBottom: 4,
                }}
              >
                Fare Slabs
              </div>
              {slabs.map((s) => (
                <div
                  key={s.range}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    background: SURFACE2,
                    borderRadius: 10,
                    border: `1px solid ${s.color}20`,
                  }}
                >
                  <span style={{ fontSize: 13, color: INK2, fontFamily: "var(--font-geist)" }}>
                    {s.range}
                  </span>
                  <div style={{ display: "flex", gap: 16 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: s.color, fontFamily: "var(--font-geist)" }}>
                      {s.shared}
                    </span>
                    <span style={{ fontSize: 12, color: MUTED, fontFamily: "var(--font-geist)" }}>
                      {s.private} solo
                    </span>
                  </div>
                </div>
              ))}
              <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-geist)", marginTop: 4 }}>
                Zero surge guarantee. Always.
              </div>
            </div>
          </FV>

          {/* Unit economics */}
          <FV delay={2}>
            <div
              style={{
                background: SURFACE,
                borderRadius: 18,
                border: `1px solid ${BORDER}`,
                padding: "22px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: MUTED,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-geist)",
                  marginBottom: 4,
                }}
              >
                Per-Ride Breakdown (₹25 fare)
              </div>
              {costItems.map((c) => (
                <div
                  key={c.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 4,
                      borderRadius: 4,
                      background: SURFACE2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${(c.val / 25) * 100}%`,
                        height: "100%",
                        background: c.color,
                        borderRadius: 4,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-geist)", minWidth: 140, textAlign: "right" }}>
                    {c.label}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: c.color, fontFamily: "var(--font-geist)", minWidth: 36, textAlign: "right" }}>
                    ₹{c.val}
                  </span>
                </div>
              ))}
              <div
                style={{
                  marginTop: 8,
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: `${LIME}10`,
                  border: `1px solid ${LIME}25`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 12, color: LIME, fontFamily: "var(--font-geist)", fontWeight: 700 }}>
                  Gross Margin
                </span>
                <span style={{ fontSize: 14, color: LIME, fontFamily: "var(--font-geist)", fontWeight: 800 }}>
                  ₹8.27 (33%)
                </span>
              </div>
            </div>
          </FV>
        </div>

        {/* Key metrics */}
        <FV delay={3}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[
              { v: "33 rides/day", l: "Break-even per vehicle", c: CYAN },
              { v: "₹662/day", l: "Net platform per vehicle at 80 rides", c: VIOLET },
              { v: "₹999/mo", l: "Unlimited student pass", c: LIME },
            ].map((s) => (
              <div
                key={s.l}
                style={{
                  flex: "1 1 180px",
                  background: SURFACE2,
                  borderRadius: 12,
                  padding: "14px 18px",
                  border: `1px solid ${s.c}20`,
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: s.c, fontFamily: "var(--font-geist)" }}>
                  {s.v}
                </div>
                <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-geist)", marginTop: 2 }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S09 — TRACTION SIGNAL
═══════════════════════════════════════════════════════════════ */
const tractionData = [
  { year: "FY21", units: 88 },
  { year: "FY22", units: 232 },
  { year: "FY23", units: 490 },
  { year: "FY24", units: 680 },
  { year: "FY25", units: 850 },
];

function S09Traction({ idx }: { idx: number }) {
  return (
    <Section id="traction" idx={idx}>
      <div
        style={{
          maxWidth: 860,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 36,
        }}
      >
        <FV>
          <Eyebrow>Traction Signal</Eyebrow>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(3.5rem, 10vw, 7rem)",
                fontWeight: 400,
                color: CYAN,
                margin: 0,
                lineHeight: 1,
              }}
            >
              9×
            </h2>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-geist)",
                  fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                  fontWeight: 600,
                  color: INK,
                  lineHeight: 1.3,
                }}
              >
                growth in e-3W registrations
              </div>
              <div style={{ fontSize: 13, color: MUTED, fontFamily: "var(--font-geist)" }}>
                FY21 → FY25 (VAHAN + SMEV)
              </div>
            </div>
          </div>
        </FV>

        <FV delay={1}>
          <div
            style={{
              background: SURFACE,
              borderRadius: 18,
              border: `1px solid ${BORDER}`,
              padding: "24px 20px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: MUTED,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontFamily: "var(--font-geist)",
                marginBottom: 16,
              }}
            >
              India e-3W Registrations ('000 units)
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={tractionData} barSize={36}>
                <XAxis
                  dataKey="year"
                  tick={{ fill: MUTED, fontSize: 11, fontFamily: "var(--font-geist)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: MUTED, fontSize: 11, fontFamily: "var(--font-geist)" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}K`}
                />
                <Tooltip
                  cursor={{ fill: "rgba(34,211,238,0.06)" }}
                  contentStyle={{
                    background: SURFACE2,
                    border: `1px solid ${BORDER}`,
                    borderRadius: 10,
                    fontSize: 12,
                    color: INK,
                    fontFamily: "var(--font-geist)",
                  }}
                  formatter={(v) => [`${v}K units`, "Registrations"]}
                />
                <Bar dataKey="units" radius={[6, 6, 0, 0]}>
                  {tractionData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={
                        i === tractionData.length - 1
                          ? CYAN
                          : `rgba(34,211,238,${0.25 + i * 0.12})`
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </FV>

        <FV delay={2}>
          <div
            style={{
              padding: "16px 20px",
              background: `${VIOLET}10`,
              borderRadius: 12,
              border: `1px solid ${VIOLET}30`,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ fontSize: 24 }}>⏰</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: INK, fontFamily: "var(--font-geist)" }}>
                Window: 12–18 months before incumbents arrive
              </div>
              <div style={{ fontSize: 12, color: MUTED, fontFamily: "var(--font-geist)", marginTop: 2 }}>
                Haryana EV policy subsidy. No formal player in Bahalgarh. First-mover locks corridor trust.
              </div>
            </div>
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S10 — STACK
═══════════════════════════════════════════════════════════════ */
const stackItems = [
  { name: "Mappls", role: "India maps, routing & GPS", color: "#22D3EE" },
  { name: "Razorpay", role: "Payments + driver payouts", color: "#A855F7" },
  { name: "Supabase", role: "Realtime DB + auth", color: "#34D399" },
  { name: "Ably", role: "Live tracking websockets", color: "#F97316" },
  { name: "MSG91", role: "OTP, SMS, WhatsApp alerts", color: "#BEF264" },
  { name: "OneSignal", role: "Push notifications", color: "#FF3B5C" },
  { name: "Next.js", role: "Web app + admin dashboard", color: "#22D3EE" },
  { name: "Vercel", role: "Edge deploy, global CDN", color: "#A855F7" },
];

function S10Stack({ idx }: { idx: number }) {
  return (
    <Section id="stack" idx={idx}>
      <div
        style={{
          maxWidth: 800,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        <FV>
          <Eyebrow>Tech Stack</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
            }}
          >
            India-native. Production-grade.
          </h2>
        </FV>

        <FV delay={1}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            {stackItems.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" }}
                style={{
                  padding: "12px 18px",
                  borderRadius: 14,
                  background: SURFACE,
                  border: `1px solid ${s.color}22`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  minWidth: 140,
                  flex: "1 1 140px",
                  maxWidth: 200,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontWeight: 700,
                    fontSize: 14,
                    color: s.color,
                  }}
                >
                  {s.name}
                </div>
                <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-geist)", lineHeight: 1.4 }}>
                  {s.role}
                </div>
              </motion.div>
            ))}
          </div>
        </FV>

        <FV delay={2}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              "Data residency: India ✓",
              "MeitY-compliant maps ✓",
              "FAME-II EV stack ✓",
              "NDSL licensed ✓",
            ].map((t) => (
              <span
                key={t}
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  border: `1px solid ${CYAN}30`,
                  background: `${CYAN}08`,
                  fontSize: 12,
                  color: CYAN,
                  fontFamily: "var(--font-geist)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </FV>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S11 — ROADMAP
═══════════════════════════════════════════════════════════════ */
const roadmapPhases = [
  {
    phase: "Phase 1",
    name: "Pilot",
    when: "Aug 2026",
    items: [
      "10 EVs · Bahalgarh ↔ Rishihood",
      "5 verified pickup zones",
      "Mobile app + QR kiosk at gate",
      "Student pass launch",
      "SOS → campus security chain",
    ],
    color: CYAN,
    status: "active",
  },
  {
    phase: "Phase 2",
    name: "Expand",
    when: "Q4 2026",
    items: [
      "Murthal + Kundli + Sonipat station",
      "30+ EVs · 3 new corridors",
      "Faculty / staff monthly plans",
      "Govt / institutional partnerships",
    ],
    color: VIOLET,
    status: "upcoming",
  },
  {
    phase: "Phase 3",
    name: "Scale",
    when: "2027",
    items: [
      "Multi-city NCR + Haryana rollout",
      "100+ EVs · 10+ corridors",
      "PPP with state transport authority",
      "OEM EV fleet lease programme",
    ],
    color: LIME,
    status: "future",
  },
];

function S11Roadmap({ idx }: { idx: number }) {
  return (
    <Section id="roadmap" idx={idx}>
      <div
        style={{
          maxWidth: 900,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          gap: 40,
        }}
      >
        <FV>
          <Eyebrow>Roadmap</Eyebrow>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
            }}
          >
            Corridor-first. Then district. Then state.
          </h2>
        </FV>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}
        >
          {roadmapPhases.map((p, i) => (
            <FV key={p.phase} delay={i + 1}>
              <div
                style={{
                  background: SURFACE,
                  borderRadius: 18,
                  border: `1px solid ${p.color}${p.status === "active" ? "55" : "22"}`,
                  padding: "24px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: p.status === "active"
                    ? `0 0 32px ${p.color}18, 0 0 0 1px ${p.color}22`
                    : "none",
                }}
              >
                {p.status === "active" && (
                  <div
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: p.color,
                      boxShadow: `0 0 8px ${p.color}`,
                      animation: "pulse 2s infinite",
                    }}
                  />
                )}
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: p.color,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontFamily: "var(--font-geist)",
                      marginBottom: 4,
                    }}
                  >
                    {p.phase} · {p.when}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 22,
                      color: INK,
                    }}
                  >
                    {p.name}
                  </div>
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                  }}
                >
                  {p.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontSize: 12,
                        color: p.status === "future" ? MUTED : INK2,
                        fontFamily: "var(--font-geist)",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 7,
                        lineHeight: 1.4,
                      }}
                    >
                      <span style={{ color: p.color, marginTop: 1, flexShrink: 0 }}>›</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FV>
          ))}
        </div>
        <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }`}</style>
      </div>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   S12 — ASK / CTA
═══════════════════════════════════════════════════════════════ */
function S12Ask({ idx }: { idx: number }) {
  return (
    <Section id="ask" idx={idx}>
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 55% 50% at 50% 55%, rgba(34,211,238,0.07) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 700,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          textAlign: "center",
        }}
      >
        <FV delay={0}>
          <Pill color={LIME}>Pilot · Aug 2026 · Bahalgarh</Pill>
        </FV>

        <FV delay={1}>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.6rem, 7vw, 5.5rem)",
              fontWeight: 400,
              color: INK,
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            Pilot launches{" "}
            <span
              style={{
                background: `linear-gradient(135deg, ${CYAN}, ${VIOLET})`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Aug 2026.
            </span>
          </h2>
        </FV>

        <FV delay={2}>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.2rem)",
              color: INK2,
              fontFamily: "var(--font-geist)",
              lineHeight: 1.7,
              maxWidth: 500,
              margin: 0,
            }}
          >
            Backing safety-first mobility for{" "}
            <span style={{ color: INK, fontWeight: 600 }}>13,000+ daily commuters</span>{" "}
            on India&apos;s most underserved last-mile corridor.
          </p>
        </FV>

        <FV delay={3}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a
              href="mailto:ops@safelink.in?subject=Partnership%20Interest"
              style={{
                padding: "14px 28px",
                borderRadius: 12,
                background: `linear-gradient(135deg, ${CYAN}, ${VIOLET})`,
                color: "#000",
                fontFamily: "var(--font-geist)",
                fontWeight: 700,
                fontSize: 14,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                boxShadow: `0 0 24px ${CYAN}44`,
              }}
            >
              Partner with us →
            </a>
            <a
              href="#"
              style={{
                padding: "14px 28px",
                borderRadius: 12,
                background: SURFACE,
                color: INK2,
                fontFamily: "var(--font-geist)",
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: `1px solid ${BORDER}`,
              }}
            >
              Read the deck ↗
            </a>
          </div>
        </FV>

        <FV delay={4}>
          <div
            style={{
              display: "flex",
              gap: 24,
              flexWrap: "wrap",
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            {[
              { v: "₹5 Cr", l: "Y3 ARR target" },
              { v: "33%", l: "Gross margin" },
              { v: "10 EVs", l: "Pilot fleet" },
            ].map((s) => (
              <div key={s.l}>
                <div
                  style={{
                    fontFamily: "var(--font-geist)",
                    fontWeight: 800,
                    fontSize: 20,
                    color: CYAN,
                  }}
                >
                  {s.v}
                </div>
                <div style={{ fontSize: 11, color: MUTED, fontFamily: "var(--font-geist)" }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </FV>

        <FV delay={5}>
          <p style={{ fontSize: 12, color: MUTED, fontFamily: "var(--font-geist)" }}>
            ops@safelink.in · Bahalgarh, Sonipat, Haryana · Made for India 🇮🇳
          </p>
        </FV>
      </div>
    </Section>
  );
}
