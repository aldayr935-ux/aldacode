import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  breadcrumbs: Crumb[];
  actions?: ReactNode;
  aside?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-[calc(var(--navbar-h)+4.5rem)] pb-16 md:pb-24 bg-primary">
      <div className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-accent/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-secondary/40 blur-3xl" />

      <div className="relative max-w-[1180px] mx-auto px-6 md:px-8">
        <div style={{ animation: "fadeInUp 0.6s ease both" }}>
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 items-center">
          <div style={{ animation: "fadeInUp 0.8s ease 0.05s both" }}>
            <span className="inline-block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent px-3.5 py-1 rounded-sm mb-5">
              {eyebrow}
            </span>

            <h1
              className="font-bold leading-[1.12] text-white mb-5 max-w-2xl"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)",
              }}
            >
              {title}
            </h1>

            <p className="text-[1.02rem] font-light leading-[1.8] text-light/85 max-w-xl mb-8">
              {description}
            </p>

            {actions && <div className="flex flex-col sm:flex-row gap-4">{actions}</div>}
          </div>

          {aside && (
            <div
              className="relative"
              style={{ animation: "fadeInUp 0.9s ease 0.15s both" }}
            >
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
