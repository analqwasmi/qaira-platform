"use client";
/* Grades 5–8 thinking questions.
 * steps: the student solves a problem one step at a time. Each step's answer is typed; a wrong step turns red and
 *        shows its hint, so the student sees exactly where the solution went wrong. Two misses on a step show its answer.
 * spoterr: a worked solution with one wrong line. The student taps the line where the mistake is, then picks the
 *        right version of that line. */
import { useState } from "react";
import type { Question } from "../schema";
import { MathText } from "../math/Frac";
import { Plot, planeGeom, plotH } from "./Plot";

type StepsQT = Extract<Question, { type: "steps" }>;
type SpotQT = Extract<Question, { type: "spoterr" }>;
type CPlotQT = Extract<Question, { type: "cplot" }>;

/** typed answers compare without spaces, commas, tashkeel or tatweel, with Arabic-Indic digits read as 0-9 */
export const norm = (x: string) => x
  .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
  .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
  .replace(/[ً-ْـ]/g, "").replace(/[٫]/g, ".").replace(/[,،\s]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
  .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").toLowerCase();

export function StepsQ({ q, done, onRight, onWrong }: { q: StepsQT; done: boolean; onRight: () => void; onWrong: () => void }) {
  const [k, setK] = useState(0);                       // the step being answered
  const [val, setVal] = useState("");
  const [miss, setMiss] = useState<Record<number, number>>({});
  const [shown, setShown] = useState<Set<number>>(new Set());   // steps whose answer was shown after two misses
  const [missedOnce, setMissedOnce] = useState(false);
  const check = () => {
    const st = q.steps[k];
    const ok = [st.a, ...(st.alt ?? [])].some((a) => norm(a) === norm(val));
    if (ok) {
      setVal("");
      if (k + 1 < q.steps.length) setK(k + 1); else { setK(q.steps.length); onRight(); }
      return;
    }
    const m = (miss[k] ?? 0) + 1;
    setMiss({ ...miss, [k]: m });
    if (!missedOnce) { setMissedOnce(true); onWrong(); }
    if (m >= 2) {
      setShown(new Set(shown).add(k)); setVal("");
      if (k + 1 < q.steps.length) setK(k + 1); else { setK(q.steps.length); onRight(); }
    }
  };
  const all = done || k >= q.steps.length;
  return (
    <div className="space-y-3">
      {q.given && <div className="rounded-2xl bg-[#0f3d5e] p-4 text-lg leading-8 text-white">{q.given.map((g, i) => <p key={i}><MathText text={g} /></p>)}</div>}
      {q.steps.map((st, i) => {
        const state = i < k || all ? (shown.has(i) ? "shown" : "ok") : i === k ? ((miss[i] ?? 0) > 0 ? "bad" : "now") : "later";
        const tone = { ok: "border-ok bg-ok/10", shown: "border-orange bg-orange/10", bad: "border-bad bg-bad/10", now: "border-ink bg-white", later: "border-line bg-white opacity-45" }[state];
        return (
          <div key={i} className={`rounded-2xl border-2 p-4 transition ${tone}`}>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-base font-extrabold text-white">{i + 1}</span>
              <p className="flex-1 text-lg leading-8 md:text-xl"><MathText text={st.t} /></p>
            </div>
            {(state === "ok" || state === "shown") && (
              <p className="mt-2 ps-12 text-xl font-extrabold" dir="auto">{state === "shown" ? "← " : "✓ "}<MathText text={st.a + (st.unit ? ` ${st.unit}` : "")} /></p>
            )}
            {(state === "now" || state === "bad") && !all && (
              <div className="mt-3 flex flex-wrap items-center gap-3 ps-12">
                <input value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && val.trim()) check(); }} autoFocus
                  className="w-48 rounded-xl border-2 border-line bg-white px-4 py-2 text-center text-2xl font-bold outline-none focus:border-ink" dir="ltr" inputMode="text" aria-label={`step ${i + 1}`} />
                {st.unit && <span className="text-lg text-slate">{st.unit}</span>}
                <button type="button" disabled={!val.trim()} onClick={check} className="btn btn-ink !px-6 !py-2">تحقّق</button>
              </div>
            )}
            {state === "bad" && st.hint && <p className="mt-2 ps-12 text-base font-semibold text-bad">✗ الخطأ هنا. <MathText text={st.hint} /></p>}
          </div>
        );
      })}
    </div>
  );
}

export function SpotErrQ({ q, done, onRight, onWrong }: { q: SpotQT; done: boolean; onRight: () => void; onWrong: () => void }) {
  const [found, setFound] = useState(false);
  const [badTap, setBadTap] = useState<number | null>(null);
  const [badFix, setBadFix] = useState<number | null>(null);
  const [fixed, setFixed] = useState(false);
  const [missed, setMissed] = useState(false);
  const miss = () => { if (!missed) { setMissed(true); onWrong(); } };
  const tap = (i: number) => {
    if (found || done) return;
    if (i === q.bad) setFound(true); else { setBadTap(i); miss(); setTimeout(() => setBadTap(null), 600); }
  };
  const pick = (i: number) => {
    if (fixed || done) return;
    if (i === q.answer) { setFixed(true); onRight(); } else { setBadFix(i); miss(); setTimeout(() => setBadFix(null), 600); }
  };
  const showAll = done || fixed;
  return (
    <div className="space-y-4">
      <p className="text-base font-semibold text-slate">{found || showAll ? "وجدتَ السطرَ الخطأ. اختر الصواب:" : "اضغط على السطرِ الذي فيه الخطأ."}</p>
      <div className="overflow-hidden rounded-2xl border-2 border-line bg-white">
        {q.lines.map((l, i) => {
          const isBad = i === q.bad && (found || showAll);
          return (
            <button key={i} type="button" onClick={() => tap(i)} disabled={found || showAll}
              className={`flex w-full items-center gap-3 border-b border-line px-4 py-3 text-start text-xl last:border-b-0 transition ${isBad ? "bg-bad/10" : badTap === i ? "animate-[shake_.35s] bg-orange/10" : "hover:bg-sage/60"}`}>
              <span className="num w-7 shrink-0 text-sm text-slate">{i + 1}</span>
              <span className={`flex-1 ${isBad && fixed ? "text-slate line-through" : ""}`} dir="auto"><MathText text={l} /></span>
              {isBad && <span className="text-sm font-bold text-bad">الخطأ هنا</span>}
            </button>
          );
        })}
      </div>
      {(found || showAll) && (
        <div className="grid gap-3 md:grid-cols-2">
          {q.fix.map((f, i) => (
            <button key={i} type="button" onClick={() => pick(i)} disabled={fixed || done}
              className={`rounded-2xl border-2 p-4 text-xl transition ${(fixed || done) && i === q.answer ? "border-ok bg-ok/10" : badFix === i ? "animate-[shake_.35s] border-bad bg-bad/10" : "border-line bg-white hover:border-ink"}`} dir="auto">
              <MathText text={f} />
            </button>
          ))}
        </div>
      )}
      {showAll && q.why && <p className="rounded-2xl bg-sage/70 p-4 text-lg leading-8"><MathText text={q.why} /></p>}
    </div>
  );
}

/** tap the coordinate plane to put the point (x, y); the given points are shown, the new one is labelled q.l */
export function CPlotQ({ q, done, onRight, onWrong }: { q: CPlotQT; done: boolean; onRight: () => void; onWrong: () => void }) {
  const [at, setAt] = useState<[number, number] | null>(null);
  const [bad, setBad] = useState(false);
  const spec = { kind: "plane" as const, xmax: q.xmax, ymax: q.ymax, pts: q.pts ?? [] };
  const W = 760, H = plotH(spec), g = planeGeom(spec, 10, 8, W - 20, H - 16);
  const shown = done ? q.answer : at;
  const tap = (e: React.MouseEvent<SVGSVGElement>) => {
    if (done) return;
    const r = e.currentTarget.getBoundingClientRect(), sx = ((e.clientX - r.left) / r.width) * W, sy = ((e.clientY - r.top) / r.height) * H;
    const x = Math.round((sx - g.ox) / g.u), y = Math.round((g.oy - sy) / g.u);
    if (x < 0 || y < 0 || x > q.xmax || y > q.ymax) return;
    setAt([x, y]); setBad(false);
  };
  const check = () => { if (!at) return; if (at[0] === q.answer[0] && at[1] === q.answer[1]) onRight(); else { setBad(true); onWrong(); } };
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-line bg-white" dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full cursor-crosshair touch-none" onClick={tap}>
          <Plot p={spec} x={10} y={8} w={W - 20} h={H - 16} />
          {shown && <g>
            <circle cx={g.px(shown[0])} cy={g.py(shown[1])} r={13} fill={done ? "#16a34a" : bad ? "#ef4444" : "#3d8bff"} stroke="#fff" strokeWidth="3" />
            <text x={g.px(shown[0]) + 18} y={g.py(shown[1]) - 18} fontSize="26" fontWeight="900" fill="#0f172a">{q.l ?? ""} ({shown[0]}, {shown[1]})</text>
          </g>}
        </svg>
      </div>
      {!done && <button type="button" disabled={!at} onClick={check} className="btn btn-ink !px-10 !py-3 text-lg disabled:opacity-40">تحقّق</button>}
    </div>
  );
}
