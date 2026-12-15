"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8EN_T1 } from "./g8en-t1";

/** Grade 8 English (Jordan High Note), semester 1: the whole book in order (grades 5–8 style). */
const KIND: [string, string, string][] = [["Vocabulary and Grammar", "🧩", "Vocabulary & Grammar"], ["Reading", "📖", "Reading"], ["Listening", "🎧", "Listening"], ["Speaking", "🎙️", "Speaking"], ["Writing", "📝", "Writing"], ["Grammar", "🧩", "Grammar"], ["Vocabulary", "🔤", "Vocabulary"], ["Life Skills", "🌱", "Life Skills"], ["Culture Spot", "🌍", "Culture Spot"], ["Literature Spot", "📚", "Literature Spot"]];
const kindOf = (l: BookLesson) => { const k = KIND.find(([p]) => l.title.startsWith(p)); return k ? { icon: k[1], label: k[2] } : { icon: "📘", label: "Lesson" }; };

export default function G8EnT1(p: LabProps) {
  return <Book lessons={G8EN_T1} meta={{ id: "g8en-t1", subtitle: "الصفّ الثامن · اللغة الإنجليزيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "4–13", 2: "14–25", 3: "26–35", 4: "36–47", 5: "48–61" } }} {...p} />;
}
