import type { Metadata } from "next";
import PageHero from "@/components/PageLayout";
import ContactForm, { ContactInfo } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Контакти",
  description: "Зв'яжіться з нами для консультації та розрахунку вартості ремонту в Одесі.",
};

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакти"
        title="Зв'яжіться з нами"
        subtitle="Залиште заявку або зателефонуйте — відповімо протягом одного робочого дня."
      />

      <section>
        <div className="container-wide section-padding">
          <div className="grid gap-20 lg:grid-cols-2 lg:gap-24">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </>
  );
}
