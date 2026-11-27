// ── Servicios ──────────────────────────────────────────
export interface ServiceMeta {
  label: string;
  value: string;
}

export interface ServiceFeature {
  title: string;
  desc: string;
}

export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  id: string;
  icon: string;
  icon2?: string;
  title: string;
  desc: string;
  tagline: string;
  heroDesc: string;
  featured?: boolean;
  badge?: string;
  meta: ServiceMeta[];
  benefits: string[];
  features: ServiceFeature[];
  process: ServiceStep[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
}

// ── Portafolio ─────────────────────────────────────────
export interface PortfolioHighlight {
  value: string;
  label: string;
}

export interface PortfolioItem {
  id: string;
  tag: string;
  title: string;
  desc: string;
  href: string;
  imgClass: string;
  image: string;
  label: string;
  wide?: boolean;
  year: string;
  client: string;
  category: string;
  services: string[];
  stack: string[];
  challenge: string;
  solution: string;
  highlights: PortfolioHighlight[];
  seoTitle: string;
  seoDescription: string;
}

// ── About features ─────────────────────────────────────
export interface Feature {
  id: string;
  label: string;
}

// ── Contacto ───────────────────────────────────────────
export interface ContactFormData {
  nombre: string;
  email: string;
  servicio: string;
  mensaje: string;
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  icon: string;
}

// ── Nav ────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}
