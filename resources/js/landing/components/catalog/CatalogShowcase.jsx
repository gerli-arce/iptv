import { useMemo, useState } from "react";
import { ArrowRight, Clapperboard, Radio, Snowflake } from "lucide-react";
import { PosterCard, Row } from "../../../spa/Browse";
import { tmdbSize } from "../../../spa/helpers";
import { usePublicCatalog } from "../../hooks/usePublicCatalog";
import { useSeasonal } from "../../seasonal/SeasonalContext";

const CHANNELS_SHOWN = 18;
const CHANNELS_SHOWN_MOBILE = 8;
const MIN_ROW = 4;
const ALL = "Todos";

const fmt = (n) => new Intl.NumberFormat("es-PE").format(n);

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /[a-z0-9]/i.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const ChannelTile = ({ channel, onOpen, className = "flex" }) => (
  <button
    type="button"
    onClick={onOpen}
    className={`${className} group relative flex-col overflow-hidden rounded-xl bg-white/[0.03] text-left ring-1 ring-white/[0.08] transition duration-300 hover:-translate-y-0.5 hover:bg-white/[0.06] hover:ring-coral/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/70`}
  >
    {/* Placa clara al centro: los logos negros (HBO, etc.) tambien se leen sobre el fondo oscuro. */}
    <div className="relative grid aspect-video place-items-center bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.2),rgba(255,255,255,0.04)_55%,transparent_80%)]">
      {channel.logo ? (
        <img
          src={channel.logo}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 m-auto max-h-[58%] max-w-[70%] object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.28)] transition duration-300 group-hover:scale-105"
        />
      ) : (
        <span className="grid size-12 place-items-center rounded-full bg-coral/15 text-sm font-bold text-coral-soft">{initials(channel.name)}</span>
      )}
      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur">
        <span className="size-1.5 animate-pulse rounded-full bg-coral" />
        En vivo
      </span>
    </div>
    <div className="border-t border-white/[0.06] px-3 py-2">
      <p className="line-clamp-1 text-[13px] font-semibold text-zinc-100">{channel.name}</p>
      {channel.category ? <p className="line-clamp-1 text-[11px] text-zinc-500">{channel.category}</p> : null}
    </div>
  </button>
);

const SkeletonGrid = () => (
  <div aria-hidden="true" className="flex flex-wrap justify-center gap-3">
    {Array.from({ length: 6 }, (_, i) => (
      <div key={i} className="fp-skeleton aspect-[16/12] w-[calc(50%-6px)] rounded-xl min-[480px]:w-[calc(33.333%-8px)] md:w-[200px] lg:w-[208px]" />
    ))}
  </div>
);

const SectionTitle = ({ icon: Icon, kicker, title, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-3">
    <div className="space-y-1.5">
      <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-coral">
        <Icon className="h-3.5 w-3.5" />
        {kicker}
      </p>
      <h2 className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-4xl">{title}</h2>
    </div>
    {children}
  </div>
);

// Vitrina tipo plataforma de streaming: canales en vivo y titulos reales del catalogo.
// Sin login no se reproduce nada: cada tarjeta abre la invitacion a probar (onSelect).
const CatalogShowcase = ({ onSelect }) => {
  const { status, data } = usePublicCatalog();
  const seasonal = useSeasonal();
  const [category, setCategory] = useState(ALL);

  const channels = data?.channels ?? [];
  const categories = useMemo(() => {
    const counts = new Map();
    for (const c of channels) if (c.category) counts.set(c.category, (counts.get(c.category) || 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 7).map(([name]) => name);
  }, [channels]);

  const visible = (category === ALL ? channels : channels.filter((c) => c.category === category)).slice(0, CHANNELS_SHOWN);
  const counts = data?.counts ?? {};
  const rows = [
    seasonal.christmas && { id: "navidad", title: "Para ver en Navidad", subtitle: "Del catálogo de Fastnet Player", items: data?.seasonal ?? [], icon: Snowflake },
    { id: "peliculas", title: "Películas recién agregadas", subtitle: counts.movies > 30 ? `${fmt(counts.movies)} películas en el catálogo` : null, items: data?.movies ?? [] },
    { id: "series", title: "Series recién agregadas", subtitle: counts.series > 30 ? `${fmt(counts.series)} series en el catálogo` : null, items: data?.series ?? [] },
  ].filter((row) => row && row.items.length >= MIN_ROW);

  // Anclas del menu (En vivo, Peliculas, Series) que no tienen fila propia: apuntan al inicio de la vitrina.
  const anchors = ["en-vivo", "peliculas", "series"].filter(
    (id) => !(id === "en-vivo" ? status === "loading" || channels.length > 0 : rows.some((row) => row.id === id)),
  );
  const fallbackAnchors = anchors.map((id) => <span key={id} id={id} className="block scroll-mt-24" aria-hidden="true" />);

  // Sin datos (panel caido y sin feed) la vitrina no aparece; solo quedan las anclas.
  if (status === "error" || (status === "ready" && !channels.length && !rows.length)) return <div>{fallbackAnchors}</div>;

  const open = (kind, item) => onSelect({ ...item, kind, title: item.title || item.name });

  return (
    <section id="catalogo" aria-label="Catálogo de Fastnet Player" className="scroll-mt-20 border-t-8 border-[#17171c] py-16 sm:py-24">
      {fallbackAnchors}

      {(status === "loading" || channels.length > 0) && (
        <div id="en-vivo" className="mx-auto w-full max-w-[1400px] scroll-mt-28 space-y-7 px-4 md:px-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-coral">
              <Radio className="h-3.5 w-3.5" />
              Demostración · TV en vivo
            </p>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">Nuestros canales exclusivos</h2>
            <p className="text-base text-zinc-400">
              Una muestra de lo que verás en Fastnet Player.{" "}
              {counts.channels > channels.length
                ? `Con tu cuenta accedes a los ${fmt(counts.channels)} canales.`
                : "Con tu cuenta accedes a más de 150 canales en HD."}
            </p>
          </div>

          {!data?.curated && categories.length > 1 && (
            <div
              className="fp-no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:justify-center md:px-0"
              role="tablist"
              aria-label="Categorías de canales"
            >
              {[ALL, ...categories].map((name) => (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={category === name}
                  onClick={() => setCategory(name)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    category === name
                      ? "border-coral/60 bg-coral/15 text-white"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}

          {status === "loading" ? (
            <SkeletonGrid />
          ) : (
            // Centrado: con pocos canales de demostracion quedan al medio y no pegados a la izquierda.
            <div className="flex flex-wrap justify-center gap-3">
              {visible.map((channel, index) => (
                <ChannelTile
                  key={channel.id}
                  channel={channel}
                  // En el celular basta con 8 canales; el resto aparece desde tablet.
                  className={`${index < CHANNELS_SHOWN_MOBILE ? "flex" : "hidden md:flex"} w-[calc(50%-6px)] min-[480px]:w-[calc(33.333%-8px)] md:w-[200px] lg:w-[208px]`}
                  onOpen={() => open("live", channel)}
                />
              ))}
            </div>
          )}

          {status === "ready" && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => onSelect({ kind: "live", all: true, title: "Todos los canales", category: counts.channels > channels.length ? `${fmt(counts.channels)} canales en vivo` : "Más de 150 canales en vivo" })}
                className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-5 py-2.5 text-sm font-semibold text-coral-soft transition hover:gap-3 hover:border-coral/60 hover:text-white"
              >
                {counts.channels > channels.length ? `Ver los ${fmt(counts.channels)} canales` : "Ver todos los canales"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {rows.length > 0 && (
        <div className="mx-auto mt-16 w-full max-w-[1400px] space-y-10 sm:mt-20">
          <div className="px-4 md:px-10">
            <SectionTitle icon={Clapperboard} kicker="Cine y series" title="Estrenos y series completas" />
          </div>
          {rows.map((row) => (
            <div key={row.id} id={row.id} className="scroll-mt-24">
              <Row
                title={
                  row.icon ? (
                    <span className="inline-flex items-center gap-2">
                      <row.icon className="h-4 w-4 text-[#CBA65A]" />
                      {row.title}
                    </span>
                  ) : (
                    row.title
                  )
                }
                subtitle={row.subtitle}
              >
                {row.items.map((item) => (
                  <PosterCard
                    key={`${item.type}-${item.id}`}
                    title={item.title}
                    image={item.poster ? tmdbSize(item.poster, "w342") : null}
                    meta={[item.year, item.genre].filter(Boolean).join(" · ") || null}
                    onOpen={() => open(item.type, item)}
                  />
                ))}
              </Row>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CatalogShowcase;
