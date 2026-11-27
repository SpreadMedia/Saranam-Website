"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Feather, MonitorSmartphone, Moon, Sun } from "lucide-react";

// Chooses how the site looks: follow the device's light/dark setting (Temple
// Dawn by day, Aarti Night in dark mode), or pick one view. Switching plays a
// circular reveal from the button using the View Transitions API.

type Pref = "auto" | "modern" | "aarti" | "vintage";
type Theme = Exclude<Pref, "auto">;
const KEY = "saranam-view";
const EVENT = "saranam-view";
const DARK = "(prefers-color-scheme: dark)";

const OPTIONS: { pref: Pref; name: string; note: string; icon: typeof Sun }[] = [
  { pref: "auto", name: "Automatic", note: "Follow my device's light or dark mode", icon: MonitorSmartphone },
  { pref: "modern", name: "Temple Dawn", note: "Light", icon: Sun },
  { pref: "aarti", name: "Aarti Night", note: "Dark", icon: Moon },
  { pref: "vintage", name: "Vintage", note: "Parchment", icon: Feather },
];

function readPref(): Pref {
  try {
    const p = localStorage.getItem(KEY);
    if (p === "modern" || p === "aarti" || p === "vintage") return p;
  } catch {
    // storage unavailable
  }
  return "auto";
}
const resolve = (p: Pref): Theme => (p !== "auto" ? p : window.matchMedia(DARK).matches ? "aarti" : "modern");

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function applyTheme(theme: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  const set = () => {
    root.dataset.theme = theme;
    window.dispatchEvent(new Event(EVENT));
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduce || !document.startViewTransition) {
    set();
    return;
  }
  // The new view grows out of the button as a circle of light.
  root.classList.add("theme-switching");
  const t = document.startViewTransition(set);
  t.ready
    .then(() => {
      const r = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
      root.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${r}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 800, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  t.finished.finally(() => root.classList.remove("theme-switching"));
}

export function ThemeMenu() {
  const pref = useSyncExternalStore(subscribe, readPref, () => "auto" as Pref);
  const theme = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset.theme as Theme) ?? "modern",
    () => "modern" as Theme,
  );
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // In automatic mode, follow the device when it switches between light and dark.
  useEffect(() => {
    if (pref !== "auto") return;
    const mq = window.matchMedia(DARK);
    const onChange = () => {
      const b = buttonRef.current?.getBoundingClientRect();
      applyTheme(resolve("auto"), b && { x: b.left + b.width / 2, y: b.top + b.height / 2 });
      window.dispatchEvent(new Event(EVENT));
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node) && !buttonRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (p: Pref) => {
    try {
      if (p === "auto") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, p);
    } catch {
      // storage unavailable; the view still changes for this visit
    }
    const b = buttonRef.current?.getBoundingClientRect();
    applyTheme(resolve(p), b && { x: b.left + b.width / 2, y: b.top + b.height / 2 });
    window.dispatchEvent(new Event(EVENT));
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onMenuKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [...(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])];
    const i = items.indexOf(document.activeElement as HTMLElement);
    items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
  };

  const Icon = theme === "aarti" ? Moon : theme === "vintage" ? Feather : Sun;

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Choose the site's look"
        title="Light, dark or vintage"
        className="theme-button grid h-11 w-11 place-items-center rounded-full text-ink-soft hover:bg-sand hover:text-maroon"
      >
        <Icon key={theme} className="theme-icon h-5 w-5" aria-hidden />
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Site look"
          onKeyDown={onMenuKey}
          className="theme-menu absolute top-full right-0 z-50 mt-2 w-72 rounded-2xl border border-line bg-white p-1.5 shadow-2xl"
        >
          {OPTIONS.map(({ pref: p, name, note, icon: OptIcon }) => (
            <button
              key={p}
              type="button"
              role="menuitemradio"
              aria-checked={pref === p}
              onClick={() => choose(p)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-sand focus-visible:bg-sand"
            >
              <span className={`swatch-${p} grid h-9 w-9 shrink-0 place-items-center rounded-full`}>
                <OptIcon className="h-4 w-4" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">{name}</span>
                <span className="block text-xs text-ink-soft">{note}</span>
              </span>
              {pref === p && <Check className="h-4 w-4 shrink-0 text-saffron" aria-hidden />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
