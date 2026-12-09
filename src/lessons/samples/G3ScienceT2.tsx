"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3SC_T2 } from "./g3sc-t2";

/** Grade 3 · العلوم · term 2, the whole book in order; every lesson has a virtual lab. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G3ScienceT2(p: LabProps) {
  return <Book lessons={G3SC_T2} meta={{ id: "g3sc-t2", subtitle: "الصفّ الثالث · العلوم · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 4: "7–28", 5: "29–48", 6: "49–75" } }} {...p} />;
}
