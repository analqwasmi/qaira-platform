"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1MA_T2 } from "./g1ma-t2";

/** Grade 1 · الرياضيات · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("لنلعب") ? { icon: "🎲", label: "لعبة" } : l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🔢", label: "درس" };

export default function G1MathT2(p: LabProps) {
  return <Book lessons={G1MA_T2} meta={{ id: "g1ma-t2", subtitle: "الصفّ الأوّل · الرياضيات · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–19", 7: "20–33", 8: "34–47", 9: "48–61", 10: "62–81", 11: "82–99" } }} {...p} />;
}
