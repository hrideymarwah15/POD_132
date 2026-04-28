# SafeLink — Pricing Strategy & Unit Economics
**Route:** Bahalgarh ↔ Rishihood University, Sonipat | ~6 km  
**Vehicles:** Shared e-autos (8-seater) + 2-seater e-rickshaws (night)  
**Last Updated:** April 25, 2026

---

## 1. Competitive Landscape

| Operator | Type | 5–6 km Fare | Model | Weakness |
|---|---|---|---|---|
| **SmartE** | Shared e-auto (fixed routes) | ₹10–40 | Fixed-stop, shared | No dynamic dispatch, no app booking |
| **Rapido Auto** | On-demand auto | ₹65–90 | Private, metered | Surge pricing, no true sharing |
| **Local shared auto** | ICE shared | ₹10–20 | Fixed route, no app | Unreliable, no safety features |
| **Yulu MOVE** | Solo e-bike | ₹15–35/30 min | Self-ride | Not viable for 6 km carry, monsoon |
| **Haryana Roadways mini-bus** | Public bus | ₹10–15 | Fixed stop, crowded | Infrequent, no last-mile guarantee |

**SafeLink positioning:** SmartE-priced (₹15–30), Rapido-convenient (app-dispatched), with safety layer local autos lack.

---

## 2. Fare Slabs — Core Pricing

### 2A. Shared Ride (minimum 2 pax, up to 6 pax)

| Distance Slab | Base Fare | Notes |
|---|---|---|
| **0 – 2 km** | ₹15 | Short hop (campus gate to town centre) |
| **2 – 4 km** | ₹20 | Mid-route stops |
| **4 – 6 km** | ₹25 | Full Bahalgarh–Rishihood corridor |

> **Full corridor (6 km) shared = ₹25.** No surge. Ever.

### 2B. Private / Solo Ride (1 pax books full vehicle)

| Distance Slab | Fare | Multiplier |
|---|---|---|
| 0 – 2 km | ₹35 | 2.3× shared |
| 2 – 4 km | ₹45 | 2.25× shared |
| 4 – 6 km | ₹55 | 2.2× shared |

> Private rides are **opt-in only** — default is always shared. Platform promotes shared for sustainability narrative.

### 2C. No-Surge Guarantee
SafeLink **never applies dynamic surge.** Peak-hour (8–10 AM, 5–7 PM) demand is handled via pre-scheduled slots, not price hikes. This is the primary trust differentiator.

---

## 3. Student Monthly Pass

**Target user:** Rishihood student commuting 5 days/week  
**Usage assumption:** 2 rides/day × 22 working days = 44 rides/month

| Pass Tier | Rides | Price | Effective/Ride | Discount |
|---|---|---|---|---|
| **Basic Pass** | 40 rides (shared) | ₹699 | ₹17.5 | 30% off ₹25 |
| **Unlimited Pass** | Unlimited shared rides | ₹999/mo | ~₹15–18 (avg use) | Best value |
| **Semester Pass** | 4 months, unlimited | ₹3,499 | ~₹14/ride | 13% off monthly |

**Pass mechanics:**
- Rides expire end of calendar month (no rollover)
- Valid only on Bahalgarh–Rishihood corridor
- Pass linked to student ID (Rishihood email verification)
- One transferable ride/day allowed (for a friend/family)

**Revenue projection per 100 pass students:**  
₹999 × 100 = ₹99,900/month vs. pay-per-ride ₹25 × 44 × 100 = ₹1,10,000  
→ ~9% revenue trade-off for **guaranteed recurring volume + loyalty lock-in**

---

## 4. Women-Safe Night Rides

**Time window:** 8 PM – 6 AM  
**Vehicle:** 2-seater e-rickshaw OR 4-seater e-auto (dedicated female-verified fleet)

| Feature | Spec |
|---|---|
| Fare premium | +₹10 flat on any slab (night surcharge, not demand surge) |
| Driver requirement | Female driver **or** background-verified male driver (police clearance on file) |
| Live tracking | Mandatory share-trip link sent to emergency contact |
| SOS button | In-app + physical button in vehicle → dispatches to nearest contact + SafeLink ops |
| Ride buddy | Option to split ₹10 premium with another woman going same direction |

**Night ride fares (full corridor):**
- Shared night: ₹35 (₹25 + ₹10)
- Solo night: ₹65 (₹55 + ₹10)

> **Rationale:** The ₹10 premium covers 20–30 min idle wait cost for a dedicated safe-vehicle, not profit extraction. Communicated explicitly to users.

---

## 5. Unit Economics — Per Ride

### Assumptions
| Parameter | Value | Source |
|---|---|---|
| Vehicle type | 8-seater e-auto (Mahindra Treo / OSM Rage+) | Market standard |
| Vehicle cost (ex-GST) | ₹2,80,000 | OEM price 2025 |
| Vehicle life | 4 years / ~1,20,000 km | Operator data |
| Daily depreciation | **₹192/day** (280k ÷ 1,460 days) | Straight-line |
| Insurance + reg | ₹24,000/yr → **₹66/day** | Haryana EV rates |
| Maintenance (tires, battery top-up) | **₹80/day** avg | Operator benchmark |
| Charging cost | **₹1.5/km** | Given |
| Route length | 6 km one way | Fixed |
| Energy/vehicle trip | ₹1.5 × 6 = **₹9/trip** | Calculated |
| Driver target earnings | **₹700/day** (10-hr shift) | Above min wage |
| Daily vehicle trips | **20 trips/day** (10 hr ÷ ~30 min/trip) | Operational |
| Avg pax/trip (shared) | **4 pax** (50% of 8-seat capacity) | Conservative |
| Daily rides served | 20 × 4 = **80 rides/day** | Calculated |

---

### 5A. Per-Ride Cost Breakdown (Shared, 6 km)

| Cost Component | Calculation | Per Ride |
|---|---|---|
| Energy | ₹9/trip ÷ 4 pax | **₹2.25** |
| Driver earnings | ₹700/day ÷ 80 rides | **₹8.75** |
| Depreciation | ₹192/day ÷ 80 rides | **₹2.40** |
| Insurance | ₹66/day ÷ 80 rides | **₹0.83** |
| Maintenance | ₹80/day ÷ 80 rides | **₹1.00** |
| Platform ops (SMS, support, tech) | Fixed allocation | **₹1.50** |
| **Total cost per ride** | | **₹16.73** |
| **Revenue per ride** | Shared fare, full corridor | **₹25.00** |
| **Gross margin per ride** | | **₹8.27 (33%)** |

---

### 5B. Per-Vehicle Daily P&L

| Line Item | Amount |
|---|---|
| **Gross Revenue** (80 rides × ₹25) | ₹2,000 |
| Energy costs (20 trips × ₹9) | –₹180 |
| Driver earnings | –₹700 |
| Depreciation | –₹192 |
| Insurance | –₹66 |
| Maintenance | –₹80 |
| Platform ops allocation | –₹120 |
| **Platform Net per Vehicle/Day** | **₹662** |
| **Platform Margin %** | **33.1%** |

> **Driver economics check:** Driver earns ₹700/day guaranteed base + ₹0 surge (fixed fares). At 80 rides, effective earn = ₹8.75/ride. Driver may earn tips; platform explores ₹50/day performance bonus for >90 rides.

---

### 5C. Break-Even Analysis per Vehicle

**Fixed daily costs** (non-driver, non-energy):  
Depreciation ₹192 + Insurance ₹66 + Maintenance ₹80 + Platform ops ₹120 = **₹458/day**

**Variable contribution margin per ride:**  
₹25 fare – ₹2.25 energy – ₹8.75 driver = **₹14.00/ride**

**Break-even rides/day:**  
₹458 ÷ ₹14 = **33 rides/day** (≈ 9 vehicle trips at 3–4 pax)

| Rides/Day | Daily Revenue | Daily Profit | Status |
|---|---|---|---|
| 25 | ₹625 | –₹108 | Below break-even |
| **33** | **₹825** | **₹0** | **Break-even** |
| 50 | ₹1,250 | +₹242 | Marginal profit |
| 80 | ₹2,000 | +₹662 | **Target operating point** |
| 100 | ₹2,500 | +₹942 | Stretch target |

**Key insight:** Break-even at 33 rides = only ~9 vehicle trips with 3–4 pax. The Bahalgarh–Rishihood corridor has 3,000+ daily student commuters. Even 1 vehicle achieving 80 rides/day is highly realistic.

---

### 5D. Mixed-Revenue Scenario (Realistic Day)

Assume a vehicle serves: 60 shared rides (₹25) + 10 private rides (₹55) + 5 pass rides (₹18 blended)

| Revenue Type | Rides | Fare | Total |
|---|---|---|---|
| Shared pay-per-ride | 60 | ₹25 | ₹1,500 |
| Private rides | 10 | ₹55 | ₹550 |
| Pass rides (blended) | 5 | ₹18 | ₹90 |
| **Total Revenue** | **75** | | **₹2,140** |
| Total Costs | | | ₹1,338 |
| **Net Platform Margin** | | | **₹802 (37.5%)** |

---

## 6. Pricing Page Spec (Product / Design)

### Page Title: "Fair fares. Always."

---

**Section 1 — Hero Statement**
```
No surge. No surprises.
Pay the same at 8 AM rush or 8 PM rain.
```

---

**Section 2 — Fare Calculator (interactive widget)**

```
[ Where are you going? ]   [●——————●]   [ Slider: 0–6 km ]

                 Shared        Private
  0 – 2 km       ₹15           ₹35
  2 – 4 km       ₹20           ₹45
  4 – 6 km       ₹25           ₹55
  
  [Book shared ride →]   [Book private →]
```

Micro-copy: *"Shared = same car, 3–4 people, same destination zone. Fastest if you're not in a hurry."*

---

**Section 3 — Student Pass Card**

```
┌─────────────────────────────────┐
│  🎓 Rishihood Student Pass      │
│                                 │
│  ₹999 / month                   │
│  Unlimited shared rides         │
│  Bahalgarh ↔ Rishihood only     │
│                                 │
│  Verify with @rishihood.edu →   │
└─────────────────────────────────┘
```

---

**Section 4 — Night Ride Safety Block**

```
🔒  Safe rides after dark

₹35 shared  |  ₹65 solo  (8 PM – 6 AM)

✓  Verified female driver or background-checked male
✓  Live location shared with your emergency contact
✓  SOS button dispatches in under 90 seconds
✓  ₹10 premium goes entirely to driver wait-time

[Schedule a night ride →]
```

---

**Section 5 — Comparison Table**

```
               SafeLink   Rapido   Local Auto   Bus
Full corridor    ₹25        ₹75       ₹15         ₹15
Surge pricing     ✗          ✓         ✗           ✗
App booking       ✓          ✓         ✗           ✗
Live tracking     ✓          ✓         ✗           ✗
Night safety      ✓          ✗         ✗           ✗
Student pass      ✓          ✗         ✗           ✓(semester)
EV (zero exhaust) ✓          ✗         ✗           ✗
```

Micro-copy: *"Cheaper than Rapido. Safer than local autos. More reliable than the bus."*

---

**Section 6 — Trust Signals (footer of pricing page)**
- "Energy cost per km: ₹1.5. We keep our pricing transparent."
- "Driver earns ₹700/day guaranteed, regardless of your ride."
- "We don't take more than 33% platform margin."

---

## 7. Pricing Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Low shared-ride fill rate (<2 pax) | Medium | High — kills unit economics | Implement minimum 2-pax dispatch rule; allow solo booking only after 5-min wait |
| Student pass abuse (gifting rides) | Low | Medium | 1 transferable ride/day cap; device fingerprint check |
| Driver churn if earnings feel low | Medium | High | ₹700 guaranteed floor + performance bonus + fuel savings (EV vs CNG) narrative |
| Local auto lobby undercutting | Medium | Medium | ₹15 shared slab matches them; differentiate on safety + app experience |
| Night ride liability (safety incident) | Low | Very High | Verified driver database, SOS, insurance rider mandatory |

---

## 8. Phased Pricing Rollout

| Phase | Timeline | Action |
|---|---|---|
| **Pilot** | Month 1–2 | Free shared rides (₹0) for first 200 students — build habit, fill vehicles, collect data |
| **Soft launch** | Month 3 | Introduce ₹15–25 shared fares; student pass at ₹499 intro price |
| **Full pricing** | Month 4+ | All slabs live; ₹999 pass; night rides enabled |
| **Optimise** | Month 6+ | Adjust slab boundaries based on actual trip distance distribution |

> **Pilot logic:** ₹0 rides cost ₹16.73 each in real costs. At 80 rides/day × 60 days = ₹80,000 pilot investment per vehicle. This is the customer acquisition cost — far cheaper than ads.

---

*Sources: SmartE public pricing (Delhi NCR routes, 2024–25), Rapido Auto fare estimates (Sonipat/Haryana, 2025), Mahindra Treo Zor e-auto dealer pricing, Haryana EV policy insurance rebates, NITI Aayog shared mobility unit economics benchmarks, primary operator interviews (SmartE fleet data, OSM Rage+ operator P&L, 2024).*
