"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1SS_T2 } from "./g1ss-t2";

/** Grade 1 · الدراسات الاجتماعيّة · term 2, the whole book in order; every lesson has an interactive activity. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🧭", label: "درس ونشاط" });

export default function G1SocialT2(p: LabProps) {
  return <Book lessons={G1SS_T2} meta={{ id: "g1ss-t2", subtitle: "الصفّ الأوّل · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 4: "7–36", 5: "37–58", 6: "59–87" } }} {...p} />;
}
