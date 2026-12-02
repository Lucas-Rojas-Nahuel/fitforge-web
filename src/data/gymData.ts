/* Links de Instagram, WhatsApp y Google Maps */
/* whatsApp de el:  https://wa.me/5493777695257*/
export const GYM_LINKS = {
  whatsappBase: "https://wa.me/5493777805126",
  instagram: "https://www.instagram.com/fit.forge25/",
  maps: "https://maps.app.goo.gl/28Up6XHPhHGRmiEt5",
  writeReview:
    "https://search.google.com/local/writereview?placeid=ChIJHcpn9l-LTJQRbl2lAPgCHHI",
} as const;

/* Función para obtener la URL de WhatsApp con un mensaje predefinido */
export const getWhatsAppUrl = (
  message = "Hola FITFORGE, quiero más información",
) => `${GYM_LINKS.whatsappBase}?text=${encodeURIComponent(message)}`;

/* Activos multimedia */
export const MEDIA_ASSETS = {
  tourVideo: "/videos/tour-fitforge.mp4",
  vlogVideo: "/videos/vlog-fitforge.mp4",
  poster: "/fitforge-gym.avif",
} as const;

/* Elementos de navegación */
export const NAV_ITEMS = [
  { label: "Modalidades", href: "#modalidades" },
  { label: "Horarios", href: "#horarios" },
  { label: "Planes", href: "#planes" },
  { label: "Reglamento", href: "#reglamento" },
  { label: "Ubicación", href: "#ubicacion" },
] as const;

/* Planes de precios */
export interface PricingPlan {
  id: string;
  tag: string;
  title: string;
  price: string;
  icon: "user" | "calendar" | "barbell";
  features: string[];
  featured?: boolean;
  badge?: string;
  ctaLabel: string;
  whatsappMessage: string;
}

/* Planes de precios */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "dia",
    tag: "PLAN FLEXIBLE",
    title: "POR DÍA",
    price: "4.500",
    icon: "user",
    features: ["Pase diario libre", "Todas las máquinas", "Sin permanencia"],
    ctaLabel: "Elegir pase",
    whatsappMessage:
      "Hola FITFORGE, quiero consultar por el pase Por Día ($4.500).",
  },
  {
    id: "semanal",
    tag: "PLAN SEMANAL",
    title: "7 DÍAS",
    price: "8.000",
    icon: "calendar",
    features: ["Acceso por 7 días", "Horario completo", "Ideal para probar"],
    ctaLabel: "Elegir pase",
    whatsappMessage:
      "Hola FITFORGE, quiero consultar por el plan Semanal ($8.000).",
  },
  {
    id: "mensual",
    tag: "PLAN FULL",
    title: "MENSUAL",
    price: "25.000",
    icon: "barbell",
    features: ["Acceso todo el mes", "Libre o guiado", "Seguimiento de Coach"],
    featured: true,
    badge: "MÁS ELEGIDO",
    ctaLabel: "Empezar ahora",
    whatsappMessage:
      "Hola FITFORGE, quiero empezar con el plan Mensual ($25.000).",
  },
];

/* Horarios de entrenamiento */
export const SCHEDULE_ROWS = [
  {
    index: "01",
    days: "LUNES A VIERNES",
    slots: [
      { time: "08:00 — 12:00", highlight: false },
      { time: "14:00 — 23:30", highlight: true },
    ],
    badge: "HORARIO EXTENDIDO",
  },
  {
    index: "02",
    days: "SÁBADOS",
    slots: [
      { time: "10:00 — 12:00", highlight: false },
      { time: "14:00 — 17:00", highlight: false },
    ],
    badge: "",
  },
  {
    index: "03",
    days: "DOMINGOS",
    slots: [{ time: "14:00 — 17:30", highlight: true }],
    badge: "¡SÍ, DOMINGOS!",
  },
] as const;

/* Resaltadores de experiencia */
export const EXPERIENCE_HIGHLIGHTS = [
  {
    index: "01",
    title: "COMUNIDAD REAL",
    description: "Un ambiente donde todos suman.",
  },
  {
    index: "02",
    title: "ENERGÍA QUE CONTAGIA",
    description: "Música, actitud y motivación.",
  },
  {
    index: "03",
    title: "RESULTADOS VISIBLES",
    description: "Constancia y guía para avanzar.",
  },
] as const;

/* Reglas del gimnasio */
export const GYM_RULES = [
  "Uso estricto de toalla en las máquinas para mantener la higiene.",
  "Acomodar las pesas en su lugar después de usarlas.",
  "Limitar el tiempo en máquinas durante las horas pico.",
  "Compartir el espacio y los equipos con respeto.",
  "Tiempo máximo de entrenamiento diario: 2 horas.",
] as const;
