"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5SC_T2 } from "./g5sc-t2";

/** الصفّ الخامس · العلوم · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس وفيلم وثائقيّ واستقصاء" });

export default function G5SciT2(p: LabProps) {
  return <Book lessons={G5SC_T2} meta={{ id: "g5sc-t2", subtitle: "الصفّ الخامس · العلوم · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "7–22", 7: "23–42", 8: "43–64", 9: "65–82", 10: "83–102" } }} {...p} />;
}
