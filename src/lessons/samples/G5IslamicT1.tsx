"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5IS_T1 } from "./g5is-t1";

/** الصفّ الخامس · التربية الإسلاميّة · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🕌", label: "درس وفيلم وثائقيّ" });

export default function G5IslamicT1(p: LabProps) {
  return <Book lessons={G5IS_T1} meta={{ id: "g5is-t1", subtitle: "الصفّ الخامس · التربية الإسلاميّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "5–23", 2: "24–47", 3: "48–68", 4: "69–94" } }} {...p} />;
}
