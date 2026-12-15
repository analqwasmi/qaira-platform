"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G2EN_T1 } from "./g2en-t1";

/** الصفّ الثاني · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  /phonics/i.test(l.title) ? { icon: "🔤", label: "Phonics" } : l.title.startsWith("Story") ? { icon: "📖", label: "Story" }
  : l.title.startsWith("Festivals") || l.title.startsWith("Science") ? { icon: "🎉", label: "Extra" } : { icon: "🗣️", label: "Words" };

export default function G2EnglishT1(p: LabProps) {
  return <Book lessons={G2EN_T1} meta={{ id: "g2en-t1", subtitle: "الصفّ الثاني · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 0: "4–7", 1: "8–15", 2: "16–23", 3: "24–31", 4: "32–39", 5: "40–49" } }} {...p} />;
}
