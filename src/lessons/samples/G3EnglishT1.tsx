"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G3EN_T1 } from "./g3en-t1";

/** الصفّ الثالث · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) =>
  l.title.startsWith("Story") ? { icon: "📖", label: "Story" }
  : /Festivals|Maths club|Language booster/.test(l.title) ? { icon: "🎉", label: "Extra" }
  : /·/.test(l.title) ? { icon: "🌍", label: "Culture & phonics" } : { icon: "🗣️", label: "Words" };

export default function G3EnglishT1(p: LabProps) {
  return <Book lessons={G3EN_T1} meta={{ id: "g3en-t1", subtitle: "الصفّ الثالث · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 0: "4–7", 1: "8–15", 2: "16–23", 3: "24–31", 4: "32–39", 5: "40–47" } }} {...p} />;
}
