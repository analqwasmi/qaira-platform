"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2SC_T1 } from "./g2sc-t1";

/** الصفّ الثاني · العلوم · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G2ScienceT1(p: LabProps) {
  return <Book lessons={G2SC_T1} meta={{ id: "g2sc-t1", subtitle: "الصفّ الثاني · العلوم · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "7–24", 2: "25–44", 3: "45–58" } }} {...p} />;
}
