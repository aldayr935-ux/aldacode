import Link from "next/link";
import type { Service } from "@/types";
import ServiceIcon from "./ServiceIcon";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/servicios/${service.id}`}
      aria-label={`Ver servicio de ${service.title}`}
      className={[
        "service-card group relative flex h-full flex-col rounded-2xl p-8 overflow-hidden",
        "transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,0,0,0.28)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70",
        service.featured
          ? "bg-secondary border border-accent shadow-[0_0_0_1px_rgba(201,168,76,0.15),0_8px_40px_rgba(0,0,0,0.28)]"
          : "bg-secondary/25 border border-border hover:border-accent/40",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative z-10 flex h-full flex-col">
        <div
          className={[
            "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
            service.featured ? "bg-accent/20" : "bg-accent/10",
          ].join(" ")}
        >
          <ServiceIcon icon={service.icon} icon2={service.icon2} />
        </div>

        <h3
          className="text-lg font-semibold text-white mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {service.title}
        </h3>

        <p className="text-sm text-muted leading-[1.75]">{service.desc}</p>

        <span className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold tracking-wide text-accent">
          Ver servicio
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>

      {service.badge && (
        <span className="absolute top-4 right-4 z-10 text-[0.65rem] font-bold tracking-widest uppercase text-primary bg-accent px-2.5 py-1 rounded-sm">
          {service.badge}
        </span>
      )}

      {service.featured && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent" />
      )}
    </Link>
  );
}
