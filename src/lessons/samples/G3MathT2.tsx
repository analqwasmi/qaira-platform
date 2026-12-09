"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3MA_T2 } from "./g3ma-t2";

/** Grade 3 · الرياضيات · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("لنلعب") ? { icon: "🎲", label: "لعبة واختبار" } : l.title.startsWith("خطة") || l.title.startsWith("مهارة") ? { icon: "🧩", label: "حلّ المسألة" } : { icon: "🔢", label: "درس" };

export default function G3MathT2(p: LabProps) {
  return <Book lessons={G3MA_T2} meta={{ id: "g3ma-t2", subtitle: "الصفّ الثالث · الرياضيات · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 7: "6–23", 8: "24–41", 9: "42–63", 10: "64–81", 11: "82–101", 12: "102–117" } }} {...p} />;
}
