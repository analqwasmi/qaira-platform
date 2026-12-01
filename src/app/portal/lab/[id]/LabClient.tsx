"use client";
import { useState } from "react";
import LabRunner from "@/labs/LabRunner";
import LessonPlayer from "@/lessons/LessonPlayer";
import type { Lesson } from "@/lessons/schema";
import { saveAttempt } from "../actions";
import { useT } from "@/i18n/client";

export default function LabClient({ contentId, slug, lesson, canSave }: { contentId: string; slug?: string | null; lesson?: Lesson | null; canSave: boolean }) {
  const t = useT();
  const [saved, setSaved] = useState<null | number>(null);
  return (
    <>
      {saved !== null && (
        <div className="mb-6 border border-ok/30 bg-ok/5 px-5 py-4 text-sm text-ok">
          {t("أحسنت. حُفظت نتيجتك", "Well done. Your score")} (<span className="num">{saved}</span>) {t("وستظهر لمعلمك.", "has been saved for your teacher.")}
        </div>
      )}
      {(() => {
        const done = async (r: { score: number; data: Record<string, unknown> }) => {
          if (!canSave) return;
          const res = await saveAttempt(contentId, r.score, r.data);
          if (res.ok) setSaved(Math.round(r.score));
        };
        return lesson ? <LessonPlayer lesson={lesson} onComplete={done} /> : slug ? <LabRunner slug={slug} onComplete={done} /> : null;
      })()}
    </>
  );
}
