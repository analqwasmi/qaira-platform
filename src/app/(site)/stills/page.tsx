"use client";
/* Checking page for the lesson films (not linked anywhere): every shot of a lesson's films as a still at time t.
 *   /stills?b=g5ma-t1&l=u1-01-millions&t=6 */
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ShotStill } from "@/lessons/life/LifeFilm";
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

function Stills() {
  const q = useSearchParams();
  const book = BOOKS[q.get("b") ?? ""] ?? [];
  const l = book.find((x) => x.slug === q.get("l")) ?? book[0];
  const t = Number(q.get("t") ?? 8);
  if (!l) return <p>no lesson</p>;
  const films = l.lesson.steps.filter((s) => s.type === "film" || s.type === "life");
  return (
    <div className="grid grid-cols-2 gap-4 p-4" dir="rtl">
      {films.flatMap((f) => (f.type === "film" || f.type === "life" ? f.shots.map((s, i) => (
        <div key={`${f.type}-${i}`} data-shot={`${f.type}-${i + 1}`}>
          <p className="text-xs">{f.type} {i + 1}</p>
          <ShotStill s={{ ...s, crew: f.crew }} t={t} main={f.type === "film"} />
        </div>
      )) : []))}
    </div>
  );
}
export default function Page() { return <Suspense><Stills /></Suspense>; }
