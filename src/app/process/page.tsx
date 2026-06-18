import type { Metadata } from "next";
import PageHero, { CTASection } from "@/components/PageLayout";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Як ми працюємо",
  description: "Етапи роботи над ремонтом — від заявки до здачі об'єкта в Одесі.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Процес"
        title="Як ми працюємо"
        subtitle="Восьми кроковий процес, який робить ремонт передбачуваним — ви завжди знаєте, що відбувається на об'єкті."
      />

      <section>
        <div className="container-wide section-padding">
          <div className="mx-auto max-w-2xl space-y-16 lg:space-y-20">
            {processSteps.map((step) => (
              <div key={step.step}>
                <span className="text-sm text-brand-600">{step.step}</span>
                <h3 className="mt-3 font-display text-2xl font-medium text-graphite-900">{step.title}</h3>
                <p className="mt-4 text-base leading-loose text-graphite-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
