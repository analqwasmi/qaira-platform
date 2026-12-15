"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2EN_T2 } from "./g2en-t2";

/** Grade 2 · English (Team Together) · semester 2, the whole pupil's book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("Phonics") ? { icon: "🔤", label: "Phonics" } : l.title.startsWith("Story") ? { icon: "📖", label: "Story" }
  : l.title.startsWith("Project") ? { icon: "🎨", label: "Project" } : { icon: "🗣️", label: "Words" };

export default function G2EnglishT2(p: LabProps) {
  return <Book lessons={G2EN_T2} meta={{ id: "g2en-t2", subtitle: "الصفّ الثاني · اللغة الإنجليزيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 0: "4–7", 5: "8–15", 6: "16–23", 7: "24–31", 8: "32–39", 9: "40–49" } }} {...p} />;
}
