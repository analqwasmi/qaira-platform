"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2AR_T1 } from "./g2ar-t1";

/** الصفّ الثاني · العربية لغتي · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" } : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" }
  : { icon: "🧩", label: "أبني لغتي" };

export default function G2ArabicT1(p: LabProps) {
  return <Book lessons={G2AR_T1} meta={{ id: "g2ar-t1", subtitle: "الصفّ الثاني · العربية لغتي · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–29", 2: "30–51", 3: "52–75", 4: "76–99", 5: "100–123" } }} {...p} />;
}
