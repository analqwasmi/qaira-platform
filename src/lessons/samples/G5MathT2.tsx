"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5MA_T2 } from "./g5ma-t2";

/** الصفّ الخامس · الرياضيات · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🎬", label: "درس وفيلم وثائقيّ" });

export default function G5MathT2(p: LabProps) {
  return <Book lessons={G5MA_T2} meta={{ id: "g5ma-t2", subtitle: "الصفّ الخامس · الرياضيات · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–37", 7: "38–59", 8: "60–97", 9: "98–123", 10: "124–142" } }} {...p} />;
}
