// Piezas vectoriales compartidas del tema: ramas de pino, esferas y nieve sobre las ramas.
// Todo se genera con un azar con semilla, asi el dibujo es identico en cada carga (sin saltos de layout).

export const PALETTE = {
  red: "#E53935",
  coral: "#FF6065",
  gold: "#CBA65A",
  pine: "#174C35",
  snow: "#F5F5F5",
  warm: "#FFD89B",
};

const NEEDLE_COLORS = ["#174C35", "#1d5c40", "#123d2b", "#22704d", "#0f3324"];

export const seeded = (seed) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

// Punto y angulo sobre una curva cuadratica [x0,y0, cx,cy, x1,y1].
const onCurve = ([x0, y0, cx, cy, x1, y1], t) => {
  const u = 1 - t;
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * y0 + 2 * u * t * cy + t * t * y1,
    angle: Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx)),
  };
};

// Una rama: tallo + agujas a ambos lados que se acortan hacia la punta.
export const PineBranch = ({ curve, length = 18, density = 46, seed = 1, snow = false, width = 1.7 }) => {
  const rand = seeded(seed);
  const needles = [];
  for (let i = 0; i < density; i += 1) {
    const t = i / (density - 1);
    const p = onCurve(curve, t);
    const len = length * (1 - t * 0.55) * (0.8 + rand() * 0.35);
    for (const side of [-1, 1]) {
      const a = p.angle + side * (0.75 + rand() * 0.35);
      needles.push({
        x1: p.x,
        y1: p.y,
        x2: p.x + Math.cos(a) * len,
        y2: p.y + Math.sin(a) * len,
        c: NEEDLE_COLORS[Math.floor(rand() * NEEDLE_COLORS.length)],
      });
    }
  }
  const [x0, y0, cx, cy, x1, y1] = curve;
  const snowCount = Math.max(2, Math.round(density / 10));
  const snowBits = snow
    ? Array.from({ length: snowCount }, (_, i) => {
        const p = onCurve(curve, 0.1 + (i / snowCount) * 0.75 + rand() * 0.05);
        const size = 1.4 + rand() * 2.2;
        return { x: p.x + (rand() - 0.5) * 8, y: p.y - 2 - rand() * 3, r: size, o: 0.55 + rand() * 0.35 };
      })
    : [];

  return (
    <g>
      <path d={`M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`} stroke="#3b2a1c" strokeWidth={width + 1.2} fill="none" strokeLinecap="round" />
      <g strokeLinecap="round" strokeWidth={width}>
        {needles.map((n, i) => (
          <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke={n.c} />
        ))}
      </g>
      {snowBits.map((s, i) => (
        <g key={i} fill={PALETTE.snow} opacity={s.o}>
          <circle cx={s.x} cy={s.y} r={s.r} />
          <circle cx={s.x + s.r * 1.1} cy={s.y + s.r * 0.3} r={s.r * 0.7} />
          <circle cx={s.x - s.r * 1.0} cy={s.y + s.r * 0.35} r={s.r * 0.6} />
        </g>
      ))}
    </g>
  );
};

// Gradientes de las esferas; se declaran una vez por <svg> (los ids llevan el prefijo del svg).
export const OrnamentDefs = ({ id }) => (
  <defs>
    <radialGradient id={`${id}-red`} cx="35%" cy="30%" r="75%">
      <stop offset="0" stopColor="#ff9a90" />
      <stop offset="0.35" stopColor="#E53935" />
      <stop offset="1" stopColor="#5c0d0f" />
    </radialGradient>
    <radialGradient id={`${id}-gold`} cx="35%" cy="30%" r="75%">
      <stop offset="0" stopColor="#fff0c9" />
      <stop offset="0.4" stopColor="#CBA65A" />
      <stop offset="1" stopColor="#5a4317" />
    </radialGradient>
    <linearGradient id={`${id}-cap`} x1="0" x2="1">
      <stop offset="0" stopColor="#8a6a2a" />
      <stop offset="0.5" stopColor="#f0d79a" />
      <stop offset="1" stopColor="#8a6a2a" />
    </linearGradient>
  </defs>
);

// Esfera; con string > 0 cuelga de un hilo (y puede balancearse con la clase xmas-sway).
export const Ornament = ({ id, x, y, r = 10, tone = "red", string = 0, sway = false, delay = 0 }) => (
  <g
    className={sway ? "xmas-sway" : undefined}
    style={sway ? { transformOrigin: `${x}px ${y - string - r}px`, animationDelay: `${delay}s` } : undefined}
  >
    {string > 0 && <line x1={x} y1={y - r - string} x2={x} y2={y - r} stroke="#CBA65A" strokeWidth="0.8" opacity="0.8" />}
    <rect x={x - r * 0.28} y={y - r - r * 0.32} width={r * 0.56} height={r * 0.38} rx="1" fill={`url(#${id}-cap)`} />
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-${tone})`} />
    <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity="0.55" transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
  </g>
);
