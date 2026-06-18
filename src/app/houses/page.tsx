import type { Metadata } from "next";
import Link from "next/link";
import PageHero, { CTASection } from "@/components/PageLayout";
import InfoCards from "@/components/InfoCards";
import { houseContent, turnkeyIncludes } from "@/lib/data";

export const metadata: Metadata = {
  title: "Ремонт будинків",
  description: "Ремонт приватних будинків та котеджів під ключ в Одесі та області.",
};

export default function HousesPage() {
  return (
    <>
      <PageHero
        eyebrow="Будинки"
        title={houseContent.title}
        subtitle={houseContent.subtitle}
      />

      <section>
        <div className="container-wide section-padding">
          <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
            <InfoCards />
            <div className="space-y-12">
              <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Напрямки робіт</h2>
              {houseContent.types.map((type) => (
                <div key={type.title}>
                  <h3 className="font-display text-xl font-medium text-graphite-900">{type.title}</h3>
                  <p className="mt-4 text-base leading-loose text-graphite-600">{type.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-muted">
        <div className="container-wide section-padding">
          <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Особливості ремонту будинків</h2>
          <ul className="mt-12 max-w-2xl space-y-4">
            {houseContent.features.map((feature) => (
              <li key={feature} className="text-base leading-loose text-graphite-600">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="container-wide section-padding">
          <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Комплекс під ключ</h2>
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
        title="Розрахуйте вартість ремонту будинку"
        description="Вкажіть площу та стан об'єкта — підготуємо попередній кошторис."
      />
    </>
  );
}
