import { CHRISTMAS_ASSETS } from "../config";
import { Gift } from "./ChristmasDecorations";
import { Ornament, OrnamentDefs, PineBranch } from "./pine";

// Escena de la columna derecha del hero. Todo usa el mismo sistema de coordenadas (600 x 480) en porcentajes,
// asi escala igual de 320px a 1920px sin saltos de layout. La pantalla muestra la interfaz real de la app.
const ID = "xmas-hero";

const Tv = () => (
  <div className="absolute left-[9%] top-[3%] w-[82%]">
    <div className="xmas-snowcap relative rounded-[12px] border border-white/10 bg-[#050507] p-[1.2%] shadow-[0_30px_80px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,96,101,0.08)]">
      <div className="relative aspect-video overflow-hidden rounded-[6px] bg-[#0b0b10]">
        <img
          src={CHRISTMAS_ASSETS.tvScreen}
          alt="Interfaz de Fastnet Player en un Smart TV"
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Luz calida de la sala sobre la pantalla y reflejo del vidrio */}
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10)_0%,transparent_32%),radial-gradient(ellipse_at_85%_100%,rgba(255,216,155,0.16),transparent_55%)]" />
        <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.55)]" />
      </div>
      <span className="absolute bottom-[0.35%] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-coral shadow-[0_0_6px_#FF6065]" />
    </div>
  </div>
);

const Lantern = ({ cx, by }) => (
  <g>
    <circle className="xmas-flicker" cx={cx} cy={by - 44} r="78" fill={`url(#${ID}-halo)`} />
    <ellipse cx={cx} cy={by + 2} rx="34" ry="6" fill="#000" opacity="0.5" />
    {/* base */}
    <rect x={cx - 26} y={by - 12} width="52" height="12" rx="2" fill="#18181b" />
    <rect x={cx - 26} y={by - 12} width="52" height="1.6" fill="#CBA65A" opacity="0.8" />
    {/* vidrio y vela */}
    <rect x={cx - 21} y={by - 78} width="42" height="66" fill={`url(#${ID}-glass)`} />
    <rect x={cx - 7} y={by - 40} width="14" height="28" rx="2" fill="#efe2c8" />
    <path
      className="xmas-flame"
      style={{ transformOrigin: `${cx}px ${by - 40}px` }}
      d={`M${cx} ${by - 62} C ${cx + 6} ${by - 52}, ${cx + 6} ${by - 44}, ${cx} ${by - 41} C ${cx - 6} ${by - 44}, ${cx - 6} ${by - 52}, ${cx} ${by - 62} Z`}
      fill={`url(#${ID}-flame)`}
    />
    {/* marco */}
    <g fill="#222226">
      <rect x={cx - 23} y={by - 80} width="4" height="70" />
      <rect x={cx + 19} y={by - 80} width="4" height="70" />
      <rect x={cx - 1} y={by - 80} width="2" height="70" opacity="0.6" />
    </g>
    <rect x={cx - 22} y={by - 80} width="1" height="68" fill="#CBA65A" opacity="0.55" />
    <rect x={cx + 20} y={by - 80} width="1" height="68" fill="#CBA65A" opacity="0.55" />
    {/* techo, aro y nieve */}
    <path d={`M${cx - 28} ${by - 78} L${cx + 28} ${by - 78} L${cx + 15} ${by - 94} L${cx - 15} ${by - 94} Z`} fill="#1b1b1f" />
    <path d={`M${cx - 28} ${by - 78} L${cx + 28} ${by - 78}`} stroke="#CBA65A" strokeWidth="1.4" />
    <ellipse cx={cx} cy={by - 94} rx="17" ry="3.2" fill="#F5F5F5" opacity="0.92" />
    <circle cx={cx} cy={by - 103} r="7" fill="none" stroke="#2a2a2e" strokeWidth="3" />
    <circle cx={cx} cy={by - 103} r="7" fill="none" stroke="#CBA65A" strokeWidth="0.8" opacity="0.7" />
  </g>
);

// Papa Noel de espaldas en su sillon, mirando la tele con palomitas (version vectorial).
const SantaArmchair = () => (
  <g>
    <ellipse cx="112" cy="462" rx="100" ry="12" fill="#000" opacity="0.55" />
    {/* Papa Noel: hombros, pelo y gorro (detras del respaldo) */}
    <path d="M56 304 C 58 278, 84 266, 112 266 C 140 266, 166 278, 168 304 Z" fill={`url(#${ID}-coat)`} />
    <path d="M58 300 C 60 280, 84 268, 112 268 C 140 268, 164 280, 166 300" stroke="#ff9a8f" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
    <path d="M74 282 C 90 274, 134 274, 150 282" stroke="#d9dce1" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.55" />
    {/* nuca: pelo blanco en sombra, con el borde iluminado por la tele */}
    <path d="M92 240 C 90 262, 100 274, 112 275 C 124 274, 134 262, 132 240 Z" fill={`url(#${ID}-hair)`} />
    <path d="M94 246 C 95 262, 103 271, 112 272 C 121 271, 129 262, 130 246" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" fill="none" />
    <g stroke="#7d828b" strokeOpacity="0.5" strokeWidth="0.9" fill="none">
      <path d="M102 248 q 2 10 6 18" />
      <path d="M112 248 q 0 12 0 22" />
      <path d="M122 248 q -2 10 -6 18" />
    </g>
    <path
      d="M90 236 C 92 204, 114 186, 136 188 C 150 190, 160 200, 162 212 C 156 208, 150 208, 146 212 C 144 220, 138 228, 136 236 Z"
      fill={`url(#${ID}-hatred)`}
    />
    <rect x="84" y="230" width="56" height="13" rx="6.5" fill={`url(#${ID}-fur)`} />
    <circle cx="162" cy="214" r="8" fill={`url(#${ID}-fur)`} />
    {/* Luz de la pantalla recortando el contorno */}
    <path d="M94 228 C 96 204, 116 190, 136 191" stroke="#ff9a8f" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />

    {/* Sillon */}
    <path d="M40 458 L40 296 C 40 268, 64 256, 112 256 C 160 256, 184 268, 184 296 L184 458 Z" fill={`url(#${ID}-chair)`} />
    <path d="M42 294 C 44 270, 66 258, 112 258 C 158 258, 180 270, 182 294" stroke="#ff8a7a" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />
    <g stroke="#000" strokeOpacity="0.35" strokeWidth="1.2" fill="none">
      <path d="M82 266 C 80 330, 80 400, 82 456" />
      <path d="M142 266 C 144 330, 144 400, 142 456" />
    </g>
    <g fill="#000" opacity="0.35">
      <circle cx="82" cy="310" r="2" />
      <circle cx="142" cy="310" r="2" />
      <circle cx="82" cy="380" r="2" />
      <circle cx="142" cy="380" r="2" />
    </g>
    <rect x="20" y="364" width="34" height="96" rx="15" fill={`url(#${ID}-arm)`} />
    <rect x="170" y="364" width="34" height="96" rx="15" fill={`url(#${ID}-arm)`} />
    <path d="M22 378 C 24 366, 50 364, 52 378" stroke="#ff8a7a" strokeOpacity="0.35" strokeWidth="1.2" fill="none" />
    <path d="M172 378 C 174 366, 200 364, 202 378" stroke="#ff8a7a" strokeOpacity="0.35" strokeWidth="1.2" fill="none" />

    {/* Balde de palomitas sobre el brazo derecho */}
    <g>
      <clipPath id={`${ID}-bucket`}>
        <path d="M168 336 L208 336 L202 372 L174 372 Z" />
      </clipPath>
      <g fill="#fff3d6">
        <circle cx="174" cy="334" r="6" />
        <circle cx="183" cy="329" r="7" />
        <circle cx="193" cy="331" r="6.5" />
        <circle cx="202" cy="334" r="6" />
        <circle cx="188" cy="323" r="5" />
      </g>
      <g fill="#e2b866" opacity="0.7">
        <circle cx="180" cy="331" r="2" />
        <circle cx="196" cy="328" r="1.8" />
      </g>
      <g clipPath={`url(#${ID}-bucket)`}>
        <rect x="166" y="334" width="44" height="40" fill="#F5F5F5" />
        {[170, 182, 194, 206].map((x) => (
          <path key={x} d={`M${x} 334 L${x + 5} 334 L${x + 3.6} 374 L${x - 1.4} 374 Z`} fill="#E53935" />
        ))}
        <rect x="166" y="334" width="44" height="40" fill="url(#xmas-gift-shade)" />
      </g>
      <rect x="167" y="334" width="42" height="3.5" rx="1" fill="#F5F5F5" />
    </g>
  </g>
);

const SceneDefs = () => (
  <defs>
    <radialGradient id={`${ID}-snow`} cx="50%" cy="38%" r="50%">
      <stop offset="0" stopColor="#eef1f5" stopOpacity="0.62" />
      <stop offset="0.45" stopColor="#c7ccd4" stopOpacity="0.36" />
      <stop offset="0.8" stopColor="#6b717b" stopOpacity="0.1" />
      <stop offset="1" stopColor="#09090B" stopOpacity="0" />
    </radialGradient>
    <radialGradient id={`${ID}-ridge`}>
      <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
      <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
    </radialGradient>
    <filter id={`${ID}-soft`} x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="1.4" />
    </filter>
    <filter id={`${ID}-blur`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="14" />
    </filter>
    <radialGradient id={`${ID}-halo`}>
      <stop offset="0" stopColor="#FFD89B" stopOpacity="0.55" />
      <stop offset="0.45" stopColor="#ffb25e" stopOpacity="0.18" />
      <stop offset="1" stopColor="#ffb25e" stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${ID}-glass`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFD89B" stopOpacity="0.22" />
      <stop offset="0.6" stopColor="#ffb25e" stopOpacity="0.38" />
      <stop offset="1" stopColor="#ff8a3a" stopOpacity="0.25" />
    </linearGradient>
    <radialGradient id={`${ID}-flame`} cx="50%" cy="70%" r="60%">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="0.45" stopColor="#FFD89B" />
      <stop offset="1" stopColor="#ff8a3a" />
    </radialGradient>
    <linearGradient id={`${ID}-chair`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5a1418" />
      <stop offset="0.5" stopColor="#3a0b0e" />
      <stop offset="1" stopColor="#14040560" />
    </linearGradient>
    <linearGradient id={`${ID}-arm`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#2a0709" />
      <stop offset="0.5" stopColor="#4d1115" />
      <stop offset="1" stopColor="#2a0709" />
    </linearGradient>
    <linearGradient id={`${ID}-coat`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#c42a27" />
      <stop offset="1" stopColor="#5e0b0e" />
    </linearGradient>
    <linearGradient id={`${ID}-hair`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#b9bec6" />
      <stop offset="1" stopColor="#8a9099" />
    </linearGradient>
    <linearGradient id={`${ID}-fur`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#c6cbd3" />
    </linearGradient>
    <radialGradient id={`${ID}-sparkle`}>
      <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${ID}-hatred`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#ff5a52" />
      <stop offset="1" stopColor="#8e1114" />
    </linearGradient>
  </defs>
);

// Destellos fijos sobre la nieve.
const SPARKLES = [
  [120, 352, 2.2], [210, 338, 1.6], [262, 470, 1.8], [318, 360, 2], [388, 344, 1.5], [430, 468, 2.2],
  [520, 360, 1.8], [560, 410, 1.4], [80, 420, 1.6], [300, 420, 1.3], [470, 340, 1.4], [350, 450, 1.7],
];

const ChristmasHero = () => (
  <div className="xmas-scene relative mx-auto aspect-[600/480] w-full max-w-[680px] xl:-mr-6 xl:w-[106%] xl:max-w-none">
    {/* Resplandor rojo ambiental: sin bordes, se funde con el fondo */}
    <div className="pointer-events-none absolute left-[2%] right-[2%] top-[0%] bottom-[30%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,96,101,0.42),rgba(229,57,53,0.12)_45%,transparent_70%)] blur-2xl xmas-glow" />

    <Tv />

    <svg viewBox="0 0 600 480" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
      <OrnamentDefs id={ID} />
      <SceneDefs />

      {/* Patas del televisor */}
      <path d="M150 296 L132 322 M450 296 L468 322" stroke="#1c1c20" strokeWidth="6" strokeLinecap="round" />
      <path d="M150 296 L132 322 M450 296 L468 322" stroke="#3a3a40" strokeWidth="1.2" strokeLinecap="round" />

      {/* Superficie de nieve que se desvanece hacia los bordes */}
      <g>
        <ellipse cx="300" cy="392" rx="330" ry="96" fill={`url(#${ID}-snow)`} />
        <ellipse cx="300" cy="336" rx="250" ry="22" fill={`url(#${ID}-ridge)`} />
        <ellipse cx="300" cy="330" rx="240" ry="16" fill="#FF6065" opacity="0.28" filter={`url(#${ID}-blur)`} />
        <ellipse cx="300" cy="326" rx="190" ry="8" fill="#000" opacity="0.35" filter={`url(#${ID}-soft)`} />
        {SPARKLES.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={`url(#${ID}-sparkle)`} />
        ))}
      </g>

      <SantaArmchairSlot />

      <Lantern cx={262} by={440} />

      <PineBranch curve={[300, 470, 370, 440, 430, 452]} length={13} density={30} seed={53} snow />
      <PineBranch curve={[600, 446, 560, 420, 512, 432]} length={12} density={26} seed={59} snow />

      <Gift x={402} y={352} w={76} h={64} body="#b3171b" ribbon="#CBA65A" />
      <Gift x={486} y={380} w={54} h={44} body="#a8832f" ribbon="#E53935" />
      <Gift x={360} y={396} w={42} h={34} body="#7d1013" ribbon="#e9cf8f" />

      <Ornament id={ID} x={340} y={446} r={9} tone="gold" />
      <Ornament id={ID} x={560} y={448} r={8} tone="red" />
      <Ornament id={ID} x={214} y={462} r={7} tone="red" />
    </svg>
  </div>
);

// Si hay ilustracion profesional de Papa Noel (CHRISTMAS_ASSETS.santa) se usa en lugar del vector.
const SantaArmchairSlot = () =>
  CHRISTMAS_ASSETS.santa ? (
    <image href={CHRISTMAS_ASSETS.santa} x="0" y="190" width="230" height="280" preserveAspectRatio="xMidYMax meet" />
  ) : (
    <SantaArmchair />
  );

export default ChristmasHero;
