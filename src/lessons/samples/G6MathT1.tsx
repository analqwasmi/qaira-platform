"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G6MA_T1 } from "./g6ma-t1";

/** الصفّ السادس · الرياضيات · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🎬", label: "درس وفيلم وثائقيّ" });

export default function G6MathT1(p: LabProps) {
  return <Book lessons={G6MA_T1} meta={{ id: "g6ma-t1", subtitle: "الصفّ السادس · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–39", 2: "40–63", 3: "64–89", 4: "90–126" } }} {...p} />;
}
