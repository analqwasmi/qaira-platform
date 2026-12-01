"use client";
import LessonPlayer from "./LessonPlayer";
import { DEMO } from "./demo";
import { useLocale } from "@/i18n/client";
import type { LabProps } from "@/labs/types";

export default function DemoLesson(p: LabProps) {
  const locale = useLocale();
  return <LessonPlayer key={locale} lesson={DEMO[locale]} onComplete={p.onComplete} />;
}
