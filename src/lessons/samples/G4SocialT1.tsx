"use client";
import Book, { type BookLesson } from "./Book";
import type { LabProps } from "@/labs/types";
import { G4SS_T1 } from "./g4ss-t1";

/** الصفّ الرابع · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل: the whole book in order. */
const kindOf = (l: BookLesson) => (l.title.startsWith("مراجعة") ? { icon: "📝", label: "مراجعة الوحدة" } : { icon: "🔬", label: "درس ومختبر" });

export default function G4SocialT1(p: LabProps) {
  return <Book lessons={G4SS_T1} meta={{ id: "g4ss-t1", subtitle: "الصفّ الرابع · الدراسات الاجتماعيّة · الفصل الدراسيّ الأوّل", kindOf,
    unitPages: { 1: "6–25", 2: "26–43", 3: "44–57", 4: "58–80" } }} {...p} />;
}
