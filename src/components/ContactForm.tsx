"use client";

import { useState, FormEvent } from "react";
import { siteConfig } from "@/lib/data";

const inputClass =
  "w-full rounded-2xl border border-warm-200 bg-white px-5 py-4 text-sm text-graphite-800 placeholder:text-graphite-400 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400/30";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="py-16 text-center">
        <h3 className="font-display text-2xl font-medium text-graphite-900">Дякуємо за заявку!</h3>
        <p className="mt-4 text-base leading-loose text-graphite-600">
          Ми зв&apos;яжемося з вами протягом одного робочого дня.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Ім'я" id="name" type="text" required placeholder="Ваше ім'я" />
        <Field label="Телефон" id="phone" type="tel" required placeholder="+380 (__) ___-__-__" />
      </div>
      <Field label="Email" id="email" type="email" placeholder="email@example.com" />
      <div>
        <label htmlFor="message" className="mb-3 block text-sm text-graphite-600">
          Повідомлення
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Опишіть об'єкт, район, бажаний тип ремонту..."
          className={`${inputClass} resize-none`}
        />
      </div>
      <button type="submit" className="btn-primary">
        Надіслати заявку
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  type,
  required,
  placeholder,
}: {
  label: string;
  id: string;
  type: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-3 block text-sm text-graphite-600">
        {label}
      </label>
      <input id={id} name={id} type={type} required={required} placeholder={placeholder} className={inputClass} />
    </div>
  );
}

export function ContactInfo() {
  const items = [
    { label: "Телефон", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/[\s()]/g, "")}` },
    { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "Місто", value: siteConfig.address },
    { label: "Графік", value: siteConfig.hours },
  ];

  return (
    <div className="space-y-10">
      {items.map((item) => (
        <div key={item.label}>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-600">{item.label}</p>
          {item.href ? (
            <a href={item.href} className="mt-3 block text-base text-graphite-800 transition-colors hover:text-brand-700">
              {item.value}
            </a>
          ) : (
            <p className="mt-3 text-base text-graphite-800">{item.value}</p>
          )}
        </div>
      ))}
    </div>
  );
}
