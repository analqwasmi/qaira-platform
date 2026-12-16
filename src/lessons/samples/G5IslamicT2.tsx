"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5IS_T2 } from "./g5is-t2";

/** الصفّ الخامس · التربية الإسلاميّة · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🕌", label: "درس وفيلم وثائقيّ" });

export default function G5IslamicT2(p: LabProps) {
  return <Book lessons={G5IS_T2} meta={{ id: "g5is-t2", subtitle: "الصفّ الخامس · التربية الإسلاميّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 1: "5–36", 2: "37–69", 3: "70–100", 4: "101–126" } }} {...p} />;
}
