"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1MA_T1 } from "./g1ma-t1";

/** Grade 1 · الرياضيات · term 1, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("لنلعب") ? { icon: "🎲", label: "لعبة" } : l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🔢", label: "درس" };

export default function G1MathT1(p: LabProps) {
  return <Book lessons={G1MA_T1} meta={{ id: "g1ma-t1", subtitle: "الصفّ الأوّل · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 0: "7–25", 1: "27–45", 2: "47–63", 3: "65–83", 4: "85–99", 5: "101–115" } }} {...p} />;
}
