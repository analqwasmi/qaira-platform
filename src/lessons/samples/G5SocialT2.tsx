"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5SO_T2 } from "./g5so-t2";

/** الصفّ الخامس · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🌍", label: "درس وفيلم وثائقيّ" });

export default function G5SocialT2(p: LabProps) {
  return <Book lessons={G5SO_T2} meta={{ id: "g5so-t2", subtitle: "الصفّ الخامس · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 5: "6–25", 6: "26–47", 7: "48–79", 8: "80–100" } }} {...p} />;
}
