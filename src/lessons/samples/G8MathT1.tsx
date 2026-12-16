"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8MA_T1 } from "./g8ma-t1";

/** الصفّ الثامن · الرياضيات · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🎬", label: "درس وفيلم وثائقيّ" });

export default function G8MathT1(p: LabProps) {
  return <Book lessons={G8MA_T1} meta={{ id: "g8ma-t1", subtitle: "الصفّ الثامن · الرياضيات · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–45", 2: "46–79", 3: "80–121", 4: "122–147" } }} {...p} />;
}
