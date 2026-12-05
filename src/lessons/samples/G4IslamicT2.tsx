"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4IS_T2 } from "./g4is-t2";

/** Grade 4 · التربية الإسلاميّة · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("سورة") ? (/البلد|الضحى/.test(l.title) ? { icon: "📖", label: "سورة وتسميع" } : { icon: "🎙️", label: "تلاوة" }) : l.title.startsWith("الحديث") ? { icon: "🌹", label: "حديث شريف" } : { icon: "🕌", label: "درس" };

export default function G4IslamicT2(p: LabProps) {
  return <Book lessons={G4IS_T2} meta={{ id: "g4is-t2", subtitle: "الصفّ الرابع · التربية الإسلاميّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 1: "5–32", 2: "33–56", 3: "57–83", 4: "84–113" } }} {...p} />;
}
