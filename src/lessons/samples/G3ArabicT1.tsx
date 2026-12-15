"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3AR_T1 } from "./g3ar-t1";

/** الصفّ الثالث · العربية لغتي · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" } : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" }
  : { icon: "🧩", label: "أبني لغتي" };

export default function G3ArabicT1(p: LabProps) {
  return <Book lessons={G3AR_T1} meta={{ id: "g3ar-t1", subtitle: "الصفّ الثالث · العربية لغتي · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–31", 2: "32–57", 3: "58–81", 4: "82–105", 5: "106–129" } }} {...p} />;
}
