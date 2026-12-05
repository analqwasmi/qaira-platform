"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2IS_T2 } from "./g2is-t2";

/** Grade 2 · التربية الإسلاميّة · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("سورة") ? { icon: "📖", label: "سورة وتسميع" } : l.title.startsWith("الحديث") ? { icon: "🌹", label: "حديث شريف" } : { icon: "🕌", label: "درس" };

export default function G2IslamicT2(p: LabProps) {
  return <Book lessons={G2IS_T2} meta={{ id: "g2is-t2", subtitle: "الصفّ الثاني · التربية الإسلاميّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 1: "5–38", 2: "39–68", 3: "69–96", 4: "97–128" } }} {...p} />;
}
