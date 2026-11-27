import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/data/nav";
import { socialLinks, contactItems } from "@/data/contact";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-border relative">
      <div className="max-w-[1180px] mx-auto px-6 md:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link href="/" aria-label="ALDACODE — Inicio">
              <Image
                src="/img/nav_logo.png"
                alt="ALDACODE — Web Development"
                width={280}
                height={50}
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted text-center md:text-left leading-relaxed max-w-xs">
              Tus proyectos, en el mundo digital. Diseño, desarrollo y SEO para
              marcas que quieren crecer.
            </p>
            <div className="flex items-center gap-3 mt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent hover:bg-accent/20 hover:border-accent/40 transition-all duration-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Servicios */}
          <nav aria-label="Servicios">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-4">
              Servicios
            </h3>
            <ul className="flex flex-col gap-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/servicios/${service.id}`}
                    className="text-sm text-muted hover:text-accent transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Empresa */}
          <nav aria-label="Navegación footer">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-4">
              Empresa
            </h3>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted hover:text-accent transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-4">
              Contacto
            </h3>
            <ul className="flex flex-col gap-2.5">
              {contactItems.map((item) => (
                <li key={item.id} className="text-sm text-muted">
                  <span className="block text-[0.65rem] uppercase tracking-widest text-muted/60">
                    {item.label}
                  </span>
                  {item.id === "correo" ? (
                    <a
                      href={`mailto:${item.value}`}
                      className="hover:text-accent transition-colors duration-200"
                    >
                      {item.value}
                    </a>
                  ) : item.id === "telefono" ? (
                    <a
                      href={`tel:${item.value.replace(/\s+/g, "")}`}
                      className="hover:text-accent transition-colors duration-200"
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 md:flex-row">
          <p className="text-xs text-muted text-center md:text-left">
            © {new Date().getFullYear()} ALDACODE. Todos los derechos reservados.
          </p>
          <p className="text-xs text-muted text-center md:text-right">
            Hecho con dedicación en México.
          </p>
        </div>
      </div>
    </footer>
  );
}
