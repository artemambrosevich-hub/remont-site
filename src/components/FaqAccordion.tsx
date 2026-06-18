"use client";

import { useState } from "react";
import { faqItems } from "@/lib/data";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="border-b border-warm-200 pb-6">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-lg font-medium text-graphite-900 sm:text-xl">
                {item.question}
              </span>
              <span className="mt-1 shrink-0 text-xl font-light text-brand-600">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <p className="mt-5 text-base leading-loose text-graphite-600">{item.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
