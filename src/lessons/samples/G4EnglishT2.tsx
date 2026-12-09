"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4EN_T2 } from "./g4en-t2";

/** Grade 4 · English (Team Together) · semester 2, the whole pupil's book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("Story") ? { icon: "📖", label: "Story" } : l.title.includes("·") ? { icon: "🌍", label: "Culture & skills" }
  : l.title.startsWith("Festivals") ? { icon: "🎊", label: "Festivals" } : { icon: "🗣️", label: "Words & grammar" };

export default function G4EnglishT2(p: LabProps) {
  return <Book lessons={G4EN_T2} meta={{ id: "g4en-t2", subtitle: "الصفّ الرابع · اللغة الإنجليزيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 0: "4–7", 5: "8–17", 6: "18–27", 7: "28–37", 8: "38–47", 9: "48–54" } }} {...p} />;
}
