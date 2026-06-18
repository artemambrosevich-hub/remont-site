import Image from "next/image";
import Link from "next/link";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  wide?: boolean;
  backgroundImage?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  wide = false,
  backgroundImage,
}: PageHeroProps) {
  const hasBackground = !!backgroundImage;

  return (
    <section
      className={`relative overflow-hidden ${hasBackground ? "min-h-[88vh]" : ""}`}
    >
      {hasBackground && (
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-graphite-900/55 via-graphite-900/25 to-graphite-900/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite-900/30 via-transparent to-transparent" />
        </div>
      )}

      <div
        className={`container-wide relative z-10 ${
          hasBackground
            ? "flex min-h-[88vh] flex-col justify-center py-28 sm:py-32 lg:py-40"
            : "section-padding-sm"
        }`}
      >
        <div className={wide ? "max-w-3xl" : "max-w-2xl"}>
          {eyebrow && (
            <span
              className={`mb-6 block text-xs font-medium uppercase tracking-[0.22em] ${
                hasBackground ? "text-brand-200" : "text-brand-600"
              }`}
            >
              {eyebrow}
            </span>
          )}
          <h1
            className={`prose-heading text-4xl leading-[1.08] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] ${
              hasBackground ? "text-white" : ""
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-8 max-w-xl text-lg leading-loose sm:text-xl ${
                hasBackground ? "text-white/85" : "prose-body"
              }`}
            >
              {subtitle}
            </p>
          )}
          {children && <div className="mt-12">{children}</div>}
        </div>
      </div>
    </section>
  );
}

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function CTASection({
  title = "Готові розрахувати вартість?",
  description = "Заповніть коротку форму — ми підготуємо попередній розрахунок і зв'яжемося з вами.",
  buttonText = "Розрахувати вартість ремонту",
  buttonHref = "/calculator",
}: CTASectionProps) {
  return (
    <section className="section-muted">
      <div className="container-wide section-padding-sm">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="prose-heading text-3xl sm:text-4xl">{title}</h2>
          <p className="prose-body mt-6">{description}</p>
          <Link href={buttonHref} className="btn-primary mt-10">
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
