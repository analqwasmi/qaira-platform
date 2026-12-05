"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2SC_T2 } from "./g2sc-t2";

/** Grade 2 · العلوم · term 2, the whole book in order; every lesson has a virtual lab. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G2ScienceT2(p: LabProps) {
  return <Book lessons={G2SC_T2} meta={{ id: "g2sc-t2", subtitle: "الصفّ الثاني · العلوم · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 4: "7–24", 5: "25–42", 6: "43–68" } }} {...p} />;
}
