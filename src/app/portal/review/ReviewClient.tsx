"use client";
import { useState } from "react";
import QuestionView from "@/lessons/Question";
import type { Question } from "@/lessons/schema";
import { gradeCard } from "./actions";
import { useT } from "@/i18n/client";

export default function ReviewClient({ queue }: { queue: { id: string; title: string; lang: "ar" | "en"; q: Question }[] }) {
  const t = useT();
  const [k, setK] = useState(0);
  const [right, setRight] = useState(0);
  if (k >= queue.length) return (
    <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-10 text-center">
      <p className="text-6xl">✅</p>
      <h3 className="display mt-4 text-4xl">{t("أنهيت مراجعة اليوم", "Today’s review is done")}</h3>
      <p className="num mt-3 text-2xl text-green">{right}/{queue.length}</p>
      <p className="mt-3 text-slate">{t("ما أجبته صحيحاً سيعود بعد مدة أطول، وما أخطأت فيه يعود غداً.", "What you got right comes back later; what you missed returns tomorrow.")}</p>
    </div>
  );
  const it = queue[k];
  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-sage"><div className="h-full rounded-full bg-orange transition-all" style={{ width: `${(k / queue.length) * 100}%` }} /></div>
        <span className="num text-sm text-slate">{k + 1}/{queue.length}</span>
      </div>
      <p className="mb-4 text-center text-sm text-slate">{it.title}</p>
      <QuestionView key={it.id} q={it.q} lang={it.lang} onDone={async (ok) => {
        if (ok) setRight((r) => r + 1);
        await gradeCard(it.id, ok);
        setK((x) => x + 1);
      }} />
    </div>
  );
}
