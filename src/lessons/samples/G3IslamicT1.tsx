"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3IS_T1 } from "./g3is-t1";

/** الصفّ الثالث · التربية الإسلاميّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : (l.title.startsWith("سورة") ? { icon: "📖", label: "تلاوة وحفظ" } : { icon: "🌙", label: "درس ونشاط" }));

export default function G3IslamicT1(p: LabProps) {
  return <Book lessons={G3IS_T1} meta={{ id: "g3is-t1", subtitle: "الصفّ الثالث · التربية الإسلاميّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "5–24", 2: "25–50", 3: "51–69", 4: "70–91" } }} {...p} />;
}
