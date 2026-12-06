"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4MA_T1 } from "./g4ma-t1";

/** الصفّ الرابع · الرياضيات · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G4MathT1(p: LabProps) {
  return <Book lessons={G4MA_T1} meta={{ id: "g4ma-t1", subtitle: "الصفّ الرابع · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–31", 2: "32–47", 3: "48–67", 4: "68–83", 5: "84–105" } }} {...p} />;
}
