"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1EN_T2 } from "./g1en-t2";

/** Grade 1 · English (Team Together) · semester 2, the whole pupil's book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("Phonics") ? { icon: "🔤", label: "Phonics" } : l.title.startsWith("Story") ? { icon: "📖", label: "Story" }
  : l.title.startsWith("Project") ? { icon: "🎨", label: "Project" } : { icon: "🗣️", label: "Words" };

export default function G1EnglishT2(p: LabProps) {
  return <Book lessons={G1EN_T2} meta={{ id: "g1en-t2", subtitle: "الصفّ الأوّل · اللغة الإنجليزيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 0: "4–5", 5: "6–13", 6: "14–21", 7: "22–29", 8: "30–37", 9: "38–39" } }} {...p} />;
}
