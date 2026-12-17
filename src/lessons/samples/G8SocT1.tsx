"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8SO_T1 } from "./g8so-t1";

/** الصفّ الثامن · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🌍", label: "درس وفيلم وثائقيّ ونشاط" });

export default function G8SocT1(p: LabProps) {
  return <Book lessons={G8SO_T1} meta={{ id: "g8so-t1", subtitle: "الصفّ الثامن · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–25", 2: "26–53", 3: "54–75", 4: "76–95", 5: "96–113", 6: "114–130" } }} {...p} />;
}
