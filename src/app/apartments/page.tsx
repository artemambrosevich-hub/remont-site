import type { Metadata } from "next";
import Link from "next/link";
import PageHero, { CTASection } from "@/components/PageLayout";
import InfoCards from "@/components/InfoCards";
import { apartmentContent, turnkeyIncludes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ремонт квартир",
  description: "Ремонт квартир під ключ в Одесі — косметичний, капітальний та повний цикл робіт.",
};

export default function ApartmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Квартири"
        title={apartmentContent.title}
        subtitle={apartmentContent.subtitle}
      />

      <section>
        <div className="container-wide section-padding">
          <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
            <div className="space-y-12">
              <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Види ремонту</h2>
              {apartmentContent.types.map((type) => (
                <div key={type.title}>
                  <h3 className="font-display text-xl font-medium text-graphite-900">{type.title}</h3>
                  <p className="mt-4 text-base leading-loose text-graphite-600">{type.desc}</p>
                </div>
              ))}
            </div>
            <InfoCards />
          </div>
        </div>
      </section>

      <section className="section-muted">
        <div className="container-wide section-padding">
          <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Що входить у роботу</h2>
          <ul className="mt-12 max-w-2xl space-y-4">
            {apartmentContent.features.map((feature) => (
              <li key={feature} className="text-base leading-loose text-graphite-600">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="container-wide section-padding">
          <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Етапи ремонту під ключ</h2>
          <div className="mt-12 max-w-3xl space-y-12">
            {turnkeyIncludes.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-xl font-medium text-graphite-900">{item.title}</h3>
                <p className="mt-3 text-base leading-loose text-graphite-600">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-16 text-base text-graphite-600">
            Детальний процес — на сторінці{" "}
            <Link href="/process" className="text-brand-600 hover:text-brand-700">
              Як ми працюємо
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection
        title="Розрахуйте вартість ремонту квартири"
        description="Вкажіть площу та тип ремонту — ми підготуємо попередній розрахунок."
      />
    </>
  );
}
