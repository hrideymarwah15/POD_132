# SafeLink — Production Stack Recommendations
> India-context, ride-safety PWA. Opinionated picks for real build.
> Last updated: April 2026

---

## 1. Maps, Routing & Driver GPS

### ✅ PICK: Mappls (MapmyIndia)

| Factor | Mappls | Google Maps | Mapbox |
|---|---|---|---|
| India data residency | ✅ Servers in India, MeitY-empanelled | ❌ US servers | ❌ US servers |
| India road/lane accuracy | ✅ Best-in-class (ground truth surveys) | Good | Mediocre outside metros |
| Routing API | ✅ includes ETA, distance matrix, turn-by-turn | ✅ Best DX | Good |
| Driver-grade GPS snapping | ✅ Road snap + speed limits | ✅ Roads API | ✅ Map Matching |
| Pricing (INR) | Free tier generous; ~₹0.35–0.70/1000 map loads | $7/1000 (~₹580) past free tier | $0.50–1.00/1000 |
| Free monthly quota | 25,000 map loads / mo | $200 credit (~28k loads) | 50k free tiles |
| Government compliance | ✅ NDSL licensed, no foreign data issues | Grey area for sensitive apps | ❌ |
| SDK quality | React Native + Web JS SDK available | Best ecosystem | Good |
| Geofencing (SOS zones) | ✅ Built-in | Via Places API extra cost | ✅ |

**Why Mappls wins for SafeLink specifically:**
- Safety app with police/SOS integrations = data residency is non-negotiable.
- Best India lane-level accuracy matters for "driver is on your street" UX.
- Cost at scale is 8–10× cheaper than Google.
- NDSL licence means you can show govt maps without legal risk.

**DX caveat:** Mappls JS SDK is slightly less polished than Mapbox GL. Use `mappls-web-sdk` + their React wrapper. Docs have improved significantly in 2025.

**Use Google Maps only if** you need Street View or the DX trade-off is worth the cost during very early user testing.

---

## 2. Payments

### ✅ PICK: Razorpay

| Factor | Razorpay | Cashfree |
|---|---|---|
| UPI (collect + QR) | ✅ Full | ✅ Full |
| UPI AutoPay (recurring) | ✅ Mandates | ✅ Mandates |
| Standard TDR | 2% + GST (UPI 0% up to ₹2k) | 1.75% + GST |
| Payout API (driver earnings) | ✅ Razorpay X — instant IMPS/UPI payouts | ✅ Cashfree Payouts |
| Webhook reliability | ✅ Very reliable, battle-tested | Good |
| Dashboard DX | ✅ Best in class | Good |
| Docs + SDK quality | ✅ Excellent, Next.js examples exist | Good |
| Dispute/chargeback tooling | ✅ Strong | Decent |
| Brand trust (users) | ✅ High — users recognize it | Lower recognition |

**Why Razorpay wins:**
- Razorpay X (payouts) + Razorpay (collections) in one dashboard = driver earnings + passenger payments unified. Huge DX win.
- For a safety app, brand trust at checkout matters — users are more likely to trust Razorpay's payment sheet.
- TDR difference (0.25%) is negligible at prototype scale. Revisit at 10k+ transactions/mo.

**Use Cashfree if** you need marginally lower MDR at high volume and don't need the unified payout story.

---

## 3. SMS / WhatsApp OTP & Alerts

### ✅ PICK: MSG91

| Factor | MSG91 | Twilio |
|---|---|---|
| India DLT registration | ✅ Handled in-platform | Manual, complex |
| OTP API | ✅ Purpose-built, 5-line integration | Generic, more config |
| WhatsApp Business API | ✅ Direct partner, fast approval | ✅ Available but expensive |
| Transactional SMS (INR) | ~₹0.17–0.22/SMS | ~₹0.50–0.80/SMS (USD billing) |
| OTP fallback (SMS → call) | ✅ Built-in voice OTP | Manual setup |
| SOS alert blasts | ✅ Bulk + transactional same API | ✅ |
| India latency | ✅ Mumbai PoP | Higher via US routing |
| Support | India business hours, Hindi support | US hours only |

**Why MSG91 wins:**
- DLT (Distributed Ledger Technology) registration is mandatory in India for commercial SMS. MSG91 does it for you. Twilio leaves you to figure out TRAI compliance yourself — a multi-week rabbit hole.
- OTP flow is 10 minutes to integrate vs 2 hours with Twilio.
- 3× cheaper per SMS.
- For SOS alerts ("your passenger is in distress"), low latency + reliability > everything.

**WhatsApp note:** Both need Meta Business verification. MSG91's onboarding support for India companies is faster. Use MSG91 Widget or Flow for OTP → WhatsApp fallback.

---

## 4. Database & Auth

### ✅ PICK: Supabase

| Factor | Supabase | Firebase |
|---|---|---|
| Data residency | ✅ Can self-host OR use Mumbai region (AWS ap-south-1) | ❌ Google, no India region |
| Database | ✅ PostgreSQL — relational, proper JOINs, RLS | NoSQL Firestore — awkward for ride/booking schemas |
| Realtime (for non-GPS) | ✅ Postgres CDC via websockets | ✅ Good |
| Auth (OTP/phone) | ✅ Built-in + custom SMS provider hook (plug in MSG91) | ✅ Built-in but harder to swap SMS provider |
| Row-Level Security | ✅ Native Postgres RLS = powerful access control | Rules system — weaker for complex patterns |
| Edge Functions | ✅ Deno, good for SOS webhooks | Cloud Functions — more overhead |
| Storage (trip photos, docs) | ✅ S3-compatible, CDN | ✅ |
| Pricing | Free: 500MB DB, 2GB storage. Pro: $25/mo | Spark free → Blaze pay-as-you-go, costs spike |
| Open source / exit | ✅ Fully self-hostable | ❌ Vendor lock-in |
| DX for Next.js | ✅ Excellent, `@supabase/ssr` built for App Router | Decent |

**Why Supabase wins for SafeLink:**
- **Relational schema is the right choice** for: rides, drivers, passengers, SOS events, routes, payments — all have real relationships.
- **RLS** lets you enforce "a driver can only see their own trips" at DB level, not app level. Critical for safety app.
- **India deployment:** Deploy Supabase on a Mumbai VPS (DigitalOcean/AWS ap-south-1) for full data residency if required by regulations later.
- You already use Supabase in Maulik — team already has context.

**Note on Auth:** Use Supabase Auth with a custom SMS hook that calls MSG91. This gives you phone OTP without paying Supabase's Twilio-based SMS rates.

---

## 5. Live GPS Telemetry & Ride Tracking

### ✅ PICK: Ably

| Factor | Ably | Pusher |
|---|---|---|
| Connection model | ✅ Dedicated WebSocket + MQTT | WebSocket only |
| MQTT support | ✅ — ideal for mobile GPS (lower battery/data) | ❌ |
| Global edge PoPs | ✅ 15+ including Mumbai | 6 PoPs, no India |
| Latency (India) | ✅ ~50ms via Mumbai PoP | ~200ms+ routing via US/EU |
| Message rate (free) | 6M msgs/mo, 200 concurrent | 200k msgs/day, 100 concurrent |
| Presence (driver online/offline) | ✅ Built-in Presence API | ✅ |
| History / rewind | ✅ Message history up to 72h | Limited |
| Pricing at scale | ~$0.000025/msg | ~$0.0004/msg (16× more expensive) |
| SDK quality | ✅ Strong React hooks, JS, mobile | Good |

**Why Ably wins:**
- Mumbai PoP = GPS updates arrive in 50ms vs 200ms. For live ride tracking, this is the difference between feeling live and feeling laggy.
- MQTT over WebSocket is more battery-efficient for the driver app (GPS ping every 3–5s all day = meaningful battery savings).
- 6M free messages/mo is huge — 200 concurrent rides at 1 ping/5s = 2.4M msgs/day. Free tier covers early growth.
- For SOS events, Ably's guaranteed delivery + message history means you can replay the last 60s of GPS if a connection drops mid-emergency.

**Architecture note:** Don't push raw GPS through Supabase realtime — it'll hammer your DB. Use Ably for the live telemetry layer, write to Supabase only at trip checkpoints (start, end, SOS event, waypoints every 30s).

---

## 6. Push Notifications

### ✅ PICK: OneSignal

- Free up to 10,000 subscribers. Generous.
- Web Push (PWA) + iOS/Android in one SDK.
- Segments + templates for "driver approaching", "SOS triggered", "trip complete" — no-code.
- Works well with Supabase Edge Functions for triggered pushes.
- Alternative: Firebase FCM directly (free, more control, more setup). Use FCM if you want zero vendor dependency and are comfortable with the plumbing.

---

## Full Stack Summary

```
Maps & Routing     → Mappls (MapmyIndia)
Payments           → Razorpay (collections) + Razorpay X (driver payouts)
SMS / WhatsApp OTP → MSG91
Database & Auth    → Supabase (PostgreSQL, Mumbai region)
Live GPS Tracking  → Ably (WebSocket + MQTT, Mumbai PoP)
Push Notifications → OneSignal (PWA push)
Frontend           → Next.js 16 + PWA (next-pwa / Serwist)
Hosting            → Vercel (frontend) + Supabase Cloud (ap-south-1)
```

---

## Cost Estimate — 0 to 1,000 Rides/Month

| Service | Free Tier | Est. cost @ 1k rides/mo |
|---|---|---|
| Mappls | 25k map loads/mo | ₹0 (within free tier) |
| Razorpay | No monthly fee | 2% TDR on payments only |
| MSG91 | 100 free OTPs | ~₹200–400 (SMS OTPs + alerts) |
| Supabase | Free tier sufficient | ₹0 |
| Ably | 6M msgs/mo | ₹0 |
| OneSignal | Free to 10k subs | ₹0 |
| **Total infra** | | **~₹200–400/mo + payment TDR** |

Effectively free until meaningful transaction volume. Upgrade triggers: Supabase Pro ($25/mo) when DB > 500MB, Ably paid when > 6M msgs/mo.

---

## India Data Residency Summary

| Service | India Residency |
|---|---|
| Mappls | ✅ Legally required, NDSL licensed |
| Razorpay | ✅ Data stored in India (RBI compliant) |
| MSG91 | ✅ India-based, TRAI compliant |
| Supabase | ✅ Self-host or ap-south-1 |
| Ably | ✅ Mumbai PoP (data can be pinned) |
| OneSignal | ⚠️ US-based, notification metadata only |

For a safety app handling location data, keep all PII and trip data in India. Ably + Supabase on ap-south-1 covers this. OneSignal only handles push tokens — acceptable risk.
