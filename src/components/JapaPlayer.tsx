"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Music2, Pause, Play, RotateCcw, X } from "lucide-react";
import { preloadBell, ringBell, startDrone, stopDrone, vibrate } from "@/lib/sound";

// A floating japa companion that stays with the visitor across pages: pick a
// mantra, count on a 108-bead mala by tapping, or let it chant the mantra
// aloud in recorded Sanskrit and count each repetition, with an optional
// tanpura drone.
// Counts stay in this browser only.

type Mantra = { id: string; deity: string; text: string; te: string; roman: string; say: string };

const MANTRAS: Mantra[] = [
  { id: "ayyappa", deity: "Ayyappa", text: "स्वामिये शरणम् अय्यप्पा", te: "స్వామియే శరణం అయ్యప్ప", roman: "Swamiye Saranam Ayyappa", say: "Swaamiye Sharanam Ayyappa" },
  { id: "shiva", deity: "Shiva", text: "ॐ नमः शिवाय", te: "ఓం నమః శివాయ", roman: "Om Namah Shivaya", say: "Om Namah Shivaaya" },
  { id: "venkateswara", deity: "Venkateswara", text: "ॐ नमो वेङ्कटेशाय", te: "ఓం నమో వేంకటేశాయ", roman: "Om Namo Venkatesaya", say: "Om Namo Venkataeshaaya" },
  { id: "hanuman", deity: "Hanuman", text: "ॐ श्री हनुमते नमः", te: "ఓం శ్రీ హనుమతే నమః", roman: "Om Sri Hanumate Namah", say: "Om Shree Hanumate Namaha" },
  { id: "bhavani", deity: "Bhavani", text: "ॐ श्री भवान्यै नमः", te: "ఓం శ్రీ భవాన్యై నమః", roman: "Om Sri Bhavanyai Namah", say: "Om Shree Bhavaanyai Namaha" },
  { id: "sai-baba", deity: "Sai Baba", text: "ॐ साई राम", te: "ఓం సాయి రామ్", roman: "Om Sai Ram", say: "Om Saai Raam" },
  { id: "kanaka-maha-lakshmi", deity: "Maha Lakshmi", text: "ॐ श्री महालक्ष्म्यै नमः", te: "ఓం శ్రీ మహాలక్ష్మ్యై నమః", roman: "Om Sri Mahalakshmyai Namah", say: "Om Shree Mahaalakshmyai Namaha" },
];

const BEADS = 108;
const KEY = "saranam-japa";
export const OPEN_JAPA_EVENT = "saranam-open-japa";

type Tally = Record<string, { count: number; malas: number }>;
type Saved = { mantra: string; tally: Tally };

const DEFAULT: Saved = { mantra: MANTRAS[0].id, tally: {} };
const noop = () => () => {};

function load(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "") as Saved;
    if (MANTRAS.some((m) => m.id === s.mantra) && s.tally) return s;
  } catch {
    // nothing saved yet
  }
  return DEFAULT;
}
function save(s: Saved) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    // storage unavailable; counting still works for this visit
  }
}

// --- Chanting -----------------------------------------------------------------
// Each mantra has a recording in /audio/japa/<id>.mp3 pronounced in Sanskrit.
// If a recording cannot play, the device's own voice chants it instead.
let player: HTMLAudioElement | undefined;

function findVoice(prefix: string) {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(prefix));
  return voices.find((v) => /google|neural|online|natural/i.test(v.name)) ?? voices[0];
}
function speak(m: Mantra, onDone: () => void, onFail: () => void) {
  if (!("speechSynthesis" in window)) return onFail();
  const hindi = findVoice("hi");
  const u = new SpeechSynthesisUtterance(hindi ? m.text : m.say);
  u.lang = hindi ? "hi-IN" : "en-IN";
  const v = hindi ?? findVoice("en");
  if (v) u.voice = v;
  u.rate = 0.78;
  u.pitch = 0.95;
  u.onend = onDone;
  u.onerror = onFail;
  window.speechSynthesis.speak(u);
}
function chant(m: Mantra, onDone: () => void, onFail: () => void) {
  player ??= new Audio();
  const a = player;
  a.onended = onDone;
  a.onerror = () => speak(m, onDone, onFail);
  const src = `/audio/japa/${m.id}.mp3`;
  if (!a.src.endsWith(src)) a.src = src;
  a.currentTime = 0;
  a.play().catch(() => speak(m, onDone, onFail));
}
function silence() {
  if (player) {
    player.onended = player.onerror = null;
    player.pause();
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

// --- Mala ------------------------------------------------------------------------
function Mala({ count }: { count: number }) {
  const R = 92;
  const beads = Array.from({ length: BEADS }, (_, i) => {
    const a = ((-90 + 7 + (i * 346) / (BEADS - 1)) * Math.PI) / 180;
    return { x: 110 + R * Math.cos(a), y: 110 + R * Math.sin(a) };
  });
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" aria-hidden>
      <circle cx="110" cy="110" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
      {beads.map((b, i) => (
        <circle
          key={i}
          cx={b.x}
          cy={b.y}
          r={i === count - 1 ? 4.4 : 2.9}
          className={i < count ? "fill-[#e8a33a]" : "fill-current opacity-25"}
          style={i === count - 1 ? { filter: "drop-shadow(0 0 4px #ffcf70)" } : undefined}
        />
      ))}
      {/* Meru bead and tassel */}
      <circle cx="110" cy={110 - R} r="6.5" fill="#b8401a" stroke="#f3c56b" strokeWidth="1.5" />
      <path d={`M110 ${110 - R - 6} l-4 -10 h8 Z`} fill="#b8401a" />
    </svg>
  );
}

export function JapaPlayer() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<Saved>(() => (typeof window === "undefined" ? DEFAULT : load()));
  // The server cannot see saved counts, so render the defaults until hydrated.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const shown = hydrated ? saved : DEFAULT;
  const [auto, setAuto] = useState(false);
  const [drone, setDrone] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [note, setNote] = useState("");
  const savedRef = useRef(saved);
  const autoRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const panelRef = useRef<HTMLDivElement>(null);

  const mantra = MANTRAS.find((m) => m.id === shown.mantra) ?? MANTRAS[0];
  const t = shown.tally[mantra.id] ?? { count: 0, malas: 0 };

  const update = useCallback((next: Saved) => {
    savedRef.current = next;
    setSaved(next);
    save(next);
  }, []);

  const bump = useCallback(() => {
    const s = savedRef.current;
    const cur = s.tally[s.mantra] ?? { count: 0, malas: 0 };
    const full = cur.count + 1 >= BEADS;
    update({ ...s, tally: { ...s.tally, [s.mantra]: full ? { count: 0, malas: cur.malas + 1 } : { count: cur.count + 1, malas: cur.malas } } });
    setPulse((n) => n + 1);
    if (full) ringBell(0.5, "one");
    vibrate(full ? 60 : 10);
  }, [update]);

  const stopAuto = useCallback(() => {
    autoRef.current = false;
    setAuto(false);
    window.clearTimeout(timer.current);
    silence();
  }, []);

  const startAuto = () => {
    setNote("");
    silence();
    autoRef.current = true;
    setAuto(true);
    // Chant, count on completion, pause briefly, repeat.
    const step = () => {
      if (!autoRef.current) return;
      const m = MANTRAS.find((x) => x.id === savedRef.current.mantra) ?? MANTRAS[0];
      chant(
        m,
        () => {
          if (!autoRef.current) return;
          bump();
          timer.current = window.setTimeout(step, 450);
        },
        () => {
          stopAuto();
          setNote("This browser cannot play the chant. Tap the mala to count.");
        },
      );
    };
    step();
  };

  const toggleDrone = () => {
    if (drone) stopDrone();
    else startDrone();
    setDrone(!drone);
  };

  // Opened from the mobile tab bar or any "Japa" link.
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_JAPA_EVENT, show);
    return () => window.removeEventListener(OPEN_JAPA_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    preloadBell("one");
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = auto || drone;

  return (
    <>
      {/* Launcher / mini player */}
      {!open && (
        <div
          className={`japa-launcher fixed right-4 z-40 items-center gap-1 rounded-full p-1.5 shadow-2xl md:right-6 md:bottom-6 ${
            active ? "flex" : "hidden md:flex"
          } bottom-[calc(4.75rem+env(safe-area-inset-bottom))]`}
        >
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex min-h-11 items-center gap-2.5 rounded-full py-1 pr-4 pl-1.5 text-left"
            aria-label={`Open japa mala. ${mantra.roman}, ${t.count} of ${BEADS}`}
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[#2a0f0a] text-gold-soft">
              <span className={`absolute inset-0 rounded-full border-2 border-gold-soft/70 ${active ? "animate-ping opacity-40" : "opacity-0"}`} />
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                {Array.from({ length: 12 }, (_, i) => {
                  const a = (i / 12) * Math.PI * 2;
                  return <circle key={i} cx={12 + 7.5 * Math.cos(a)} cy={12 + 7.5 * Math.sin(a)} r="1.6" fill="currentColor" />;
                })}
                <circle cx="12" cy="3" r="2.4" fill="#e8a33a" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">{active ? mantra.roman : "Japa mala"}</span>
              <span className="block text-xs opacity-80">
                {t.count}/{BEADS}
                {t.malas > 0 && ` · ${t.malas} mala${t.malas > 1 ? "s" : ""}`}
              </span>
            </span>
          </button>
          {active && (
            <button
              type="button"
              onClick={() => {
                stopAuto();
                if (drone) toggleDrone();
              }}
              aria-label="Stop chanting"
              className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/15"
            >
              <Pause className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      )}

      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby="japa-title"
          tabIndex={-1}
          className="japa-panel fixed inset-x-2 z-50 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl p-5 shadow-2xl outline-none md:inset-x-auto md:right-6 md:bottom-6 md:w-[23rem] bottom-[calc(4.5rem+env(safe-area-inset-bottom))]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-soft uppercase">Japa mala</p>
              <h2 id="japa-title" className="mt-1 font-serif text-xl font-semibold">
                Chant with SARANAM
              </h2>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close japa mala" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <label className="mt-4 block text-xs text-ivory/70" htmlFor="japa-mantra">
            Mantra
          </label>
          <select
            id="japa-mantra"
            value={mantra.id}
            onChange={(e) => {
              stopAuto();
              update({ ...savedRef.current, mantra: e.target.value });
            }}
            className="mt-1 min-h-11 w-full rounded-xl border border-gold-soft/30 bg-black/25 px-3 text-ivory focus:border-gold-soft focus:outline-none"
          >
            {MANTRAS.map((m) => (
              <option key={m.id} value={m.id} className="text-ink">
                {m.deity} · {m.roman}
              </option>
            ))}
          </select>

          <div className="mt-4 text-center">
            <p lang="sa" className="font-serif text-2xl leading-snug text-gold-soft">
              {mantra.text}
            </p>
            <p lang="te" className="mt-1 text-base text-ivory/85">
              {mantra.te}
            </p>
            <p className="text-sm text-ivory/60 italic">{mantra.roman}</p>
          </div>

          <button
            type="button"
            onClick={bump}
            className="relative mx-auto mt-3 block aspect-square w-full max-w-[15rem] rounded-full text-ivory transition-transform active:scale-[0.98]"
            aria-label={`Count one. ${t.count} of ${BEADS}`}
          >
            <Mala count={t.count} />
            <span className="absolute inset-0 grid place-items-center">
              <span>
                <span key={pulse} className="japa-count block font-serif text-5xl leading-none font-semibold tabular-nums">
                  {t.count}
                </span>
                <span className="mt-1 block text-xs text-ivory/70">of {BEADS} · tap to count</span>
                {t.malas > 0 && (
                  <span className="mt-1 block text-xs text-gold-soft">
                    {t.malas} mala{t.malas > 1 ? "s" : ""} complete
                  </span>
                )}
              </span>
            </span>
          </button>
          <p className="sr-only" aria-live="polite">
            {t.count === 0 && t.malas > 0 ? `Mala complete. ${t.malas} in all.` : ""}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={auto ? stopAuto : startAuto}
              aria-pressed={auto}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-semibold ${auto ? "bg-gold-soft text-maroon-deep" : "bg-white/10 hover:bg-white/15"}`}
            >
              {auto ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              {auto ? "Pause" : "Chant aloud"}
            </button>
            <button
              type="button"
              onClick={toggleDrone}
              aria-pressed={drone}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-semibold ${drone ? "bg-gold-soft text-maroon-deep" : "bg-white/10 hover:bg-white/15"}`}
            >
              <Music2 className="h-4 w-4" aria-hidden />
              Tanpura {drone ? "on" : "off"}
            </button>
            <button
              type="button"
              onClick={() => {
                stopAuto();
                update({ ...savedRef.current, tally: { ...savedRef.current.tally, [mantra.id]: { count: 0, malas: 0 } } });
              }}
              className="flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl bg-white/10 text-xs font-semibold hover:bg-white/15"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset
            </button>
          </div>
          {note && <p className="mt-3 text-xs leading-5 text-ivory/70">{note}</p>}
          <p className="mt-3 text-[11px] leading-4 text-ivory/50">Keeps chanting while you browse. Counts are saved on this device only.</p>
        </div>
      )}
    </>
  );
}

export function OpenJapaButton({ className = "btn-primary", children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_JAPA_EVENT))} className={className}>
      {children}
    </button>
  );
}
