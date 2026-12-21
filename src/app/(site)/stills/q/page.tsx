"use client";
/* Checking page for single questions (not linked anywhere): /stills/q?b=g5ma-t1&l=u1-04-negative&i=3

 * or ?id=<question id>; i = index among the lesson's question steps (film stops included). */
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import QuestionView from "@/lessons/Question";
import type { Question } from "@/lessons/schema";
import type { BookLesson } from "@/lessons/samples/Book";
import { G5MA_T1 } from "@/lessons/samples/g5ma-t1";
import { G6MA_T1 } from "@/lessons/samples/g6ma-t1";
import { G5MA_T2 } from "@/lessons/samples/g5ma-t2";
import { G5SC_T1 } from "@/lessons/samples/g5sc-t1";
import { G5SC_T2 } from "@/lessons/samples/g5sc-t2";
import { G5AR_T1 } from "@/lessons/samples/g5ar-t1";
import { G5AR_T2 } from "@/lessons/samples/g5ar-t2";
import { G5EN_T1 } from "@/lessons/samples/g5en-t1";
import { G5EN_T2 } from "@/lessons/samples/g5en-t2";
import { G8IS_T1 } from "@/lessons/samples/g8is-t1";
import { G8IS_T2 } from "@/lessons/samples/g8is-t2";
import { G8SC_T1 } from "@/lessons/samples/g8sc-t1";
import { G8SO_T1 } from "@/lessons/samples/g8so-t1";
import { G8SO_T2 } from "@/lessons/samples/g8so-t2";
import { G8SC_T2 } from "@/lessons/samples/g8sc-t2";
import { G8MA_T1 } from "@/lessons/samples/g8ma-t1";
import { G8MA_T2 } from "@/lessons/samples/g8ma-t2";
import { G8AR_T1 } from "@/lessons/samples/g8ar-t1";
import { G8AR_T2 } from "@/lessons/samples/g8ar-t2";
import { G5IS_T1 } from "@/lessons/samples/g5is-t1";
import { G5IS_T2 } from "@/lessons/samples/g5is-t2";
import { G5SO_T1 } from "@/lessons/samples/g5so-t1";
import { G5SO_T2 } from "@/lessons/samples/g5so-t2";
import { G8EN_T1 } from "@/lessons/samples/g8en-t1";
import { G8EN_T2 } from "@/lessons/samples/g8en-t2";

const BOOKS: Record<string, BookLesson[]> = { "g5ma-t1": G5MA_T1, "g6ma-t1": G6MA_T1, "g5ma-t2": G5MA_T2, "g5sc-t1": G5SC_T1, "g5sc-t2": G5SC_T2, "g8is-t1": G8IS_T1, "g8is-t2": G8IS_T2, "g8sc-t1": G8SC_T1, "g8sc-t2": G8SC_T2, "g8en-t1": G8EN_T1, "g5is-t1": G5IS_T1, "g5is-t2": G5IS_T2, "g5so-t1": G5SO_T1, "g5so-t2": G5SO_T2, "g5ar-t1": G5AR_T1, "g5ar-t2": G5AR_T2, "g5en-t1": G5EN_T1, "g5en-t2": G5EN_T2, "g8en-t2": G8EN_T2, "g8ma-t1": G8MA_T1, "g8ma-t2": G8MA_T2, "g8ar-t1": G8AR_T1, "g8ar-t2": G8AR_T2, "g8so-t1": G8SO_T1, "g8so-t2": G8SO_T2 };

function One() {
  const sp = useSearchParams();
  const [done, setDone] = useState("");
  const l = (BOOKS[sp.get("b") ?? ""] ?? []).find((x) => x.slug === sp.get("l"));
  if (!l) return <p>no lesson</p>;
  const qs: Question[] = l.lesson.steps.flatMap((s) => (s.type === "question" ? [s.q] : s.type === "film" || s.type === "life" ? s.shots.flatMap((x) => (x.stop ? [x.stop] : [])) : []));
  const q = sp.get("id") ? qs.find((x) => x.id === sp.get("id")) : qs[Number(sp.get("i") ?? 0)];
  if (!q) return <p>{qs.length} questions</p>;
  return (
    <div className="mx-auto max-w-3xl p-6" dir={l.lesson.lang === "en" ? "ltr" : "rtl"}>
      <p className="text-xs" data-type={q.type}>{q.type} · {qs.length}</p>
      <QuestionView key={sp.toString()} q={q} lang={l.lesson.lang === "en" ? "en" : "ar"} autoSpeak={false} onDone={(f) => setDone(f ? "first" : "later")} />
      <p data-done={done}>{done}</p>
    </div>
  );
}
export default function Page() { return <Suspense><One /></Suspense>; }
