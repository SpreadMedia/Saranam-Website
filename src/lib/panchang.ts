// Approximate Panchangam, computed in the browser from low-precision solar and
// lunar positions (Meeus, "Astronomical Algorithms", ch. 25 and 47) with the
// Lahiri ayanamsa. Accurate to a few minutes for tithi and nakshatra changes;
// the site labels it as a guide and points devotees to their temple's
// panchangam for observances.

const DEG = Math.PI / 180;
const norm360 = (x: number) => ((x % 360) + 360) % 360;
const norm180 = (x: number) => norm360(x + 180) - 180;
const sin = (d: number) => Math.sin(d * DEG);
const cos = (d: number) => Math.cos(d * DEG);

const julianCenturies = (ms: number) => (ms / 86400000 + 2440587.5 - 2451545) / 36525;

export function sunLongitude(ms: number) {
  const T = julianCenturies(ms);
  const L0 = 280.46646 + 36000.76983 * T;
  const M = 357.52911 + 35999.05029 * T;
  const C = (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  return norm360(L0 + C - 0.00569 - 0.00478 * sin(125.04 - 1934.136 * T));
}

export function moonLongitude(ms: number) {
  const T = julianCenturies(ms);
  const L = 218.3164477 + 481267.88123421 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mm = 134.9633964 + 477198.8675055 * T;
  const F = 93.272095 + 483202.0175233 * T;
  const terms: [number, number, number, number, number][] = [
    // coefficient, D, M, M', F
    [6.288774, 0, 0, 1, 0],
    [1.274027, 2, 0, -1, 0],
    [0.658314, 2, 0, 0, 0],
    [0.213618, 0, 0, 2, 0],
    [-0.185116, 0, 1, 0, 0],
    [-0.114332, 0, 0, 0, 2],
    [0.058793, 2, 0, -2, 0],
    [0.057066, 2, -1, -1, 0],
    [0.053322, 2, 0, 1, 0],
    [0.045758, 2, -1, 0, 0],
    [-0.040923, 0, 1, -1, 0],
    [-0.03472, 1, 0, 0, 0],
    [-0.030383, 0, 1, 1, 0],
    [0.015327, 2, 0, 0, -2],
    [-0.012528, 0, 0, 1, 2],
    [0.01098, 0, 0, 1, -2],
    [0.010675, 4, 0, -1, 0],
    [0.010034, 0, 0, 3, 0],
    [0.008548, 4, 0, -2, 0],
    [-0.007888, 2, 1, -1, 0],
    [-0.006766, 2, 1, 0, 0],
    [-0.005163, 1, 0, -1, 0],
    [0.004987, 1, 1, 0, 0],
    [0.004036, 2, -1, 1, 0],
    [0.003994, 2, 0, 2, 0],
    [0.003861, 4, 0, 0, 0],
    [0.003665, 2, 0, -3, 0],
  ];
  let lon = L;
  for (const [c, d, m, mm, f] of terms) lon += c * sin(d * D + m * M + mm * Mm + f * F);
  return norm360(lon);
}

const ayanamsa = (ms: number) => 23.85306 + 1.39694 * julianCenturies(ms);
const siderealSun = (ms: number) => norm360(sunLongitude(ms) - ayanamsa(ms));
const siderealMoon = (ms: number) => norm360(moonLongitude(ms) - ayanamsa(ms));
const elongation = (ms: number) => norm360(moonLongitude(ms) - sunLongitude(ms));

// Next moment after `from` when an increasing angle reaches `target`.
function nextCrossing(fn: (ms: number) => number, target: number, from: number, stepMs: number) {
  let a = from;
  let da = norm180(fn(a) - target);
  for (let i = 0; i < 400; i++) {
    const b = a + stepMs;
    const db = norm180(fn(b) - target);
    if (da < 0 && db >= 0) {
      let lo = a;
      let hi = b;
      for (let k = 0; k < 30; k++) {
        const mid = (lo + hi) / 2;
        if (norm180(fn(mid) - target) < 0) lo = mid;
        else hi = mid;
      }
      return hi;
    }
    a = b;
    da = db;
  }
  return NaN;
}

const HOUR = 3600000;
const DAY = 24 * HOUR;

export const TITHIS = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shashthi", "Saptami", "Ashtami",
  "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
];
export const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya", "Ashlesha",
  "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];
export const YOGAS = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma", "Dhriti", "Shula",
  "Ganda", "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyana",
  "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma", "Indra", "Vaidhriti",
];
export const MASAS = [
  "Chaitra", "Vaishakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada",
  "Ashwayuja", "Kartika", "Margashira", "Pushya", "Magha", "Phalguna",
];
export const VARAS = ["Ravivara", "Somavara", "Mangalavara", "Budhavara", "Guruvara", "Shukravara", "Shanivara"];

export function tithiName(index: number) {
  if (index === 29) return "Amavasya";
  return `${index < 15 ? "Shukla" : "Krishna"} ${TITHIS[index % 15]}`;
}

export const tithiAt = (ms: number) => Math.floor(elongation(ms) / 12);
const nakshatraAt = (ms: number) => Math.floor(siderealMoon(ms) / (360 / 27));

// Amanta lunar month: named from the sun's sign at the preceding new moon.
function masaAt(ms: number) {
  const newMoon = nextCrossing(elongation, 0, ms - 31 * DAY, DAY);
  const rashi = Math.floor(siderealSun(newMoon) / 30);
  return MASAS[(rashi + 1) % 12];
}

// --- Sun times -----------------------------------------------------------------

export type Place = { id: string; name: string; lat: number; lon: number };
export const PLACES: Place[] = [
  { id: "hyderabad", name: "Hyderabad", lat: 17.385, lon: 78.4867 },
  { id: "vijayawada", name: "Vijayawada", lat: 16.5062, lon: 80.648 },
  { id: "visakhapatnam", name: "Visakhapatnam", lat: 17.6868, lon: 83.2185 },
  { id: "tirupati", name: "Tirupati", lat: 13.6288, lon: 79.4192 },
  { id: "chennai", name: "Chennai", lat: 13.0827, lon: 80.2707 },
  { id: "bengaluru", name: "Bengaluru", lat: 12.9716, lon: 77.5946 },
  { id: "kochi", name: "Kochi", lat: 9.9312, lon: 76.2673 },
  { id: "mumbai", name: "Mumbai", lat: 19.076, lon: 72.8777 },
  { id: "delhi", name: "Delhi", lat: 28.6139, lon: 77.209 },
];

// Every listed place keeps Indian Standard Time.
const IST = 5.5 * HOUR;
const istMidnight = (ms: number) => Math.floor((ms + IST) / DAY) * DAY - IST;

function sunTimes(dayStart: number, place: Place) {
  const noon = dayStart + 12 * HOUR;
  const T = julianCenturies(noon);
  const eps = 23.439291 - 0.0130042 * T;
  const decl = Math.asin(sin(eps) * sin(sunLongitude(noon))) / DEG;
  const L0 = norm360(280.46646 + 36000.76983 * T);
  const M = 357.52911 + 35999.05029 * T;
  const e = 0.016708634 - 0.000042037 * T;
  const y = Math.tan((eps / 2) * DEG) ** 2;
  const eot =
    (4 / DEG) *
    (y * sin(2 * L0) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L0) - 0.5 * y * y * sin(4 * L0) - 1.25 * e * e * sin(2 * M));
  const cosH = (sin(-0.833) - sin(place.lat) * sin(decl)) / (cos(place.lat) * cos(decl));
  const H = Math.acos(Math.min(1, Math.max(-1, cosH))) / DEG;
  // Minutes after UTC midnight of this IST date's UTC day.
  const utcDay = Math.floor(noon / DAY) * DAY;
  const solarNoon = utcDay + (720 - 4 * place.lon - eot) * 60000;
  return { sunrise: solarNoon - 4 * H * 60000, sunset: solarNoon + 4 * H * 60000 };
}

// Segment of the eight daytime parts (1-based), by weekday from Sunday.
const RAHU = [8, 2, 7, 5, 6, 4, 3];
const YAMAGANDA = [5, 4, 3, 2, 1, 7, 6];

export type Panchang = {
  weekday: number;
  vara: string;
  masa: string;
  paksha: "Shukla" | "Krishna";
  tithi: { name: string; ends: number };
  nakshatra: { name: string; ends: number };
  yoga: string;
  moonPhase: number; // elongation in degrees, 0 = new moon, 180 = full moon
  sunrise: number;
  sunset: number;
  rahuKalam: [number, number];
  yamagandam: [number, number];
  abhijit: [number, number];
};

export function panchang(now: number, place: Place): Panchang {
  const dayStart = istMidnight(now);
  const weekday = new Date(dayStart + IST).getUTCDay();
  const { sunrise, sunset } = sunTimes(dayStart, place);
  const part = (sunset - sunrise) / 8;
  const seg = (n: number): [number, number] => [sunrise + (n - 1) * part, sunrise + n * part];
  const mid = (sunrise + sunset) / 2;
  const t = tithiAt(now);
  const n = nakshatraAt(now);
  const elong = elongation(now);
  return {
    weekday,
    vara: VARAS[weekday],
    masa: masaAt(now),
    paksha: t < 15 ? "Shukla" : "Krishna",
    tithi: { name: tithiName(t), ends: nextCrossing(elongation, ((t + 1) % 30) * 12, now, 6 * HOUR) },
    nakshatra: { name: NAKSHATRAS[n], ends: nextCrossing(siderealMoon, ((n + 1) % 27) * (360 / 27), now, 6 * HOUR) },
    yoga: YOGAS[Math.floor(norm360(siderealSun(now) + siderealMoon(now)) / (360 / 27))],
    moonPhase: elong,
    sunrise,
    sunset,
    rahuKalam: seg(RAHU[weekday]),
    yamagandam: seg(YAMAGANDA[weekday]),
    abhijit: [mid - part / 3.75, mid + part / 3.75],
  };
}

// --- Upcoming observances ---------------------------------------------------

export type Observance = { name: string; date: number; note: string; major?: boolean; tradition?: string };

// Lunar observances follow the tithi at sunrise (a tithi that begins and ends
// between two sunrises is kept on the first day); Maha Shivaratri follows the
// tithi at midnight; Makara Sankranti is the day the sun enters sidereal
// Capricorn.
export function upcomingObservances(now: number, place: Place, days = 120): Observance[] {
  const out: Observance[] = [];
  const today = istMidnight(now);
  let prev = -1;
  let next = tithiAt(sunTimes(today, place).sunrise);
  for (let d = 0; d < days; d++) {
    const dayStart = today + d * DAY;
    const { sunrise, sunset } = sunTimes(dayStart, place);
    const t = next;
    next = tithiAt(sunTimes(dayStart + DAY, place).sunrise);
    const add = (name: string, note: string, extra?: Partial<Observance>) => out.push({ name, date: dayStart, note, ...extra });

    if (tithiAt(dayStart + DAY) === 28 && masaAt(sunrise) === "Magha") {
      add("Maha Shivaratri", "Night-long vigil and abhishekam", { major: true, tradition: "shiva" });
    }
    if ([12, 27].includes(tithiAt(sunset))) add("Pradosham", "Evening worship of Shiva", { tradition: "shiva" });

    if (t === prev) continue; // the same tithi at two sunrises: observe the first
    prev = t;
    const tithis = next === (t + 2) % 30 ? [t, (t + 1) % 30] : [t];
    const has = (x: number) => tithis.includes(x);
    if (has(10) && Math.floor(siderealSun(sunrise) / 30) === 8) {
      add("Vaikuntha Ekadashi", "Uttara dwara darshan at Vishnu temples", { major: true, tradition: "venkateswara" });
    } else if (has(10) || has(25)) {
      add(`${has(10) ? "Shukla" : "Krishna"} Ekadashi`, "Fasting and Vishnu nama");
    }
    if (has(14)) add(`${masaAt(sunrise)} Purnima`, "Full moon");
    if (has(29)) add("Amavasya", "New moon, tarpanam");
  }
  const sankranti = nextCrossing(siderealSun, 270, now - DAY, DAY);
  if (sankranti - now < days * DAY) {
    out.push({
      name: "Makara Sankranti · Makara Jyothi",
      date: istMidnight(sankranti),
      note: "Makara Vilakku at Sabarimala",
      major: true,
      tradition: "ayyappa",
    });
  }
  // Drop duplicates (a day can match a rule twice).
  const seen = new Set<string>();
  return out
    .filter((o) => o.date >= today)
    .sort((a, b) => a.date - b.date)
    .filter((o) => {
      const k = `${o.name}-${o.date}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
}
