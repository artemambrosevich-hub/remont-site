import Link from "next/link";
import { siteConfig, navLinks } from "@/lib/data";

export default function Header() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-warm-50/80 backdrop-blur-md">
      <div className="container-wide flex items-center justify-between py-5 sm:py-6">
        <Link href="/" className="font-display text-lg font-medium tracking-tight text-graphite-900 sm:text-xl">
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[13px] text-graphite-600 transition-colors hover:text-graphite-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/calculator" className="btn-primary hidden !px-5 !py-2.5 text-[13px] sm:inline-flex">
            Розрахувати вартість
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  return (
    <details className="relative xl:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-center p-2 text-graphite-700 [&::-webkit-details-marker]:hidden">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </summary>
      <nav className="absolute top-full right-0 mt-3 w-64 rounded-2xl bg-white p-4 shadow-lg shadow-graphite-900/5">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-xl px-4 py-3 text-sm text-graphite-600 transition-colors hover:bg-warm-100 hover:text-graphite-900"
          >
            {link.label}
          </Link>
        ))}
        <Link href="/calculator" className="btn-primary mt-3 block text-center !py-3 text-sm">
          Розрахувати вартість
        </Link>
      </nav>
    </details>
  );
}
