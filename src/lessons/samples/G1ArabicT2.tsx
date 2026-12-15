"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1AR_T2 } from "./g1ar-t2";

/** Grade 1 · العربية لغتي · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أنشد") ? { icon: "🎵", label: "نشيد" } : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" }
  : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" } : l.title.startsWith("أبني") ? { icon: "🧩", label: "أبني لغتي" }
  : { icon: "🔤", label: "حرف" };

export default function G1ArabicT2(p: LabProps) {
  return <Book lessons={G1AR_T2} meta={{ id: "g1ar-t2", subtitle: "الصفّ الأوّل · العربية لغتي · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "8–49", 7: "50–71", 8: "72–91", 9: "92–111", 10: "112–132" } }} {...p} />;
}
