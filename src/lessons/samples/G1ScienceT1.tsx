"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1SC_T1 } from "./g1sc-t1";

/** Grade 1 · العلوم · term 1, the whole book in order; every lesson has a hands-on lab or sorting activity. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G1ScienceT1(p: LabProps) {
  return <Book lessons={G1SC_T1} meta={{ id: "g1sc-t1", subtitle: "الصفّ الأوّل · العلوم · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "7–24", 2: "25–50", 3: "51–72" } }} {...p} />;
}
