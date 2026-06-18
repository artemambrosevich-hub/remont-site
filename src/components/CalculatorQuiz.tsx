"use client";

import { useState } from "react";
import { calculatorOptions } from "@/lib/data";

const TOTAL_STEPS = 6;

const inputClass =
  "w-full rounded-2xl border border-warm-200 bg-white px-5 py-4 text-graphite-800 placeholder:text-graphite-400 focus:border-brand-400 focus:outline-none focus:ring-1 focus:ring-brand-400/30";

interface FormData {
  objectType: string;
  area: string;
  condition: string;
  repairType: string;
  startTime: string;
  name: string;
  phone: string;
}

const initialData: FormData = {
  objectType: "",
  area: "",
  condition: "",
  repairType: "",
  startTime: "",
  name: "",
  phone: "",
};

export default function CalculatorQuiz() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(initialData);
  const [submitted, setSubmitted] = useState(false);

  function update(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function next() {
    if (step < TOTAL_STEPS) setStep((s) => s + 1);
    else setSubmitted(true);
  }

  function back() {
    if (step > 1) setStep((s) => s - 1);
  }

  function canProceed(): boolean {
    switch (step) {
      case 1: return !!data.objectType;
      case 2: return !!data.area && Number(data.area) > 0;
      case 3: return !!data.condition;
      case 4: return !!data.repairType;
      case 5: return !!data.startTime;
      case 6: return !!data.name.trim() && !!data.phone.trim();
      default: return false;
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg py-20 text-center">
        <p className="text-xl leading-loose text-graphite-800">
          Дякуємо. Ми зв&apos;яжемося з вами та підготуємо попередній розрахунок.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-12">
        <div className="mb-3 flex justify-between text-xs text-graphite-500">
          <span>Крок {step} з {TOTAL_STEPS}</span>
          <span>{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
        <div className="h-px overflow-hidden bg-warm-200">
          <div
            className="h-full bg-brand-600 transition-all duration-300"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-10">
        {step === 1 && (
          <StepBlock title="Тип об'єкта" subtitle="Що плануєте ремонтувати?">
            <OptionGrid options={calculatorOptions.objectTypes} value={data.objectType} onChange={(v) => update("objectType", v)} />
          </StepBlock>
        )}
        {step === 2 && (
          <StepBlock title="Площа" subtitle="Загальна площа об'єкта в м²">
            <input type="number" min="1" placeholder="Наприклад, 65" value={data.area} onChange={(e) => update("area", e.target.value)} className={inputClass} />
          </StepBlock>
        )}
        {step === 3 && (
          <StepBlock title="Стан об'єкта" subtitle="В якому стані приміщення зараз?">
            <OptionGrid options={calculatorOptions.conditions} value={data.condition} onChange={(v) => update("condition", v)} />
          </StepBlock>
        )}
        {step === 4 && (
          <StepBlock title="Тип ремонту" subtitle="Який рівень робіт вас цікавить?">
            <OptionGrid options={calculatorOptions.repairTypes} value={data.repairType} onChange={(v) => update("repairType", v)} />
          </StepBlock>
        )}
        {step === 5 && (
          <StepBlock title="Коли плануєте почати?" subtitle="Це допоможе нам спланувати ресурси">
            <OptionGrid options={calculatorOptions.startTimes} value={data.startTime} onChange={(v) => update("startTime", v)} />
          </StepBlock>
        )}
        {step === 6 && (
          <StepBlock title="Контактні дані" subtitle="Як з вами зв'язатися?">
            <div className="space-y-4">
              <input type="text" placeholder="Ваше ім'я" value={data.name} onChange={(e) => update("name", e.target.value)} className={inputClass} />
              <input type="tel" placeholder="+380 (__) ___-__-__" value={data.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} />
            </div>
          </StepBlock>
        )}

        <div className="flex gap-4 pt-4">
          {step > 1 && (
            <button type="button" onClick={back} className="btn-outline">
              Назад
            </button>
          )}
          <button type="button" onClick={next} disabled={!canProceed()} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-40">
            {step === TOTAL_STEPS ? "Надіслати" : "Далі"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StepBlock({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-medium text-graphite-900">{title}</h2>
      <p className="mt-3 text-base text-graphite-600">{subtitle}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}

function OptionGrid({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-3">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`w-full rounded-2xl px-5 py-4 text-left text-sm transition-colors ${
            value === opt.value
              ? "bg-brand-600 text-white"
              : "border border-warm-200 bg-white text-graphite-700 hover:border-warm-300"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
