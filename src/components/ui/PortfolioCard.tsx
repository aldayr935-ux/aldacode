import Image from "next/image";
import Link from "next/link";
import type { PortfolioItem } from "@/types";

export default function PortfolioCard({
  item,
  priority = false,
}: {
  item: PortfolioItem;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/portafolio/${item.id}`}
      aria-label={`Ver caso de estudio: ${item.title}`}
      className="portfolio-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-secondary/25 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_8px_40px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-primary">
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />
        <span className="absolute left-5 top-5 rounded-sm border border-accent/40 bg-primary/70 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-accent backdrop-blur-sm">
          {item.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3
          className="mb-2 text-xl font-semibold text-white"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {item.title}
        </h3>
        <p className="text-sm leading-[1.75] text-muted">{item.desc}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {item.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-2.5 py-1 text-[0.65rem] uppercase tracking-wider text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <span className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold tracking-wide text-accent">
          Ver caso de estudio
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
