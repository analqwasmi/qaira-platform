"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3MA_T1 } from "./g3ma-t1";

/** الصفّ الثالث · الرياضيات · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("مُراجَعَةُ") || l.title.startsWith("مراجعة") ? { icon: "🎲", label: "لعبة واختبار" } : { icon: "🔢", label: "درس" };

export default function G3MathT1(p: LabProps) {
  return <Book lessons={G3MA_T1} meta={{ id: "g3ma-t1", subtitle: "الصفّ الثالث · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–25", 2: "26–39", 3: "40–53", 4: "54–77", 5: "78–93", 6: "94–105" } }} {...p} />;
}
