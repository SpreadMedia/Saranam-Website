"use client";

import { useEffect, useSyncExternalStore } from "react";

const steps = [0.9, 1, 1.15, 1.3, 1.5];
const DEFAULT = 1;
const KEY = "saranam-reading-scale";
const EVENT = "saranam-reading-scale";

function read() {
  try {
    const i = steps.indexOf(Number(localStorage.getItem(KEY)));
    return i >= 0 ? i : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function write(i: number) {
  try {
    localStorage.setItem(KEY, String(steps[i]));
  } catch {
    // storage unavailable; the size still changes for this page view
  }
  document.documentElement.style.setProperty("--reading-scale", String(steps[i]));
  window.dispatchEvent(new Event(EVENT));
}

// Font-size control for devotional texts (spec §9.5). The choice is remembered per browser.
export function ReadingControls() {
  const index = useSyncExternalStore(subscribe, read, () => DEFAULT);

  useEffect(() => {
    document.documentElement.style.setProperty("--reading-scale", String(steps[index]));
  }, [index]);

  const btn =
    "grid h-10 w-10 place-items-center rounded-full border border-line bg-white font-serif text-maroon disabled:opacity-40 hover:border-maroon";
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Text size">
      <span className="text-sm text-ink-soft">Text size</span>
      <button type="button" className={btn} onClick={() => write(index - 1)} disabled={index === 0} aria-label="Smaller text">
        A−
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => write(index + 1)}
        disabled={index === steps.length - 1}
        aria-label="Larger text"
      >
        A+
      </button>
    </div>
  );
}
