"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8SO_T2 } from "./g8so-t2";

/** الصفّ الثامن · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🌍", label: "درس وفيلم وثائقيّ ونشاط" });

export default function G8SocT2(p: LabProps) {
  return <Book lessons={G8SO_T2} meta={{ id: "g8so-t2", subtitle: "الصفّ الثامن · الدراسات الاجتماعيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 7: "6–25", 8: "26–49", 9: "50–77", 10: "78–103", 11: "104–123", 12: "124–148" } }} {...p} />;
}
