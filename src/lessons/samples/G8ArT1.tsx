"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8AR_T1 } from "./g8ar-t1";

/** الصفّ الثامن · العربيّة لغتي · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const KIND: [string, string, string][] = [["أستمع", "🎧", "استماع"], ["أتحدّث", "🎙️", "تحدّث"], ["أقرأ", "📖", "قراءة وفهم"], ["أكتب", "✍️", "كتابة"], ["أبني لغتي", "🧩", "بناء لغويّ وإعراب"]];
const kindOf = (l: BookLesson) => { const k = KIND.find(([p]) => l.title.startsWith(p)); return k ? { icon: k[1], label: k[2] } : { icon: "📘", label: "درس" }; };

export default function G8ArT1(p: LabProps) {
  return <Book lessons={G8AR_T1} meta={{ id: "g8ar-t1", subtitle: "الصفّ الثامن · العربيّة لغتي · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–29", 2: "30–53", 3: "54–81", 4: "82–107", 5: "108–133" } }} {...p} />;
}
