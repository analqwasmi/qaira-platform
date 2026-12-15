"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3AR_T2 } from "./g3ar-t2";

/** Grade 3 · العربية لغتي · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" } : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" }
  : { icon: "🧩", label: "أبني لغتي" };

export default function G3ArabicT2(p: LabProps) {
  return <Book lessons={G3AR_T2} meta={{ id: "g3ar-t2", subtitle: "الصفّ الثالث · العربية لغتي · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–29", 7: "30–52", 8: "53–74", 9: "75–98", 10: "99–121" } }} {...p} />;
}
