"use client";
import LessonPlayer from "../LessonPlayer";
import type { Lesson } from "../schema";
import type { LabProps } from "@/labs/types";
import ALIF from "../../../content/grade1-arabic-t1/u1-03-alif.json";

/** Grade 1 · العربية لغتي · term 1 · unit 1 lesson 3 (student book p.12–13, exercise book p.5). Arabic only. */
export default function G1ArabicAlif(p: LabProps) {
  return <LessonPlayer lesson={ALIF as Lesson} onComplete={p.onComplete} />;
}
