import type { Metadata } from "next";
import PageHero from "@/components/PageLayout";
import CalculatorQuiz from "@/components/CalculatorQuiz";
import { pricingTiers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Калькулятор вартості",
  description: "Розрахуйте орієнтовну вартість ремонту квартири або будинку в Одесі.",
};

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Вартість"
        title="Калькулятор вартості ремонту"
        subtitle="Відповідайте на кілька запитань — ми підготуємо попередній розрахунок і зв'яжемося з вами."
      />

      <section>
        <div className="container-wide section-padding-sm">
          <CalculatorQuiz />
        </div>
      </section>

      <section className="section-muted">
        <div className="container-wide section-padding">
          <h2 className="mb-16 text-center font-display text-2xl font-medium text-graphite-900 sm:text-3xl">
            Орієнтовні ціни
          </h2>
          <div className="mx-auto grid max-w-4xl gap-16 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div key={tier.name}>
                <h3 className="font-display text-xl font-medium text-graphite-900">{tier.name}</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-medium text-brand-600">{tier.price}</span>
                  <span className="text-sm text-graphite-500">{tier.unit}</span>
                </div>
                <p className="mt-4 text-base leading-loose text-graphite-600">{tier.description}</p>
                <ul className="mt-6 space-y-2">
                  {tier.features.map((f) => (
                    <li key={f} className="text-sm leading-relaxed text-graphite-600">{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-16 text-center text-sm text-graphite-500">
            * Точна вартість визначається після заміру на об&apos;єкті.
          </p>
        </div>
      </section>
    </>
  );
}
