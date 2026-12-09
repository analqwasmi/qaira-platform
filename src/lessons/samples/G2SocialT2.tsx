"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2SS_T2 } from "./g2ss-t2";

/** Grade 2 · الدراسات الاجتماعيّة · term 2, the whole book in order; every lesson has an interactive activity. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🧭", label: "درس ونشاط" });

export default function G2SocialT2(p: LabProps) {
  return <Book lessons={G2SS_T2} meta={{ id: "g2ss-t2", subtitle: "الصفّ الثاني · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 4: "6–47", 5: "48–89", 6: "90–112" } }} {...p} />;
}
