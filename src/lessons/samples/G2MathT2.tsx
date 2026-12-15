"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2MA_T2 } from "./g2ma-t2";

/** Grade 2 · الرياضيات · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("لنلعب") ? { icon: "🎲", label: "لعبة واختبار" } : l.title.startsWith("خطة") || l.title.startsWith("مهارة") ? { icon: "🧩", label: "حلّ المسألة" } : l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🔢", label: "درس" };

export default function G2MathT2(p: LabProps) {
  return <Book lessons={G2MA_T2} meta={{ id: "g2ma-t2", subtitle: "الصفّ الثاني · الرياضيات · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–27", 7: "28–49", 8: "50–69", 9: "70–85", 10: "86–99" } }} {...p} />;
}
