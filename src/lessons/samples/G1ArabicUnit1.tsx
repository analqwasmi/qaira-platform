"use client";
import { useState } from "react";
import LessonPlayer from "../LessonPlayer";
import type { LabProps } from "@/labs/types";
import { G1AR_T1 } from "./g1ar-t1";

/** Grade 1 · العربية لغتي · term 1: every lesson built so far, by unit, in book order (preview of the curriculum content). */
const UNITS = [...new Map(G1AR_T1.map((l) => [l.unit, l.unitTitle])).entries()];

export default function G1ArabicBook(p: LabProps) {
  const [u, setU] = useState(UNITS[UNITS.length - 1][0]);
  const lessons = G1AR_T1.filter((l) => l.unit === u);
  const [k, setK] = useState(0);
  const cur = lessons[Math.min(k, lessons.length - 1)];
  return (
    <div dir="rtl">
      <div className="mb-3 flex flex-wrap gap-2">
        {UNITS.map(([n, t]) => (
          <button key={n} type="button" onClick={() => { setU(n); setK(0); }}
            className={`rounded-xl border-2 px-4 py-2 text-sm font-semibold ${n === u ? "border-gold bg-gold text-night" : "border-line bg-white hover:border-gold"}`}>الوحدة {n}: {t}</button>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {lessons.map((l, i) => (
          <button key={`${u}-${i}`} type="button" onClick={() => setK(i)}
            className={`rounded-full border-2 px-4 py-2 text-sm ${l === cur ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}>{l.title}</button>
        ))}
      </div>
      <LessonPlayer key={`${u}-${k}`} lesson={cur.lesson} onComplete={p.onComplete} />
    </div>
  );
}
