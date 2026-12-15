"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1SS_T1 } from "./g1ss-t1";

/** Grade 1 · الدراسات الاجتماعيّة · term 1, the whole book in order; every lesson has an interactive activity. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🧭", label: "درس ونشاط" });

export default function G1SocialT1(p: LabProps) {
  return <Book lessons={G1SS_T1} meta={{ id: "g1ss-t1", subtitle: "الصفّ الأوّل · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–39", 2: "40–57", 3: "58–75" } }} {...p} />;
}
