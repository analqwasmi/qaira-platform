"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4IS_T1 } from "./g4is-t1";

/** الصفّ الرابع · التربية الإسلاميّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : (l.title.startsWith("سورة") || l.title.startsWith("آية") ? { icon: "📖", label: "تلاوة وحفظ" } : { icon: "🌙", label: "درس ونشاط" }));

export default function G4IslamicT1(p: LabProps) {
  return <Book lessons={G4IS_T1} meta={{ id: "g4is-t1", subtitle: "الصفّ الرابع · التربية الإسلاميّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "5–28", 2: "29–51", 3: "52–68", 4: "69–88" } }} {...p} />;
}
