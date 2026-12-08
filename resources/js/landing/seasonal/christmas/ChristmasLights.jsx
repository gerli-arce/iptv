// Guirnalda de luces calidas que cuelga del borde superior del menu.
// El cable es un svg estirado (preserveAspectRatio="none") y cada foco se ubica en el punto bajo de su tramo,
// asi focos y cable coinciden a cualquier ancho. En el celular se usa una version con menos focos.
const TONES = ["warm", "red", "gold", "warm", "coral", "warm", "gold", "red"];

const Garland = ({ count, className }) => {
  const sag = 9;
  const step = 100 / count;
  const wire = Array.from({ length: count }, (_, i) => {
    const x0 = i * step;
    const x1 = (i + 1) * step;
    return `M${x0} 1 Q${x0 + step / 2} ${1 + sag * 2} ${x1} 1`;
  }).join(" ");

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-3 -top-1 h-6 ${className}`}>
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={wire} fill="none" stroke="#1b1b1f" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        <path d={wire} fill="none" stroke="rgba(203,166,90,0.35)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`xmas-bulb xmas-bulb--${TONES[i % TONES.length]}`}
          style={{
            left: `${(i + 0.5) * step}%`,
            "--xmas-delay": `${((i * 0.73) % 3.2).toFixed(2)}s`,
            "--xmas-dur": `${(2.6 + ((i * 1.37) % 2.2)).toFixed(2)}s`,
          }}
        />
      ))}
    </div>
  );
};

const ChristmasLights = () => (
  <>
    <Garland count={9} className="md:hidden" />
    <Garland count={20} className="hidden md:block" />
  </>
);

export default ChristmasLights;
