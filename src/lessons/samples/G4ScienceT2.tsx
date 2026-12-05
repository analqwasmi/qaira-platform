"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4SC_T2 } from "./g4sc-t2";

/** Grade 4 · العلوم · term 2, the whole book in order; every lesson has a virtual lab. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G4ScienceT2(p: LabProps) {
  return <Book lessons={G4SC_T2} meta={{ id: "g4sc-t2", subtitle: "الصفّ الرابع · العلوم · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "7–24", 7: "25–40", 8: "41–58", 9: "59–74", 10: "75–97" } }} {...p} />;
}
