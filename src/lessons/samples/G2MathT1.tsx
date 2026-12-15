"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2MA_T1 } from "./g2ma-t1";

/** الصفّ الثاني · الرياضيات · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("مراجعة") ? { icon: "🎲", label: "لعبة واختبار" } : l.title.startsWith("خطة") ? { icon: "🧩", label: "حلّ المسألة" } : { icon: "🔢", label: "درس" };

export default function G2MathT1(p: LabProps) {
  return <Book lessons={G2MA_T1} meta={{ id: "g2ma-t1", subtitle: "الصفّ الثاني · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–19", 2: "20–39", 3: "40–59", 4: "60–79", 5: "80–92" } }} {...p} />;
}
