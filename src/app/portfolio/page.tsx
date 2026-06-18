import type { Metadata } from "next";
import PageHero from "@/components/PageLayout";

export const metadata: Metadata = {
  title: "Портфоліо",
  description: "Портфоліо виконаних проєктів — скоро.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero eyebrow="Портфоліо" title="Наші роботи" />

      <section>
        <div className="container-wide section-padding-sm">
          <p className="mx-auto max-w-lg text-center text-lg leading-loose text-graphite-600">
            Сторінка готується. Незабаром додамо реальні об&apos;єкти.
          </p>
        </div>
      </section>
    </>
  );
}
