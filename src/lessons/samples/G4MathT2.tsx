"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4MA_T2 } from "./g4ma-t2";

/** Grade 4 · الرياضيات · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("خطة") || l.title.startsWith("مهارة") ? { icon: "🧩", label: "حلّ المسألة" } : { icon: "🔢", label: "درس" };

export default function G4MathT2(p: LabProps) {
  return <Book lessons={G4MA_T2} meta={{ id: "g4ma-t2", subtitle: "الصفّ الرابع · الرياضيات · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–29", 7: "30–59", 8: "60–81", 9: "82–105", 10: "106–128" } }} {...p} />;
}
