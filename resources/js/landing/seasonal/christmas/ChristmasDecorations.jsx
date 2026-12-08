import { Snowflake } from "lucide-react";
import { Ornament, OrnamentDefs, PineBranch } from "./pine";
import { CHRISTMAS_COPY } from "../config";

// Ramas de pino con esferas que asoman por una esquina superior de la pagina.
const PineCorner = ({ side }) => {
  const id = `xmas-corner-${side}`;
  return (
    <svg
      viewBox="0 0 300 230"
      aria-hidden="true"
      className={`xmas-corner pointer-events-none absolute top-0 z-0 w-[150px] sm:w-[220px] lg:w-[300px] ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <OrnamentDefs id={id} />
      <PineBranch curve={[-20, -10, 80, 30, 250, 22]} length={22} density={60} seed={3} snow />
      <PineBranch curve={[-20, 10, 40, 90, 150, 150]} length={20} density={48} seed={7} snow />
      <PineBranch curve={[-10, 40, 10, 140, 40, 220]} length={18} density={40} seed={11} />
      <PineBranch curve={[30, 0, 110, 70, 200, 95]} length={16} density={40} seed={19} snow />
      <Ornament id={id} x={118} y={92} r={13} tone="red" string={34} sway delay={0} />
      <Ornament id={id} x={196} y={64} r={9} tone="gold" string={28} sway delay={1.1} />
      <Ornament id={id} x={62} y={168} r={11} tone="gold" string={20} sway delay={0.6} />
      <Ornament id={id} x={150} y={160} r={8} tone="red" string={14} sway delay={1.7} />
    </svg>
  );
};

export const PineCorners = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[240px] overflow-hidden">
    <PineCorner side="left" />
    <PineCorner side="right" />
  </div>
);

// Base del celular en Descargas: rama, regalos pequenos y esferas sobre una capa de nieve.
export const PhoneBaseDecor = () => {
  const id = "xmas-phone";
  return (
    <svg
      viewBox="0 0 420 110"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-10 left-1/2 z-10 w-[118%] max-w-[420px] -translate-x-1/2"
    >
      <OrnamentDefs id={id} />
      <defs>
        <radialGradient id={`${id}-snow`} cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#F5F5F5" stopOpacity="0.95" />
          <stop offset="0.7" stopColor="#d6dae1" stopOpacity="0.5" />
          <stop offset="1" stopColor="#d6dae1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="210" cy="80" rx="200" ry="26" fill={`url(#${id}-snow)`} />
      <PineBranch curve={[20, 78, 90, 52, 170, 72]} length={14} density={34} seed={23} snow />
      <PineBranch curve={[400, 78, 330, 54, 250, 72]} length={14} density={34} seed={29} snow />
      <Gift x={58} y={52} w={34} h={26} body="#b3171b" ribbon="#CBA65A" />
      <Gift x={322} y={46} w={40} h={32} body="#a8832f" ribbon="#E53935" />
      <Ornament id={id} x={118} y={76} r={8} tone="gold" />
      <Ornament id={id} x={300} y={78} r={7} tone="red" />
    </svg>
  );
};

// Regalo vectorial sencillo (frente + tapa + lazo). Se usa en Descargas y en la composicion del hero.
export const Gift = ({ x, y, w, h, body, ribbon, lid = 0.24 }) => {
  const lidH = h * lid;
  const r = Math.max(2.5, w * 0.08);
  return (
    <g>
      <ellipse cx={x + w / 2} cy={y + h + 1} rx={w * 0.62} ry={h * 0.09} fill="#000" opacity="0.45" />
      <rect x={x} y={y + lidH * 0.6} width={w} height={h - lidH * 0.6} rx="1.5" fill={body} />
      <rect x={x} y={y + lidH * 0.6} width={w} height={h - lidH * 0.6} rx="1.5" fill="url(#xmas-gift-shade)" />
      <rect x={x - w * 0.05} y={y} width={w * 1.1} height={lidH} rx="1.5" fill={body} />
      <rect x={x - w * 0.05} y={y} width={w * 1.1} height={lidH} rx="1.5" fill="#fff" opacity="0.12" />
      <rect x={x + w / 2 - w * 0.07} y={y} width={w * 0.14} height={h} fill={ribbon} />
      <path
        d={`M${x + w / 2} ${y} c ${-w * 0.08} ${-h * 0.32}, ${-w * 0.42} ${-h * 0.34}, ${-w * 0.34} ${-h * 0.06} c ${w * 0.05} ${h * 0.12}, ${w * 0.24} ${h * 0.08}, ${w * 0.34} ${h * 0.06} z`}
        fill={ribbon}
      />
      <path
        d={`M${x + w / 2} ${y} c ${w * 0.08} ${-h * 0.32}, ${w * 0.42} ${-h * 0.34}, ${w * 0.34} ${-h * 0.06} c ${-w * 0.05} ${h * 0.12}, ${-w * 0.24} ${h * 0.08}, ${-w * 0.34} ${h * 0.06} z`}
        fill={ribbon}
      />
      <circle cx={x + w / 2} cy={y} r={Math.max(1.6, w * 0.05)} fill={ribbon} />
      <rect x={x} y={y + lidH * 0.6} width={w} height={r * 0.6} fill="#000" opacity="0.18" />
    </g>
  );
};

// Sombreado compartido de los regalos (declarar una vez en la pagina).
export const GiftDefs = () => (
  <svg width="0" height="0" aria-hidden="true" className="absolute">
    <defs>
      <linearGradient id="xmas-gift-shade" x1="0" x2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="0.6" stopColor="#000" stopOpacity="0.08" />
        <stop offset="1" stopColor="#000" stopOpacity="0.38" />
      </linearGradient>
    </defs>
  </svg>
);

// Esfera colgante para la esquina de una tarjeta (planes).
export const CardOrnament = ({ tone = "gold", className = "" }) => {
  const id = `xmas-card-${tone}`;
  return (
    <svg viewBox="0 0 70 90" aria-hidden="true" className={`pointer-events-none absolute w-[52px] ${className}`}>
      <OrnamentDefs id={id} />
      <PineBranch curve={[0, 6, 30, 2, 70, 10]} length={9} density={22} seed={41} snow />
      <Ornament id={id} x={36} y={58} r={12} tone={tone} string={34} sway />
    </svg>
  );
};

// Separador discreto con copo de nieve (titulos de seccion y footer).
export const SnowDivider = ({ className = "" }) => (
  <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#CBA65A]/60" />
    <Snowflake className="h-3.5 w-3.5 text-[#CBA65A]" strokeWidth={1.75} />
    <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#CBA65A]/60" />
  </div>
);

export const FooterGreeting = () => (
  <div className="mb-5 space-y-2 text-center">
    <SnowDivider />
    <p className="text-sm font-medium text-zinc-300">
      {CHRISTMAS_COPY.footerMessage}
    </p>
  </div>
);
