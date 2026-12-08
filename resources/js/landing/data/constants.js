import seo from "../../../data/landing-seo.json";

export const BRAND = {
  name: "Fastnet Player",
  tagline: "TV por internet",
};

export const NAV_LINKS = [
  { label: "En vivo", href: "#en-vivo" },
  { label: "Películas", href: "#peliculas" },
  { label: "Series", href: "#series" },
  { label: "Descargas", href: "#downloads" },
  { label: "Planes", href: "#pricing" },
  { label: "Preguntas", href: "#faq" },
];

// La prueba automatica se activa desde el servidor (TRIAL_ENABLED en .env); apagada, se usa DEMO_LEAD por WhatsApp.
export const TRIAL_ENABLED = document.querySelector('meta[name="trial-enabled"]')?.content === "1";
// Pagina propia del formulario (tambien es el destino del QR impreso).
export const TRIAL_URL = "/prueba-gratis";

export const HERO = {
  kicker: "Premium · TV por internet",
  title: "Fastnet Player",
  // La segunda linea del titular se escribe y se borra sola; estas frases rotan en bucle.
  rotatingWords: ["TV en Perú", "TV por internet", "canales en vivo", "cine y series", "en tu Smart TV", "en 4K"],
  subtitle:
    "Televisión por internet en Perú con más de 150 canales en HD, estrenos de cine y series completas en una sola plataforma. Disfrútalo en tu celular, tablet, Smart TV o Android TV.",
  description:
    "Catálogo actualizado cada semana y soporte humano 24/7.",
  primaryCta: "Ver planes",
  secondaryCta: TRIAL_ENABLED ? "Prueba gratis 30 días" : "Explorar demo",
  highlightTitle: "Streaming de nueva generacion",
  highlightDescription:
    "Latencia baja, audio multi-idioma y catalogo actualizado cada semana.",
  highlights: ["+150 canales HD", "4K Ultra HD", "Multi-dispositivo"],
};

// WhatsApp del area de ventas (sin "+"); a este numero llegan las solicitudes de demo.
export const SALES_WHATSAPP = "51942059874";

export const CUSTOMER_OPTIONS = [
  { value: "No soy cliente de Fastnet", label: "No soy cliente" },
  { value: "Sí, cliente de internet Fastnet", label: "Sí, tengo internet Fastnet" },
  { value: "Sí, cliente de otro servicio Fastnet", label: "Sí, tengo otro servicio" },
];

// Prueba gratis automatica: el formulario crea la cuenta en el panel al instante (POST /api/trial).
export const TRIAL = {
  days: 30,
  title: "Prueba gratis 30 días",
  subtitle: "Crea tu cuenta en un minuto y empieza a ver hoy. Sin tarjeta, sin compromiso.",
};

// Configuracion de cada formulario que termina en WhatsApp con el area de ventas.
export const DEMO_LEAD = {
  title: "Prueba gratis 2 días",
  subtitle:
    "Completa tus datos y te enviamos tu acceso de prueba por WhatsApp. Sin compromiso.",
  intro: "Hola, quiero solicitar la demo de 2 días de Fastnet Player.",
};


export const planLead = (plan) => ({
  title: `Contratar plan ${plan.name}`,
  subtitle: `Rellena tus datos para registrarte en el plan ${plan.name} (${plan.currency} ${plan.price} al ${plan.period}).`,
  intro: `Hola, quiero contratar el plan ${plan.name} de Fastnet Player (${plan.currency} ${plan.price} al ${plan.period}).`,
});

export const STATS = [
  { value: "150+", label: "Canales HD" },
  { value: "10+", label: "Peliculas nuevas" },
  { value: "20+", label: "Series completas" },
  { value: "24/7", label: "Soporte humano" },
];

// Imagenes opcionales: copia tus archivos en public/landing/ y escribe aqui el
// nombre, por ejemplo image("hero.jpg"). Con null se muestra un fondo abstracto.
const image = (file) => (file ? `/landing/${file}` : null);

export const SHOWCASE = {
  hero: image(null),
  tv: image("tv2.png"),
  phone: image("phone.jpg"),
};

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.fastnet.player&hl=es_PE";

export const STEPS = [
  {
    title: "Descarga la app",
    description: "Instalala desde Play Store o descarga el APK para tu celular o Android TV. Es gratis.",
  },
  {
    title: "Ingresa con tu usuario",
    description: "Usa el usuario y contraseña que te da nuestro soporte.",
  },
  {
    title: "Disfruta sin limites",
    description: "La lista de canales se carga sola y empiezas a ver al instante.",
  },
];

export const FEATURES = {
  title: "¿Por qué elegir Fastnet Player?",
  subtitle:
    "Una experiencia de streaming sólida con el equilibrio perfecto entre calidad, catálogo y soporte.",
  items: [
    {
      icon: "Tv",
      title: "Contenido completo",
      description:
        "Canales en vivo, estrenos recientes y series completas en un solo lugar.",
    },
    {
      icon: "Globe",
      title: "Acceso global",
      description:
        "Contenido internacional de multiples paises con calidad premium.",
    },
    {
      icon: "MonitorPlay",
      title: "Multi-dispositivo",
      description:
        "Compatible con telefonos, tablets, Smart TV y Android TV sin limites.",
    },
    {
      icon: "ShieldCheck",
      title: "Sin interrupciones",
      description:
        "Tecnologia de streaming estable para una experiencia fluida.",
    },
    {
      icon: "Film",
      title: "Estrenos recientes",
      description:
        "Peliculas de cine disponibles al instante con calidad 4K.",
    },
    {
      icon: "Sparkles",
      title: "Precio accesible",
      description:
        "El mejor entretenimiento al precio mas competitivo del mercado.",
    },
  ],
};

export const PRICING = {
  title: "Nuestros planes",
  subtitle:
    "Elige el plan que se adapta a tu forma de ver television. Puedes actualizar cuando quieras.",
  plans: [
    {
      name: "Basico",
      price: seo.plans[0].price,
      currency: "S/",
      period: "mes",
      description: "Ideal para empezar con contenido completo en HD.",
      cta: "Elegir Basico",
      highlighted: false,
      features: [
        "150+ canales HD",
        "Peliculas recientes",
        "Series completas",
        "Contenido nacional",
        "Calidad HD",
        "Soporte 24/7",
      ],
    },
    {
      name: "Premium",
      price: seo.plans[1].price,
      currency: "S/",
      period: "mes",
      description: "La experiencia total con 4K y estrenos al instante.",
      cta: "Elegir Premium",
      highlighted: true,
      badge: "Mas popular",
      features: [
        "Todo lo del plan Basico",
        "Estrenos de cine",
        "Calidad 4K Ultra HD",
        "Multiples dispositivos",
        "Sin publicidad",
        "Contenido exclusivo",
      ],
    },
  ],
};

export const TESTIMONIALS = {
  title: "Lo que dicen nuestros clientes",
  items: [
    {
      quote:
        "Excelente servicio, nunca se corta y tiene todas las peliculas nuevas. Lo recomiendo 100%.",
      name: "Maria Gonzalez",
    },
    {
      quote:
        "La calidad es increible y el precio muy accesible. Perfecto para toda la familia.",
      name: "Carlos Mendoza",
    },
    {
      quote:
        "Facil de instalar y usar. Tengo todos mis canales favoritos en un solo lugar.",
      name: "Ana Rodriguez",
    },
  ],
};

export const ABOUT = seo.about;

export const FAQ = {
  title: "Preguntas frecuentes sobre Fastnet Player",
  items: seo.faq,
};

export const FOOTER_TEXT =
  "© 2026 Fastnet Player (FASTNET TV). Todos los derechos reservados. Televisión por internet en Perú: canales en vivo, películas y series.";

export const FOOTER_LINKS = [
  { label: "Política de privacidad", href: "/privacy-policy" },
  { label: "Privacidad TV", href: "/tv-privacy-policy" },
  { label: "Eliminación de datos", href: "/data-deletion" },
];
