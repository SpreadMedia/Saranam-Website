// Marigold and rose petals drifting down through the hero, like a pushpa
// vrishti. Pure CSS animation; hidden for visitors who prefer reduced motion.

const PETALS = [
  { left: 6, delay: 0, dur: 14, size: 14, hue: "#f6a21a", drift: 40 },
  { left: 14, delay: 6, dur: 17, size: 11, hue: "#e8661c", drift: -30 },
  { left: 23, delay: 2.5, dur: 15, size: 16, hue: "#ffc23d", drift: 55 },
  { left: 34, delay: 9, dur: 19, size: 12, hue: "#c9302c", drift: -45 },
  { left: 45, delay: 4, dur: 16, size: 13, hue: "#f6a21a", drift: 35 },
  { left: 57, delay: 11, dur: 18, size: 15, hue: "#ffc23d", drift: -25 },
  { left: 66, delay: 1, dur: 15, size: 10, hue: "#e8661c", drift: 50 },
  { left: 75, delay: 7.5, dur: 20, size: 14, hue: "#c9302c", drift: -40 },
  { left: 84, delay: 3.5, dur: 16, size: 12, hue: "#f6a21a", drift: 30 },
  { left: 93, delay: 12, dur: 18, size: 15, hue: "#ffc23d", drift: -50 },
];

export function Petals({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`petals pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.35,
              background: `radial-gradient(ellipse at 30% 30%, #fff3c9 0%, ${p.hue} 55%, ${p.hue} 100%)`,
              animationDelay: `${p.delay}s, ${p.delay}s`,
              animationDuration: `${p.dur}s, ${p.dur / 4}s`,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
