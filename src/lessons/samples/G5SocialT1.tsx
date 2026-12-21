"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5SO_T1 } from "./g5so-t1";

/** الصفّ الخامس · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🌍", label: "درس وفيلم وثائقيّ" });

export default function G5SocialT1(p: LabProps) {
  return <Book lessons={G5SO_T1} meta={{ id: "g5so-t1", subtitle: "الصفّ الخامس · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–27", 2: "28–47", 3: "48–73", 4: "74–92" } }} {...p} />;
}
