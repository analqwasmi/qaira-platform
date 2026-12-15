"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G1EN_T1 } from "./g1en-t1";

/** Grade 1 · English (Team Together) · semester 1, the whole pupil's book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("Phonics") ? { icon: "🔤", label: "Phonics" } : l.title.startsWith("Story") ? { icon: "📖", label: "Story" }
  : l.title.startsWith("Project") ? { icon: "🎨", label: "Project" } : { icon: "🗣️", label: "Words" };

export default function G1EnglishT1(p: LabProps) {
  return <Book lessons={G1EN_T1} meta={{ id: "g1en-t1", subtitle: "الصفّ الأوّل · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 0: "4–5", 1: "6–13", 2: "14–21", 3: "22–29", 4: "30–37", 5: "38–40" } }} {...p} />;
}
