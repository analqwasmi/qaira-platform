"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1IS_T2 } from "./g1is-t2";

/** Grade 1 · التربية الإسلاميّة · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("سورة") ? { icon: "📖", label: "سورة وتسميع" } : l.title.startsWith("الحديث") ? { icon: "🌹", label: "حديث شريف" } : { icon: "🕌", label: "درس" };

export default function G1IslamicT2(p: LabProps) {
  return <Book lessons={G1IS_T2} meta={{ id: "g1is-t2", subtitle: "الصفّ الأوّل · التربية الإسلاميّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 1: "6–30", 2: "31–50", 3: "51–70", 4: "71–90" } }} {...p} />;
}
