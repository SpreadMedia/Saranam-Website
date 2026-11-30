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

// Devotional music for the home page: a group Om chant over a soft tanpura
// drone, with a temple bell every few Oms, all in a small temple-hall reverb.
// Each Om varies a little in length and timing, so it never sounds looped.
let music: { stop: () => void } | null = null;

export function isMusicPlaying() {
  return music !== null;
}

export function startMusic(volume = 0.32) {
  const ac = audio();
  if (!ac || music) return;
  const out = ac.createGain();
  out.gain.setValueAtTime(0, ac.currentTime);
  out.gain.linearRampToValueAtTime(volume, ac.currentTime + 3);
  out.connect(ac.destination);

  // Temple hall: a decaying noise impulse, mixed in under the dry sound.
  const hall = ac.createConvolver();
  const len = Math.floor(ac.sampleRate * 3.2);
  const ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.5);
  }
  hall.buffer = ir;
  const wet = ac.createGain();
  wet.gain.value = 0.45;
  hall.connect(wet).connect(out);
  const bus = ac.createGain();
  bus.connect(out);
  bus.connect(hall);

  const sa = 138.59; // C#3, matching the japa drone

  // Tanpura: Pa, Sa, Sa, low Sa, kept quiet under the flute.
  const tanLp = ac.createBiquadFilter();
  tanLp.type = "lowpass";
  tanLp.frequency.value = 1200;
  const tan = ac.createGain();
  tan.gain.value = 0.22;
  tanLp.connect(tan).connect(bus);
  const strings = [sa * 1.5, sa * 2, sa * 2, sa];
  const gap = 1.25;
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
      osc.connect(g).connect(tanLp);
      osc.start(at);
      osc.stop(at + gap * 3.7);
    }
  };

  // One chanting voice singing a single Om: a buzzy tone shaped by vowel
  // formants that move from "Aa" through "O" and close into a nasal "Mmm".
  const voice = (freq: number, at: number, dur: number, level: number) => {
    const t = (f: number) => at + dur * f;
    const src = ac.createGain();
    for (const detune of [-4, 4]) {
      const osc = ac.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      osc.detune.value = detune + (Math.random() - 0.5) * 3;
      const vib = ac.createOscillator();
      vib.frequency.value = 4 + Math.random();
      const depth = ac.createGain();
      depth.gain.value = freq * 0.003;
      vib.connect(depth).connect(osc.frequency);
      osc.connect(src);
      for (const node of [osc, vib]) {
        node.start(at);
        node.stop(at + dur + 0.2);
      }
    }
    const env = ac.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(level, at + 0.7);
    env.gain.setValueAtTime(level, t(0.8));
    env.gain.linearRampToValueAtTime(0, at + dur);
    env.connect(bus);

    // Vowel formants (Aa -> O), fading out as the lips close for the M.
    const vowel = ac.createGain();
    vowel.gain.setValueAtTime(1, at);
    vowel.gain.setValueAtTime(1, t(0.45));
    vowel.gain.linearRampToValueAtTime(0.05, t(0.6));
    vowel.connect(env);
    const formants: [number, number, number, number][] = [
      // Aa, O, Q, level
      [720, 450, 6, 1],
      [1150, 800, 8, 0.45],
      [2600, 2600, 10, 0.1],
    ];
    for (const [aa, o, q, lv] of formants) {
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = q;
      bp.frequency.setValueAtTime(aa, at);
      bp.frequency.linearRampToValueAtTime(o, t(0.15));
      const g = ac.createGain();
      g.gain.value = lv * 2.2;
      src.connect(bp).connect(g).connect(vowel);
    }

    // The hum: the same voice through a closing low-pass, rising as the
    // vowel fades.
    const hum = ac.createBiquadFilter();
    hum.type = "lowpass";
    hum.Q.value = 1.2;
    hum.frequency.setValueAtTime(900, at);
    hum.frequency.setValueAtTime(900, t(0.45));
    hum.frequency.linearRampToValueAtTime(320, t(0.6));
    const humG = ac.createGain();
    humG.gain.setValueAtTime(0.12, at);
    humG.gain.setValueAtTime(0.12, t(0.45));
    humG.gain.linearRampToValueAtTime(0.5, t(0.62));
    src.connect(hum).connect(humG).connect(env);
  };

  // A group chant: a few voices in unison with one an octave below, each
  // starting a moment apart the way people do when chanting together.
  let oms = 0;
  const om = (at: number) => {
    const dur = 8 + Math.random() * 1.5;
    voice(sa, at, dur, 0.09);
    voice(sa, at + 0.12 + Math.random() * 0.2, dur - 0.3, 0.07);
    voice(sa, at + 0.25 + Math.random() * 0.3, dur - 0.5, 0.06);
    voice(sa / 2, at + 0.05, dur, 0.08);
    if (++oms % 3 === 0) synthBellAt(ac, bus, at + dur + 0.3, 0.22);
    return at + dur + 1.4 + Math.random() * 0.8; // breath before the next Om
  };

  let i = 0;
  let nextPluck = ac.currentTime + 0.05;
  let nextOm = ac.currentTime + 2;
  const timer = window.setInterval(() => {
    const horizon = ac.currentTime + 1;
    while (nextPluck < horizon) {
      pluck(strings[i % strings.length], nextPluck);
      nextPluck += i % strings.length === strings.length - 1 ? gap * 1.6 : gap;
      i++;
    }
    if (nextOm < horizon) nextOm = om(nextOm);
  }, 200);

  music = {
    stop() {
      window.clearInterval(timer);
      out.gain.cancelScheduledValues(ac.currentTime);
      out.gain.setValueAtTime(out.gain.value, ac.currentTime);
      out.gain.linearRampToValueAtTime(0, ac.currentTime + 1.2);
      window.setTimeout(() => out.disconnect(), 1500);
      music = null;
    },
  };
}

export function stopMusic() {
  music?.stop();
}

// A quiet synthesised bell at a set time, routed into the music so it shares
// the hall and fades out with it.
function synthBellAt(ac: AudioContext, dest: AudioNode, at: number, volume: number) {
  const base = 466;
  for (const [ratio, level, decay] of [
    [0.5, 0.5, 4.5],
    [1, 1, 3.6],
    [1.19, 0.55, 2.8],
    [1.5, 0.45, 2.2],
    [2, 0.35, 1.8],
    [2.51, 0.22, 1.2],
  ] as const) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.frequency.value = base * ratio;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level * 0.25 * volume, at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    osc.connect(g).connect(dest);
    osc.start(at);
    osc.stop(at + decay + 0.05);
  }
}

export function vibrate(ms = 12) {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(ms);
}
