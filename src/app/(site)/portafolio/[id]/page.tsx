import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import { getPortfolioItemById, portfolioItems } from "@/data/portfolio";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return portfolioItems.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getPortfolioItemById(id);

  if (!item) {
    return { title: "Proyecto no encontrado" };
  }

  const url = `https://aldacode.com/portafolio/${item.id}`;

  return {
    title: item.seoTitle,
    description: item.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${item.seoTitle} | ALDACODE`,
      description: item.seoDescription,
      url,
      images: [{ url: item.image }],
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const item = getPortfolioItemById(id);

  if (!item) {
    notFound();
  }

  const currentIndex = portfolioItems.findIndex((project) => project.id === item.id);
  const nextProject = portfolioItems[(currentIndex + 1) % portfolioItems.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: item.title,
        description: item.seoDescription,
        url: `https://aldacode.com/portafolio/${item.id}`,
        image: `https://aldacode.com${item.image}`,
        dateCreated: item.year,
        creator: {
          "@type": "Organization",
          name: "ALDACODE",
          url: "https://aldacode.com",
        },
        about: item.category,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://aldacode.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Portafolio",
            item: "https://aldacode.com/portafolio",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: item.title,
            item: `https://aldacode.com/portafolio/${item.id}`,
          },
        ],
      },
    ],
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
          { label: "Portafolio", href: "/portafolio" },
          { label: item.title },
        ]}
        eyebrow={item.tag}
        title={item.title}
        description={item.desc}
        actions={
          <>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
            >
              Visitar sitio en vivo
              <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-transparent text-light border border-light/35 transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              Quiero un proyecto así
            </Link>
          </>
        }
        aside={
          <div className="rounded-2xl border border-border bg-secondary/30 p-7">
            <dl className="flex flex-col gap-4">
              {[
                { label: "Cliente", value: item.client },
                { label: "Año", value: item.year },
                { label: "Categoría", value: item.category },
              ].map((meta) => (
                <div key={meta.label} className="flex items-center justify-between gap-4">
                  <dt className="text-[0.65rem] uppercase tracking-widest text-muted">
                    {meta.label}
                  </dt>
                  <dd className="text-sm font-medium text-light">{meta.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 border-t border-border pt-5">
              <p className="mb-2 text-[0.65rem] uppercase tracking-widest text-muted">
                Servicios aplicados
              </p>
              <div className="flex flex-wrap gap-2">
                {item.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-accent/30 bg-accent/5 px-2.5 py-1 text-[0.65rem] uppercase tracking-wider text-accent"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        }
      />

      {/* Imagen principal */}
      <section className="bg-primary/60 pb-20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-secondary/30 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <div className="flex items-center gap-2 border-b border-border bg-secondary/40 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 truncate text-xs text-muted">
                {item.href.replace(/^https?:\/\//, "")}
              </span>
            </div>
            <div className="relative aspect-[16/9]">
              <Image
                src={item.image}
                alt={`Vista previa de ${item.title}`}
                fill
                priority
                sizes="(max-width: 1180px) 100vw, 1180px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reto y solución */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-secondary/25 p-8">
              <span className="mb-3 inline-block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
                El reto
              </span>
              <h2
                className="mb-4 text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Qué necesitaba el cliente
              </h2>
              <p className="text-sm leading-[1.85] text-muted">{item.challenge}</p>
            </div>

            <div className="rounded-2xl border border-accent/30 bg-secondary/40 p-8">
              <span className="mb-3 inline-block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
                La solución
              </span>
              <h2
                className="mb-4 text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Cómo lo resolvimos
              </h2>
              <p className="text-sm leading-[1.85] text-muted">{item.solution}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {item.highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="rounded-2xl border border-border bg-secondary/25 p-7 text-center"
              >
                <p
                  className="mb-1 text-2xl font-bold text-accent"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {highlight.value}
                </p>
                <p className="text-xs uppercase tracking-widest text-muted">
                  {highlight.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              align="left"
              badge="Stack técnico"
              title={
                <>
                  Tecnologías <em className="italic text-accent">utilizadas</em>
                </>
              }
              subtitle="Herramientas elegidas por su rendimiento, mantenibilidad y ecosistema."
            />

            <div className="flex flex-wrap gap-2.5">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-border bg-secondary/30 px-4 py-2 text-sm text-light/85 transition-colors duration-200 hover:border-accent/40 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Siguiente proyecto */}
      <section className="py-16 bg-secondary/20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <Link
            href={`/portafolio/${nextProject.id}`}
            className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-secondary/25 p-8 transition-all duration-300 hover:border-accent/40 md:flex-row md:items-center"
          >
            <div>
              <span className="text-[0.65rem] uppercase tracking-[0.14em] text-accent">
                Siguiente proyecto
              </span>
              <p
                className="mt-1 text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {nextProject.title}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-transform duration-300 group-hover:translate-x-1">
              Ver caso de estudio →
            </span>
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
