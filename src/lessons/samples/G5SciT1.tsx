"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5SC_T1 } from "./g5sc-t1";

/** الصفّ الخامس · العلوم · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس وفيلم وثائقيّ واستقصاء" });

export default function G5SciT1(p: LabProps) {
  return <Book lessons={G5SC_T1} meta={{ id: "g5sc-t1", subtitle: "الصفّ الخامس · العلوم · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "7–26", 2: "27–48", 3: "49–66", 4: "67–80", 5: "81–101" } }} {...p} />;
}
