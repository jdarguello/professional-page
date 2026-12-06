/* Generative artwork: a deterministic pattern drawn from a seed string.
   It fills the space where an image would go (project cards, talks without a
   photo, the portrait card) so a profile looks finished before any asset is
   supplied. Same seed, same drawing — on the server, in tests and in the
   browser. Colour comes from `currentColor`. */

function hash(text) {
  let h = 2166136261;
  for (const char of String(text)) {
    h ^= char.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 320;
const H = 180;
const n = (value) => Math.round(value * 100) / 100;

function orbits(r) {
  const cx = 190 + r() * 90;
  const cy = 40 + r() * 100;
  const rings = Array.from({ length: 7 }, (_, i) => {
    const radius = 22 + i * 26;
    const circumference = 2 * Math.PI * radius;
    const visible = 0.35 + r() * 0.6;
    return (
      <circle
        key={i}
        cx={n(cx)}
        cy={n(cy)}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={i % 3 === 0 ? 2 : 1}
        strokeOpacity={n(0.75 - i * 0.08)}
        strokeDasharray={`${n(circumference * visible)} ${n(circumference)}`}
        transform={`rotate(${Math.round(r() * 360)} ${n(cx)} ${n(cy)})`}
      />
    );
  });
  const dots = Array.from({ length: 4 }, (_, i) => {
    const radius = 22 + Math.floor(r() * 6) * 26;
    const angle = r() * Math.PI * 2;
    return (
      <circle
        key={`d${i}`}
        cx={n(cx + Math.cos(angle) * radius)}
        cy={n(cy + Math.sin(angle) * radius)}
        r={i === 0 ? 5 : 3}
        fill="currentColor"
      />
    );
  });
  return [...rings, ...dots];
}

function grid(r) {
  const cell = 20;
  const shapes = [];
  for (let y = 0; y < H / cell; y += 1) {
    for (let x = 0; x < W / cell; x += 1) {
      const roll = r();
      const px = x * cell;
      const py = y * cell;
      if (roll < 0.1) {
        shapes.push(<rect key={`${x}-${y}`} x={px + 3} y={py + 3} width={cell - 6} height={cell - 6} rx="3" fill="currentColor" fillOpacity={n(0.35 + r() * 0.55)} />);
      } else if (roll < 0.17) {
        shapes.push(<path key={`${x}-${y}`} d={`M${px} ${py + cell}A${cell} ${cell} 0 0 1 ${px + cell} ${py}V${py + cell}Z`} fill="currentColor" fillOpacity="0.5" />);
      } else {
        shapes.push(<circle key={`${x}-${y}`} cx={px + cell / 2} cy={py + cell / 2} r="1.4" fill="currentColor" fillOpacity="0.45" />);
      }
    }
  }
  return shapes;
}

function bars(r) {
  const count = 26;
  const step = W / count;
  const phase = r() * Math.PI * 2;
  const speed = 0.25 + r() * 0.35;
  return Array.from({ length: count }, (_, i) => {
    const wave = (Math.sin(phase + i * speed) + Math.sin(phase * 1.7 + i * speed * 2.3) * 0.5 + 1.5) / 3;
    const height = 18 + wave * 130 * (0.6 + r() * 0.4);
    return (
      <rect
        key={i}
        x={n(i * step + step * 0.22)}
        y={n(H - height)}
        width={n(step * 0.56)}
        height={n(height)}
        rx="2"
        fill="currentColor"
        fillOpacity={n(0.25 + wave * 0.6)}
      />
    );
  });
}

function waves(r) {
  return Array.from({ length: 8 }, (_, i) => {
    const base = 18 + i * 21;
    const amplitude = 8 + r() * 22;
    const phase = r() * Math.PI * 2;
    const frequency = 0.012 + r() * 0.014;
    let d = "";
    for (let x = -10; x <= W + 10; x += 10) {
      d += `${x === -10 ? "M" : "L"}${x} ${n(base + Math.sin(phase + x * frequency) * amplitude)}`;
    }
    return (
      <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={i % 4 === 1 ? 2.5 : 1.25} strokeOpacity={n(0.3 + r() * 0.55)} />
    );
  });
}

const KINDS = [orbits, grid, bars, waves];

export default function Motif({ seed, className }) {
  const r = random(hash(seed));
  const draw = KINDS[Math.floor(r() * KINDS.length)];
  return (
    <svg
      className={["motif", className].filter(Boolean).join(" ")}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {draw(r)}
    </svg>
  );
}
