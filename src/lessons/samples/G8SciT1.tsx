"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8SC_T1 } from "./g8sc-t1";

/** الصفّ الثامن · العلوم · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس وفيلم وثائقيّ واستقصاء" });

export default function G8SciT1(p: LabProps) {
  return <Book lessons={G8SC_T1} meta={{ id: "g8sc-t1", subtitle: "الصفّ الثامن · العلوم · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–39", 2: "40–71", 3: "72–99", 4: "100–134" } }} {...p} />;
}
