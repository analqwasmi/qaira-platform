"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3SC_T1 } from "./g3sc-t1";

/** الصفّ الثالث · العلوم · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G3ScienceT1(p: LabProps) {
  return <Book lessons={G3SC_T1} meta={{ id: "g3sc-t1", subtitle: "الصفّ الثالث · العلوم · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "7–32", 2: "33–52", 3: "53–72" } }} {...p} />;
}
