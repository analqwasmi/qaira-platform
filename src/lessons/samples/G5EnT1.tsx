"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G5EN_T1 } from "./g5en-t1";

/** Grade 5 English (Jordan Team Together), semester 1: the whole book in order (grades 5–8 style). */
const KIND: [string, string, string][] = [["Welcome", "👋", "Welcome back"], ["Grammar", "🧩", "Grammar"], ["Vocabulary", "🔤", "Vocabulary"], ["Story", "📖", "Story"], ["Culture", "🌍", "Culture"], ["English in action", "🎙️", "English in action"], ["Learning Club", "🤖", "Learning Club"], ["CLIL", "🔬", "CLIL"], ["Festivals", "🎉", "Festivals"], ["Skills", "📝", "Skills"]];
const kindOf = (l: BookLesson) => { const k = KIND.find(([p]) => l.title.startsWith(p)); return k ? { icon: k[1], label: k[2] } : { icon: "📘", label: "Lesson" }; };

export default function G5EnT1(p: LabProps) {
  return <Book lessons={G5EN_T1} meta={{ id: "g5en-t1", subtitle: "الصفّ الخامس · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 0: "4–7", 1: "8–17", 2: "18–27", 3: "32–41", 4: "42–51" } }} {...p} />;
}
