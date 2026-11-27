// Vintage sikku kolam (chikku muggu): one woven white line that crosses
// diagonally between rice-flour dots and loops into teardrops around the edge
// dots, as drawn on a red-oxide (geru) floor or wall. Decorative only.
//
// It is drawn as a mirror curve. Every dot has four ports (N, E, S, W). A port
// shared with a neighbouring dot is a crossing point where two diagonal strands
// pass straight through; a port with no neighbour is where the strand turns
// smoothly around the outside of the dot, forming the loop.

type Dot = [number, number];

const PORTS: Dot[] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
]; // N, E, S, W

function kolamPath(dots: Dot[], s: number) {
  const SHARED = 0.5; // crossing points sit midway between dots
  const LOOP = 0.6; // loops swing a little wider than the crossings
  const key = (x: number, y: number) => `${x},${y}`;
  const set = new Set(dots.map(([x, y]) => key(x, y)));
  const f = (x: number, y: number) => `${(x * s).toFixed(2)} ${(y * s).toFixed(2)}`;
  let d = "";
  for (const [x, y] of dots) {
    const shared = PORTS.map(([dx, dy]) => set.has(key(x + dx, y + dy)));
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const [ax, ay] = PORTS[i];
      const [bx, by] = PORTS[j];
      const ra = shared[i] ? SHARED : LOOP;
      const rb = shared[j] ? SHARED : LOOP;
      const A = [x + ax * ra, y + ay * ra];
      const B = [x + bx * rb, y + by * rb];
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const diag = [(B[0] - A[0]) / len, (B[1] - A[1]) / len];
      // Straight through a crossing; tangent to the dot around a loop.
      const tA = shared[i] ? diag : [bx, by];
      const tB = shared[j] ? diag : [-ax, -ay];
      const kA = shared[i] ? 0.3 : 0.36;
      const kB = shared[j] ? 0.3 : 0.36;
      d += `M${f(A[0], A[1])}C${f(A[0] + tA[0] * kA, A[1] + tA[1] * kA)} ${f(B[0] - tB[0] * kB, B[1] - tB[1] * kB)} ${f(B[0], B[1])}`;
    }
  }
  return d;
}

// A diamond of dots of the given radius, with a teardrop "leaf" at each tip.
function diamond(radius: number, leaves: boolean): Dot[] {
  const dots: Dot[] = [];
  for (let x = -radius - 1; x <= radius + 1; x++)
    for (let y = -radius - 1; y <= radius + 1; y++) {
      const m = Math.abs(x) + Math.abs(y);
      if (m <= radius || (leaves && m === radius + 1 && (x === 0 || y === 0))) dots.push([x, y]);
    }
  return dots;
}

export function Rangoli({
  r = 2,
  leaves = true,
  className = "",
  ink = "#fbf6ea",
}: {
  r?: number; // size of the dot diamond
  leaves?: boolean; // teardrop loops at the four tips
  className?: string;
  ink?: string; // white rice flour by default
}) {
  const s = 30;
  const dots = diamond(r, leaves);
  const extent = (r + (leaves ? 1 : 0) + 0.85) * s;
  return (
    <svg viewBox={`${-extent} ${-extent} ${extent * 2} ${extent * 2}`} className={className} aria-hidden="true" focusable="false">
      <path d={kolamPath(dots, s)} fill="none" stroke={ink} strokeWidth={s * 0.16} strokeLinecap="round" strokeLinejoin="round" />
      {dots.map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x * s} cy={y * s} r={s * 0.12} fill={ink} />
      ))}
    </svg>
  );
}

// The kolam drawn on a disc of red-oxide (geru) plaster, for light sections.
export function RangoliMedallion({ className = "", r = 2 }: { className?: string; r?: number }) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <div className="geru absolute inset-0 rounded-full shadow-[inset_0_0_0_3px_rgba(251,246,234,0.25),inset_0_0_28px_rgba(60,20,5,0.45),0_8px_20px_-10px_rgba(60,20,5,0.6)]" />
      <Rangoli r={r} className="absolute inset-[7%] h-[86%] w-[86%]" />
    </div>
  );
}

// A woven border: a single row of dots, each wrapped by the crossing line.
// Drawn long and anchored left, so the strip fills its full height (loops
// intact) and any extra length is simply cut off on the right.
export function KolamBorder({ className = "", count = 160, ink = "#fbf6ea" }: { className?: string; count?: number; ink?: string }) {
  const s = 22;
  const dots: Dot[] = Array.from({ length: count }, (_, k) => [k, 0]);
  const h = s * 0.85;
  return (
    <svg
      viewBox={`${-s * 0.8} ${-h} ${(count - 1) * s + s * 1.6} ${h * 2}`}
      preserveAspectRatio="xMinYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={kolamPath(dots, s)} fill="none" stroke={ink} strokeOpacity={0.75} strokeWidth={s * 0.1} strokeLinecap="round" />
      {dots.map(([x]) => (
        <circle key={x} cx={x * s} cy={0} r={s * 0.09} fill={ink} />
      ))}
    </svg>
  );
}
