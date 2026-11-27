import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import { aboutFeatures } from "@/data/contact";

export const metadata: Metadata = {
  title: "Acerca de ALDACODE",
  description:
    "Conoce a ALDACODE: un estudio de desarrollo web en México enfocado en diseño a medida, código limpio y resultados reales para emprendedores y PyMEs.",
  alternates: {
    canonical: "https://aldacode.com/nosotros",
  },
  openGraph: {
    title: "Acerca de ALDACODE",
    description:
      "Estudio de desarrollo web en México enfocado en diseño a medida, código limpio y resultados reales.",
    url: "https://aldacode.com/nosotros",
  },
};

const values = [
  {
    title: "Transparencia",
    desc: "Alcance, tiempos y costos claros desde el inicio. Sin letras pequeñas ni sorpresas a medio proyecto.",
  },
  {
    title: "Calidad",
    desc: "Cuidamos el diseño y el código por igual. Lo que entregamos tiene que funcionar y durar.",
  },
  {
    title: "Puntualidad",
    desc: "Respetamos los plazos acordados y te mantenemos informado en cada etapa del trabajo.",
  },
  {
    title: "Trato cercano",
    desc: "Trabajas directamente con quien desarrolla tu proyecto, sin intermediarios ni respuestas automáticas.",
  },
];

const stats = [
  { value: "Fullstack", label: "Diseño y desarrollo" },
  { value: "100%", label: "Proyectos a medida" },
  { value: "Remoto", label: "Desde México" },
];

export default function NosotrosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Acerca de ALDACODE",
    url: "https://aldacode.com/nosotros",
    description:
      "Estudio de desarrollo web en México enfocado en diseño a medida, código limpio y resultados reales.",
    mainEntity: {
      "@type": "Organization",
      name: "ALDACODE",
      url: "https://aldacode.com",
      founder: {
        "@type": "Person",
        name: "Omar Aldayr García Hernández",
      },
      areaServed: "México",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollReveal />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Acerca de" },
        ]}
        eyebrow="Quiénes somos"
        title={
          <>
            Apasionados por el <em className="italic text-accent">diseño y el código</em>
          </>
        }
        description="ALDACODE nace con la misión de ayudar a emprendedores y PyMEs a tener una presencia profesional en internet, con la dedicación y la calidad que cada proyecto merece."
        actions={
          <>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
            >
              Trabajemos juntos
            </Link>
            <Link
              href="/portafolio"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-transparent text-light border border-light/35 transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              Ver portafolio
            </Link>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-secondary/40 p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-accent/10 blur-2xl" />
            <div className="relative flex flex-col items-center text-center">
              <div className="relative mb-5 h-28 w-28 overflow-hidden rounded-2xl border border-accent/40 bg-accent/10">
                <Image
                  src="/img/about.webp"
                  alt="Omar Aldayr García, fundador de ALDACODE"
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <p
                className="text-xl font-semibold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Omar Aldayr García
              </p>
              <p className="mb-6 text-xs uppercase tracking-[0.14em] text-accent">
                Fundador · Fullstack Developer
              </p>
              <div className="grid w-full grid-cols-3 gap-3 border-t border-border pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-sm font-semibold text-white">{stat.value}</p>
                    <p className="mt-0.5 text-[0.6rem] uppercase tracking-wider text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* Historia */}
      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                align="left"
                badge="Nuestra historia"
                title={
                  <>
                    De una idea a un aliado{" "}
                    <em className="italic text-accent">digital</em>
                  </>
                }
              />
              <div className="mt-6 flex flex-col gap-4 text-muted leading-[1.85]">
                <p>
                  ALDACODE fue creado por Omar Aldayr García, desarrollador web
                  fullstack y estudiante de Ingeniería en Sistemas Computacionales.
                  La idea surgió de una convicción sencilla: los negocios pequeños
                  también merecen un sitio web profesional, rápido y bien hecho.
                </p>
                <p>
                  Desde entonces trabajamos con startups, PyMEs y negocios
                  independientes, entregando proyectos a tiempo, con comunicación
                  transparente y resultados que superan expectativas.
                </p>
                <p>
                  No somos una agencia que desaparece después del lanzamiento.
                  Buscamos construir relaciones a largo plazo y acompañar el
                  crecimiento de cada marca con la que colaboramos.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/25 p-8">
              <p className="mb-5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
                Lo que puedes esperar
              </p>
              <ul className="flex flex-col gap-4">
                {aboutFeatures.map((feature) => (
                  <li key={feature.id} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent/15">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#C9A84C"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3 w-3"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed text-light/85">
                      {feature.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <SectionHeading
            badge="Nuestros valores"
            title={
              <>
                Cómo nos <em className="italic text-accent">comportamos</em>
              </>
            }
            subtitle="Principios que guían cada decisión y cada entrega."
            className="mx-auto mb-14"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-secondary/25 p-7 transition-colors duration-300 hover:border-accent/40"
              >
                <span
                  className="mb-3 block text-2xl font-bold text-accent/40"
                  style={{ fontFamily: "var(--font-playfair)" }}
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h3 className="mb-2 text-base font-semibold text-white">
                  {value.title}
                </h3>
                <p className="text-sm leading-[1.75] text-muted">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={
          <>
            Construyamos algo <em className="italic text-accent">juntos</em>
          </>
        }
      />
    </>
  );
}
