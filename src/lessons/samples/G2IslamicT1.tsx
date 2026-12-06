"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2IS_T1 } from "./g2is-t1";

/** الصفّ الثاني · التربية الإسلاميّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G2IslamicT1(p: LabProps) {
  return <Book lessons={G2IS_T1} meta={{ id: "g2is-t1", subtitle: "الصفّ الثاني · التربية الإسلاميّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "5–27", 2: "28–48", 3: "49–70", 4: "71–90" } }} {...p} />;
}
