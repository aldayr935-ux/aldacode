import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "diseno-web",
    icon: "M3 3h18v14a2 2 0 01-2 2H5a2 2 0 01-2-2V3zm0 0h18M8 21h8M12 17v4",
    title: "Diseño Web",
    desc: "Interfaces únicas y memorables que reflejan la identidad de tu marca y capturan la atención al primer vistazo.",
    tagline: "Diseño que se ve bien y convierte",
    heroDesc:
      "Creamos interfaces únicas, memorables y centradas en el usuario. Cada decisión visual está pensada para reflejar tu marca, transmitir confianza y transformar visitantes en clientes.",
    badge: "Popular",
    featured: true,
    meta: [
      { label: "Ideal para", value: "Marcas y negocios" },
      { label: "Modalidad", value: "Proyecto a medida" },
      { label: "Cobertura", value: "México y remoto" },
    ],
    benefits: [
      "Diseño 100% personalizado, sin plantillas genéricas",
      "Prototipo navegable antes de escribir código",
      "Sistema de diseño y guía de marca incluidos",
      "Diseño responsive para móvil, tablet y escritorio",
      "Estructura enfocada en conversión y claridad",
      "Archivos fuente y componentes reutilizables",
    ],
    features: [
      {
        title: "Investigación y estrategia",
        desc: "Analizamos tu negocio, tu audiencia y tu competencia para definir el rumbo visual y de contenido del proyecto.",
      },
      {
        title: "Wireframes y prototipos",
        desc: "Estructuramos la información y validamos la experiencia con prototipos navegables antes de diseñar la interfaz final.",
      },
      {
        title: "Diseño de interfaz",
        desc: "Construimos una propuesta visual única con tipografía, color, jerarquía y microinteracciones alineadas a tu marca.",
      },
      {
        title: "Design system",
        desc: "Entregamos componentes, estilos y reglas reutilizables para que tu marca crezca de forma consistente.",
      },
      {
        title: "Accesibilidad y usabilidad",
        desc: "Contrastes, tamaños, navegación por teclado y foco visibles para que todas las personas puedan usar tu sitio.",
      },
      {
        title: "Handoff a desarrollo",
        desc: "Documentación clara y componentes listos para implementarse sin pérdidas entre diseño y código.",
      },
    ],
    process: [
      {
        title: "Descubrimiento",
        desc: "Conversamos sobre tu negocio, objetivos y referencias para entender qué necesita tu marca.",
      },
      {
        title: "Arquitectura y wireframes",
        desc: "Definimos la estructura de las páginas y el recorrido del usuario con bocetos de baja fidelidad.",
      },
      {
        title: "Diseño visual",
        desc: "Creamos la interfaz final, iteramos contigo y pulimos cada detalle hasta la aprobación.",
      },
      {
        title: "Entrega",
        desc: "Compartimos el prototipo, los archivos fuente y la guía de marca lista para implementar.",
      },
    ],
    faqs: [
      {
        q: "¿El diseño es realmente personalizado?",
        a: "Sí. No usamos plantillas prediseñadas. Partimos de tu identidad, tus objetivos y tu audiencia para construir una propuesta visual única.",
      },
      {
        q: "¿Puedo pedir cambios durante el proceso?",
        a: "Cada proyecto incluye rondas de revisión acordadas. Buscamos que el resultado final refleje tu visión y funcione para tus usuarios.",
      },
      {
        q: "¿Entregan los archivos de diseño?",
        a: "Sí. Al finalizar recibes los archivos fuente, los componentes y una guía básica de uso de la marca.",
      },
      {
        q: "¿El diseño incluye el desarrollo del sitio?",
        a: "Puedes contratar solo el diseño o el paquete completo de diseño y desarrollo. Te asesoramos según lo que necesites.",
      },
    ],
    seoTitle: "Diseño Web Profesional en México",
    seoDescription:
      "Diseño web a medida, sin plantillas: interfaces únicas, prototipos navegables y sistemas de diseño enfocados en conversión. Cotiza tu proyecto con ALDACODE.",
  },
  {
    id: "desarrollo-medida",
    icon: "M16 18l6-6-6-6M8 6L2 12l6 6",
    title: "Desarrollo a Medida",
    desc: "Aplicaciones web y móviles robustas y escalables, construidas con las tecnologías más modernas del mercado.",
    tagline: "Software hecho para tu negocio",
    heroDesc:
      "Desarrollamos aplicaciones web y móviles a la medida, con arquitecturas limpias, seguras y escalables. Si tu operación no encaja en una plantilla, la construimos contigo.",
    meta: [
      { label: "Ideal para", value: "Procesos y productos digitales" },
      { label: "Modalidad", value: "Proyecto por fases" },
      { label: "Cobertura", value: "México y remoto" },
    ],
    benefits: [
      "Arquitectura pensada para crecer contigo",
      "Código limpio, tipado y documentado",
      "APIs REST o GraphQL bien definidas",
      "Autenticación y permisos por roles",
      "Integraciones con servicios externos",
      "Despliegue y monitoreo incluidos",
    ],
    features: [
      {
        title: "Frontend moderno",
        desc: "Interfaces rápidas y accesibles con React, Next.js y TypeScript, optimizadas para producción.",
      },
      {
        title: "Backend escalable",
        desc: "Servicios con Node.js y bases de datos relacionales, diseñados para soportar crecimiento real.",
      },
      {
        title: "APIs bien diseñadas",
        desc: "Endpoints documentados, validación de datos y respuestas consistentes para tu frontend o terceros.",
      },
      {
        title: "Seguridad",
        desc: "Autenticación con JWT o sesiones, control de roles, validación y buenas prácticas de protección de datos.",
      },
      {
        title: "Integraciones",
        desc: "Conectamos pagos, correo, CRM, mensajería, mapas y cualquier servicio que tu operación necesite.",
      },
      {
        title: "Deploy y monitoreo",
        desc: "Configuramos entornos, dominio, variables y monitoreo para que tu aplicación esté disponible y observable.",
      },
    ],
    process: [
      {
        title: "Levantamiento",
        desc: "Definimos alcance, roles, flujos y requerimientos técnicos del producto contigo.",
      },
      {
        title: "Diseño de arquitectura",
        desc: "Modelamos datos, endpoints y estructura del proyecto para construir sobre bases sólidas.",
      },
      {
        title: "Desarrollo iterativo",
        desc: "Avanzamos por entregables funcionales, con revisiones y pruebas durante todo el proceso.",
      },
      {
        title: "Lanzamiento y soporte",
        desc: "Publicamos, capacitamos a tu equipo y damos seguimiento para asegurar una adopción exitosa.",
      },
    ],
    faqs: [
      {
        q: "¿Qué tecnologías usan?",
        a: "Principalmente React, Next.js, TypeScript, Node.js, Express y PostgreSQL. Elegimos el stack según el problema y no al revés.",
      },
      {
        q: "¿Pueden integrarse con mis sistemas actuales?",
        a: "Sí. Podemos conectarnos a bases de datos, APIs, pasarelas de pago, CRMs o servicios internos existentes.",
      },
      {
        q: "¿El proyecto queda documentado?",
        a: "Sí. Entregamos documentación técnica, variables de entorno, instrucciones de despliegue y código comentado en lo esencial.",
      },
      {
        q: "¿Ofrecen soporte después del lanzamiento?",
        a: "Sí. Puedes contratar un plan de mantenimiento para actualizaciones, monitoreo y mejoras continuas.",
      },
    ],
    seoTitle: "Desarrollo Web a Medida y Aplicaciones Web",
    seoDescription:
      "Aplicaciones web y móviles a medida con React, Next.js, Node.js y PostgreSQL. Arquitectura escalable, seguridad, integraciones y soporte con ALDACODE.",
  },
  {
    id: "ecommerce",
    icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    title: "E-Commerce",
    desc: "Tiendas en línea optimizadas para vender, con pasarelas de pago, gestión de inventario y experiencia de compra fluida.",
    tagline: "Tiendas que venden mientras duermes",
    heroDesc:
      "Diseñamos y desarrollamos tiendas en línea completas: catálogo, pagos, inventario, envíos y analítica. Una experiencia de compra fluida para tus clientes y un negocio fácil de operar para ti.",
    meta: [
      { label: "Ideal para", value: "Marcas que venden en línea" },
      { label: "Modalidad", value: "Proyecto a medida" },
      { label: "Cobertura", value: "México y remoto" },
    ],
    benefits: [
      "Catálogo con variantes, stock y categorías",
      "Pagos con tarjeta y métodos locales",
      "Carrito y checkout sin fricción",
      "Gestión de envíos y zonas de cobertura",
      "Cupones, promociones y descuentos",
      "Panel de administración claro y seguro",
    ],
    features: [
      {
        title: "Catálogo y productos",
        desc: "Organización por categorías, variantes de talla o color, inventario y productos destacados.",
      },
      {
        title: "Pasarelas de pago",
        desc: "Integración con Stripe, Mercado Pago, PayPal y otras opciones según tu mercado y volumen.",
      },
      {
        title: "Checkout optimizado",
        desc: "Un proceso de compra corto, claro y seguro que reduce el abandono de carrito.",
      },
      {
        title: "Envíos e inventario",
        desc: "Reglas de envío, seguimiento y control de existencias para una operación ordenada.",
      },
      {
        title: "Panel de administración",
        desc: "Administra productos, pedidos y clientes desde un panel intuitivo y protegido.",
      },
      {
        title: "Analítica de ventas",
        desc: "Medición de conversiones, productos más vendidos y comportamiento de compra.",
      },
    ],
    process: [
      {
        title: "Estrategia comercial",
        desc: "Revisamos tus productos, métodos de pago y logística para diseñar la tienda correcta.",
      },
      {
        title: "UX y diseño de tienda",
        desc: "Estructuramos catálogo, fichas de producto y checkout pensando en la conversión.",
      },
      {
        title: "Desarrollo e integraciones",
        desc: "Construimos la tienda y conectamos pagos, envíos y herramientas de marketing.",
      },
      {
        title: "Pruebas y lanzamiento",
        desc: "Validamos compras de extremo a extremo y publicamos con monitoreo activo.",
      },
    ],
    faqs: [
      {
        q: "¿Qué pasarelas de pago puedo usar?",
        a: "Trabajamos con Stripe, Mercado Pago, PayPal y otras pasarelas según tu país, tus productos y tus necesidades.",
      },
      {
        q: "¿La tienda incluye administración de productos?",
        a: "Sí. Incluye un panel para que puedas crear productos, actualizar precios, gestionar stock y revisar pedidos.",
      },
      {
        q: "¿Puedo vender con envío o recolección?",
        a: "Sí. Configuramos zonas de envío, costos, tiempos y opciones de recolección según tu operación.",
      },
      {
        q: "¿Pueden migrar mi tienda actual?",
        a: "Sí. Podemos migrar catálogo, clientes y pedidos desde plataformas anteriores cuando la API lo permita.",
      },
    ],
    seoTitle: "Desarrollo de Tiendas en Línea y E-Commerce",
    seoDescription:
      "Creación de tiendas en línea optimizadas para vender: catálogo, pagos, inventario, envíos y analítica. Diseño y desarrollo e-commerce con ALDACODE.",
  },
  {
    id: "seo",
    icon: "M12 2a10 10 0 100 20A10 10 0 0012 2zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",
    title: "SEO & Performance",
    desc: "Optimización técnica para que tu sitio sea de los primeros en Google y cargue de manera rápida.",
    tagline: "Más visibilidad, más velocidad",
    heroDesc:
      "Optimizamos tu sitio para que aparezca en Google cuando tus clientes buscan lo que ofreces y cargue rápido en cualquier dispositivo. SEO técnico, contenido y performance trabajando juntos.",
    meta: [
      { label: "Ideal para", value: "Sitios que quieren crecer" },
      { label: "Modalidad", value: "Auditoría o acompañamiento" },
      { label: "Cobertura", value: "México y remoto" },
    ],
    benefits: [
      "Auditoría técnica completa del sitio",
      "Investigación de palabras clave",
      "Optimización on-page y de contenido",
      "Datos estructurados y metadatos",
      "Mejora de Core Web Vitals",
      "Reportes claros y accionables",
    ],
    features: [
      {
        title: "Auditoría SEO",
        desc: "Revisamos indexación, metadatos, enlaces internos, velocidad y errores que frenan tu posicionamiento.",
      },
      {
        title: "Investigación de keywords",
        desc: "Identificamos las búsquedas con mayor intención de compra para atraer al público correcto.",
      },
      {
        title: "SEO on-page",
        desc: "Títulos, descripciones, encabezados, imágenes y estructura optimizados para buscadores y personas.",
      },
      {
        title: "Datos estructurados",
        desc: "Implementamos JSON-LD para que Google entienda tu negocio, servicios y contenidos.",
      },
      {
        title: "Performance",
        desc: "Optimizamos imágenes, fuentes y código para mejorar LCP, CLS e INP y la experiencia real.",
      },
      {
        title: "Reportes y seguimiento",
        desc: "Medimos resultados con Search Console y analítica para ajustar la estrategia de forma continua.",
      },
    ],
    process: [
      {
        title: "Diagnóstico",
        desc: "Analizamos el estado técnico y de contenido de tu sitio frente a tu competencia.",
      },
      {
        title: "Plan de acción",
        desc: "Priorizamos oportunidades por impacto y esfuerzo, con entregables claros.",
      },
      {
        title: "Implementación",
        desc: "Aplicamos mejoras técnicas, contenido y datos estructurados en el sitio.",
      },
      {
        title: "Medición",
        desc: "Revisamos posiciones, tráfico y conversiones para iterar sobre lo que funciona.",
      },
    ],
    faqs: [
      {
        q: "¿En cuánto tiempo se ven resultados?",
        a: "El SEO es un trabajo continuo. Las mejoras técnicas suelen notarse en semanas, mientras que el posicionamiento competitivo se construye con meses de trabajo constante.",
      },
      {
        q: "¿El SEO incluye creación de contenido?",
        a: "Sí, puede incluir redacción y optimización de contenido. También trabajamos con tu equipo o redactor si ya cuentas con uno.",
      },
      {
        q: "¿Garantizan el primer lugar en Google?",
        a: "Nadie puede garantizar una posición específica, pero sí podemos garantizar un trabajo técnico y estratégico alineado a las buenas prácticas de Google.",
      },
      {
        q: "¿Trabajan con sitios hechos en otras plataformas?",
        a: "Sí. Podemos auditar y mejorar sitios en WordPress, Shopify, Next.js o cualquier plataforma con acceso al código o panel.",
      },
    ],
    seoTitle: "SEO y Rendimiento Web en México",
    seoDescription:
      "Optimización SEO técnica, contenido, datos estructurados y Core Web Vitals para mejorar tu visibilidad en Google. Auditoría y estrategia con ALDACODE.",
  },
  {
    id: "responsive",
    icon: "M17 2H7a2 2 0 00-2 2v16a2 2 0 002 2h10a2 2 0 002-2V4a2 2 0 00-2-2z",
    icon2: "M12 18h.01",
    title: "Diseño Responsive",
    desc: "Tu sitio perfectamente adaptado a cualquier dispositivo: móvil, tablet o escritorio, sin comprometer el diseño.",
    tagline: "Perfecto en cualquier pantalla",
    heroDesc:
      "Diseñamos pensando primero en el móvil y adaptamos cada pantalla a tablet y escritorio. Tu sitio se ve bien, se siente bien y funciona igual de bien en cualquier dispositivo.",
    meta: [
      { label: "Ideal para", value: "Todo proyecto web" },
      { label: "Modalidad", value: "Integrado al proyecto" },
      { label: "Cobertura", value: "Móvil, tablet y escritorio" },
    ],
    benefits: [
      "Enfoque mobile-first en cada proyecto",
      "Breakpoints definidos y consistentes",
      "Imágenes y fuentes optimizadas",
      "Navegación táctil cómoda y clara",
      "Sin scroll horizontal ni elementos cortados",
      "Pruebas en dispositivos reales",
    ],
    features: [
      {
        title: "Mobile-first",
        desc: "Diseñamos primero para el móvil, donde ocurre la mayor parte del tráfico actual, y escalamos hacia arriba.",
      },
      {
        title: "Breakpoints claros",
        desc: "Definimos puntos de quiebre ordenados para evitar saltos, solapamientos y estilos inconsistentes.",
      },
      {
        title: "Medios adaptativos",
        desc: "Imágenes, video y tipografía fluida que se ajustan al espacio disponible sin perder calidad.",
      },
      {
        title: "Interacción táctil",
        desc: "Áreas de toque amplias, menús accesibles y gestos cómodos para una experiencia natural en móvil.",
      },
      {
        title: "Legibilidad",
        desc: "Jerarquía, tamaños y contrastes pensados para leerse bien desde un teléfono con luz de día.",
      },
      {
        title: "Pruebas reales",
        desc: "Validamos el resultado en distintos tamaños y navegadores antes de dar el proyecto por terminado.",
      },
    ],
    process: [
      {
        title: "Análisis de audiencia",
        desc: "Revisamos desde qué dispositivos te visitan y cuáles son las acciones clave en cada uno.",
      },
      {
        title: "Diseño adaptativo",
        desc: "Creamos las vistas móvil, tablet y escritorio con una misma identidad y lógica de uso.",
      },
      {
        title: "Implementación",
        desc: "Traducimos el sistema a layout fluido, grids y componentes que responden al contexto.",
      },
      {
        title: "QA en dispositivos",
        desc: "Probamos tamaños, orientaciones y navegadores para entregar una experiencia sólida.",
      },
    ],
    faqs: [
      {
        q: "¿El diseño responsive es un servicio aparte?",
        a: "Puede ser un servicio de mejora de un sitio existente o venir integrado en un proyecto de diseño o desarrollo completo.",
      },
      {
        q: "Mi sitio actual se rompe en móvil. ¿Pueden arreglarlo?",
        a: "Sí. Revisamos los problemas de layout, tipografía y navegación y aplicamos una corrección enfocada en móvil.",
      },
      {
        q: "¿Qué dispositivos toman como referencia?",
        a: "Consideramos los tamaños más comunes del mercado, desde teléfonos pequeños hasta pantallas de escritorio amplias.",
      },
      {
        q: "¿La adaptación afecta el rendimiento?",
        a: "Al contrario: un buen diseño responsive suele acompañarse de imágenes y recursos optimizados que mejoran la carga.",
      },
    ],
    seoTitle: "Diseño Responsive y Experiencia Multi-dispositivo",
    seoDescription:
      "Diseño responsive mobile-first para que tu sitio se vea y funcione perfecto en móvil, tablet y escritorio. Implementación y QA con ALDACODE.",
  },
  {
    id: "mantenimiento",
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    title: "Mantenimiento",
    desc: "Soporte continuo, actualizaciones y monitoreo para que tu sitio siempre esté al 100%.",
    tagline: "Tu sitio siempre al día",
    heroDesc:
      "Nos encargamos de que tu sitio siga rápido, seguro y actualizado. Actualizaciones, respaldos, monitoreo y soporte para que tú te enfoques en tu negocio.",
    meta: [
      { label: "Ideal para", value: "Sitios en producción" },
      { label: "Modalidad", value: "Plan mensual" },
      { label: "Cobertura", value: "México y remoto" },
    ],
    benefits: [
      "Actualizaciones y parches de seguridad",
      "Respaldos automáticos y restauración",
      "Monitoreo de disponibilidad",
      "Revisión de errores y formularios",
      "Mejoras y ajustes menores incluidos",
      "Canal directo de soporte",
    ],
    features: [
      {
        title: "Actualizaciones",
        desc: "Mantenemos dependencias, plugins y versiones al día para evitar vulnerabilidades y fallos.",
      },
      {
        title: "Respaldos",
        desc: "Copias de seguridad programadas con restauración verificada ante cualquier incidente.",
      },
      {
        title: "Monitoreo",
        desc: "Vigilamos la disponibilidad y los errores para actuar antes de que afecten a tus usuarios.",
      },
      {
        title: "Seguridad",
        desc: "Revisión de accesos, certificados, formularios y buenas prácticas para proteger tu sitio.",
      },
      {
        title: "Cambios menores",
        desc: "Ajustes de texto, imágenes, precios o secciones incluidas en tu plan mensual.",
      },
      {
        title: "Reportes",
        desc: "Resúmenes claros de lo realizado, incidencias y estado general del sitio.",
      },
    ],
    process: [
      {
        title: "Auditoría inicial",
        desc: "Revisamos el estado actual del sitio, accesos, dependencias y riesgos.",
      },
      {
        title: "Plan de mantenimiento",
        desc: "Definimos frecuencia de respaldos, actualizaciones y horarios de soporte.",
      },
      {
        title: "Operación continua",
        desc: "Ejecutamos tareas programadas, monitoreo y atención de incidencias.",
      },
      {
        title: "Mejora continua",
        desc: "Proponemos ajustes de rendimiento, seguridad y mejoras según el uso real del sitio.",
      },
    ],
    faqs: [
      {
        q: "¿Qué incluye el plan mensual?",
        a: "Actualizaciones, respaldos, monitoreo, revisión de formularios y un paquete de ajustes menores acordado contigo.",
      },
      {
        q: "¿Puedo contratarlo si el sitio lo hizo otra persona?",
        a: "Sí. Primero realizamos una auditoría de accesos y código para confirmar que podemos hacernos cargo del sitio.",
      },
      {
        q: "¿Cuánto tardan en atender una incidencia?",
        a: "Los tiempos dependen del plan y la severidad. Las incidencias críticas se atienden con prioridad y comunicación directa.",
      },
      {
        q: "¿Incluye cambios de diseño grandes?",
        a: "Los cambios menores están incluidos. Rediseños o funcionalidades nuevas se cotizan como un proyecto aparte.",
      },
    ],
    seoTitle: "Mantenimiento y Soporte Web",
    seoDescription:
      "Mantenimiento web profesional: actualizaciones, respaldos, monitoreo, seguridad y soporte continuo para que tu sitio siempre esté disponible con ALDACODE.",
  },
];

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
