/**
 * Single source of truth for all portfolio content.
 * Components stay presentational; edit copy here.
 */

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

/** A string available in every supported locale. */
export type Localized = Record<Locale, string>;

export type Tone = "success" | "warning" | "info" | "muted";

export interface Profile {
  name: string;
  handle: string;
  host: string;
  role: Localized;
  bio: Localized;
  status: Localized;
  email: string;
  location: Localized;
  siteUrl: string;
  socials: { label: string; href: string; display: string }[];
}

export interface Metric {
  tag: string;
  label: Localized;
}

export interface ResumeFile {
  id: string;
  label: Localized;
  langs: string;
  href: string;
}

export interface ProjectHighlight {
  value: string;
  label: Localized;
  tone: Exclude<Tone, "muted">;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  badge: string;
  tone: Exclude<Tone, "muted">;
  url?: string;
  role: Localized;
  summary: Localized;
  problem: Localized;
  architecture: Localized;
  impact: Localized;
  highlights: ProjectHighlight[];
  stack: string[];
}

export interface Experience {
  company: string;
  role: Localized;
  period: Localized;
  location: Localized;
  summary: Localized;
  tone: Tone;
}

export interface StackGroup {
  key: string;
  items: string[];
}

export interface CliCommand {
  name: string;
  description: Localized;
}

/* -------------------------------------------------------------------------- */

export const profile: Profile = {
  name: "Daniel Montes",
  handle: "daniel",
  host: "montes-dev",
  role: {
    en: "Full Stack & Frontend Engineer",
    es: "Ingeniero Full Stack & Frontend",
  },
  bio: {
    en: "4+ years of experience architecting, optimizing, and deploying fast, scalable web and mobile applications in production.",
    es: "Más de 4 años diseñando, optimizando y desplegando aplicaciones web y móviles rápidas y escalables en producción.",
  },
  status: {
    en: "status: open-to-work • Frontend & Full Stack",
    es: "estado: disponible • Frontend & Full Stack",
  },
  email: "angel.montes0498@gmail.com",
  location: {
    en: "Guadalajara, MX — Available Worldwide Remote",
    es: "Guadalajara, MX — Disponible Remoto Global",
  },
  siteUrl: "https://danielmontes.com.mx",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/DaniDeveloper11",
      display: "github.com/DaniDeveloper11",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/daniel-montes-28686a258/",
      display: "linkedin.com/in/daniel-montes-28686a258",
    },
  ],
};

export const metrics: Metric[] = [
  {
    tag: "[PERF]",
    label: { en: "-50% initial JS bundle payload", es: "-50% peso inicial del bundle JS" },
  },
  {
    tag: "[VITALS]",
    label: { en: "LCP reduced from 4s to <2s", es: "LCP reducido de 4s a <2s" },
  },
  {
    tag: "[PROD]",
    label: { en: "476+ businesses served live", es: "476+ negocios activos en producción" },
  },
];

export const resumes: ResumeFile[] = [
  {
    id: "frontend",
    label: { en: "Frontend Resume", es: "CV Frontend" },
    langs: "EN",
    href: "/resume/Daniel_Montes_Frontend_Resume.pdf",
  },
  {
    id: "fullstack",
    label: { en: "Full Stack Resume", es: "CV Full Stack" },
    langs: "EN/ES",
    href: "/resume/Daniel_Montes_FullStack_Resume.pdf",
  },
];

export const projects: Project[] = [
  {
    slug: "mandaditoz",
    index: "01",
    title: "Mandaditoz.com — Local Commerce Directory & Android App",
    badge: "[LIVE]",
    tone: "success",
    url: "https://mandaditoz.com",
    role: {
      en: "Founder & Lead Full Stack Engineer • Production (Jalisco, MX)",
      es: "Fundador & Ingeniero Full Stack Líder • Producción (Jalisco, MX)",
    },
    summary: {
      en: "SSR web platform + hybrid Android app (Capacitor) serving 476+ local businesses across Jalisco with per-city SEO routing, faceted search, real-time business hours, WebView Google Auth, owner analytics dashboard, and automated WhatsApp outreach via n8n.",
      es: "Plataforma web SSR + app híbrida Android (Capacitor) que atiende a más de 476 negocios en Jalisco con rutas SEO por ciudad, búsqueda facetada, horarios en tiempo real, Google Auth en WebView, analíticas y automatización por WhatsApp con n8n.",
    },
    problem: {
      en: "Local businesses across Jalisco lacked a fast, mobile-first directory with accurate real-time operating hours and city-level organic discoverability.",
      es: "Los negocios locales de Jalisco no contaban con un directorio rápido y mobile-first con horarios precisos en tiempo real y visibilidad orgánica por ciudad.",
    },
    architecture: {
      en: "SSR web platform paired with a hybrid Android app via Capacitor. Per-city SEO routing, PostgreSQL faceted search, WebView-compatible Google Auth (id_token), an owner analytics dashboard, containerized VPS deployment with Docker, and automated WhatsApp onboarding via n8n.",
      es: "Plataforma web SSR junto a una app híbrida Android con Capacitor. Rutas SEO por ciudad, búsqueda facetada en PostgreSQL, Google Auth compatible con WebView (id_token), dashboard de analíticas para dueños, despliegue en VPS con Docker y onboarding automatizado por WhatsApp con n8n.",
    },
    impact: {
      en: "Serving 476+ active local businesses across Jalisco with sub-second city/category filtering, live open/closed status indicators, and automated merchant outreach.",
      es: "Más de 476 negocios activos en Jalisco con filtrado por ciudad/categoría en menos de un segundo, indicadores de abierto/cerrado en vivo y contacto automatizado con comercios.",
    },
    highlights: [
      { value: "476+", label: { en: "Businesses served live", es: "Negocios en producción" }, tone: "success" },
      { value: "SSR + APK", label: { en: "Web & Capacitor Android", es: "Web & Android con Capacitor" }, tone: "info" },
      { value: "n8n", label: { en: "Automated WhatsApp outreach", es: "Contacto automático por WhatsApp" }, tone: "warning" },
    ],
    stack: ["TypeScript", "SSR", "Capacitor", "Node.js", "PostgreSQL", "Docker", "n8n"],
  },
  {
    slug: "sombra-de-colores",
    index: "02",
    title: "Sombra de Colores — Digital Event Invitations Platform",
    badge: "[SERVERLESS + IaC]",
    tone: "info",
    url: "https://evento.casa/",
    role: {
      en: "Full Stack & Infrastructure Engineer • Sep – Dec 2026 • 130+ commits",
      es: "Ingeniero Full Stack & Infraestructura • Sep – Dic 2026 • 130+ commits",
    },
    summary: {
      en: "Multi-tenant platform for weddings, XV años, communions and birthdays: every invitation is its own site on its own subdomain, built from a shared component core. One Cloudflare Worker API (D1 + R2) serves every event, and all infrastructure — Pages, DNS, domains, D1 and R2 — is managed with Terraform.",
      es: "Plataforma multi-evento para bodas, XV años, comuniones y cumpleaños: cada invitación es un sitio propio en su subdominio, construido sobre un núcleo de componentes compartido. Una sola API en Cloudflare Workers (D1 + R2) atiende todos los eventos, y toda la infraestructura — Pages, DNS, dominios, D1 y R2 — se administra con Terraform.",
    },
    problem: {
      en: "Each new client invitation meant hand-building a site, wiring up RSVPs and provisioning hosting and DNS by hand. Hosts also needed a private way to track confirmations and collect guests' photos during the event.",
      es: "Cada invitación nueva implicaba armar un sitio a mano, conectar la confirmación de asistencia y configurar hosting y DNS manualmente. Además, los festejados necesitaban una forma privada de dar seguimiento a las confirmaciones y reunir las fotos de los invitados durante el evento.",
    },
    architecture: {
      en: "npm-workspaces monorepo: a core package (shared components, theme and Vite config), a base template and one standalone Vite + Alpine.js project per invitation. A single serverless Cloudflare Worker API backs every event, with D1 (SQLite) for data and R2 for photo storage. Terraform provisions Cloudflare Pages, DNS, custom domains, D1 and R2, and CLI scripts scaffold invitations, import guest lists from CSV, toggle photo walls and generate QR codes. Security: short guest codes scoped to a single pass, long host tokens stored only as hashes, per-guest and per-event rate limiting, and an upload window from the event day until 3 days after.",
      es: "Monorepo con npm workspaces: un paquete core (componentes, tema y configuración de Vite compartidos), una plantilla base y un proyecto Vite + Alpine.js independiente por invitación. Una sola API serverless en Cloudflare Workers atiende todos los eventos, con D1 (SQLite) para los datos y R2 para las fotos. Terraform aprovisiona Cloudflare Pages, DNS, dominios, D1 y R2, y scripts de CLI crean invitaciones, importan invitados desde CSV, activan los muros de fotos y generan los códigos QR. Seguridad: códigos cortos que solo abren el propio pase, tokens largos de festejados guardados solo como hash, rate limiting por invitado y por evento, y subida de fotos abierta del día del evento hasta 3 días después.",
    },
    impact: {
      en: "Launching a new invitation takes minutes: one command scaffolds it, one config file holds the event data and Terraform publishes it to its subdomain. Guests RSVP with personal passes and fill a live photo wall from their phones (resized, thumbnailed and EXIF/GPS-stripped in the browser), while hosts get a dashboard with totals, WhatsApp reminders via Twilio, CSV export and ZIP photo downloads.",
      es: "Publicar una invitación nueva toma minutos: un comando la genera, un solo archivo de configuración guarda los datos del evento y Terraform la publica en su subdominio. Los invitados confirman con pases personales y llenan un muro de fotos en vivo desde su teléfono (redimensionadas, con miniatura y sin EXIF/ubicación desde el navegador), mientras los festejados tienen un panel con totales, recordatorios por WhatsApp con Twilio, exportación a CSV y descarga de fotos en ZIP.",
    },
    highlights: [
      { value: "Terraform", label: { en: "Pages, DNS, D1 & R2 as code", es: "Pages, DNS, D1 y R2 como código" }, tone: "warning" },
      { value: "1 Worker", label: { en: "Serverless API for every event", es: "API serverless para todos los eventos" }, tone: "info" },
      { value: "Minutes", label: { en: "From command to live subdomain", es: "Del comando al subdominio en vivo" }, tone: "success" },
    ],
    stack: [
      "Vite",
      "Alpine.js",
      "Tailwind CSS v4",
      "Cloudflare Pages",
      "Cloudflare Workers",
      "D1",
      "R2",
      "Terraform",
      "Twilio (WhatsApp)",
      "Node.js",
    ],
  },
  {
    slug: "tequila",
    index: "03",
    title: "Tequila Production Traceability Platform",
    badge: "[PRODUCTION B2B]",
    tone: "warning",
    role: {
      en: "Full Stack Engineer • Industrial B2B SaaS",
      es: "Ingeniero Full Stack • SaaS industrial B2B",
    },
    summary: {
      en: "End-to-end industrial SaaS digitizing agave-to-bottle production workflows and replacing manual spreadsheets. Tracks critical regulatory metrics (°Brix, batch temperatures) with automated reporting.",
      es: "SaaS industrial integral que digitaliza el flujo de producción del agave a la botella reemplazando hojas de cálculo. Monitorea métricas regulatorias (°Brix, temperaturas de lote) con reportes automatizados.",
    },
    problem: {
      en: "Agave-to-bottle production was tracked in manual spreadsheets, making regulatory metrics like °Brix and batch temperatures error-prone and slow to report.",
      es: "La producción del agave a la botella se registraba en hojas de cálculo manuales, haciendo que métricas regulatorias como °Brix y temperaturas de lote fueran propensas a errores y lentas de reportar.",
    },
    architecture: {
      en: "Nuxt 3 + Tailwind CSS frontend over an Express REST API with Sequelize models on PostgreSQL, modeling each production stage as a traceable batch. n8n workflows generate and distribute automated reports.",
      es: "Frontend en Nuxt 3 + Tailwind CSS sobre una API REST en Express con modelos Sequelize en PostgreSQL, modelando cada etapa de producción como un lote trazable. Flujos de n8n generan y distribuyen reportes automatizados.",
    },
    impact: {
      en: "Replaced spreadsheet workflows with end-to-end digital traceability, giving the plant a single source of truth for regulatory metrics and automated reporting.",
      es: "Reemplazó los flujos en hojas de cálculo con trazabilidad digital de punta a punta, dando a la planta una única fuente de verdad para métricas regulatorias y reportes automatizados.",
    },
    highlights: [
      { value: "°Brix", label: { en: "Regulatory metrics tracked", es: "Métricas regulatorias" }, tone: "warning" },
      { value: "B2B", label: { en: "Industrial SaaS in production", es: "SaaS industrial en producción" }, tone: "info" },
      { value: "n8n", label: { en: "Automated reporting", es: "Reportes automatizados" }, tone: "success" },
    ],
    stack: ["Nuxt 3", "Tailwind CSS", "Express", "Sequelize", "PostgreSQL", "n8n"],
  },
  {
    slug: "mueblesamerica",
    index: "04",
    title: "Enterprise Live-Search Engine (mueblesamerica.mx)",
    badge: "[ENTERPRISE]",
    tone: "info",
    url: "https://mueblesamerica.mx",
    role: {
      en: "Full Stack Developer • Mavi de Occidente",
      es: "Desarrollador Full Stack • Mavi de Occidente",
    },
    summary: {
      en: "Real-time Elasticsearch autocomplete and faceted search engine replacing Magento's native search. Designed index data models, relevance rules, and low-latency API connected to a reactive Vue 3 / Quasar UI.",
      es: "Motor de búsqueda en vivo y autocompletado con Elasticsearch reemplazando la búsqueda nativa de Magento. Modelado de índices, reglas de relevancia y API de baja latencia conectada a Vue 3 / Quasar.",
    },
    problem: {
      en: "Magento's native search couldn't deliver fast, relevant autocomplete or faceted filtering for a large enterprise furniture catalog.",
      es: "La búsqueda nativa de Magento no ofrecía autocompletado rápido y relevante ni filtrado facetado para un catálogo empresarial de muebles.",
    },
    architecture: {
      en: "Elasticsearch index data models with custom relevance rules, a low-latency Node.js/Express search API, and a reactive Vue 3 + Quasar UI with live autocomplete and facets.",
      es: "Modelos de índices en Elasticsearch con reglas de relevancia personalizadas, una API de búsqueda de baja latencia en Node.js/Express y una UI reactiva en Vue 3 + Quasar con autocompletado y facetas en vivo.",
    },
    impact: {
      en: "Replaced the native search end-to-end with real-time autocomplete and faceted results across frontend, API, and indexing layers.",
      es: "Reemplazó la búsqueda nativa de punta a punta con autocompletado en tiempo real y resultados facetados en las capas de frontend, API e indexación.",
    },
    highlights: [
      { value: "Elastic", label: { en: "Real-time autocomplete", es: "Autocompletado en tiempo real" }, tone: "info" },
      { value: "Facets", label: { en: "Faceted catalog search", es: "Búsqueda facetada" }, tone: "success" },
      { value: "Vue 3", label: { en: "Reactive Quasar UI", es: "UI reactiva con Quasar" }, tone: "warning" },
    ],
    stack: ["Vue 3", "Quasar", "Node.js", "Express", "Elasticsearch"],
  },
];

export const experience: Experience[] = [
  {
    company: "eFirma.com",
    role: { en: "Full Stack & Frontend Engineer", es: "Ingeniero Full Stack & Frontend" },
    period: { en: "Jun 2025 – Present", es: "Jun 2025 – Actualidad" },
    location: { en: "Remote", es: "Remoto" },
    summary: {
      en: "Zero-downtime migration of 40+ legacy interfaces to Alpine.js, Tailwind & Go templates; unified build bundle cutting JS payload by ~50%; LCP improved from ~4s to <2s via SSR & GCS; built B2B PDF editor and sequential signing workflows.",
      es: "Migración sin tiempo de inactividad de más de 40 interfaces a Alpine.js, Tailwind y plantillas Go; bundle unificado reduciendo ~50% el payload JS; LCP mejorado de ~4s a <2s con SSR y GCS; editor PDF B2B y flujos de firma secuencial.",
    },
    tone: "success",
  },
  {
    company: "Mavi de Occidente",
    role: { en: "Full Stack Developer", es: "Desarrollador Full Stack" },
    period: { en: "Jun 2024 – Jun 2025", es: "Jun 2024 – Jun 2025" },
    location: { en: "Guadalajara, MX", es: "Guadalajara, MX" },
    summary: {
      en: "Architected real-time Elasticsearch live-search engine across frontend, API, and indexing layers.",
      es: "Arquitectura de motor de búsqueda en tiempo real con Elasticsearch en capas de frontend, API e indexación.",
    },
    tone: "info",
  },
  {
    company: "HP High Power of Mexico",
    role: { en: "Frontend Developer", es: "Desarrollador Frontend" },
    period: { en: "Oct 2023 – May 2024", es: "Oct 2023 – May 2024" },
    location: { en: "Guadalajara, MX", es: "Guadalajara, MX" },
    summary: {
      en: "Built offline-first mobile logistics module (Vue, Vuetify, Express) with background sync on reconnection.",
      es: "Módulo móvil logístico offline-first (Vue, Vuetify, Express) con sincronización en segundo plano al reconectar.",
    },
    tone: "info",
  },
  {
    company: "IBM Guadalajara",
    role: { en: "Test Analyst", es: "Analista de Pruebas" },
    period: { en: "Jun 2023 – Oct 2023", es: "Jun 2023 – Oct 2023" },
    location: { en: "Guadalajara, MX", es: "Guadalajara, MX" },
    summary: {
      en: "Automated server validation and regression testing pipelines using Python scripts.",
      es: "Automatización de validación de servidores y pruebas de regresión mediante scripts en Python.",
    },
    tone: "muted",
  },
];

export const stack: StackGroup[] = [
  {
    key: "frontend",
    items: ["TypeScript", "JavaScript (ES6+)", "Vue 3", "Nuxt 3", "React", "Next.js", "Tailwind CSS", "Alpine.js", "Capacitor"],
  },
  {
    key: "backend_search",
    items: ["Node.js", "Express", "Go", "REST APIs", "GraphQL", "Elasticsearch", "Laravel", "Strapi"],
  },
  { key: "databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  {
    key: "devops_tools",
    items: ["Docker", "Linux", "CI/CD", "Git", "Terraform", "Cloudflare", "Railway", "n8n", "Playwright", "Neovim", "Postman", "Insomnia"],
  },
];

/* ---------------------------------- about --------------------------------- */

export interface About {
  headline: Localized;
  paragraphs: Localized[];
  /** `neofetch`-style key/value profile card. */
  fetch: { key: string; value: Localized }[];
}

export const about: About = {
  headline: {
    en: "I build fast, production-grade web platforms — from the first pixel to the infrastructure behind it.",
    es: "Construyo plataformas web rápidas y listas para producción — desde el primer pixel hasta la infraestructura que las sostiene.",
  },
  paragraphs: [
    {
      en: "I'm a Full Stack & Frontend Engineer based in Guadalajara, Mexico, with 4+ years shipping web and mobile applications to production. I care about the parts users feel but rarely see: bundle size, Core Web Vitals, and interfaces that stay fast on real devices and real networks.",
      es: "Soy Ingeniero Full Stack & Frontend en Guadalajara, México, con más de 4 años llevando aplicaciones web y móviles a producción. Me importan las partes que los usuarios sienten aunque casi nunca ven: el peso del bundle, los Core Web Vitals y las interfaces que siguen siendo rápidas en dispositivos y redes reales.",
    },
    {
      en: "I started at IBM automating server validation and regression testing with Python — that's where I picked up the habit of making things measurable. From there I built an offline-first logistics module at HP High Power of Mexico and architected a real-time Elasticsearch search engine at Mavi de Occidente.",
      es: "Empecé en IBM automatizando validación de servidores y pruebas de regresión con Python — ahí adquirí el hábito de hacer todo medible. Después construí un módulo logístico offline-first en HP High Power of Mexico y diseñé un motor de búsqueda en tiempo real con Elasticsearch en Mavi de Occidente.",
    },
    {
      en: "Today at eFirma.com I work on frontend modernization: migrating 40+ legacy interfaces with zero downtime, cutting the initial JS payload by ~50% and bringing LCP from ~4s to under 2s.",
      es: "Hoy en eFirma.com trabajo en la modernización del frontend: migrando más de 40 interfaces legacy sin tiempo de inactividad, reduciendo ~50% el JS inicial y llevando el LCP de ~4s a menos de 2s.",
    },
    {
      en: "Outside my day job I build and run my own products: Mandaditoz.com, a local commerce directory serving 476+ businesses, and Sombra de Colores, a serverless invitations platform on Cloudflare managed end-to-end with Terraform.",
      es: "Fuera de mi trabajo construyo y opero mis propios productos: Mandaditoz.com, un directorio de comercio local con más de 476 negocios, y Sombra de Colores, una plataforma serverless de invitaciones en Cloudflare administrada de punta a punta con Terraform.",
    },
  ],
  fetch: [
    { key: "role", value: { en: "Full Stack & Frontend Engineer", es: "Ingeniero Full Stack & Frontend" } },
    { key: "location", value: { en: "Guadalajara, MX (UTC-6)", es: "Guadalajara, MX (UTC-6)" } },
    { key: "uptime", value: { en: "4+ years in production", es: "4+ años en producción" } },
    { key: "ide", value: { en: "terminal · neovim", es: "terminal · neovim" } },
    { key: "ai", value: { en: "Claude Code · opencode · Gemini CLI", es: "Claude Code · opencode · Gemini CLI" } },
    { key: "frontend", value: { en: "TypeScript · Vue · React · Alpine", es: "TypeScript · Vue · React · Alpine" } },
    { key: "backend", value: { en: "Node.js · Go · Elasticsearch", es: "Node.js · Go · Elasticsearch" } },
    { key: "infra", value: { en: "Docker · Terraform · Cloudflare", es: "Docker · Terraform · Cloudflare" } },
    { key: "status", value: { en: "open-to-work (remote)", es: "disponible (remoto)" } },
  ],
};

/* ----------------------------------- uses ---------------------------------- */

export interface UsesGroup {
  key: string;
  title: Localized;
  items: { name: string; description: Localized }[];
}

export const uses: UsesGroup[] = [
  {
    key: "terminal_ide",
    title: {
      en: "Terminal IDE — my whole IDE lives in the terminal",
      es: "IDE en la terminal — todo mi entorno vive en la terminal",
    },
    items: [
      {
        name: "Neovim",
        description: {
          en: "Primary editor at the core of my terminal-based IDE — keyboard-driven and fast.",
          es: "Editor principal y núcleo de mi IDE en la terminal — manejado con teclado y rápido.",
        },
      },
      {
        name: "Git",
        description: {
          en: "Version control for everything, infrastructure included.",
          es: "Control de versiones para todo, incluida la infraestructura.",
        },
      },
      {
        name: "lazygit",
        description: {
          en: "Terminal UI for Git — staging hunks, rebasing and resolving conflicts without leaving the terminal.",
          es: "Interfaz de terminal para Git — stage por bloques, rebase y conflictos sin salir de la terminal.",
        },
      },
      {
        name: "lazydocker",
        description: {
          en: "Terminal UI for Docker — containers, logs and stats at a glance.",
          es: "Interfaz de terminal para Docker — contenedores, logs y métricas de un vistazo.",
        },
      },
    ],
  },
  {
    key: "ai",
    title: { en: "AI-assisted development", es: "Desarrollo asistido por IA" },
    items: [
      {
        name: "Claude Code",
        description: {
          en: "Agentic coding in the terminal — planning, refactors and reviews alongside Neovim.",
          es: "Programación con agentes en la terminal — planeación, refactors y revisiones junto a Neovim.",
        },
      },
      {
        name: "opencode",
        description: {
          en: "Open-source terminal coding agent, model-agnostic.",
          es: "Agente de código open source para la terminal, compatible con varios modelos.",
        },
      },
      {
        name: "Gemini CLI",
        description: {
          en: "Google's terminal agent for a second opinion, research and long-context work.",
          es: "El agente de Google para la terminal: segunda opinión, investigación y contexto largo.",
        },
      },
      {
        name: "herdr",
        description: {
          en: "Terminal multiplexer for running several coding agents side by side and tracking their state.",
          es: "Multiplexor de terminal para correr varios agentes de código en paralelo y ver su estado.",
        },
      },
      {
        name: "MCP & Skills",
        description: {
          en: "Model Context Protocol servers and custom skills that connect agents to my tools and workflows.",
          es: "Servidores MCP y skills personalizadas que conectan a los agentes con mis herramientas y flujos.",
        },
      },
    ],
  },
  {
    key: "testing_apis",
    title: { en: "Testing & APIs", es: "Pruebas y APIs" },
    items: [
      {
        name: "Playwright",
        description: {
          en: "End-to-end browser testing and UI verification across engines.",
          es: "Pruebas end-to-end en navegador y verificación de UI en varios motores.",
        },
      },
      {
        name: "Postman",
        description: {
          en: "Designing, documenting and sharing REST API collections.",
          es: "Diseño, documentación y colecciones compartidas de APIs REST.",
        },
      },
      {
        name: "Insomnia",
        description: {
          en: "Lightweight REST & GraphQL client for quick API debugging.",
          es: "Cliente ligero de REST y GraphQL para depurar APIs rápidamente.",
        },
      },
    ],
  },
  {
    key: "infra_deploy",
    title: { en: "Infrastructure & deploy", es: "Infraestructura y despliegue" },
    items: [
      {
        name: "Terraform",
        description: {
          en: "Infrastructure as code — Cloudflare Pages, DNS, domains, D1 and R2.",
          es: "Infraestructura como código — Cloudflare Pages, DNS, dominios, D1 y R2.",
        },
      },
      {
        name: "Cloudflare",
        description: {
          en: "Pages, Workers, D1 and R2 for edge-first serverless apps.",
          es: "Pages, Workers, D1 y R2 para apps serverless en el edge.",
        },
      },
      {
        name: "Docker",
        description: {
          en: "Containerized services and reproducible deployments on VPS.",
          es: "Servicios en contenedores y despliegues reproducibles en VPS.",
        },
      },
      {
        name: "Railway",
        description: {
          en: "Fast deploys for side services and prototypes.",
          es: "Despliegues rápidos para servicios secundarios y prototipos.",
        },
      },
      {
        name: "Linux",
        description: {
          en: "Servers, shells and everything in between.",
          es: "Servidores, shells y todo lo que hay en medio.",
        },
      },
    ],
  },
  {
    key: "automation",
    title: { en: "Automation", es: "Automatización" },
    items: [
      {
        name: "n8n",
        description: {
          en: "Workflow automation — WhatsApp outreach and automated reporting.",
          es: "Automatización de flujos — contacto por WhatsApp y reportes automáticos.",
        },
      },
    ],
  },
];

/* --------------------------------- pages ----------------------------------- */

export const pages = {
  about: {
    command: "cat about.md",
    title: { en: "About", es: "Sobre mí" },
    description: {
      en: "Full Stack & Frontend Engineer in Guadalajara, MX — performance, Core Web Vitals and production infrastructure.",
      es: "Ingeniero Full Stack & Frontend en Guadalajara, MX — rendimiento, Core Web Vitals e infraestructura en producción.",
    },
  },
  projects: {
    command: "ls -la ./projects",
    title: { en: "Projects", es: "Proyectos" },
    headline: {
      en: "Things I've shipped to production.",
      es: "Cosas que he llevado a producción.",
    },
    description: {
      en: "Production case studies — from local commerce and event platforms to industrial SaaS and enterprise search. Each one broken down as problem, architecture and impact.",
      es: "Casos de estudio en producción — desde comercio local y plataformas de eventos hasta SaaS industrial y búsqueda empresarial. Cada uno desglosado en problema, arquitectura e impacto.",
    },
  },
  uses: {
    command: "cat ~/.config/uses.toml",
    title: { en: "Uses", es: "Herramientas" },
    headline: {
      en: "Tools I use to build, test and ship.",
      es: "Las herramientas con las que construyo, pruebo y publico.",
    },
    description: {
      en: "My whole IDE lives in the terminal: Neovim, AI coding agents, testing tools and the infrastructure behind my day-to-day work.",
      es: "Todo mi IDE vive en la terminal: Neovim, agentes de IA para programar, herramientas de prueba y la infraestructura detrás de mi trabajo diario.",
    },
  },
} as const;

export const cliCommands: CliCommand[] = [
  { name: "help", description: { en: "list available commands", es: "lista los comandos disponibles" } },
  { name: "whoami", description: { en: "who is Daniel?", es: "¿quién es Daniel?" } },
  { name: "projects", description: { en: "list production case studies", es: "lista los casos de estudio" } },
  { name: "open <project>", description: { en: "open a case study (e.g. open mandaditoz)", es: "abre un caso de estudio (ej. open mandaditoz)" } },
  { name: "cd <page>", description: { en: "navigate: about, projects, uses, ~", es: "navega: about, projects, uses, ~" } },
  { name: "pwd", description: { en: "print current page", es: "muestra la página actual" } },
  { name: "experience", description: { en: "show career git log", es: "muestra el git log de carrera" } },
  { name: "stack", description: { en: "print stack.json", es: "imprime stack.json" } },
  { name: "contact", description: { en: "show contact channels", es: "muestra los canales de contacto" } },
  { name: "clear", description: { en: "clear the terminal", es: "limpia la terminal" } },
  { name: "sudo hire-daniel", description: { en: "you know you want to", es: "sabes que quieres hacerlo" } },
];

/** UI strings that are not tied to a specific content entity. */
export const ui = {
  downloadCv: { en: "Download CV (PDF)", es: "Descargar CV (PDF)" },
  copied: { en: "Copied!", es: "¡Copiado!" },
  copiedToast: { en: "[OK] Copied to clipboard", es: "[OK] Copiado al portapapeles" },
  cliHint: { en: "zsh • press / to open CLI", es: "zsh • presiona / para abrir CLI" },
  cliReady: {
    en: "Interactive portfolio shell ready. Type help or click a quick command above.",
    es: "Shell interactiva lista. Escribe help o usa un comando rápido de arriba.",
  },
  cliPlaceholder: {
    en: "Type a command (e.g. help, whoami, projects, open mandaditoz)...",
    es: "Escribe un comando (ej. help, whoami, projects, open mandaditoz)...",
  },
  run: { en: "Run", es: "Ejecutar" },
  close: { en: "Close", es: "Cerrar" },
  visit: { en: "Visit", es: "Visitar" },
  problem: { en: "PROBLEM", es: "PROBLEMA" },
  architecture: { en: "ARCHITECTURE", es: "ARQUITECTURA" },
  impact: { en: "IMPACT", es: "IMPACTO" },
  commits: { en: "commits", es: "commits" },
  builtBy: { en: "Built by", es: "Desarrollado por" },
  skipToContent: { en: "Skip to content", es: "Saltar al contenido" },
  caseStudy: { en: "Full case study", es: "Caso de estudio completo" },
  backToProjects: { en: "cd ../projects", es: "cd ../projects" },
  prevProject: { en: "prev", es: "anterior" },
  nextProject: { en: "next", es: "siguiente" },
  menu: { en: "menu", es: "menú" },
  work: { en: "Work", es: "Experiencia" },
  connect: { en: "Connect", es: "Contacto" },
  emailMe: { en: "Email me", es: "Escríbeme" },
  notFound: { en: "No such file or directory", es: "No existe el archivo o directorio" },
} satisfies Record<string, Localized>;

export const t = (value: Localized, locale: Locale): string => value[locale];
