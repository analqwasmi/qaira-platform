"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3SS_T2 } from "./g3ss-t2";

/** Grade 3 · الدراسات الاجتماعيّة · term 2, the whole book in order; every lesson has an interactive activity. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🧭", label: "درس ونشاط" });

export default function G3SocialT2(p: LabProps) {
  return <Book lessons={G3SS_T2} meta={{ id: "g3ss-t2", subtitle: "الصفّ الثالث · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 4: "6–49", 5: "50–77", 6: "78–96" } }} {...p} />;
}
