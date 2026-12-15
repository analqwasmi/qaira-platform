"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5AR_T1 } from "./g5ar-t1";

/** الصفّ الخامس · العربيّة لغتي · الفصل الدراسيّ الأوّل: the whole book in order (grades 5–8 style). */
const KIND: [string, string, string][] = [["أستمع", "🎧", "استماع"], ["أتحدّث", "🎙️", "تحدّث"], ["أقرأ", "📖", "قراءة وفهم"], ["أكتب", "✍️", "كتابة"], ["أبني لغتي", "🧩", "بناء لغويّ وإعراب"]];
const kindOf = (l: BookLesson) => { const k = KIND.find(([p]) => l.title.startsWith(p)); return k ? { icon: k[1], label: k[2] } : { icon: "📘", label: "درس" }; };

export default function G5ArT1(p: LabProps) {
  return <Book lessons={G5AR_T1} meta={{ id: "g5ar-t1", subtitle: "الصفّ الخامس · العربيّة لغتي · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–29", 2: "30–59", 3: "60–87", 4: "88–115", 5: "116–143" } }} {...p} />;
}
