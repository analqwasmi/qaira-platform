"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4EN_T1 } from "./g4en-t1";

/** الصفّ الرابع · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => /story|What are you doing|When do we have|There are a lot|higher than/i.test(l.title) ? { icon: "📖", label: "Story & grammar" } : /Festivals|Club/.test(l.title) ? { icon: "🎉", label: "Extra" } : /around the world|National parks|Amazing jobs/.test(l.title) ? { icon: "🌍", label: "Culture & skills" } : { icon: "🗣️", label: "Words" };

export default function G4EnglishT1(p: LabProps) {
  return <Book lessons={G4EN_T1} meta={{ id: "g4en-t1", subtitle: "الصفّ الرابع · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 0: "4–7", 1: "8–17", 2: "18–27", 3: "28–37", 4: "38–47", 9: "48–54" } }} {...p} />;
}
