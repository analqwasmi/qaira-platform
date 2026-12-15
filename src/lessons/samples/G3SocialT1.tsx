"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3SS_T1 } from "./g3ss-t1";

/** الصفّ الثالث · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G3SocialT1(p: LabProps) {
  return <Book lessons={G3SS_T1} meta={{ id: "g3ss-t1", subtitle: "الصفّ الثالث · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–25", 2: "26–45", 3: "46–63" } }} {...p} />;
}
