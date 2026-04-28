// SafeLink shared mock data + copy deck (ux-writer)
// Bahalgarh (Sonipat, Haryana) ↔ Rishihood University corridor

export const BRAND = {
  name: "SafeLink",
  tagline: "Safe rides. Fixed fares. Zero surge.",
  taglineHi: "सुरक्षित सवारी, तय किराया",
  pilot: "Bahalgarh ↔ Rishihood University",
  corridorKm: 6,
  city: "Sonipat, Haryana",
} as const;

export type Zone = {
  id: string;
  name: string;
  hint: string;
  lat: number; lng: number;
  // normalised 0..1 coords for our static map svg
  x: number; y: number;
};

// Approximate corridor (NH-44, Sonipat). Lat/lng are illustrative.
export const ZONES: Zone[] = [
  { id: "bahalgarh",  name: "Bahalgarh Chowk",       hint: "NH-44 junction",      lat: 28.9847, lng: 77.0345, x: 0.14, y: 0.78 },
  { id: "murthal",    name: "Murthal Dhaba Stop",    hint: "NH-44 service lane",  lat: 29.0291, lng: 77.0726, x: 0.32, y: 0.58 },
  { id: "nh44-svc",   name: "NH-44 Service Lane",    hint: "Sonipat side",        lat: 29.0010, lng: 77.0500, x: 0.46, y: 0.46 },
  { id: "kundli",     name: "Kundli Border",         hint: "Delhi-Haryana edge",  lat: 28.8742, lng: 77.1183, x: 0.62, y: 0.32 },
  { id: "rishihood",  name: "Rishihood University",  hint: "Main gate",           lat: 29.0050, lng: 77.0680, x: 0.86, y: 0.22 },
];

export const ROUTE_PATH = ZONES.map(z => ({ x: z.x, y: z.y }));

export type FareOption = {
  id: "shared" | "private" | "women";
  label: string; sublabel: string;
  fare: number; eta: string; seats: string;
  color: string;
  perks: string[];
};

export const FARES: FareOption[] = [
  {
    id: "shared", label: "Shared EV", sublabel: "Pool with up to 4 riders",
    fare: 25, eta: "3 min", seats: "2 of 6 left",
    color: "#0fb5a6",
    perks: ["Lowest fare", "Verified driver", "Live tracking"],
  },
  {
    id: "private", label: "Private EV", sublabel: "Just for you",
    fare: 80, eta: "5 min", seats: "Up to 4",
    color: "#0b1220",
    perks: ["Direct route", "AC", "Priority pickup"],
  },
  {
    id: "women", label: "Pink Pod", sublabel: "Women-only, women driver",
    fare: 35, eta: "6 min", seats: "Up to 4",
    color: "#ec4899",
    perks: ["Women driver", "Verified co-riders", "Trip auto-shared"],
  },
];

export type Driver = {
  id: string; name: string; rating: number;
  vehicle: string; plate: string; phone: string;
  avatar: string; trips: number; verified: true;
};

export const DRIVERS: Driver[] = [
  { id: "d1", name: "Rohit K.",   rating: 4.92, vehicle: "Mahindra Treo EV", plate: "HR 10 EV 4421", phone: "+91 ••• ••• 4421", avatar: "🧔", trips: 1247, verified: true },
  { id: "d2", name: "Sunita D.",  rating: 4.97, vehicle: "Piaggio Ape E-City", plate: "HR 10 EV 8812", phone: "+91 ••• ••• 8812", avatar: "👩",  trips: 892,  verified: true },
  { id: "d3", name: "Imran A.",   rating: 4.88, vehicle: "Bajaj RE EV",      plate: "HR 10 EV 3301", phone: "+91 ••• ••• 3301", avatar: "🧑",  trips: 654,  verified: true },
  { id: "d4", name: "Priya M.",   rating: 4.95, vehicle: "Mahindra Zor EV",  plate: "HR 10 EV 7706", phone: "+91 ••• ••• 7706", avatar: "👩‍🦰", trips: 1102, verified: true },
];

export type Ride = {
  id: string; date: string;
  from: string; to: string;
  fare: number; type: FareOption["id"]; rating: number;
};

export const RIDE_HISTORY: Ride[] = [
  { id: "R-2914", date: "Today, 09:12",       from: "Bahalgarh Chowk",   to: "Rishihood Gate",     fare: 25, type: "shared", rating: 5 },
  { id: "R-2877", date: "Yesterday, 18:40",   from: "Rishihood Gate",    to: "Murthal Dhaba",      fare: 25, type: "shared", rating: 5 },
  { id: "R-2811", date: "23 Apr, 08:55",      from: "NH-44 Service",     to: "Rishihood Gate",     fare: 80, type: "private", rating: 4 },
  { id: "R-2790", date: "22 Apr, 21:10",      from: "Rishihood Gate",    to: "Bahalgarh Chowk",    fare: 35, type: "women",  rating: 5 },
];

export const COPY = {
  // ux-writer: short, calm, India-context, bilingual hints
  splashLine: "Last-mile EV rides for the Bahalgarh–Rishihood corridor.",
  ctaPrimary: "Get started",
  ctaSecondary: "I have an account",
  loginTitle: "Welcome to SafeLink",
  loginSub: "Sign in with your mobile number · मोबाइल से लॉगिन",
  phoneLabel: "Mobile number",
  phonePlaceholder: "10-digit number",
  otpTitle: "Enter the 6-digit OTP",
  otpSub: "Sent on SMS · OTP स‍िर्फ आपके लिए",
  bookTitle: "Where to?",
  pickupLabel: "Pickup zone",
  dropLabel: "Drop zone",
  fareTitle: "Choose your ride",
  noSurgeNote: "Fixed fare. No surge. Ever.",
  matchTitle: "Driver matched",
  startOtp: "Share OTP with driver to start",
  sosTitle: "Emergency SOS",
  sosCta: "Hold to call help",
  sosSub: "Sonipat Police · SafeLink Ops · Emergency contact",
  rateTitle: "How was your ride?",
  rateSub: "Your feedback keeps everyone safe.",
  passTitle: "Rishihood Student Pass",
  passSub: "Unlimited rides · ₹499 / month",
  safetyTitle: "Built for safety",
  womenToggle: "Pink Pod (women-only)",
  shareTrip: "Share live trip",
  verifiedDriver: "Verified driver",
  langHint: "हिंदी / English",
};
