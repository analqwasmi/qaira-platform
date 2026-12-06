"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4SC_T1 } from "./g4sc-t1";

/** الصفّ الرابع · العلوم · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G4ScienceT1(p: LabProps) {
  return <Book lessons={G4SC_T1} meta={{ id: "g4sc-t1", subtitle: "الصفّ الرابع · العلوم · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "7–24", 2: "25–50", 3: "51–66", 4: "67–84" } }} {...p} />;
}
