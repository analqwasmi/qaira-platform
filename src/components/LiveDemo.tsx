"use client";
import { useState } from "react";
import LabRunner from "@/labs/LabRunner";
import { useT } from "@/i18n/client";

export default function LiveDemo() {
  const t = useT();
  const tabs = [
    { slug: "lesson-demo", label: t("درس: الصف الأول", "Lesson: Grade 1") },
    { slug: "ohms-law", label: t("مختبر: قانون أوم", "Lab: Ohm’s law") },
    { slug: "house-of-wisdom", label: t("قصة: بيت الحكمة", "Story: House of Wisdom") },
    { slug: "poetry-memory", label: t("حفظ: الشعر", "Memory: poetry") },
  ];
  const [cur, setCur] = useState(tabs[0].slug);
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist">
        {tabs.map((x) => (
          <button key={x.slug} role="tab" aria-selected={cur === x.slug} onClick={() => setCur(x.slug)}
            className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition ${cur === x.slug ? "border-forest bg-forest text-white" : "border-line hover:border-leaf"}`}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="mt-8"><LabRunner key={cur} slug={cur} /></div>
    </div>
  );
}
