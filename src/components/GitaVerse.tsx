"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { KolamBorder } from "./Rangoli";

// Bhagavad Gita 18.46, recited as whole sentences: the verse is chanted in
// Sanskrit with each word lit as it is sung, then the full meaning is read in
// the visitor's chosen language. Recordings live in /audio/gita.
// Translations are pending review by the SARANAM editorial team.

type Lang = {
  code: string;
  label: string; // shown on the language selector, in its own script
  verse: string;
  words: string[];
  meanings: string[];
  meaning: string;
  meaningLabel: string;
};

const ROMAN = ["yataḥ", "pravṛttiḥ", "bhūtānām", "yena", "sarvam", "idam", "tatam", "sva-karmaṇā", "tam", "abhyarcya", "siddhim", "vindati", "mānavaḥ"];
const DEVANAGARI = ["यतः", "प्रवृत्तिः", "भूतानाम्", "येन", "सर्वम्", "इदम्", "ततम्", "स्वकर्मणा", "तम्", "अभ्यर्च्य", "सिद्धिम्", "विन्दति", "मानवः"];

const LANGS: Lang[] = [
  {
    code: "te",
    label: "తెలుగు",
    verse: "యతః ప్రవృత్తిర్భూతానాం యేన సర్వమిదం తతమ్ ।\nస్వకర్మణా తమభ్యర్చ్య సిద్ధిం విన్దతి మానవః ॥",
    words: ["యతః", "ప్రవృత్తిః", "భూతానామ్", "యేన", "సర్వమ్", "ఇదమ్", "తతమ్", "స్వకర్మణా", "తమ్", "అభ్యర్చ్య", "సిద్ధిమ్", "విన్దతి", "మానవః"],
    meanings: ["ఎవరి నుండి", "ఉత్పత్తి", "ప్రాణుల యొక్క", "ఎవరిచే", "సమస్తము", "ఈ", "వ్యాపించి ఉన్నది", "తన కర్మ ద్వారా", "ఆయనను", "పూజించి", "సిద్ధిని", "పొందుతాడు", "మానవుడు"],
    meaning:
      "ఎవరి నుండి సమస్త ప్రాణులు ఉద్భవించాయో, ఎవరిచే ఈ సమస్త జగత్తు వ్యాపించి ఉందో, ఆ పరమాత్మను తన స్వధర్మ కర్మల ద్వారా పూజించి మానవుడు సిద్ధిని పొందుతాడు.",
    meaningLabel: "భావం",
  },
  {
    code: "ta",
    label: "தமிழ்",
    verse: "யத: ப்ரவ்ருத்திர்பூதானாம் யேன ஸர்வமிதம் ததம் ।\nஸ்வகர்மணா தமப்யர்ச்ய ஸித்திம் விந்ததி மானவ: ॥",
    words: ["யத:", "ப்ரவ்ருத்தி:", "பூதானாம்", "யேன", "ஸர்வம்", "இதம்", "ததம்", "ஸ்வகர்மணா", "தம்", "அப்யர்ச்ய", "ஸித்திம்", "விந்ததி", "மானவ:"],
    meanings: ["எவரிடமிருந்து", "தோற்றம்", "உயிர்களின்", "எவரால்", "அனைத்தும்", "இது", "வியாபித்துள்ளது", "தன் கடமையால்", "அவரை", "வழிபட்டு", "பரிபூரணத்தை", "அடைகிறான்", "மனிதன்"],
    meaning:
      "எவரிடமிருந்து எல்லா உயிர்களும் தோன்றினவோ, எவரால் இவை அனைத்தும் வியாபிக்கப்பட்டுள்ளனவோ, அந்த இறைவனைத் தன் கடமையைச் செய்வதன் மூலம் வழிபட்டு மனிதன் பரிபூரணத்தை அடைகிறான்.",
    meaningLabel: "பொருள்",
  },
  {
    code: "kn",
    label: "ಕನ್ನಡ",
    verse: "ಯತಃ ಪ್ರವೃತ್ತಿರ್ಭೂತಾನಾಂ ಯೇನ ಸರ್ವಮಿದಂ ತತಮ್ ।\nಸ್ವಕರ್ಮಣಾ ತಮಭ್ಯರ್ಚ್ಯ ಸಿದ್ಧಿಂ ವಿನ್ದತಿ ಮಾನವಃ ॥",
    words: ["ಯತಃ", "ಪ್ರವೃತ್ತಿಃ", "ಭೂತಾನಾಮ್", "ಯೇನ", "ಸರ್ವಮ್", "ಇದಮ್", "ತತಮ್", "ಸ್ವಕರ್ಮಣಾ", "ತಮ್", "ಅಭ್ಯರ್ಚ್ಯ", "ಸಿದ್ಧಿಮ್", "ವಿನ್ದತಿ", "ಮಾನವಃ"],
    meanings: ["ಯಾರಿಂದ", "ಉತ್ಪತ್ತಿ", "ಜೀವಿಗಳ", "ಯಾರಿಂದ", "ಎಲ್ಲವೂ", "ಇದು", "ವ್ಯಾಪಿಸಿದೆ", "ತನ್ನ ಕರ್ಮದಿಂದ", "ಅವನನ್ನು", "ಪೂಜಿಸಿ", "ಸಿದ್ಧಿಯನ್ನು", "ಪಡೆಯುತ್ತಾನೆ", "ಮನುಷ್ಯನು"],
    meaning:
      "ಯಾರಿಂದ ಸಮಸ್ತ ಜೀವಿಗಳು ಉದ್ಭವಿಸಿವೆಯೋ, ಯಾರಿಂದ ಈ ಜಗತ್ತೆಲ್ಲವೂ ವ್ಯಾಪಿಸಿದೆಯೋ, ಆ ಪರಮಾತ್ಮನನ್ನು ತನ್ನ ಸ್ವಕರ್ಮದ ಮೂಲಕ ಪೂಜಿಸಿ ಮನುಷ್ಯನು ಸಿದ್ಧಿಯನ್ನು ಪಡೆಯುತ್ತಾನೆ.",
    meaningLabel: "ಅರ್ಥ",
  },
  {
    code: "ml",
    label: "മലയാളം",
    verse: "യതഃ പ്രവൃത്തിർഭൂതാനാം യേന സർവമിദം തതം ।\nസ്വകർമണാ തമഭ്യർച്യ സിദ്ധിം വിന്ദതി മാനവഃ ॥",
    words: ["യതഃ", "പ്രവൃത്തിഃ", "ഭൂതാനാം", "യേന", "സർവം", "ഇദം", "തതം", "സ്വകർമണാ", "തം", "അഭ്യർച്യ", "സിദ്ധിം", "വിന്ദതി", "മാനവഃ"],
    meanings: ["ആരിൽ നിന്ന്", "ഉത്ഭവം", "ജീവികളുടെ", "ആരാൽ", "എല്ലാം", "ഇത്", "വ്യാപിച്ചിരിക്കുന്നു", "സ്വകർമ്മത്താൽ", "അവനെ", "ആരാധിച്ച്", "സിദ്ധിയെ", "നേടുന്നു", "മനുഷ്യൻ"],
    meaning:
      "ആരിൽ നിന്നാണോ സകല ജീവജാലങ്ങളും ഉത്ഭവിക്കുന്നത്, ആരാൽ ഈ ലോകമെല്ലാം വ്യാപിച്ചിരിക്കുന്നുവോ, ആ പരമാത്മാവിനെ സ്വന്തം കർമ്മത്താൽ ആരാധിച്ച് മനുഷ്യൻ സിദ്ധി നേടുന്നു.",
    meaningLabel: "അർത്ഥം",
  },
  {
    code: "hi",
    label: "हिन्दी",
    verse: "यतः प्रवृत्तिर्भूतानां येन सर्वमिदं ततम् ।\nस्वकर्मणा तमभ्यर्च्य सिद्धिं विन्दति मानवः ॥",
    words: DEVANAGARI,
    meanings: ["जिससे", "उत्पत्ति", "प्राणियों की", "जिससे", "सब", "यह", "व्याप्त है", "अपने कर्म से", "उसको", "पूजकर", "सिद्धि को", "प्राप्त करता है", "मनुष्य"],
    meaning:
      "जिससे सभी प्राणियों की उत्पत्ति हुई है और जिससे यह समस्त जगत व्याप्त है, उस परमेश्वर की अपने स्वाभाविक कर्मों द्वारा पूजा करके मनुष्य परम सिद्धि को प्राप्त होता है।",
    meaningLabel: "अर्थ",
  },
  {
    code: "en",
    label: "English",
    verse: "yataḥ pravṛttir bhūtānāṁ yena sarvam idaṁ tatam\nsva-karmaṇā tam abhyarcya siddhiṁ vindati mānavaḥ",
    words: ROMAN,
    meanings: ["from whom", "the origin", "of all beings", "by whom", "all", "this", "is pervaded", "through one's own duty", "Him", "by worshipping", "perfection", "attains", "a person"],
    meaning:
      "By worshipping, through the performance of one's own duty, the One from whom all beings arise and by whom all this is pervaded, a person attains perfection.",
    meaningLabel: "Meaning",
  },
];

const LINE_BREAK = 7; // the second line begins at sva-karmaṇā
const N = ROMAN.length;

// When each word begins in verse.mp3, in seconds (from the recording's word boundaries).
const TIMES = [0.12, 0.68, 1.64, 2.43, 2.89, 3.43, 3.89, 5.93, 7.02, 7.27, 8.09, 8.75, 9.45];
const VERSE_END = 10.3;
const VERSE_SRC = "/audio/gita/verse.mp3";
const meaningSrc = (code: string) => `/audio/gita/meaning-${code}.mp3`;
const wordAt = (t: number) => {
  let i = 0;
  while (i + 1 < N && TIMES[i + 1] <= t) i++;
  return i;
};

export function GitaVerse() {
  // -1: not started, 0..N-1: chanting that word, N: verse finished, meaning shown
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const [code, setCode] = useState("te");
  const [note, setNote] = useState("");
  const ref = useRef<HTMLElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const stepRef = useRef(step);
  const started = useRef(false);
  const lang = LANGS.find((l) => l.code === code) ?? LANGS[0];
  const done = step >= N;
  const inVerse = playing && !done;
  const readingMeaning = playing && done && sound;

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  const play = useCallback(() => {
    setStep((s) => (s < 0 || s >= N ? 0 : s));
    setPlaying(true);
  }, []);

  const audioFailed = useCallback(() => {
    setSound(false);
    setNote("The recitation could not play in this browser.");
  }, []);

  // Chant the verse. With sound, the recording drives the highlighted word;
  // without it, the same timing runs silently.
  useEffect(() => {
    if (!inVerse) return;
    const from = Math.max(stepRef.current, 0);
    let raf = 0;
    if (sound) {
      const a = (audio.current ??= new Audio());
      if (!a.src.endsWith(VERSE_SRC)) a.src = VERSE_SRC;
      if (a.ended || wordAt(a.currentTime) !== from) a.currentTime = TIMES[from];
      const tick = () => {
        if (a.ended) return setStep(N);
        setStep(wordAt(a.currentTime));
        raf = requestAnimationFrame(tick);
      };
      a.play()
        .then(() => (raf = requestAnimationFrame(tick)))
        .catch(audioFailed);
      return () => {
        cancelAnimationFrame(raf);
        a.pause();
      };
    }
    const t0 = performance.now() - TIMES[from] * 1000;
    const tick = () => {
      const t = (performance.now() - t0) / 1000;
      if (t < VERSE_END) {
        setStep(wordAt(t));
        raf = requestAnimationFrame(tick);
      } else {
        // Without sound there is nothing more to read once the verse ends.
        setStep(N);
        setPlaying(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inVerse, sound, audioFailed]);

  // Then read the meaning as one sentence in the chosen language.
  useEffect(() => {
    if (!readingMeaning) return;
    const a = (audio.current ??= new Audio());
    a.src = meaningSrc(lang.code);
    a.onended = () => setPlaying(false);
    a.play().catch(audioFailed);
    return () => {
      a.onended = null;
      a.pause();
    };
  }, [readingMeaning, lang.code, audioFailed]);

  // Begin reciting (silently) the first time the verse scrolls into view; browsers only allow
  // sound after the visitor presses a button. Not for reduced-motion users.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          play();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  const wordClass = (i: number) =>
    `rounded px-1 transition-colors duration-300 ${
      i === step ? "bg-[#fbf6ea] text-[#7a2a12]" : i < step || done ? "text-[#fbf6ea]" : "text-[#fbf6ea]/55"
    }`;

  return (
    <section ref={ref} aria-labelledby="gita-heading" className="geru relative overflow-hidden text-[#fbf6ea]">
      <KolamBorder className="absolute inset-x-0 bottom-1 h-6 w-full opacity-70" />
      <div className="container-page relative py-16 text-center sm:py-20">
        <p className="text-sm tracking-[0.2em] text-[#fbe3c4] uppercase">Bhagavad Gita · 18.46</p>
        <h2 id="gita-heading" className="sr-only">
          Bhagavad Gita, chapter 18, verse 46
        </h2>

        {/* Language selector */}
        <div role="radiogroup" aria-label="Language" className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              role="radio"
              aria-checked={l.code === code}
              lang={l.code}
              onClick={() => setCode(l.code)}
              className={`min-h-10 rounded-full border px-4 py-1.5 text-base transition-colors ${
                l.code === code ? "border-[#fbf6ea] bg-[#fbf6ea] text-[#7a2a12]" : "border-[#fbf6ea]/50 text-[#fbf6ea] hover:bg-white/10"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Full verse in the chosen script */}
        <p lang={lang.code === "en" ? "sa-Latn" : lang.code === "hi" ? "sa" : `sa-${lang.code}`} className={`mx-auto mt-8 max-w-4xl font-serif leading-[1.9] whitespace-pre-line ${lang.code === "ta" ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>
          {lang.verse}
        </p>

        {/* The verse as it is chanted: each word lights up as it is sung */}
        <div className="mx-auto mt-6 max-w-4xl" aria-hidden="true">
          {[lang.words.slice(0, LINE_BREAK), lang.words.slice(LINE_BREAK)].map((line, li) => (
            <p key={li} className={`mt-2 flex flex-wrap justify-center gap-x-2 gap-y-2 font-serif text-xl sm:text-2xl ${lang.code === "en" ? "italic" : ""}`}>
              {line.map((w, j) => {
                const i = li === 0 ? j : j + LINE_BREAK;
                return (
                  <span key={`${lang.code}-${i}`} className={wordClass(i)}>
                    {w}
                  </span>
                );
              })}
            </p>
          ))}
        </div>

        {/* Meaning, read as one sentence after the verse */}
        <div
          className={`mx-auto mt-8 flex min-h-[7.5rem] max-w-2xl items-center justify-center rounded border px-6 py-5 transition-all duration-500 ${
            readingMeaning ? "border-[#fbf6ea] bg-black/25 shadow-[0_0_40px_-10px_rgba(255,200,120,0.6)]" : "border-[#fbf6ea]/35 bg-black/15"
          }`}
        >
          <p lang={lang.code} className={`text-lg leading-8 transition-opacity duration-500 ${inVerse ? "opacity-60" : "opacity-100"}`}>
            <span className={`mb-1 block text-[#fbe3c4] ${lang.code === "en" ? "text-xs tracking-[0.2em] uppercase" : "text-sm"}`}>{lang.meaningLabel}</span>
            {lang.meaning}
          </p>
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {playing ? (
            <button type="button" onClick={() => setPlaying(false)} className="btn border border-[#fbf6ea]/60 text-[#fbf6ea] hover:bg-white/10">
              <Pause className="h-4 w-4" aria-hidden /> Pause
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setNote("");
                // After a silent run, chant the verse from its first word.
                if (!sound) setStep(0);
                setSound(true);
                play();
              }}
              className="btn bg-[#fbf6ea] text-[#7a2a12] hover:bg-white"
            >
              {done ? <RotateCcw className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              {done ? "Listen again" : sound && step > 0 ? "Resume" : "Listen to the verse"}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setNote("");
              setSound((v) => !v);
            }}
            aria-pressed={sound}
            aria-label={sound ? "Turn sound off" : "Turn sound on"}
            className="btn border border-[#fbf6ea]/60 text-[#fbf6ea] hover:bg-white/10"
          >
            {sound ? <Volume2 className="h-4 w-4" aria-hidden /> : <VolumeX className="h-4 w-4" aria-hidden />}
            {sound ? "Sound on" : "Sound off"}
          </button>
        </div>
        {note && <p className="mx-auto mt-3 max-w-xl text-sm text-[#fbe3c4]">{note}</p>}

        {/* Full word meanings, for reading at one's own pace and for screen readers */}
        <details className="mx-auto mt-6 max-w-2xl text-left">
          <summary className="cursor-pointer text-center text-sm text-[#fbe3c4] underline-offset-4 hover:underline">Word-by-word meaning</summary>
          <dl className="mt-4 grid grid-cols-[auto_auto_1fr] gap-x-4 gap-y-1.5 text-sm">
            {lang.words.map((w, i) => (
              <div key={`${lang.code}-${i}`} className="contents">
                <dt className="font-serif text-base">{w}</dt>
                <dd className="italic">{ROMAN[i]}</dd>
                <dd>{lang.meanings[i]}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-6 text-[#fbe3c4]">{lang.meaning}</p>
        </details>
      </div>
    </section>
  );
}
