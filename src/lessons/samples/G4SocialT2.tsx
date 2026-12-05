"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4SS_T2 } from "./g4ss-t2";

/** Grade 4 · الدراسات الاجتماعيّة · term 2, the whole book in order; every lesson has an interactive activity. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🧭", label: "درس ونشاط" });

export default function G4SocialT2(p: LabProps) {
  return <Book lessons={G4SS_T2} meta={{ id: "g4ss-t2", subtitle: "الصفّ الرابع · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 5: "5–30", 6: "31–48", 7: "49–66", 8: "67–92" } }} {...p} />;
}
