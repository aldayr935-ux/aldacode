import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import ServiceIcon from "@/components/ui/ServiceIcon";
import FaqList from "@/components/ui/FaqList";
import CTASection from "@/components/ui/CTASection";
import ScrollReveal from "@/components/ScrollReveal";
import { getServiceById, services } from "@/data/services";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);

  if (!service) {
    return { title: "Servicio no encontrado" };
  }

  const url = `https://aldacode.com/servicios/${service.id}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.seoTitle} | ALDACODE`,
      description: service.seoDescription,
      url,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const service = getServiceById(id);

  if (!service) {
    notFound();
  }

  const related = services.filter((item) => item.id !== service.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.seoDescription,
        url: `https://aldacode.com/servicios/${service.id}`,
        provider: {
          "@type": "ProfessionalService",
          name: "ALDACODE",
          url: "https://aldacode.com",
        },
        areaServed: {
          "@type": "Country",
          name: "México",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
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
            name: "Servicios",
            item: "https://aldacode.com/servicios",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `https://aldacode.com/servicios/${service.id}`,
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
          { label: "Servicios", href: "/servicios" },
          { label: service.title },
        ]}
        eyebrow="Servicio"
        title={
          <>
            {service.title}
            <br />
            <em className="italic text-accent text-[0.55em]">{service.tagline}</em>
          </>
        }
        description={service.heroDesc}
        actions={
          <>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
            >
              Solicitar este servicio
            </Link>
            <Link
              href="/servicios"
              className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-transparent text-light border border-light/35 transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              Ver otros servicios
            </Link>
          </>
        }
        aside={
          <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-secondary/40 p-8">
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />
            <div className="relative">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15">
                <ServiceIcon
                  icon={service.icon}
                  icon2={service.icon2}
                  className="h-8 w-8"
                />
              </div>
              <p className="mb-1 text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                Servicio
              </p>
              <p
                className="mb-6 text-lg font-semibold text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {service.title}
              </p>
              <dl className="flex flex-col gap-4">
                {service.meta.map((meta) => (
                  <div
                    key={meta.label}
                    className="flex flex-col gap-0.5 border-t border-border pt-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-[0.65rem] uppercase tracking-widest text-muted/70">
                      {meta.label}
                    </dt>
                    <dd className="text-sm font-medium text-light">{meta.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        }
      />

      {/* Qué incluye */}
      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                align="left"
                badge="Qué incluye"
                title={
                  <>
                    Todo lo que necesitas para{" "}
                    <em className="italic text-accent">destacar</em>
                  </>
                }
                subtitle="Un servicio completo, pensado para que no tengas que preocuparte por los detalles técnicos."
              />

              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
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
                    <span className="text-sm leading-relaxed text-light/80">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-border bg-secondary/25 p-8">
              <span
                className="mb-3 block text-5xl leading-none text-accent/30"
                style={{ fontFamily: "var(--font-playfair)" }}
                aria-hidden="true"
              >
                “
              </span>
              <p
                className="text-xl italic leading-relaxed text-light"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {service.tagline}
              </p>
              <p className="mt-4 text-sm leading-[1.75] text-muted">{service.desc}</p>
              <Link
                href="/contacto"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent transition-colors duration-200 hover:text-white"
              >
                Hablemos de tu proyecto
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Detalles del servicio */}
      <section className="py-20 bg-secondary/20">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <SectionHeading
            badge="En detalle"
            title={
              <>
                Qué hacemos en <em className="italic text-accent">{service.title}</em>
              </>
            }
            subtitle="Cada entregable está pensado para aportar valor real a tu proyecto."
            className="mx-auto mb-14"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature, index) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border bg-secondary/25 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <span
                  className="mb-4 block text-2xl font-bold text-accent/40"
                  style={{ fontFamily: "var(--font-playfair)" }}
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
                <h3 className="mb-2 text-base font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-[1.75] text-muted">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading
              align="left"
              badge="Proceso"
              title={
                <>
                  Cómo llevamos tu proyecto{" "}
                  <em className="italic text-accent">paso a paso</em>
                </>
              }
              subtitle="Un proceso ordenado, con entregables claros y comunicación constante."
            />

            <ol className="relative flex flex-col gap-8 border-l border-border pl-8">
              {service.process.map((step, index) => (
                <li key={step.title} className="relative">
                  <span className="absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-primary text-[0.6rem] font-bold text-accent">
                    {index + 1}
                  </span>
                  <h3 className="mb-1.5 text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-[1.75] text-muted">{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary/20">
        <div className="mx-auto max-w-3xl px-6 md:px-8">
          <SectionHeading
            badge="Preguntas frecuentes"
            title={
              <>
                Dudas sobre <em className="italic text-accent">{service.title}</em>
              </>
            }
            subtitle="Las respuestas a lo que más nos preguntan sobre este servicio."
            className="mx-auto mb-10"
          />
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      {/* Otros servicios */}
      <section className="py-20 bg-primary/60">
        <div className="max-w-[1180px] mx-auto px-6 md:px-8">
          <SectionHeading
            badge="Sigue explorando"
            title={
              <>
                Otros <em className="italic text-accent">servicios</em>
              </>
            }
            subtitle="Combina servicios para llevar tu proyecto todavía más lejos."
            className="mx-auto mb-14"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.id} service={item} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={
          <>
            ¿Te interesa <em className="italic text-accent">{service.title}</em>?
          </>
        }
      />
    </>
  );
}
