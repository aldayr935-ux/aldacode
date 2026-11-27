"use client";

import { useMemo, useState } from "react";
import type { PortfolioItem } from "@/types";
import PortfolioCard from "./PortfolioCard";

export default function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const categories = useMemo(
    () => ["Todos", ...Array.from(new Set(items.map((item) => item.category)))],
    [items],
  );
  const [active, setActive] = useState("Todos");

  const filtered = useMemo(
    () => (active === "Todos" ? items : items.filter((item) => item.category === active)),
    [items, active],
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={isActive}
              className={[
                "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-all duration-200",
                isActive
                  ? "border-accent bg-accent text-primary"
                  : "border-border text-muted hover:border-accent/40 hover:text-white",
              ].join(" ")}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((item, index) => (
          <PortfolioCard key={item.id} item={item} priority={index < 2} />
        ))}
      </div>
    </div>
  );
}
