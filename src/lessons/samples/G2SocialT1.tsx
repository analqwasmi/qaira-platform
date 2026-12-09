"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2SS_T1 } from "./g2ss-t1";

/** الصفّ الثاني · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G2SocialT1(p: LabProps) {
  return <Book lessons={G2SS_T1} meta={{ id: "g2ss-t1", subtitle: "الصفّ الثاني · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–21", 2: "22–41", 3: "42–60" } }} {...p} />;
}
