import type { ReactNode } from "react";

type SectionHeadingProps = {
  badge: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  as = "h2",
  className = "",
}: SectionHeadingProps) {
  const Heading = as;
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-[640px] ${alignment} ${className}`}>
      <span className="inline-block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-accent border border-accent px-3.5 py-1 rounded-sm mb-4">
        {badge}
      </span>
      <Heading
        className="font-bold leading-[1.2] text-white mb-4"
        style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
        }}
      >
        {title}
      </Heading>
      {subtitle && <p className="text-muted leading-[1.75]">{subtitle}</p>}
    </div>
  );
}
