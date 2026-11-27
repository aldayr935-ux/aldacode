import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Contact from "@/components/Contact";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Cuéntanos tu idea y solicita una cotización sin compromiso. Respondemos en menos de 24 horas hábiles. Desarrollo web en México con ALDACODE.",
  alternates: {
    canonical: "https://aldacode.com/contacto",
  },
  openGraph: {
    title: "Contacto | ALDACODE",
    description:
      "Solicita una cotización sin compromiso. Respondemos en menos de 24 horas hábiles.",
    url: "https://aldacode.com/contacto",
  },
};

export default function ContactoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contacto — ALDACODE",
    url: "https://aldacode.com/contacto",
    description:
      "Solicita una cotización de diseño y desarrollo web con ALDACODE.",
    mainEntity: {
      "@type": "ProfessionalService",
      name: "ALDACODE",
      url: "https://aldacode.com",
      email: "aldacode.mx@gmail.com",
      telephone: "+527226832078",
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
          { label: "Contacto" },
        ]}
        eyebrow="Contáctanos"
        title={
          <>
            ¿Listo para empezar tu{" "}
            <em className="italic text-accent">proyecto</em>?
          </>
        }
        description="Cuéntanos qué necesitas y te respondemos con una propuesta clara. Sin compromiso y sin tecnicismos innecesarios."
        actions={
          <Link
            href="https://wa.me/527226832078"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
          >
            Escribir por WhatsApp
            <span aria-hidden="true">↗</span>
          </Link>
        }
        aside={
          <div className="rounded-2xl border border-border bg-secondary/30 p-7">
            <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
              Antes de escribirnos
            </p>
            <ul className="flex flex-col gap-3 text-sm leading-relaxed text-light/80">
              <li>· Cuéntanos qué hace tu negocio.</li>
              <li>· Comparte referencias o sitios que te gusten.</li>
              <li>· Indícanos si tienes fecha límite.</li>
              <li>· Si ya tienes dominio o hosting, menciónalo.</li>
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs text-muted">
              Con esos detalles podemos darte una respuesta mucho más útil desde el
              primer mensaje.
            </p>
          </div>
        }
      />

      <Contact showHeader={false} />
    </>
  );
}
