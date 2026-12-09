"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4AR_T1 } from "./g4ar-t1";

/** الصفّ الرابع · العربية لغتي · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("أستمع") ? { icon: "🎧", label: "استماع" } : l.title.startsWith("أتحدّث") ? { icon: "🗣️", label: "تحدّث" }
  : l.title.startsWith("أقرأ") ? { icon: "📖", label: "قراءة" } : l.title.startsWith("أكتب") ? { icon: "✏️", label: "كتابة" }
  : { icon: "🧩", label: "أبني لغتي" };

export default function G4ArabicT1(p: LabProps) {
  return <Book lessons={G4AR_T1} meta={{ id: "g4ar-t1", subtitle: "الصفّ الرابع · العربية لغتي · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–31", 2: "32–57", 3: "58–83", 4: "84–109", 5: "110–136" } }} {...p} />;
}
