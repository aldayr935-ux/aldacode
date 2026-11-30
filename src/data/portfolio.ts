import type { PortfolioItem } from "@/types";

export const portfolioItems: PortfolioItem[] = [
  {
    id: "samay",
    tag: "Landing Page",
    title: "Consultorio SAMAY",
    desc: "Sitio web para consultorio de nutrición, con presentación de servicios, testimonios y llamado a la acción para agendar citas.",
    href: "https://samaynutricion.com",
    imgClass: "portfolio-img--1",
    image: "/img/samay.webp",
    label: "Consultorio SAMAY",
    year: "2025",
    client: "Consultorio SAMAY",
    category: "Sitio web",
    services: ["Diseño Web", "SEO & Performance", "Formularios"],
    stack: ["HTML", "CSS3", "JAVASCRIPT", "NETLIFY"],
    challenge:
      "El consultorio necesitaba una presencia digital que transmitiera confianza y cercanía, y que facilitara que nuevas pacientes conocieran los servicios y agendaran una cita sin fricción.",
    solution:
      "Diseñamos una landing page cálida y clara, con jerarquía visual enfocada en los servicios, prueba social y llamados a la acción constantes hacia el agendado de citas.",
    highlights: [
      { value: "Diseño a medida", label: "Identidad de marca" },
      { value: "Mobile-first", label: "Experiencia responsive" },
      { value: "SEO base", label: "Optimización técnica" },
    ],
    seoTitle: "Consultorio SAMAY — Caso de estudio",
    seoDescription:
      "Landing page para consultorio de nutrición: diseño a medida, enfoque en conversión y agendado de citas. Caso de estudio de ALDACODE.",
  },
  {
    id: "burg-n-ribs",
    tag: "Landing + menú digital",
    title: "Burg N' Ribs",
    desc: "Sitio web para restaurante con menú digital accesible por QR, formulario de reservación y enlace directo a Google Maps.",
    href: "https://burgnribs.netlify.app",
    imgClass: "portfolio-img--2",
    image: "/img/burgnribs.webp",
    label: "Burg N' Ribs",
    year: "2025",
    client: "Burg N' Ribs",
    category: "Restaurante",
    services: ["Diseño Web", "Menú digital QR", "Reservaciones", "Google Maps"],
    stack: ["React", "Tailwind CSS", "Netlify"],
    challenge:
      "El restaurante quería mostrar su menú de forma clara y moderna, reducir el uso de menús impresos y facilitar las reservaciones desde el teléfono.",
    solution:
      "Construimos una landing visual con menú digital consultable por QR, sección de promociones, formulario de reservación y ubicación integrada con Google Maps.",
    highlights: [
      { value: "Menú QR", label: "Consulta sin contacto" },
      { value: "Reservaciones", label: "Formulario directo" },
      { value: "Google Maps", label: "Cómo llegar" },
    ],
    seoTitle: "Burg N' Ribs — Caso de estudio",
    seoDescription:
      "Sitio web para restaurante con menú digital por QR, reservaciones y ubicación integrada. Caso de estudio de ALDACODE.",
  },
  {
    id: "trackon",
    tag: "App Fullstack",
    title: "TRACKON — Dashboard Logístico",
    desc: "Dashboard de logística fullstack con autenticación, API REST y despliegue en producción para gestión de envíos y operaciones.",
    href: "https://trackon-dashboard.vercel.app/",
    imgClass: "portfolio-img--3",
    image: "/img/trackon.webp",
    label: "Trackon",
    year: "2025",
    client: "TRACKON",
    category: "Aplicación web",
    services: ["Desarrollo a Medida", "Dashboard", "API REST", "Autenticación"],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Railway",
      "Vercel",
    ],
    challenge:
      "La operación logística necesitaba centralizar información de envíos y usuarios en una herramienta segura, con roles diferenciados y una API que pudiera crecer con el negocio.",
    solution:
      "Desarrollamos un dashboard fullstack con autenticación JWT, API REST de más de 15 endpoints y base de datos PostgreSQL, desplegado con Railway y Vercel.",
    highlights: [
      { value: "15+", label: "Endpoints REST" },
      { value: "JWT", label: "Autenticación segura" },
      { value: "Fullstack", label: "Deploy completo" },
    ],
    seoTitle: "TRACKON Dashboard Logístico — Caso de estudio",
    seoDescription:
      "Dashboard logístico fullstack con React, Node.js, PostgreSQL, autenticación JWT y API REST de más de 15 endpoints. Caso de estudio de ALDACODE.",
  },
  {
    id: "hospital-piedad",
    tag: "Sitio Multi Página",
    title: "Hospital Piedad",
    desc: "Sitio web institucional con página propia para cada sección, pensado para comunicar servicios médicos con claridad y confianza.",
    href: "https://hospital-piedad.netlify.app/",
    imgClass: "portfolio-img--4",
    image: "/img/hospital-piedad.webp",
    label: "Hospital Piedad",
    year: "2024",
    client: "Hospital Piedad",
    category: "Sitio institucional",
    services: ["Diseño Web", "Arquitectura multi-página", "Responsive"],
    stack: ["React", "CSS modular", "Netlify"],
    challenge:
      "El hospital requería organizar una gran cantidad de información médica y de servicios en un sitio claro, navegable y con una imagen institucional confiable.",
    solution:
      "Estructuramos el contenido en páginas independientes por sección, con navegación consistente, jerarquía de información y un diseño sobrio que transmite confianza.",
    highlights: [
      { value: "Multi-página", label: "Contenido organizado" },
      { value: "Institucional", label: "Imagen de confianza" },
      { value: "Responsive", label: "Accesible en todo" },
    ],
    seoTitle: "Hospital Piedad — Caso de estudio",
    seoDescription:
      "Sitio web institucional multi-página para hospital, con arquitectura de contenido clara, diseño sobrio y experiencia responsive. Caso de estudio de ALDACODE.",
  },
  {
    id: "financiapp",
    tag: "PWA Finanzas Personales",
    title: "FinanciApp",
    desc: "Aplicación web progresiva para el control de finanzas personales, instalable en el dispositivo y con funcionamiento tipo app.",
    href: "https://financiapp-nine.vercel.app/",
    imgClass: "portfolio-img--5",
    image: "/img/financiapp.png",
    label: "FinanciApp",
    year: "2024",
    client: "Proyecto propio",
    category: "Aplicación web",
    services: ["PWA", "Desarrollo a Medida", "UX/UI"],
    stack: ["React", "Vite", "VitePWA", "Vercel"],
    challenge:
      "Se buscaba una herramienta sencilla para registrar ingresos y gastos que se sintiera como una app nativa, sin depender de una tienda de aplicaciones.",
    solution:
      "Desarrollamos una PWA con React y VitePWA, instalable en el dispositivo, con una interfaz clara para el registro y consulta de finanzas personales.",
    highlights: [
      { value: "PWA", label: "Instalable" },
      { value: "Offline-ready", label: "Experiencia tipo app" },
      { value: "UX clara", label: "Registro sencillo" },
    ],
    seoTitle: "FinanciApp — Caso de estudio",
    seoDescription:
      "Aplicación web progresiva para finanzas personales construida con React, Vite y VitePWA. Caso de estudio de ALDACODE.",
  },
  {
    id: "serye",
    tag: "SERYE Marmol y azulejos",
    title: "SERYE Marmol y azulejos",
    desc: "Sitio web para negocio de instalación de mármol y azulejos, con galería de proyectos y formulario de contacto por WhatsApp.",
    href: "https://serye-instalaciones.com/",
    imgClass: "portfolio-img--6",
    image: "/img/serye.webp",
    label: "Serye",
    year: "2026",
    client: "Serye Marmol y azulejos",
    category: "Sitio web",
    services: ["Desarrollo a Medida", "UX/UI", "Responsive"],
    stack: ["React","CSS3", "Vite", "Vercel"],
    challenge:
      "El negocio necesitaba un sitio web que impulsara su presencia digital para la prospección de nuevos clientes dentro de la república mexicana.",
    solution:
      "Se desarrollo el sitio web usando un formato multisección con galería de proyectos, sección de servicios, información del negocio y formulario de contacto. El diseño se enfocó en el profesionalismo y la limpieza visual acorde a la identidad del negocio.",
    highlights: [
      { value: "Multisección", label: "Contenido organizado" },
      { value: "Empresarial", label: "Diseño profesional" },
      { value: "Responsive", label: "Accesible en todo" },
    ],
    seoTitle: "Serye Marmol y azulejos — Cliente",
    seoDescription:
      "Sitio web empresarial para negocio de instalación de marmol y azulejos.",
  },
];

export function getPortfolioItemById(id: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.id === id);
}
