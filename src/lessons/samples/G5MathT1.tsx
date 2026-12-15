"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5MA_T1 } from "./g5ma-t1";

/** الصفّ الخامس · الرياضيات · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🎬", label: "درس وفيلم وثائقيّ" });

export default function G5MathT1(p: LabProps) {
  return <Book lessons={G5MA_T1} meta={{ id: "g5ma-t1", subtitle: "الصفّ الخامس · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–27", 2: "28–51", 3: "52–73", 4: "74–105", 5: "106–124" } }} {...p} />;
}
