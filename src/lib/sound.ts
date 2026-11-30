// Devotional sounds played with the Web Audio API: a temple bell (recorded,
// with a synthesised fallback) and a soft tanpura drone. Browsers only allow
// audio after a tap or click, so these are always started by the visitor.

let ctx: AudioContext | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  ctx ??= new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

// Recorded temple bell: "ring" is three clapper strikes, "one" a single
// strike. Files are decoded once and reused; the synthesised bell below is
// the fallback while a file loads or if it cannot be played.
type BellKind = "ring" | "one";
const files: Partial<Record<BellKind, Promise<ArrayBuffer | null>>> = {};
const bells: Partial<Record<BellKind, Promise<AudioBuffer | null>>> = {};

function fetchBell(kind: BellKind) {
  return (files[kind] ??= fetch(`/audio/bell-${kind}.mp3`)
    .then((r) => (r.ok ? r.arrayBuffer() : null))
    .catch(() => null));
}

function loadBell(ac: AudioContext, kind: BellKind) {
  return (bells[kind] ??= fetchBell(kind)
    .then((data) => (data ? ac.decodeAudioData(data) : null))
    .catch(() => null));
}

// Fetch the bell before the first tap so it rings without delay. This only
// downloads the file; no audio starts until the visitor taps.
export function preloadBell(...kinds: BellKind[]) {
  if (typeof window !== "undefined") kinds.forEach((k) => void fetchBell(k));
}

export function ringBell(volume = 0.5, kind: BellKind = "one") {
  const ac = audio();
  if (!ac) return;
  const asked = ac.currentTime;
  void loadBell(ac, kind).then((buf) => {
    // Too late to feel like a response to the tap: ring the synthesised bell.
    if (!buf || ac.currentTime - asked > 0.35) return synthBell(ac, volume);
    const src = ac.createBufferSource();
    const g = ac.createGain();
    g.gain.value = volume * 1.6;
    src.buffer = buf;
    src.connect(g).connect(ac.destination);
    src.start();
  });
}

// A bronze temple bell: inharmonic partials that decay at different rates,
// with a short metallic strike on top.
function synthBell(ac: AudioContext, volume: number) {
  const t = ac.currentTime;
  const out = ac.createGain();
  out.gain.value = volume;
  out.connect(ac.destination);
  const base = 466;
  const partials: [number, number, number][] = [
    // ratio, level, decay seconds
    [0.5, 0.5, 4.5],
    [1, 1, 3.6],
    [1.19, 0.55, 2.8],
    [1.5, 0.45, 2.2],
    [2, 0.35, 1.8],
    [2.51, 0.22, 1.2],
    [2.67, 0.18, 1],
    [3.01, 0.12, 0.7],
    [4.1, 0.08, 0.4],
  ];
  for (const [ratio, level, decay] of partials) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.frequency.value = base * ratio * (1 + (Math.random() - 0.5) * 0.002);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level * 0.25, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + decay + 0.05);
  }
  // Strike transient
  const noise = ac.createBufferSource();
  const buf = ac.createBuffer(1, ac.sampleRate * 0.03, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  noise.buffer = buf;
  const hp = ac.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 3000;
  const ng = ac.createGain();
  ng.gain.value = 0.15;
  noise.connect(hp).connect(ng).connect(out);
  noise.start(t);
}

// Tanpura drone: the four strings (Pa, Sa, Sa, low Sa) plucked in a slow
// cycle, each a bright tone that blooms and fades.
let drone: { stop: () => void } | null = null;

export function startDrone(volume = 0.18) {
  const ac = audio();
  if (!ac || drone) return;
  const out = ac.createGain();
  out.gain.setValueAtTime(0, ac.currentTime);
  out.gain.linearRampToValueAtTime(volume, ac.currentTime + 1.5);
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1400;
  lp.Q.value = 0.7;
  lp.connect(out).connect(ac.destination);

  const sa = 138.59; // C#3, a common tanpura tonic
  const strings = [sa * 1.5, sa * 2, sa * 2, sa];
  const gap = 1.1;
  let i = 0;
  let nextAt = ac.currentTime + 0.05;

  const pluck = (freq: number, at: number) => {
    for (const [mult, level] of [
      [1, 0.5],
      [2, 0.22],
      [3, 0.12],
      [4, 0.06],
    ] as const) {
      const osc = ac.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = freq * mult;
      const g = ac.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(level, at + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, at + gap * 3.6);
      osc.connect(g).connect(lp);
      osc.start(at);
      osc.stop(at + gap * 3.7);
    }
  };

  // Schedule a little ahead of time so the cycle stays steady.
  const timer = window.setInterval(() => {
    while (nextAt < ac.currentTime + 0.5) {
      pluck(strings[i % strings.length], nextAt);
      nextAt += i % strings.length === strings.length - 1 ? gap * 1.6 : gap;
      i++;
    }
  }, 120);

  drone = {
    stop() {
      window.clearInterval(timer);
      out.gain.cancelScheduledValues(ac.currentTime);
      out.gain.setValueAtTime(out.gain.value, ac.currentTime);
      out.gain.linearRampToValueAtTime(0, ac.currentTime + 0.8);
      window.setTimeout(() => out.disconnect(), 1000);
      drone = null;
    },
  };
}

export function stopDrone() {
  drone?.stop();
}

export function vibrate(ms = 12) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(ms);
}
