"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8IS_T1 } from "./g8is-t1";

/** الصفّ الثامن · التربية الإسلاميّة · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🕌", label: "درس وفيلم وثائقيّ" });

export default function G8IslamicT1(p: LabProps) {
  return <Book lessons={G8IS_T1} meta={{ id: "g8is-t1", subtitle: "الصفّ الثامن · التربية الإسلاميّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "5–40", 2: "41–69", 3: "70–103", 4: "104–134" } }} {...p} />;
}
