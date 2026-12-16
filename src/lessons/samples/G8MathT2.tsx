"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8MA_T2 } from "./g8ma-t2";

/** الصفّ الثامن · الرياضيات · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const kindOf = (l: BookLesson) => (l.title.startsWith("اختبار") ? { icon: "📝", label: "اختبار الوحدة" } : { icon: "🎬", label: "درس وفيلم وثائقيّ" });

export default function G8MathT2(p: LabProps) {
  return <Book lessons={G8MA_T2} meta={{ id: "g8ma-t2", subtitle: "الصفّ الثامن · الرياضيات · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 5: "6–37", 6: "38–67", 7: "68–113", 8: "114–141", 9: "142–173" } }} {...p} />;
}
