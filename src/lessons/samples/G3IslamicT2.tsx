"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3IS_T2 } from "./g3is-t2";

/** Grade 3 · التربية الإسلاميّة · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("سورة") ? { icon: "📖", label: "سورة وتسميع" } : l.title.startsWith("الحديث") ? { icon: "🌹", label: "حديث شريف" } : { icon: "🕌", label: "درس" };

export default function G3IslamicT2(p: LabProps) {
  return <Book lessons={G3IS_T2} meta={{ id: "g3is-t2", subtitle: "الصفّ الثالث · التربية الإسلاميّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 1: "5–30", 2: "31–51", 3: "52–78", 4: "79–102" } }} {...p} />;
}
