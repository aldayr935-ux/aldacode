import Link from "next/link";
import { services } from "@/data/services";
import ServiceCard from "@/components/ui/ServiceCard";

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-primary/60 relative">
      <div className="max-w-[1180px] mx-auto px-8">
        {/* Header */}
        <div className="section__header text-center max-w-[640px] mx-auto mb-16">
          <span className="inline-block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent px-3.5 py-1 rounded-sm mb-4">
            Lo que hacemos
          </span>
          <h2
            className="font-bold leading-[1.2] text-white mb-4"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
            }}
          >
            Servicios <em className="italic text-accent">premium</em>
            <br />para tu negocio
          </h2>
          <p className="text-muted leading-[1.75]">
            Soluciones digitales completas pensadas para impactar, convertir y escalar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/servicios"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent transition-colors duration-200 hover:text-white"
          >
            Ver todos los servicios
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
