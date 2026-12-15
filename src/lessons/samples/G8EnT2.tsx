"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G8EN_T2 } from "./g8en-t2";

/** Grade 8 English (Jordan High Note), semester 2: the whole book in order (grades 5–8 style). */
const KIND: [string, string, string][] = [["Vocabulary and Grammar", "🧩", "Vocabulary & Grammar"], ["Reading", "📖", "Reading"], ["Listening", "🎧", "Listening"], ["Speaking", "🎙️", "Speaking"], ["Writing", "📝", "Writing"], ["Grammar", "🧩", "Grammar"], ["Vocabulary", "🔤", "Vocabulary"], ["Life Skills", "🌱", "Life Skills"], ["Culture Spot", "🌍", "Culture Spot"], ["Literature Spot", "📚", "Literature Spot"]];
const kindOf = (l: BookLesson) => { const k = KIND.find(([p]) => l.title.startsWith(p)); return k ? { icon: k[1], label: k[2] } : { icon: "📘", label: "Lesson" }; };

export default function G8EnT2(p: LabProps) {
  return <Book lessons={G8EN_T2} meta={{ id: "g8en-t2", subtitle: "الصفّ الثامن · اللغة الإنجليزيّة · الفصل الدراسيّ الثاني", kindOf,
    unitPages: { 6: "4–15", 7: "16–25", 8: "26–37", 9: "38–47", 10: "48–63" } }} {...p} />;
}
