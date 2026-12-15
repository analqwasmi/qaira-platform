"use client";
/* Grades 5–8 investigation («أجرّب وأستنتج»): the scientific method on one screen.
 *   1. the question being investigated, and the student picks a hypothesis (any; it is checked against the data later);
 *   2. the bench: the apparatus (teen/Rigs.tsx), the variables (independent, dependent, kept the same), the student tries
 *      each value of the independent variable and measures; every reading goes into the results table;
 *   3. the graph of the results draws itself, the student chooses the conclusion the data supports, and is told whether
 *      the data supports the hypothesis they chose. */
import { useEffect, useRef, useState } from "react";
import type { Question } from "../schema";
import { MathText } from "../math/Frac";
import { RigView } from "./Rigs";

type InqQT = Extract<Question, { type: "inquiry" }>;

const fmt = (n: number, dec = 2) => String(Number(n.toFixed(dec)));
const nice = (m: number) => { const e = Math.pow(10, Math.floor(Math.log10(m || 1))); for (const f of [1, 2, 2.5, 5, 10]) if (f * e >= m) return f * e; return 10 * e; };

function Graph({ q, got }: { q: InqQT; got: (number | null)[] }) {
  const W = 640, H = 300, L = 70, R = 20, T = 20, B = 60, n = q.iv.vals.length;
  // the axis starts at 0, or below it when a reading is negative (e.g. ice at −30 °C)
  const lo = Math.min(0, ...q.data), top = nice(Math.max(...q.data) * 1.1), step = top / 5, bot = lo < 0 ? -Math.ceil(-lo / step) * step : 0;
  const X = (i: number) => L + ((W - L - R) * (i + 0.5)) / n, Y = (v: number) => H - B - ((H - B - T) * (v - bot)) / (top - bot);
  const ticks = Array.from({ length: Math.round((top - bot) / step) + 1 }, (_, i) => bot + step * i);
  const pts = got.map((v, i) => (v === null ? null : [X(i), Y(v)] as [number, number]));
  const line = pts.filter(Boolean) as [number, number][];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-2xl bg-white" direction="ltr" role="img">
      {ticks.map((v, i) => (
        <g key={i}><line x1={L} x2={W - R} y1={Y(v)} y2={Y(v)} stroke="#e2e8f0" /><text x={L - 8} y={Y(v)} fontSize="14" textAnchor="end" dominantBaseline="middle" fill="#64748b">{fmt(v).replace("-", "−")}</text></g>
      ))}
      <line x1={L} x2={L} y1={T} y2={H - B} stroke="#334155" strokeWidth="2" /><line x1={L} x2={W - R} y1={Y(0)} y2={Y(0)} stroke="#334155" strokeWidth="2" />
      {q.iv.vals.map((v, i) => <text key={i} x={X(i)} y={H - B + 20} fontSize="15" textAnchor="middle" fill="#334155">{String(v)}</text>)}
      <text x={(L + W - R) / 2} y={H - 14} fontSize="16" textAnchor="middle" fill="#0f3d5e" fontWeight="700" direction="rtl">{q.iv.t + (q.iv.u ? ` (${q.iv.u})` : "")}</text>
      <text x={18} y={(T + H - B) / 2} fontSize="16" textAnchor="middle" fill="#0f3d5e" fontWeight="700" transform={`rotate(-90 18 ${(T + H - B) / 2})`} direction="rtl">{q.dv.t + (q.dv.u ? ` (${q.dv.u})` : "")}</text>
      {q.graph === "bar"
        ? pts.map((p, i) => p && <rect key={i} x={p[0] - 22} y={Math.min(p[1], Y(0))} width="44" height={Math.abs(Y(0) - p[1])} rx="4" fill="#1e88e5" />)
        : <>
            {line.length > 1 && <polyline points={line.map((p) => p.join(",")).join(" ")} fill="none" stroke="#1e88e5" strokeWidth="3" />}
            {line.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="6" fill="#0f3d5e" />)}
          </>}
    </svg>
  );
}

export function InquiryQ({ q, done, onRight, onWrong }: { q: InqQT; done: boolean; onRight: () => void; onWrong: () => void }) {
  const n = q.iv.vals.length;
  const [hyp, setHyp] = useState<number | null>(null);
  const [cur, setCur] = useState(0);
  const [got, setGot] = useState<(number | null)[]>(() => q.iv.vals.map(() => null));
  const [p, setP] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [bad, setBad] = useState<number | null>(null);
  const [missed, setMissed] = useState(false);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const all = done ? q.data : got;
  const measured = all.every((v) => v !== null);
  const phase = done ? 2 : hyp === null ? 0 : measured ? 2 : 1;
  const measure = () => {
    if (p > 0 && p < 1) return;
    const t0 = performance.now(), i = cur;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400); setP(k);
      if (k < 1) raf.current = requestAnimationFrame(tick);
      else {
        setGot((g) => { const x = [...g]; x[i] = q.data[i]; return x; });
        const next = q.iv.vals.findIndex((_, j) => j !== i && got[j] === null);
        if (next >= 0) setTimeout(() => { setCur(next); setP(0); }, 900);
      }
    };
    raf.current = requestAnimationFrame(tick);
  };
  const choose = (i: number) => {
    if (pick === q.answer || done) return;
    if (i === q.answer) { setPick(i); onRight(); } else { setBad(i); if (!missed) { setMissed(true); onWrong(); } setTimeout(() => setBad(null), 600); }
  };
  const fin = done || pick === q.answer;
  const reading = all[cur];
  return (
    <div className="space-y-5">
      {/* 1 · hypothesis */}
      <div className="rounded-2xl border-2 border-[#7c3aed]/30 bg-[#f6f1ff] p-4">
        <p className="text-sm font-extrabold text-[#7c3aed]">① فرضيّتي: ماذا أتوقّع قبلَ أن أجرّب؟</p>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {q.hyp.map((h, i) => (
            <button key={i} type="button" disabled={hyp !== null || done} onClick={() => setHyp(i)}
              className={`rounded-xl border-2 p-3 text-start text-lg transition ${hyp === i ? "border-[#7c3aed] bg-white font-bold" : "border-line bg-white hover:border-[#7c3aed]"} disabled:cursor-default`}>
              <MathText text={h} />
            </button>
          ))}
        </div>
      </div>
      {/* 2 · the bench */}
      {phase >= 1 && (
        <div className="rounded-2xl border-2 border-line bg-white p-4">
          <p className="text-sm font-extrabold text-[#0f3d5e]">② أجرّب وأقيس</p>
          <div className="mt-3 grid gap-4 md:grid-cols-[1.4fr_1fr]">
            <div>
              <RigView r={q.rig} v={q.iv.vals[cur]} p={done || got[cur] !== null ? 1 : p} reading={reading === null ? undefined : fmt(reading, q.dec)} unit={q.dv.u} />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-slate">{q.iv.t}:</span>
                {q.iv.vals.map((v, i) => (
                  <button key={i} type="button" onClick={() => { if (!(p > 0 && p < 1)) { setCur(i); setP(0); } }}
                    className={`rounded-full border-2 px-3 py-1 text-base font-bold ${cur === i ? "border-ink bg-ink text-white" : all[i] !== null ? "border-ok bg-ok/10" : "border-line bg-white"}`} dir="ltr">{String(v)}</button>
                ))}
              </div>
              {!done && got[cur] === null && <button type="button" onClick={measure} className="btn btn-ink mt-3 !px-8 !py-2 text-lg">{p > 0 ? "جارٍ القياس…" : "أقيس 📏"}</button>}
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-sage/60 p-3 text-base leading-7">
                <p><b>المتغيّرُ المستقلّ</b> (أغيّره): <MathText text={q.iv.t} /></p>
                <p><b>المتغيّرُ التابع</b> (أقيسه): <MathText text={q.dv.t} /></p>
                {q.fixed && q.fixed.length > 0 && <p><b>متغيّراتٌ ثابتة:</b> <MathText text={q.fixed.join("، ")} /></p>}
              </div>
              <table className="w-full overflow-hidden rounded-xl text-center text-base">
                <thead><tr className="bg-[#0f3d5e] text-white"><th className="p-2">{q.iv.t}{q.iv.u ? ` (${q.iv.u})` : ""}</th><th className="p-2">{q.dv.t}{q.dv.u ? ` (${q.dv.u})` : ""}</th></tr></thead>
                <tbody>
                  {q.iv.vals.map((v, i) => (
                    <tr key={i} className={i % 2 ? "bg-white" : "bg-[#f1f5f9]"}><td className="p-2" dir="ltr">{String(v)}</td><td className="p-2 font-bold" dir="ltr">{all[i] === null ? "…" : fmt(all[i] as number, q.dec)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* 3 · graph and conclusion */}
      {phase >= 2 && (
        <div className="rounded-2xl border-2 border-line bg-white p-4">
          <p className="text-sm font-extrabold text-[#b45309]">③ أمثّل النتائجَ بيانيّاً وأستنتج</p>
          <div className="mt-3"><Graph q={q} got={all} /></div>
          <p className="mt-4 text-lg font-bold">ما الاستنتاجُ الذي تدعمُه البيانات؟</p>
          <div className="mt-2 grid gap-2">
            {q.concl.map((c, i) => (
              <button key={i} type="button" onClick={() => choose(i)} disabled={fin}
                className={`rounded-xl border-2 p-3 text-start text-lg transition ${fin && i === q.answer ? "border-ok bg-ok/10 font-bold" : bad === i ? "animate-[shake_.35s] border-bad bg-bad/10" : "border-line bg-white hover:border-ink"}`}>
                <MathText text={c} />
              </button>
            ))}
          </div>
          {fin && hyp !== null && q.support && (
            <p className={`mt-4 rounded-xl p-3 text-lg leading-8 ${q.support.includes(hyp) ? "bg-ok/10" : "bg-orange/10"}`}>
              {q.support.includes(hyp)
                ? <>فرضيّتُك «<MathText text={q.hyp[hyp]} />» <b>تدعمُها البيانات</b> ✓</>
                : <>فرضيّتُك «<MathText text={q.hyp[hyp]} />» <b>لا تدعمُها البيانات</b>. هكذا يعملُ العلماء: نعدّلُ الفرضيّةَ في ضوءِ النتائج.</>}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
