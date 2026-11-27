"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Bell, Flame } from "lucide-react";
import { preloadBell, ringBell, vibrate } from "@/lib/sound";

// Light a lamp and ring the temple bell. The visitor's own offerings are kept
// in this browser only; nothing is sent anywhere.

const KEY = "saranam-diya";
const EVENT = "saranam-diya";
const todayKey = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

type Store = { day: string; today: number; total: number };

function readStore(): Store {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "") as Store;
    return s.day === todayKey() ? s : { day: todayKey(), today: 0, total: s.total ?? 0 };
  } catch {
    return { day: todayKey(), today: 0, total: 0 };
  }
}
let cache = "";
const snapshot = () => {
  try {
    cache = localStorage.getItem(KEY) ?? "";
  } catch {
    // storage unavailable
  }
  return cache;
};
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function record() {
  const s = readStore();
  const next = { day: s.day, today: s.today + 1, total: s.total + 1 };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage unavailable; the lamp still lights
  }
  window.dispatchEvent(new Event(EVENT));
}

export function Diya({ lit, className = "" }: { lit: boolean; className?: string }) {
  return (
    <svg viewBox="0 -14 200 184" className={className} aria-hidden>
      <defs>
        <radialGradient id="diya-halo" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ffd27a" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#ff9a3c" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-clay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9793b" />
          <stop offset="55%" stopColor="#a4471c" />
          <stop offset="100%" stopColor="#6e2a10" />
        </linearGradient>
        <linearGradient id="diya-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff6a00" />
          <stop offset="45%" stopColor="#ffb52e" />
          <stop offset="100%" stopColor="#fff4c2" />
        </linearGradient>
      </defs>
      <g className={`diya-light ${lit ? "is-lit" : ""}`}>
        <circle cx="100" cy="62" r="62" fill="url(#diya-halo)" className="diya-halo" />
        <g className="diya-flame">
          <path d="M100 18c11 15 17 27 17 37a17 17 0 0 1-34 0c0-10 6-22 17-37Z" fill="url(#diya-flame)" />
          <path d="M100 38c5 7 8 12 8 17a8 8 0 0 1-16 0c0-5 3-10 8-17Z" fill="#fffbe6" />
        </g>
      </g>
      {/* wick */}
      <path d="M100 74v-6" stroke="#3a1a0a" strokeWidth="3" strokeLinecap="round" />
      {/* clay lamp */}
      <path d="M22 86c10 34 44 52 78 52s68-18 78-52c-14 7-30 2-42-4-11-5-24-8-36-8s-25 3-36 8c-12 6-28 11-42 4Z" fill="url(#diya-clay)" />
      <path d="M22 86c14 7 30 2 42-4 11-5 24-8 36-8s25 3 36 8c12 6 28 11 42 4" fill="none" stroke="#f1b27a" strokeWidth="2" opacity="0.7" />
      <path d="M58 112c13 8 27 11 42 11s29-3 42-11" fill="none" stroke="#f6c58f" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" opacity="0.8" />
      <ellipse cx="100" cy="154" rx="46" ry="6" fill="#000" opacity="0.18" />
    </svg>
  );
}

export function DiyaOffering() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  const [lit, setLit] = useState(false);
  const [ringing, setRinging] = useState(0);
  const stats = raw ? readStore() : null;

  useEffect(() => preloadBell("one", "ring"), []);

  const light = () => {
    if (!lit) {
      setLit(true);
      record();
    }
    ringBell(0.45, "one");
    vibrate(20);
  };
  const ring = () => {
    setRinging((n) => n + 1);
    ringBell(0.55, "ring");
    vibrate(30);
  };

  return (
    <div className="offering-card relative flex h-full flex-col items-center overflow-hidden rounded-3xl p-6 text-center text-ivory sm:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-gold-soft uppercase">Offer a prayer</p>
      <h3 className="mt-2 font-serif text-2xl font-semibold">{lit ? "Your lamp is lit" : "Light a lamp"}</h3>

      <button
        type="button"
        onClick={light}
        aria-pressed={lit}
        aria-label={lit ? "Lamp lit. Tap to ring the bell" : "Light the lamp"}
        className="group relative mt-4 w-52 rounded-full focus-visible:outline-offset-8"
      >
        <Diya lit={lit} className="w-full drop-shadow-[0_18px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-active:scale-95" />
        {!lit && (
          <span className="absolute inset-x-0 top-6 mx-auto w-fit animate-pulse rounded-full bg-ivory/15 px-3 py-1 text-xs backdrop-blur">
            Tap to light
          </span>
        )}
      </button>

      <p lang="sa" className={`mt-3 font-serif text-lg leading-8 transition-opacity duration-700 ${lit ? "opacity-100" : "opacity-60"}`}>
        दीपज्योतिः परब्रह्म दीपज्योतिर्जनार्दनः ।
        <br />
        दीपो हरतु मे पापं दीपज्योतिर्नमोऽस्तु ते ॥
      </p>
      <p className="mt-2 max-w-sm text-sm leading-6 text-ivory/75">
        The light of the lamp is the Supreme; may it take away my wrongs. Salutations to the lamp&apos;s light.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button type="button" onClick={ring} className="btn border border-gold-soft/50 text-gold-soft hover:bg-white/10">
          <Bell key={ringing} className={`h-4 w-4 ${ringing ? "bell-swing" : ""}`} aria-hidden /> Ring the bell
        </button>
        {!lit && (
          <button type="button" onClick={light} className="btn-gold">
            <Flame className="h-4 w-4" aria-hidden /> Light the lamp
          </button>
        )}
      </div>
      <p className="mt-4 min-h-5 text-xs text-ivory/70" aria-live="polite">
        {stats && stats.total > 0 && `You have lit ${stats.today} ${stats.today === 1 ? "lamp" : "lamps"} today · ${stats.total} in all`}
      </p>
    </div>
  );
}
