"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1SC_T2 } from "./g1sc-t2";

/** Grade 1 · العلوم · term 2, the whole book in order; every lesson has a virtual lab. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G1ScienceT2(p: LabProps) {
  return <Book lessons={G1SC_T2} meta={{ id: "g1sc-t2", subtitle: "الصفّ الأوّل · العلوم · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 4: "7–24", 5: "25–50", 6: "51–68" } }} {...p} />;
}
