"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1IS_T1 } from "./g1is-t1";

/** Grade 1 · التربية الإسلاميّة · term 1, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("سورة") ? { icon: "📖", label: "سورة وتسميع" } : l.title.startsWith("الحديث") ? { icon: "🌹", label: "حديث شريف" } : { icon: "🕌", label: "درس" };

export default function G1IslamicT1(p: LabProps) {
  return <Book lessons={G1IS_T1} meta={{ id: "g1is-t1", subtitle: "الصفّ الأوّل · التربية الإسلاميّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "5–22", 2: "23–46", 3: "47–66", 4: "67–87" } }} {...p} />;
}
