import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Servicios de Diseño y Desarrollo Web",
  description:
    "Diseño web, desarrollo a medida, e-commerce, SEO, diseño responsive y mantenimiento. Conoce cada servicio de ALDACODE y encuentra la solución para tu negocio.",
  alternates: {
    canonical: "https://aldacode.com/servicios",
  },
  openGraph: {
    title: "Servicios de Diseño y Desarrollo Web | ALDACODE",
    description:
      "Soluciones digitales completas: diseño, desarrollo, e-commerce, SEO y mantenimiento para marcas que quieren crecer.",
    url: "https://aldacode.com/servicios",
  },
};

const workingSteps = [
  {
    title: "Descubrimiento",
    desc: "Escuchamos tus objetivos, tu audiencia y el contexto de tu negocio antes de proponer nada.",
  },
  {
    title: "Propuesta clara",
    desc: "Definimos alcance, entregables y tiempos en una propuesta transparente, sin sorpresas.",
  },
  {
    title: "Diseño y desarrollo",
    desc: "Trabajamos por etapas con revisiones contigo y comunicación constante durante el proyecto.",
  },
  {
    title: "Lanzamiento y soporte",
    desc: "Publicamos, medimos y acompañamos para que el resultado siga mejorando después de la entrega.",
  },
];

const guarantees = [
  "Diseño personalizado, sin plantillas",
  "Entregas puntuales y comunicación clara",
  "Código limpio y optimizado",
  "Soporte después del lanzamiento",
];

export default function ServiciosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Servicios de ALDACODE",
    url: "https://aldacode.com/servicios",
    description:
      "Servicios de diseño web, desarrollo a medida, e-commerce, SEO, diseño responsive y mantenimiento.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        url: `https://aldacode.com/servicios/${service.id}`,
      })),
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
          { label: "Servicios" },
        ]}
        eyebrow="Servicios"
        title={
          <>
            Soluciones digitales <em className="italic text-accent">a tu medida</em>
          </>
        }
        description="Desde la identidad visual hasta el código en producción: cada servicio está diseñado para resolver un problema real de tu negocio y acompañarte a crecer."
        actions={
          <>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
            >
              Solicitar proyecto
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
          <div className="rounded-2xl border border-border bg-secondary/30 p-7">
            <span className="inline-block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent border border-accent/40 px-2.5 py-1 rounded-sm mb-5">
              Incluido en todos
            </span>
            <ul className="flex flex-col gap-3.5">
              {guarantees.map((item) => (
                <li key={item} className="flex items-start gap-3">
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
                  <span className="text-sm leading-relaxed text-light/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="section__header mx-auto mb-14">
            <SectionHeading
              badge="Lo que hacemos"
              title={
                <>
                  Elige el servicio que{" "}
                  <em className="italic text-accent">necesitas</em>
                </>
              }
              subtitle="Cada página de servicio explica qué incluye, cómo trabajamos y para quién está pensado."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <SectionHeading
            badge="Cómo trabajamos"
            title={
              <>
                Un proceso <em className="italic text-accent">claro</em> de principio
                a fin
              </>
            }
            subtitle="Sin cajas negras. Sabes en qué etapa está tu proyecto y qué sigue en todo momento."
            className="mx-auto mb-14"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workingSteps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-border bg-secondary/25 p-7 transition-colors duration-300 hover:border-accent/40"
              >
                <span
                  className="block text-3xl font-bold text-accent/30 mb-3"
                  style={{ fontFamily: "var(--font-playfair)" }}
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h3 className="mb-2 text-base font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-[1.75] text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
