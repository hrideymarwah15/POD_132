# SafeLink — Ship Summary

**Date:** 2026-04-25  
**Build:** ✅ 0 errors · 4 routes · Turbopack  
**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind v4 · framer-motion · recharts · lucide-react · clsx

---

## What was shipped

### 1. `globals.css` — dark luxe design system
- Palette: `#05060A` bg · `#22D3EE` cyan · `#A855F7` violet · `#BEF264` lime · `#FF3B5C` SOS
- Radius tokens: 14 / 18 / 24 px
- Glow shadow utilities, glass card with inset top highlight
- SVG grain overlay, keyframes: grain-drift, pin-pulse, shimmer, route-dash, marquee
- `prefers-reduced-motion` disables all animations

### 2. `layout.tsx` — root layout
- `Instrument_Serif` + `Geist` via next/font/google
- `themeColor: "#05060A"`
- `CursorGlow` — desktop-only radial glow follows mouse, reduced-motion safe
- `GrainOverlay` — fixed pointer-events-none SVG grain texture

### 3. `/` — marketing page
- Sticky glassmorphism nav with Instrument Serif wordmark
- Hero: two-column, floating phone mock with MapplsMap, 4 animated counters (wait / acceptance / SOS / CO₂)
- 6-card bento How-It-Works
- Full-width corridor map section with 5 glowing zone pins
- Safety grid (6 cards)
- Pricing (3 plans: Shared ₹25 / Private ₹80 / Pink Pod ₹35, middle elevated violet glow, ₹999 student pass)
- Pilot timeline
- CSS marquee testimonials
- FAQ accordion
- Wordmark footer + newsletter

### 4. `/app` — rider app prototype
- Desktop: iPhone 16 Pro CSS frame with dynamic island
- Mobile: full viewport
- 10 screens: Splash → OTP → Home → Book → Match → Tracking → SOS → Complete → Profile → Safety Hub
- MapplsMap embedded in Home / Book / Tracking screens
- RazorpayCheckout in Match screen
- Hold-to-SOS with red ring fill animation
- Hindi / English toggle on Profile

### 5. `/admin` — ops dashboard
- Sidebar nav with live badge
- Overview: animated KPI counters, rides/hour area chart, SOS summary, driver avatar roster
- Live Ops: real-time moving vehicle pins on SVG corridor map (rAF loop)
- SOS Feed: pulsing red rows, ping animation, Respond CTA
- Fleet: table with battery bars, status badges, avatar initials
- Analytics: rides/hour LineChart, revenue AreaChart, zone heatmap bars, acceptance donut (97%)

### 6. `src/components/map/MapplsMap.tsx`
- Dark SVG mock of Bahalgarh–Rishihood corridor (NH-44)
- 5 labeled landmark pins with pulse animation
- Vehicle dot with `vehicleProgress` prop
- Route stroke-dashoffset reveal animation
- "Powered by Mappls" badge
- SDK swap instructions at top of file

### 7. `src/components/payment/RazorpayCheckout.tsx`
- Dark Razorpay-branded UI
- UPI / Card / Wallet tabs
- `amount` + `onSuccess` props
- 2s processing state → success screen
- SSL attribution footer

---

## Routes
| Route    | Status |
|----------|--------|
| `/`      | ✅ 200 |
| `/app`   | ✅ 200 |
| `/admin` | ✅ 200 |

## Packages added
- `framer-motion` — scroll reveals, magnetic CTAs, reduced-motion
- `recharts` — admin analytics charts
- `clsx` — conditional class composition
- `lucide-react` — icons
