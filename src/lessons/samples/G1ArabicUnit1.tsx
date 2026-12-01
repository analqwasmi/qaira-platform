"use client";
import { useState } from "react";
import LessonPlayer from "../LessonPlayer";
import type { Lesson } from "../schema";
import type { LabProps } from "@/labs/types";
import L02 from "../../../content/grade1-arabic-t1/u1-02-speak.json";
import L03 from "../../../content/grade1-arabic-t1/u1-03-alif.json";
import L04 from "../../../content/grade1-arabic-t1/u1-04-waw.json";
import L05 from "../../../content/grade1-arabic-t1/u1-05-yaa.json";
import L06 from "../../../content/grade1-arabic-t1/u1-06-nasheed.json";
import L07 from "../../../content/grade1-arabic-t1/u1-07-harakat.json";
import L08 from "../../../content/grade1-arabic-t1/u1-08-baa.json";
import L09 from "../../../content/grade1-arabic-t1/u1-09-mim.json";
import L10 from "../../../content/grade1-arabic-t1/u1-10-review.json";

/** Grade 1 · العربية لغتي · term 1 · unit 1 «أسرتي», in book order (preview of the curriculum content). */
const LESSONS: [string, unknown][] = [
  ["أتحدّث بطلاقة", L02], ["حرف المدّ الألف", L03], ["حرف المدّ الواو", L04], ["حرف المدّ الياء", L05],
  ["أنشد: أسرتي", L06], ["الحركات والسكون", L07], ["حرف الباء", L08], ["حرف الميم", L09], ["هيا نلعب", L10],
];

export default function G1ArabicUnit1(p: LabProps) {
  const [k, setK] = useState(1);
  return (
    <div dir="rtl">
      <div className="mb-6 flex flex-wrap gap-2">
        {LESSONS.map(([t], i) => (
          <button key={i} type="button" onClick={() => setK(i)}
            className={`rounded-full border-2 px-4 py-2 text-sm ${i === k ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}>{t}</button>
        ))}
      </div>
      <LessonPlayer key={k} lesson={LESSONS[k][1] as Lesson} onComplete={p.onComplete} />
    </div>
  );
}
