"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2AR_T2 } from "./g2ar-t2";

/** Grade 2 · العربية لغتي · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" } : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" }
  : { icon: "🧩", label: "أبني لغتي" };

export default function G2ArabicT2(p: LabProps) {
  return <Book lessons={G2AR_T2} meta={{ id: "g2ar-t2", subtitle: "الصفّ الثاني · العربية لغتي · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–29", 7: "30–51", 8: "52–75", 9: "76–99", 10: "100–121" } }} {...p} />;
}
