import Link from "next/link";
import Button, { SectionHeading } from "@/components/ui";
import PageHero, { CTASection } from "@/components/PageLayout";
import { heroBenefits, homeServices, turnkeyIncludes, processSteps, whyChooseUs, siteConfig } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <PageHero
        wide
        backgroundImage={siteConfig.heroBackground}
        eyebrow={`${siteConfig.city} · Ремонт під ключ`}
        title="Робимо ремонт, в який приємно повертатися"
        subtitle="Ремонт квартир та будинків під ключ в Одесі. Беремо на себе весь процес — від першого заміру до готового результату."
      >
        <Button href="/calculator">Розрахувати вартість ремонту</Button>
        <ul className="mt-14 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-12">
          {heroBenefits.map((benefit) => (
            <li key={benefit} className="text-sm tracking-wide text-white/80">
              {benefit}
            </li>
          ))}
        </ul>
      </PageHero>

      <section>
        <div className="container-wide section-padding">
          <SectionHeading
            eyebrow="Послуги"
            title="Що ми робимо"
            description="Обирайте напрямок — розповімо детальніше на консультації."
          />
          <div className="space-y-16 lg:space-y-20">
            {homeServices.map((service) => (
              <Link key={service.href} href={service.href} className="group block max-w-2xl">
                <h3 className="font-display text-2xl font-medium text-graphite-900 transition-colors group-hover:text-brand-700 sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-loose text-graphite-600 sm:text-lg">{service.description}</p>
                <span className="mt-6 inline-block text-sm text-brand-600 transition-colors group-hover:text-brand-700">
                  Детальніше →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-muted">
        <div className="container-wide section-padding">
          <SectionHeading
            eyebrow="Під ключ"
            title="Що входить у ремонт під ключ"
            description="Один підрядник — один договір — один результат."
          />
          <div className="mx-auto max-w-3xl space-y-12">
            {turnkeyIncludes.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-xl font-medium text-graphite-900">{item.title}</h3>
                <p className="mt-3 text-base leading-loose text-graphite-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-wide section-padding">
          <SectionHeading
            eyebrow="Процес"
            title="Як ми працюємо"
            description="Від заявки до здачі об'єкта — прозоро і передбачувано."
          />
          <div className="mx-auto max-w-2xl space-y-14">
            {processSteps.slice(0, 4).map((step) => (
              <div key={step.step}>
                <span className="text-sm text-brand-600">{step.step}</span>
                <h3 className="mt-2 font-display text-xl font-medium text-graphite-900">{step.title}</h3>
                <p className="mt-3 text-base leading-loose text-graphite-600">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <Button href="/process" variant="outline">
              Усі етапи роботи
            </Button>
          </div>
        </div>
      </section>

      <section className="section-muted">
        <div className="container-wide section-padding">
          <SectionHeading eyebrow="Переваги" title="Чому обирають нас" />
          <div className="mx-auto grid max-w-4xl gap-16 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-xl font-medium text-graphite-900">{item.title}</h3>
                <p className="mt-4 text-base leading-loose text-graphite-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
