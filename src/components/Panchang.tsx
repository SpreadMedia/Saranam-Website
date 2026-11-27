"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, Moon, Sunrise, Sunset } from "lucide-react";
import { PLACES, panchang, upcomingObservances, type Place } from "@/lib/panchang";

// Today's Panchangam and the next observances, worked out in the visitor's
// browser for the chosen city. Rendered only on the client (the server does
// not know the visitor's day), with a same-sized placeholder first.

const MINUTE = 60000;
const PLACE_KEY = "saranam-panchang-city";

function subscribeMinute(cb: () => void) {
  const id = window.setInterval(cb, 15000);
  return () => window.clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / MINUTE) * MINUTE;

const timeFmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
const dayFmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short" });
const longDayFmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" });
const time = (ms: number) => timeFmt.format(ms).replace(" ", " ");

function initialPlace(): Place {
  try {
    const id = localStorage.getItem(PLACE_KEY);
    return PLACES.find((p) => p.id === id) ?? PLACES[0];
  } catch {
    return PLACES[0];
  }
}

export function MoonPhase({ elongation, className = "h-14 w-14" }: { elongation: number; className?: string }) {
  const r = 20;
  const e = elongation;
  const waxing = e < 180;
  const rx = Math.abs(Math.cos((e * Math.PI) / 180)) * r;
  const outer = waxing ? 1 : 0;
  const inner = waxing ? (e < 90 ? 0 : 1) : e < 270 ? 0 : 1;
  const lit = `M0 ${-r} A${r} ${r} 0 0 ${outer} 0 ${r} A${rx} ${r} 0 0 ${inner} 0 ${-r}Z`;
  return (
    <svg viewBox="-24 -24 48 48" className={className} aria-hidden>
      <defs>
        <radialGradient id="moon-glow">
          <stop offset="60%" stopColor="#ffe6a8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffe6a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="24" fill="url(#moon-glow)" />
      <circle r={r} fill="#3a2418" />
      <path d={lit} fill="#fff3d1" />
    </svg>
  );
}

// Daylight from sunrise to sunset with Rahu Kalam, Yamagandam and Abhijit
// marked, and a pointer for the current time.
function DayBar({ p, now }: { p: ReturnType<typeof panchang>; now: number }) {
  const span = p.sunset - p.sunrise;
  const pos = (ms: number) => `${Math.min(100, Math.max(0, ((ms - p.sunrise) / span) * 100))}%`;
  const width = ([a, b]: [number, number]) => `${((b - a) / span) * 100}%`;
  const daytime = now >= p.sunrise && now <= p.sunset;
  const bands = [
    { label: "Rahu Kalam", range: p.rahuKalam, cls: "bg-[#c0392b]" },
    { label: "Yamagandam", range: p.yamagandam, cls: "bg-[#d98a1c]" },
    { label: "Abhijit", range: p.abhijit, cls: "bg-[#2f8a4c]" },
  ];
  return (
    <div>
      <div className="relative mt-3 h-3 rounded-full bg-gradient-to-r from-gold-soft via-[#ffe9b8] to-gold-soft">
        {bands.map((b) => (
          <span key={b.label} className={`absolute inset-y-0 rounded-full ${b.cls}`} style={{ left: pos(b.range[0]), width: width(b.range) }} />
        ))}
        {daytime && (
          <span className="absolute -top-1.5 h-6 w-1 -translate-x-1/2 rounded-full bg-maroon-deep shadow" style={{ left: pos(now) }}>
            <span className="sr-only">Now</span>
          </span>
        )}
      </div>
      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
        {bands.map((b) => (
          <li key={b.label} className="flex items-start gap-2">
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${b.cls}`} aria-hidden />
            <span>
              <span className="block font-semibold text-maroon-deep">{b.label}</span>
              <span className="text-ink-soft">
                {time(b.range[0])} – {time(b.range[1])}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Countdown({ to, now }: { to: number; now: number }) {
  const mins = Math.max(0, Math.round((to - now) / MINUTE));
  const parts = [
    [Math.floor(mins / 1440), "days"],
    [Math.floor((mins % 1440) / 60), "hrs"],
    [mins % 60, "min"],
  ] as const;
  return (
    <div className="mt-3 flex gap-2" aria-hidden>
      {parts.map(([n, l]) => (
        <span key={l} className="countdown-cell grid min-w-16 place-items-center rounded-2xl px-3 py-2">
          <span className="font-serif text-3xl leading-none font-semibold tabular-nums">{n}</span>
          <span className="mt-1 text-[11px] tracking-widest uppercase opacity-80">{l}</span>
        </span>
      ))}
    </div>
  );
}

export function TodayPanchang() {
  const now = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  const [place, setPlace] = useState<Place>(initialPlace);
  const day = now === null ? null : Math.floor((now + 5.5 * 3600000) / 86400000);

  const p = useMemo(() => (now === null ? null : panchang(now, place)), [now, place]);
  // Observances only change with the date or the city.
  const observances = useMemo(
    () => (day === null ? [] : upcomingObservances(minuteNow(), place)),
    [day, place],
  );

  if (now === null || p === null) {
    return <div className="panchang-card min-h-[34rem] animate-pulse rounded-3xl" aria-busy="true" aria-label="Loading today's Panchangam" />;
  }

  const major = observances.find((o) => o.major);
  const soon = observances.slice(0, 4);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
      {/* Panchangam */}
      <article className="panchang-card rounded-3xl p-6 sm:p-8" aria-labelledby="panchang-title">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Today&apos;s Panchangam</p>
            <h3 id="panchang-title" className="mt-2 font-serif text-2xl font-semibold text-maroon-deep">
              {longDayFmt.format(now)}
            </h3>
            <p className="mt-1 text-ink-soft">
              {p.vara} · {p.masa} masa · {p.paksha} paksha
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            <MapPin className="h-4 w-4 text-saffron" aria-hidden />
            <span className="sr-only">City</span>
            <select
              value={place.id}
              onChange={(e) => {
                const next = PLACES.find((x) => x.id === e.target.value) ?? PLACES[0];
                setPlace(next);
                try {
                  localStorage.setItem(PLACE_KEY, next.id);
                } catch {
                  // storage unavailable; the choice lasts for this visit
                }
              }}
              className="min-h-10 rounded-full border border-line bg-white/80 px-3 py-1.5 text-sm text-ink focus:border-saffron focus:outline-none"
            >
              {PLACES.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="flex items-center gap-3 sm:flex-col sm:gap-1">
            <MoonPhase elongation={p.moonPhase} className="h-20 w-20" />
            <span className="text-xs text-ink-soft">{Math.round(((1 - Math.cos((p.moonPhase * Math.PI) / 180)) / 2) * 100)}% lit</span>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
            {[
              ["Tithi", p.tithi.name, `until ${time(p.tithi.ends)}${dayFmt.format(p.tithi.ends) !== dayFmt.format(now) ? `, ${dayFmt.format(p.tithi.ends)}` : ""}`],
              ["Nakshatra", p.nakshatra.name, `until ${time(p.nakshatra.ends)}${dayFmt.format(p.nakshatra.ends) !== dayFmt.format(now) ? `, ${dayFmt.format(p.nakshatra.ends)}` : ""}`],
              ["Yoga", p.yoga, ""],
              ["Vara", p.vara, ""],
            ].map(([k, v, note]) => (
              <div key={k}>
                <dt className="text-xs font-semibold tracking-wider text-saffron uppercase">{k}</dt>
                <dd className="mt-0.5 font-serif text-lg text-maroon-deep">{v}</dd>
                {note && <dd className="text-xs text-ink-soft">{note}</dd>}
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-sm">
          <span className="flex items-center gap-2">
            <Sunrise className="h-4 w-4 text-saffron" aria-hidden /> Sunrise <strong className="text-maroon-deep">{time(p.sunrise)}</strong>
          </span>
          <span className="flex items-center gap-2">
            <Sunset className="h-4 w-4 text-saffron" aria-hidden /> Sunset <strong className="text-maroon-deep">{time(p.sunset)}</strong>
          </span>
        </div>
        <DayBar p={p} now={now} />
        <p className="mt-5 text-xs leading-5 text-ink-soft">
          Calculated for {place.name} (IST, Lahiri ayanamsa) as a daily guide. For vratams and muhurtams, follow your Guru Swamy or
          temple panchangam.
        </p>
      </article>

      {/* Next observances */}
      <aside className="flex flex-col gap-5" aria-label="Upcoming observances">
        {major && (
          <div className="festival-card relative overflow-hidden rounded-3xl p-6 text-ivory sm:p-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-soft uppercase">Next festival</p>
            <h3 className="mt-2 font-serif text-2xl font-semibold">{major.name}</h3>
            <p className="mt-1 text-sm text-ivory/80">
              {longDayFmt.format(major.date)} · {major.note}
            </p>
            <Countdown to={major.date} now={now} />
            <p className="sr-only">
              In {Math.ceil((major.date - now) / 86400000)} days
            </p>
            {major.tradition && (
              <Link href={`/deeksha/${major.tradition}`} className="mt-4 inline-flex text-sm font-semibold text-gold-soft hover:underline">
                About this Deeksha
              </Link>
            )}
          </div>
        )}
        <div className="panchang-card flex-1 rounded-3xl p-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-maroon-deep">
            <CalendarDays className="h-4 w-4 text-saffron" aria-hidden /> Coming up
          </p>
          <ul className="mt-3 divide-y divide-line">
            {soon.map((o) => (
              <li key={`${o.name}-${o.date}`} className="flex items-center gap-4 py-3">
                <span className="grid w-12 shrink-0 place-items-center rounded-xl bg-maroon/8 py-1.5 text-maroon">
                  <span className="font-serif text-xl leading-none font-semibold">{new Date(o.date + 5.5 * 3600000).getUTCDate()}</span>
                  <span className="text-[10px] tracking-wider uppercase">{dayFmt.format(o.date).split(" ").at(-1)}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-ink">{o.name}</span>
                  <span className="block text-xs text-ink-soft">{o.note}</span>
                </span>
                {/Purnima|Amavasya/.test(o.name) && (
                  <Moon className="ml-auto h-4 w-4 shrink-0 text-gold" aria-hidden />
                )}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
