"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8IS_T2 } from "./g8is-t2";

/** الصفّ الثامن · التربية الإسلاميّة · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🕌", label: "درس وفيلم وثائقيّ" });

export default function G8IslamicT2(p: LabProps) {
  return <Book lessons={G8IS_T2} meta={{ id: "g8is-t2", subtitle: "الصفّ الثامن · التربية الإسلاميّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 1: "5–46", 2: "47–93", 3: "94–137", 4: "138–167" } }} {...p} />;
}
