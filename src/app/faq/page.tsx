import type { Metadata } from "next";
import PageHero, { CTASection } from "@/components/PageLayout";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Часті запитання про ремонт квартир та будинків під ключ в Одесі.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Часті запитання"
        subtitle="Відповіді на те, що найчастіше питають перед початком ремонту."
      />

      <section>
        <div className="container-wide section-padding">
          <FaqAccordion />
        </div>
      </section>

      <CTASection
        title="Не знайшли відповідь?"
        description="Зателефонуйте або залиште заявку — відповімо на будь-яке питання."
        buttonText="Зв'язатися з нами"
        buttonHref="/contacts"
      />
    </>
  );
}
