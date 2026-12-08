// Gorro de Papa Noel encima del logo oficial. El logo (children) no se toca: el gorro es una capa aparte
// apoyada en la punta del cohete, sin deformar ni reemplazar la imagen.
const SantaHat = ({ className = "" }) => (
  <svg viewBox="0 0 120 100" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id="xmas-hat-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff5a52" />
        <stop offset="0.55" stopColor="#E53935" />
        <stop offset="1" stopColor="#8e1114" />
      </linearGradient>
      <linearGradient id="xmas-hat-fur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#d9dde3" />
      </linearGradient>
      <radialGradient id="xmas-hat-pom" cx="40%" cy="35%" r="70%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#cfd4db" />
      </radialGradient>
    </defs>
    <path
      d="M18 76 C 22 44, 48 14, 84 12 C 98 11, 108 22, 106 36 C 100 31, 94 31, 90 35 C 93 50, 98 63, 104 76 Z"
      fill="url(#xmas-hat-red)"
    />
    <path d="M30 62 C 40 40, 58 24, 80 18" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="5" fill="none" strokeLinecap="round" />
    <rect x="10" y="70" width="102" height="22" rx="11" fill="url(#xmas-hat-fur)" />
    <path d="M18 78 q 6 -3 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0" stroke="#c4c9d1" strokeWidth="1.4" fill="none" opacity="0.7" />
    <circle cx="106" cy="38" r="10" fill="url(#xmas-hat-pom)" />
  </svg>
);

const ChristmasLogo = ({ children }) => (
  <span className="relative inline-flex">
    {children}
    <SantaHat className="xmas-hat pointer-events-none absolute left-[19%] top-[-15%] w-[18%] drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]" />
  </span>
);

export default ChristmasLogo;
