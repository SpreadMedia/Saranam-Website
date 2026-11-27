// Placeholder brand mark (a lamp flame above the sacred steps) until the
// approved SARANAM logo is supplied.
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="logo-flame-glow">
          <stop offset="0%" stopColor="#ffd88a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffd88a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="var(--logo-disc, var(--maroon))" />
      <circle cx="24" cy="24" r="20" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2 3" />
      {/* The lamp flame flickers (see .logo-flame in globals.css) */}
      <circle className="logo-glow" cx="24" cy="19" r="11" fill="url(#logo-flame-glow)" />
      <path className="logo-flame" d="M24 9c4 5 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 2-7 6-12Z" fill="var(--gold-soft)" />
      <path className="logo-flame-core" d="M24 15c2 2.6 3 4.4 3 6.2a3 3 0 0 1-6 0c0-1.8 1-3.6 3-6.2Z" fill="var(--saffron)" />
      <path d="M13 37h22M16 33.5h16M19 30h10" stroke="var(--gold)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-serif text-xl font-semibold tracking-[0.14em] ${light ? "text-ivory" : "text-maroon-deep"}`}>
        SARANAM
      </span>
    </span>
  );
}
