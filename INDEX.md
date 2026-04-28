# SafeLink — Project Index

**Last-mile EV mobility for Bahalgarh ↔ Rishihood University (Sonipat, Haryana).**
Pilot corridor: ~6 km along NH-44, 5 fixed zones, 10 EV pilot fleet.

---

## 📄 Product

- [PRD.md](./PRD.md) — Product Requirements Document
- [SHIP_SUMMARY.md](./SHIP_SUMMARY.md) — What shipped this sprint

## 🔬 Research Pack

| # | Doc | Headline |
|---|-----|----------|
| 1 | [Market](./research/01-market.md) | TAM $7.1B → $13.5B · SAM $180–240M NCR+Haryana · SOM ~₹5 Cr ARR Y3 |
| 2 | [Competitors](./research/02-competitors.md) | 14 mapped — SmartE, Yulu, Baaz, Rapido, Uber/Ola Shuttle + 9 more |
| 3 | [Social Signal](./research/03-social-signal.md) | Query bank + structural evidence (web tools blocked, see notes) |
| 4 | [Trends](./research/04-trends.md) | 9× e-3W growth FY21→FY25 · 20-keyword SEO plan |
| 5 | [Pricing](./research/05-pricing.md) | ₹15/₹20/₹25 shared · ₹35/₹45/₹55 private · 33 rides/day break-even |
| 6 | [Stack](./research/06-stack.md) | Mappls + Razorpay + MSG91 + Supabase + Ably + OneSignal · ~₹400/mo |

## 💻 Application

Source: [`./app`](./app) — Next.js 16, React 19, TypeScript, Tailwind v4, Framer Motion, Recharts.

| Route | Purpose |
|-------|---------|
| `/` | Marketing site (hero, corridor map, pricing, FAQ) |
| `/app` | 10-screen rider app prototype (iPhone 16 Pro frame) |
| `/admin` | Live ops dashboard (SOS, fleet, analytics) |
| `/pitch` | 12-section investor pitch deck (keyboard nav, print-to-PDF) |

```bash
cd app && npm run dev   # localhost:3000
```

## 🖼 Screenshots

Folder: [`./screenshots`](./screenshots) — see [screenshots/INDEX.md](./screenshots/INDEX.md)

- 4 desktop fullpage (marketing, app, admin, pitch)
- 12 pitch sections (1440×900 viewport)
- 2 mobile fullpage (marketing, app — 393×852)
- Bundled deck: [`./screenshots/SafeLink-Deck.pdf`](./screenshots/SafeLink-Deck.pdf)

## 🔑 Configuration

- [`./app/.env.example`](./app/.env.example) — keys for Mappls, Razorpay, MSG91, Supabase, Ably, OneSignal (mocks active by default)

---

**Status:** Prototype complete · Mocks-only · Ready for pilot key wiring.
