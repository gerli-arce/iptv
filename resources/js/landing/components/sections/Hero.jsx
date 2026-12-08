import { motion } from "framer-motion";
import { ArrowUpRight, Clapperboard, Film, Headset, Play, Sparkles, Tv } from "lucide-react";
import Button from "../ui/Button";
import { useTypewriter } from "../../hooks/useTypewriter";
import { HERO, PRICING, SHOWCASE, STATS } from "../../data/constants";
import { useSeasonal } from "../../seasonal/SeasonalContext";
import { CHRISTMAS_COPY } from "../../seasonal/config";
import ChristmasHero from "../../seasonal/christmas/ChristmasHero";
import { PineCorners } from "../../seasonal/christmas/ChristmasDecorations";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

// Iconos de los indicadores en el tema de temporada (mismo orden que STATS).
const STAT_ICONS = [Tv, Film, Clapperboard, Headset];

// trialHref: pagina de la prueba gratis automatica; sin ella, el boton abre la demo por WhatsApp (onOpenDemo).
// Con el tema navideno activo la portada pasa a dos columnas (contenido + escena); el contenido es el mismo.
const Hero = ({ trialHref, onOpenDemo }) => {
  const startPlan = PRICING.plans[0];
  const typedWord = useTypewriter(HERO.rotatingWords);
  const seasonal = useSeasonal();
  const xmas = seasonal.christmas;

  const kicker = (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-coral/25 bg-coral/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-coral-soft">
      <Sparkles className="h-3.5 w-3.5 shrink-0" />
      <span>{xmas ? CHRISTMAS_COPY.kicker : HERO.kicker}</span>
    </div>
  );

  const title = xmas ? (
    <h1 className="text-[2.25rem] font-extrabold leading-[1.02] tracking-[-0.04em] min-[400px]:text-[2.6rem] sm:text-6xl xl:whitespace-nowrap xl:text-[3.6rem] 2xl:text-7xl">
      <span className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent">
        {CHRISTMAS_COPY.titleMain}
      </span>{" "}
      <span className="bg-gradient-to-r from-coral to-coral-soft bg-clip-text text-transparent">{CHRISTMAS_COPY.titleAccent}</span>
    </h1>
  ) : (
    <h1
      aria-label={`${HERO.title}: ${HERO.rotatingWords.join(", ")}`}
      className="text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
    >
      <span className="block bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent" aria-hidden="true">
        {HERO.title}
      </span>
      <span className="block min-h-[1.05em] whitespace-nowrap bg-gradient-to-r from-coral to-coral-soft bg-clip-text text-transparent" aria-hidden="true">
        {typedWord || "​"}
        <span className="ml-1 inline-block h-[0.82em] w-[0.07em] translate-y-[0.06em] animate-[fpBlink_1s_steps(1)_infinite] rounded-sm bg-coral align-baseline" />
      </span>
    </h1>
  );

  const copy = (
    <>
      <p className={`max-w-2xl text-base leading-relaxed text-zinc-300 ${xmas ? "sm:text-xl xl:text-lg 2xl:text-xl" : "sm:text-xl"}`}>
        {HERO.subtitle}
      </p>

      <p className="text-sm text-zinc-400 sm:text-base">
        Desde{" "}
        <span className="font-bold text-white">
          {startPlan.currency} {startPlan.price}
        </span>{" "}
        al {startPlan.period} · {HERO.description}
      </p>
    </>
  );

  const ctas = (
    <div
      className={
        xmas
          ? "flex w-full flex-col items-stretch justify-center gap-3 pt-2 sm:w-auto sm:flex-row xl:justify-start"
          : "flex w-full flex-col items-stretch justify-center gap-3 pt-2 min-[380px]:w-auto min-[380px]:flex-row"
      }
    >
      <Button as="a" href="#pricing" variant="primary" size="lg" className="sm:px-8 sm:py-4 sm:text-lg">
        {HERO.primaryCta}
        <ArrowUpRight className="h-5 w-5" />
      </Button>
      <Button
        {...(trialHref ? { as: "a", href: trialHref } : { type: "button", onClick: onOpenDemo })}
        variant="secondary"
        size="lg"
        className="sm:px-8 sm:py-4 sm:text-lg"
      >
        <Play className="h-5 w-5" />
        {HERO.secondaryCta}
      </Button>
    </div>
  );

  const stats = xmas ? (
    <dl className="mx-auto grid w-full max-w-2xl grid-cols-4 xl:mx-0 divide-x divide-white/10 rounded-2xl border border-white/[0.07] bg-white/[0.025] py-3 shadow-[0_0_40px_rgba(255,96,101,0.06)] backdrop-blur-sm sm:py-4">
      {STATS.map((stat, index) => {
        const Icon = STAT_ICONS[index] || Sparkles;
        return (
          <div key={stat.label} className="flex flex-col items-center gap-1 px-1 text-center sm:flex-row sm:justify-center sm:gap-3 sm:px-3 sm:text-left">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coral/10 text-coral shadow-[0_0_16px_rgba(255,96,101,0.25)] sm:h-9 sm:w-9">
              <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.8} />
            </span>
            <div className="flex flex-col">
              <dd className="order-first text-base font-bold leading-tight text-white sm:text-lg">{stat.value}</dd>
              <dt className="font-mono text-[9px] uppercase leading-tight tracking-[0.1em] text-zinc-500 sm:text-[10px]">{stat.label}</dt>
            </div>
          </div>
        );
      })}
    </dl>
  ) : (
    <dl className="grid grid-cols-4 justify-items-center gap-x-2 gap-y-3 pt-6 font-mono text-xs uppercase tracking-[0.12em] text-zinc-500 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8">
      {STATS.map((stat) => (
        <div key={stat.label} className="flex flex-col items-center gap-1 text-center sm:flex-row sm:items-baseline sm:gap-2 sm:text-left">
          <dd className="order-first text-lg font-bold text-white sm:order-none sm:text-base">{stat.value}</dd>
          <dt className="text-[9px] leading-tight sm:text-xs">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-32 pt-32 sm:px-6"
    >
      {SHOWCASE.hero && (
        <>
          <img
            src={SHOWCASE.hero}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/70" />
        </>
      )}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#08080b_85%)]" />
      {xmas && seasonal.decorations && <PineCorners />}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] sm:h-[30%] overflow-hidden">
        <div className="absolute -bottom-[60%] left-1/2 h-[120%] w-[160%] -translate-x-1/2 rounded-[100%] border-t-2 border-coral/70 bg-ink shadow-[0_-10px_80px_rgba(255,99,99,0.55)]" />
      </div>

      {xmas ? (
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 xl:grid-cols-[0.95fr_1.1fr] xl:gap-10">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center space-y-6 text-center xl:items-start xl:text-left"
          >
            <div className="xmas-hero-light pointer-events-none absolute -inset-x-16 -inset-y-12 -z-10 blur-2xl" />
            {kicker}
            {title}
            {copy}
            {ctas}
            <div className="w-full pt-4">{stats}</div>
          </motion.div>

          {seasonal.decorations && (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="relative"
            >
              <ChristmasHero />
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center space-y-6 text-center"
        >
          {kicker}
          {title}
          {copy}
          {ctas}
          {stats}
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
