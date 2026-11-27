import Link from "next/link";
import type { ReactNode } from "react";

type CTASectionProps = {
  title?: ReactNode;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CTASection({
  title,
  description = "Cuéntanos tu idea y te respondemos en menos de 24 horas hábiles. Sin compromiso.",
  primaryLabel = "Solicitar proyecto",
  primaryHref = "/contacto",
  secondaryLabel = "WhatsApp directo",
  secondaryHref = "https://wa.me/527226832078",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden py-20 bg-secondary/40 border-y border-border">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.05] blur-3xl" />

      <div className="relative max-w-[820px] mx-auto px-6 md:px-8 text-center">
        <h2
          className="font-bold leading-[1.2] text-white mb-4"
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
          }}
        >
          {title ?? (
            <>
              ¿Listo para llevar tu negocio al{" "}
              <em className="italic text-accent">siguiente nivel</em>?
            </>
          )}
        </h2>

        <p className="text-muted leading-[1.75] max-w-xl mx-auto mb-8">{description}</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-accent text-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(201,168,76,0.35)]"
          >
            {primaryLabel}
          </Link>
          <a
            href={secondaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center text-[0.9rem] font-semibold tracking-wide px-8 py-3.5 rounded-lg bg-transparent text-light border border-light/35 transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
