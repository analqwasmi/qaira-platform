"use client";
import { useState } from "react";
import LabRunner from "@/labs/LabRunner";
import { saveAttempt } from "../actions";

export default function LabClient({ contentId, slug, canSave }: { contentId: string; slug: string; canSave: boolean }) {
  const [saved, setSaved] = useState<null | number>(null);
  return (
    <>
      {saved !== null && (
        <div className="mb-6 border border-ok/30 bg-ok/5 px-5 py-4 text-sm text-ok">
          أحسنت. حُفظت نتيجتك (<span className="num">{saved}</span>) وستظهر لمعلمك.
        </div>
      )}
      <LabRunner slug={slug} onComplete={async (r) => {
        if (!canSave) return;
        const res = await saveAttempt(contentId, r.score, r.data);
        if (res.ok) setSaved(Math.round(r.score));
      }} />
    </>
  );
}
