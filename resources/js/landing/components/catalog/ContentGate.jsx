import { AnimatePresence, motion } from "framer-motion";
import { Download, LogIn, Play, Radio, Star, X } from "lucide-react";
import { useEffect, useRef } from "react";
import Button from "../ui/Button";
import { HERO } from "../../data/constants";
import { tmdbSize } from "../../../spa/helpers";

// Ventana al elegir un canal o titulo de la vitrina: la pagina publica no reproduce video,
// invita a probar gratis, iniciar sesion o descargar la app.
const ContentGate = ({ item, trialHref, onOpenDemo, onClose }) => {
  const isOpen = Boolean(item);
  // Conserva el ultimo contenido durante la animacion de salida.
  const shown = useRef(item);
  if (item) shown.current = item;
  const current = shown.current || {};
  const isLive = current.kind === "live";
  const closeButton = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const meta = [isLive ? current.category : current.genre, current.year].filter(Boolean).join(" · ");
  const image = isLive ? current.logo : current.poster && tmdbSize(current.poster, "w342");

  const startTrial = () => {
    onClose();
    if (!trialHref) onOpenDemo();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gate-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-t-2xl border border-white/10 bg-[#0d0d11] shadow-2xl sm:rounded-2xl"
          >
            {/* Fondo: la misma imagen desenfocada */}
            {image && (
              <img src={image} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-20 blur-3xl" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#0d0d11]/80 to-[#0d0d11]" />

            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/40 p-2 text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex gap-4 p-5 sm:gap-6 sm:p-7">
              <div
                className={`shrink-0 self-start overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/10 ${
                  isLive ? "grid aspect-video w-32 place-items-center bg-gradient-to-br from-zinc-800 to-zinc-950 p-3 sm:w-40" : "aspect-[2/3] w-24 sm:w-32"
                }`}
              >
                {image ? (
                  <img src={image} alt="" className={isLive ? "max-h-full max-w-full object-contain" : "h-full w-full object-cover"} />
                ) : (
                  <span className="grid h-full w-full place-items-center p-2 text-center text-xs font-bold text-white/80">{current.title}</span>
                )}
              </div>

              <div className="min-w-0 space-y-2 pr-8">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-coral">
                  {isLive ? (
                    <>
                      <Radio className="h-3.5 w-3.5" /> En vivo
                    </>
                  ) : current.kind === "series" ? (
                    "Serie"
                  ) : (
                    "Película"
                  )}
                </p>
                <h2 id="gate-title" className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
                  {current.title}
                </h2>
                {(meta || current.rating) && (
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                    {meta && <span>{meta}</span>}
                    {current.rating ? (
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Star className="h-3.5 w-3.5" fill="currentColor" /> {current.rating}
                      </span>
                    ) : null}
                  </p>
                )}
                <p className="pt-1 text-sm leading-relaxed text-zinc-300">
                  {current.all
                    ? "Todos los canales están disponibles con tu cuenta Fastnet Player. Pruébalo gratis hoy."
                    : isLive
                    ? `Mira ${current.title} en vivo y más de 150 canales con tu cuenta Fastnet Player.`
                    : "Disponible para clientes de Fastnet Player. Pruébalo gratis y míralo en tu celular, Smart TV o computadora."}
                </p>
              </div>
            </div>

            <div className="relative space-y-3 border-t border-white/[0.07] p-5 sm:p-7 sm:pt-5">
              <Button
                {...(trialHref ? { as: "a", href: trialHref } : { type: "button" })}
                onClick={startTrial}
                variant="primary"
                size="lg"
                className="w-full"
              >
                <Play className="h-5 w-5" fill="currentColor" />
                {HERO.secondaryCta}
              </Button>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button as="a" href="/login" variant="secondary" size="md" className="w-full">
                  <LogIn className="h-4 w-4" />
                  Ya soy cliente
                </Button>
                <Button as="a" href="#downloads" onClick={onClose} variant="secondary" size="md" className="w-full">
                  <Download className="h-4 w-4" />
                  Descargar la app
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContentGate;
