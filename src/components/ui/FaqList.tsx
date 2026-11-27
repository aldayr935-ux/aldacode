import type { ServiceFaq } from "@/types";

export default function FaqList({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, index) => (
        <details
          key={index}
          className="faq-item group rounded-xl border border-border bg-secondary/25 px-6 py-4 transition-colors duration-200 hover:border-accent/40 open:border-accent/40"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span className="text-sm md:text-base font-medium text-white">
              {faq.q}
            </span>
            <span className="faq-icon flex h-6 w-6 flex-none items-center justify-center rounded-full border border-accent/30 text-accent">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-[1.8] text-muted">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
