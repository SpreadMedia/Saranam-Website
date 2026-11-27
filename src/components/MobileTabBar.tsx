"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Flame, House, Landmark } from "lucide-react";
import { OPEN_JAPA_EVENT } from "./JapaPlayer";

// App-style tab bar for phones: the four most visited sections and the japa mala.
const tabs = [
  { href: "/", label: "Home", icon: House, match: (p: string) => p === "/" },
  { href: "/traditions", label: "Deeksha", icon: Flame, match: (p: string) => p.startsWith("/traditions") || p.startsWith("/deeksha") },
  { href: "/devotional-knowledge", label: "Knowledge", icon: BookOpen, match: (p: string) => p.startsWith("/devotional-knowledge") },
  { href: "/temples", label: "Temples", icon: Landmark, match: (p: string) => p.startsWith("/temples") },
];

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="Quick" className="tab-bar fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {tabs.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${active ? "text-maroon" : "text-ink-soft"}`}
              >
                <span className={`grid h-8 w-12 place-items-center rounded-full transition-colors ${active ? "bg-gold-soft/70" : ""}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_JAPA_EVENT))}
            className="flex min-h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium text-ink-soft"
          >
            <span className="grid h-8 w-12 place-items-center rounded-full">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                {Array.from({ length: 12 }, (_, i) => {
                  const a = (i / 12) * Math.PI * 2;
                  return <circle key={i} cx={12 + 7.5 * Math.cos(a)} cy={12 + 7.5 * Math.sin(a)} r="1.5" fill="currentColor" />;
                })}
                <circle cx="12" cy="3" r="2.3" fill="var(--saffron)" />
              </svg>
            </span>
            Japa
          </button>
        </li>
      </ul>
    </nav>
  );
}
