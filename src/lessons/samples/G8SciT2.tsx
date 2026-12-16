"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8SC_T2 } from "./g8sc-t2";

/** الصفّ الثامن · العلوم · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس وفيلم وثائقيّ واستقصاء" });

export default function G8SciT2(p: LabProps) {
  return <Book lessons={G8SC_T2} meta={{ id: "g8sc-t2", subtitle: "الصفّ الثامن · العلوم · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 5: "6–41", 6: "42–65", 7: "66–105", 8: "106–127", 9: "128–157" } }} {...p} />;
}
