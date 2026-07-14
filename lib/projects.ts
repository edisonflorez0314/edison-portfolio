/* ============================================================================
 *  FUENTE ÚNICA DEL PORTAFOLIO
 *  ---------------------------------------------------------------------------
 *  Para AÑADIR un proyecto nuevo: copia un bloque de `projects` y edítalo.
 *    - `category`  debe ser una de las de `categories` (abajo).
 *    - `url`       (opcional) el enlace en vivo. Si lo pones, aparece el botón
 *                  "Ver en vivo" + el link visible en texto.
 *    - `image`     (opcional) archivo en `public/shots/`. Si no hay, la tarjeta
 *                  usa un fondo degradado con la inicial (se ve bien igual).
 *    - `status`    "live" (en vivo) | "wip" (en producción).
 *  Luego publica con `publicar\Actualizar-Portafolio.bat` (doble clic).
 *  La página se arma sola desde este archivo — no hay que tocar el diseño.
 * ========================================================================== */

export const site = {
  name: "Edison",
  role: "Productos digitales con IA",
  metaDescription:
    "Portafolio de Edison: apps, landings premium, chatbots y canales de contenido creados con IA. Aplicaciones reales en producción. Hablemos por WhatsApp.",
  headline: "Construyo productos digitales que la gente usa.",
  intro:
    "Apps, páginas web animadas, chatbots de WhatsApp y canales de contenido — reales y en producción. Uso IA para crear rápido y con calidad de agencia.",
  whatsapp: "573105731733",
  wa: "https://wa.me/573105731733?text=Hola%20Edison,%20vi%20tu%20portafolio%20y%20quiero%20hablar%20de%20un%20proyecto",
  email: "palermo0314@gmail.com",
  location: "Colombia · trabajo remoto",
};

export type Category =
  | "Apps"
  | "Landings"
  | "Servicios"
  | "Contenido"
  | "Automatización";

export type Project = {
  slug: string;
  title: string;
  category: Category;
  tagline: string;
  description: string;
  url?: string;
  image?: string;
  tags: string[];
  accent?: string;
  featured?: boolean;
  status: "live" | "wip";
};

// Orden y color por categoría (el color se usa como degradado de respaldo).
export const categories: { key: Category; label: string; accent: string }[] = [
  { key: "Apps", label: "Apps", accent: "#f97316" },
  { key: "Landings", label: "Landings", accent: "#6a5cff" },
  { key: "Servicios", label: "Servicios", accent: "#00d3a7" },
  { key: "Contenido", label: "Contenido", accent: "#ff5c7c" },
  { key: "Automatización", label: "Automatización", accent: "#ffcf5c" },
];

export const projects: Project[] = [
  {
    slug: "actualizador-precios-ia",
    title: "Actualizador de Precios con IA",
    category: "Automatización",
    tagline: "Un agente de IA que mantiene los precios al día, solo.",
    description:
      "Automatización con inteligencia artificial para negocios: cada semana revisa los precios de todo el catálogo contra las tiendas de cadena (Éxito, Carulla, MercadoLibre), actualiza los que cambiaron y avisa por Telegram/WhatsApp los casos dudosos para aprobar. El dueño no hace nada y nunca vende con precios viejos. Corre sobre el punto de venta del negocio (Caja Maestra).",
    tags: ["Agente de IA", "Automatización", "Monitoreo de precios", "Telegram"],
    accent: "#ffcf5c",
    featured: true,
    status: "live",
  },
  {
    slug: "bs-autoparts",
    title: "BS Autoparts",
    category: "Landings",
    tagline: "Catálogo interactivo de repuestos para un cliente real.",
    description:
      "Sitio premium para distribuidora de autopartes en Bogotá: 1.178 referencias con foto real del catálogo 2026, buscador, filtro por 20 marcas y pedido directo por WhatsApp. Conectado al punto de venta del negocio: puede mostrar precios en vivo.",
    url: "https://bs-autoparts.web.app",
    image: "shots/bs-autoparts.png",
    tags: ["Cliente real", "Catálogo con fotos", "Next.js", "WhatsApp"],
    accent: "#8CC63F",
    featured: true,
    status: "live",
  },
  {
    slug: "el-nogal",
    title: "El Nogal — Muebles",
    category: "Landings",
    tagline: "Portafolio premium para un taller de muebles a la medida.",
    description:
      "Web para carpintería de muebles a la medida: galería filtrable de 24 proyectos reales (cocinas, closets, muebles de TV), logo recreado con IA en alta calidad, lightbox y cotización por WhatsApp. Con su propio POS de marca (MueblesMaestro).",
    url: "https://elnogal-muebles.web.app",
    image: "shots/el-nogal.png",
    tags: ["Cliente real", "Portafolio", "Logo con IA", "Next.js"],
    accent: "#A9793F",
    featured: true,
    status: "live",
  },
  {
    slug: "distriaseos-jl",
    title: "Distriaseos JL",
    category: "Landings",
    tagline: "Catálogo de aseo y cuidado personal con fotos de estudio hechas con IA.",
    description:
      "Web para distribuidora de productos de aseo: 30 productos fotografiados en tienda y convertidos a foto de estudio con IA (fondo blanco, sombra suave), categorías, buscador y pedido por WhatsApp. Conectada al POS del negocio para precios en vivo.",
    url: "https://distriaseos-jl.web.app",
    image: "shots/distriaseos.png",
    tags: ["Negocio real", "Fotos con IA", "Next.js", "WhatsApp"],
    accent: "#00A8BF",
    featured: true,
    status: "live",
  },
  {
    slug: "repuestosmaestro",
    title: "RepuestosMaestro",
    category: "Apps",
    tagline: "El punto de venta para almacenes de repuestos.",
    description:
      "POS de marca propia creado para el sector autopartes: caja, inventario con miles de referencias, fiados y facturas por WhatsApp. Nació para un cliente real y se integra con su catálogo web (precios en vivo).",
    url: "https://repuestosmaestro.web.app",
    image: "shots/repuestosmaestro.png",
    tags: ["POS", "PWA", "Marca propia", "Cliente real"],
    accent: "#8CC63F",
    status: "live",
  },
  {
    slug: "cajamaestra",
    title: "Caja Maestra",
    category: "Apps",
    tagline: "La caja registradora digital para negocios de barrio.",
    description:
      "Sistema POS en la nube: ventas, inventario, fiados, facturas y nómina desde el celular. En producción con clientes reales.",
    url: "https://cajamaestra-landing.web.app",
    image: "shots/cajamaestra.png",
    tags: ["POS", "PWA", "Firebase", "Analítica"],
    accent: "#f97316",
    featured: true,
    status: "live",
  },
  {
    slug: "suite-pos",
    title: "Suite POS multi-marca",
    category: "Apps",
    tagline: "Un motor, varias marcas.",
    description:
      "La misma base POS se adapta a cada sector con su marca, colores y catálogo: Caja Maestra (general), RepuestosMaestro (autopartes), AseoMaestro (aseo) y MueblesMaestro (talleres de muebles) ya viven; una marca nueva por rubro sale en horas.",
    url: "https://mueblesmaestro.web.app",
    tags: ["Multi-marca", "PWA", "Retail"],
    accent: "#10b981",
    status: "live",
  },
  {
    slug: "velocity-motors",
    title: "Velocity Motors",
    category: "Landings",
    tagline: "Showroom cinematográfico de autos.",
    description:
      "Los autos entran conduciendo y frenan en pantalla. Contadores de specs, arrastre/swipe y tipografía condensada gigante. 100% animado.",
    url: "https://velocity-motors-demo.web.app",
    image: "shots/velocity.png",
    tags: ["Next.js", "Framer Motion", "Showcase"],
    accent: "#f5a623",
    featured: true,
    status: "live",
  },
  {
    slug: "chronos-watch",
    title: "Chronos · Calibre 07",
    category: "Landings",
    tagline: "Landing de lujo con reloj 3D real.",
    description:
      "Reloj 3D interactivo embebido (modelo glTF) que marca la hora real: gíralo, haz zoom. Tema oscuro y oro, nivel marca de relojería.",
    url: "https://chronos-watch-demo.web.app",
    image: "shots/chronos.png",
    tags: ["Next.js", "3D / WebGL", "react-three-fiber"],
    accent: "#c9a24a",
    status: "live",
  },
  {
    slug: "fall-line-house",
    title: "Fall Line House",
    category: "Landings",
    tagline: "Monográfico editorial de arquitectura.",
    description:
      "Landing de una casa brutalista ficticia con estética suiza de alta gama: grid asimétrico, detalles blueprint y revelados al hacer scroll.",
    url: "https://fall-line-house-demo.web.app",
    image: "shots/fallline.png",
    tags: ["Next.js", "Editorial", "Framer Motion"],
    accent: "#c87d2f",
    status: "live",
  },
  {
    slug: "servicios",
    title: "Páginas web y chatbots a medida",
    category: "Servicios",
    tagline: "Tu negocio, online y vendiendo.",
    description:
      "Servicio freelance: landings animadas, chatbots de WhatsApp y automatización con IA para negocios locales. Con planes cerrados.",
    url: "https://edison-servicios.web.app",
    image: "shots/servicios.png",
    tags: ["Freelance", "Landings", "Chatbot"],
    accent: "#00d3a7",
    featured: true,
    status: "live",
  },
  {
    slug: "mentesdeexito",
    title: "MentesdeÉxito",
    category: "Contenido",
    tagline: "Canal de mentalidad y riqueza.",
    description:
      "Canal de YouTube con resúmenes analíticos y contenido de crecimiento, producido con IA (voz, guion y edición). Formato de 8 min + shorts.",
    tags: ["YouTube", "IA", "Guion + voz"],
    accent: "#ff5c7c",
    status: "wip",
  },
  {
    slug: "bot-telegram-ia",
    title: "Bot de Telegram con IA",
    category: "Automatización",
    tagline: "Un asistente que responde solo, 24/7.",
    description:
      "Bot de Telegram conectado a IA: entiende lo que le escriben y responde solo, sin que estés pendiente. Atiende consultas, ejecuta tareas y organiza el trabajo por temas. Lo uso a diario para controlar mi PC por chat desde el celular. Se adapta a cualquier negocio para atención automática.",
    tags: ["Telegram", "IA", "Bot 24/7", "Automatización"],
    accent: "#229ED9",
    featured: true,
    status: "live",
  },
  {
    slug: "automatizacion",
    title: "Automatización con IA",
    category: "Automatización",
    tagline: "Robots que trabajan por ti.",
    description:
      "Diario de trading en vivo, subidor automático a YouTube, conector de WhatsApp para avisos y pipelines de contenido — todo orquestado con IA.",
    tags: ["Sheets", "Bots", "WhatsApp API"],
    accent: "#ffcf5c",
    status: "wip",
  },
];

export const stats = [
  { to: 15, suffix: "+", label: "Proyectos creados" },
  { to: 9, suffix: "", label: "Apps en producción" },
  { to: 5, suffix: "", label: "Canales de contenido" },
  { to: 100, suffix: "%", label: "Hecho con IA" },
];
