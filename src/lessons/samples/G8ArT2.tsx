"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8AR_T2 } from "./g8ar-t2";

/** الصفّ الثامن · العربيّة لغتي · الفصل الدراسيّ الثاني: the whole book in order (grades 5–8 style). */
const KIND: [string, string, string][] = [["أستمع", "🎧", "استماع"], ["أتحدّث", "🎙️", "تحدّث"], ["أقرأ", "📖", "قراءة وفهم"], ["أكتب", "✍️", "كتابة"], ["أبني لغتي", "🧩", "بناء لغويّ وإعراب"]];
const kindOf = (l: BookLesson) => { const k = KIND.find(([p]) => l.title.startsWith(p)); return k ? { icon: k[1], label: k[2] } : { icon: "📘", label: "درس" }; };

export default function G8ArT2(p: LabProps) {
  return <Book lessons={G8AR_T2} meta={{ id: "g8ar-t2", subtitle: "الصفّ الثامن · العربيّة لغتي · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "6–31", 7: "32–57", 8: "58–87", 9: "88–111", 10: "112–137" } }} {...p} />;
}
