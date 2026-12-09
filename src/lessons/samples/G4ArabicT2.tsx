"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4AR_T2 } from "./g4ar-t2";

/** Grade 4 · العربية لغتي · term 2, the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" } : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" }
  : { icon: "🧩", label: "أبني لغتي" };

export default function G4ArabicT2(p: LabProps) {
  return <Book lessons={G4AR_T2} meta={{ id: "g4ar-t2", subtitle: "الصفّ الرابع · العربية لغتي · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–31", 7: "32–57", 8: "58–85", 9: "86–111", 10: "112–139" } }} {...p} />;
}
