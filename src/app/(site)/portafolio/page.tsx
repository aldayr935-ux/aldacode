import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import PortfolioGrid from "@/components/ui/PortfolioGrid";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import { portfolioItems } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portafolio de Proyectos Web",
  description:
    "Casos de estudio de sitios web, tiendas en línea, dashboards y aplicaciones fullstack desarrolladas por ALDACODE para negocios en México.",
  alternates: {
    canonical: "https://aldacode.com/portafolio",
  },
  openGraph: {
    title: "Portafolio de Proyectos Web | ALDACODE",
    description:
      "Sitios web, aplicaciones y dashboards construidos con diseño a medida y tecnologías modernas.",
    url: "https://aldacode.com/portafolio",
  },
};

const stats = [
  { value: "3+", label: "Años de experiencia" },
  { value: "100%", label: "Diseño a medida" },
  { value: "Fullstack", label: "Frontend y backend" },
];

export default function PortafolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Portafolio de ALDACODE",
    url: "https://aldacode.com/portafolio",
    description:
      "Casos de estudio de sitios web, tiendas en línea, dashboards y aplicaciones fullstack.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: portfolioItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `https://aldacode.com/portafolio/${item.id}`,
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
          { label: "Portafolio" },
        ]}
        eyebrow="Portafolio"
        title={
          <>
            Proyectos que <em className="italic text-accent">hablan por sí solos</em>
          </>
        }
        description="Cada proyecto es un problema real resuelto con diseño, estrategia y código. Explora los casos de estudio y descubre cómo podemos ayudarte."
        actions={
          <>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
            >
              Quiero algo así
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-transparent text-light border border-light/35 transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              Ver servicios
            </Link>
          </>
        }
        aside={
          <div className="rounded-2xl border border-border bg-secondary/30 p-7">
            <p className="mb-6 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
              En números
            </p>
            <div className="flex flex-col gap-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-2xl font-bold text-white"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-widest text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        }
      />

      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <SectionHeading
            badge="Casos de estudio"
            title={
              <>
                Explora nuestro <em className="italic text-accent">trabajo</em>
              </>
            }
            subtitle="Filtra por tipo de proyecto y abre cada caso para ver el reto, la solución y el resultado."
            className="mx-auto mb-12"
          />
          <PortfolioGrid items={portfolioItems} />
        </div>
      </section>

      <CTASection
        title={
          <>
            Tu proyecto puede ser el{" "}
            <em className="italic text-accent">siguiente</em>
          </>
        }
      />
    </>
  );
}
