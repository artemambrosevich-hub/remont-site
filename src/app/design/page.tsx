import type { Metadata } from "next";
import PageHero, { CTASection } from "@/components/PageLayout";
import InfoCards from "@/components/InfoCards";
import { designContent } from "@/lib/data";

export const metadata: Metadata = {
  title: "Дизайн-проєкт",
  description: "Дизайн-проєкт інтер'єру в Одесі — планування, візуалізація та робочі креслення.",
};

export default function DesignPage() {
  return (
    <>
      <PageHero
        eyebrow="Послуга"
        title={designContent.title}
        subtitle={designContent.subtitle}
      />

      <section>
        <div className="container-wide section-padding">
          <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
            <div className="space-y-12">
              <h2 className="font-display text-2xl font-medium text-graphite-900 sm:text-3xl">Що входить у проєкт</h2>
              {designContent.includes.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-xl font-medium text-graphite-900">{item.title}</h3>
                  <p className="mt-4 text-base leading-loose text-graphite-600">{item.description}</p>
                </div>
              ))}
            </div>
            <InfoCards />
          </div>
        </div>
      </section>

      <section className="section-muted">
        <div className="container-wide section-padding-sm">
          <p className="mx-auto max-w-2xl text-center text-base leading-loose text-graphite-600">
            {designContent.note}
          </p>
        </div>
      </section>

      <CTASection
        title="Обговорити дизайн-проєкт"
        description="Залиште заявку — розповімо про формат роботи та орієнтовні терміни."
        buttonText="Залишити заявку"
        buttonHref="/contacts"
      />
    </>
  );
}
