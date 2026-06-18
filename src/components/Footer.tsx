import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="section-muted">
      <div className="container-wide section-padding-sm !pb-12">
        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="font-display text-xl font-medium text-graphite-900">
              {siteConfig.name}
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-loose text-graphite-600">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-brand-600">Навігація</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-graphite-600 transition-colors hover:text-graphite-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-brand-600">Контакти</h3>
            <ul className="space-y-3 text-sm leading-relaxed text-graphite-600">
              <li>
                <a href={`tel:${siteConfig.phone.replace(/[\s()]/g, "")}`} className="transition-colors hover:text-graphite-900">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-graphite-900">
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.address}</li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <p className="mt-16 text-center text-xs text-graphite-500">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Ремонт квартир та будинків під ключ в Одесі.
        </p>
      </div>
    </footer>
  );
}
