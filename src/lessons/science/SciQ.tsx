"use client";
/* Science exercises played by hand on the film's drawings (life/SciArt.tsx):
 *   label   tap a name, then tap its place on the flower / the head: every part gets its label
 *   spot    tap the right part of the flower / the head
 *   ring    build a life cycle round a ring: tap the stages in order after the first one
 *   cylq    sink the thing in the graduated cylinder, read the water, choose its volume */
import { useEffect, useMemo, useState } from "react";
import type { Question } from "../schema";
import { Cylinder, Emo, FLOWER_AT, Flower, Glyph, Head, ORGAN_AT } from "../life/SciArt";
import { MathText } from "../math/Frac";

type Q = Extract<Question, { type: "label" | "spot" | "ring" | "cylq" }>;
export const SCI_Q = ["label", "spot", "ring", "cylq"];

const FIG = {
  flower: { box: "380 150 840 500", at: FLOWER_AT as Record<string, [number, number]> },
  head: { box: "560 110 660 540", at: ORGAN_AT as Record<string, [number, number]> },
};
function shuffle<T>(a: T[], seed: string) {
  let s = [...seed].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
const Figure = ({ fig, glow }: { fig: "flower" | "head"; glow: string[] }) => (fig === "flower" ? <Flower glow={glow} id="qfl" /> : <Head glow={glow} brain={glow.includes("brain") ? 0.8 : 0} id="qhd" />);

function LabelQ({ q, done, onRight, onWrong }: { q: Extract<Q, { type: "label" }>; done: boolean; onRight: () => void; onWrong: () => void }) {
  const F = FIG[q.fig], chips = useMemo(() => shuffle(q.tags.map((t, i) => ({ ...t, i })), q.id), [q]);
  const [sel, setSel] = useState<number | null>(null), [ok, setOk] = useState<Set<number>>(new Set()), [bad, setBad] = useState<string | null>(null);
  const placed = (i: number) => done || ok.has(i);
  const tap = (k: string) => {
    if (sel === null || done) return;
    if (q.tags[sel].k === k) { const n = new Set(ok).add(sel); setOk(n); setSel(null); if (n.size === q.tags.length) onRight(); }
    else { setBad(k); setTimeout(() => setBad(null), 500); setSel(null); onWrong(); }
  };
  return <div>
    <svg viewBox={F.box} className="mx-auto w-full max-w-xl rounded-3xl bg-[#f7f4ec]" style={{ touchAction: "manipulation" }}>
      <Figure fig={q.fig} glow={sel !== null ? [] : []} />
      {q.tags.map((t, i) => { const [x, y] = F.at[t.k], w = Math.max(110, t.t.length * 17 + 30), left = x < 800;
        return <g key={t.k} onClick={() => tap(t.k)} style={{ cursor: "pointer" }}>
          <circle cx={x} cy={y} r={30} fill="#000" opacity="0" />
          {placed(i) ? <g><line x1={x} y1={y} x2={left ? x - 70 : x + 70} y2={y - 34} stroke="#16a34a" strokeWidth="3" />
            <rect x={(left ? x - 70 : x + 70) - w / 2} y={y - 56} width={w} height={44} rx="22" fill="#16a34a" />
            <text x={left ? x - 70 : x + 70} y={y - 34} fontSize="24" fontWeight="800" fill="#fff" textAnchor="middle" dominantBaseline="central">{t.t}</text></g>
            : <g><circle cx={x} cy={y} r={20} fill={bad === t.k ? "#dc2626" : sel !== null ? "#f97316" : "#14213d"} stroke="#fff" strokeWidth="4" className={sel !== null ? "animate-pulse" : ""} />
              <text x={x} y={y + 1} fontSize="22" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">؟</text></g>}
        </g>; })}
    </svg>
    <p className="mt-3 text-center text-base text-slate">{sel === null ? "اختر اسماً، ثمّ المسْ مكانَه على الرسم" : "الآن المسْ مكانَه على الرسم"}</p>
    <div className="mt-3 flex flex-wrap justify-center gap-2">
      {chips.map((c) => <button key={c.k} type="button" disabled={placed(c.i)} onClick={() => setSel(c.i)}
        className={`rounded-xl border-2 px-4 py-3 text-xl transition disabled:opacity-25 ${sel === c.i ? "border-ink bg-mint" : "border-line bg-white hover:border-ink"}`}>{c.t}</button>)}
    </div>
  </div>;
}

function SpotQ({ q, done, onRight, onWrong }: { q: Extract<Q, { type: "spot" }>; done: boolean; onRight: () => void; onWrong: () => void }) {
  const F = FIG[q.fig], [hit, setHit] = useState<string | null>(null), [bad, setBad] = useState<string | null>(null);
  const keys = q.choices ?? Object.keys(F.at);
  const tap = (k: string) => { if (done || hit) return; if (k === q.answer) { setHit(k); onRight(); } else { setBad(k); setTimeout(() => setBad(null), 600); onWrong(); } };
  const show = done ? q.answer : hit;
  return <svg viewBox={F.box} className="mx-auto w-full max-w-xl rounded-3xl bg-[#f7f4ec]" style={{ touchAction: "manipulation" }}>
    <Figure fig={q.fig} glow={show ? [show] : []} />
    {keys.map((k) => { const [x, y] = F.at[k]; return <g key={k} onClick={() => tap(k)} style={{ cursor: "pointer" }}>
      <circle cx={x} cy={y} r={34} fill={bad === k ? "#dc2626" : show === k ? "#16a34a" : "#2563eb"} opacity={bad === k || show === k ? 0.45 : 0.14} stroke={show === k ? "#16a34a" : "#2563eb"} strokeWidth="3" strokeDasharray="6 5" />
    </g>; })}
  </svg>;
}

function RingQ({ q, done, onRight, onWrong }: { q: Extract<Q, { type: "ring" }>; done: boolean; onRight: () => void; onWrong: () => void }) {
  const n = q.items.length, pool = useMemo(() => shuffle(q.items.slice(1).map((t, i) => ({ t, i: i + 1 })), q.id), [q]);
  const [k, setK] = useState(1), [bad, setBad] = useState<number | null>(null), have = done ? n : k;
  const P = (i: number): [number, number] => { const a = ((-90 - (i * 360) / n) * Math.PI) / 180; return [300 + 220 * Math.cos(a), 230 + 160 * Math.sin(a)]; };
  const tap = (i: number) => { if (done || i < k) return; if (i === k) { const nk = k + 1; setK(nk); if (nk === n) onRight(); } else { setBad(i); setTimeout(() => setBad(null), 500); onWrong(); } };
  /* "🥚 البيضة" → emoji + name; "@tadpole أبو ذنيبة" → a drawn stage (SciArt Glyph) + name */
  const label = (s: string) => { const g = s.match(/^@(\w+)\s+(.*)$/); if (g) return ["@" + g[1], g[2]]; const m = s.match(/^(\p{Extended_Pictographic}\uFE0F?)\s*(.*)$/u); return m ? [m[1], m[2]] : ["", s]; };
  const chip = (s: string) => (s.startsWith("@") ? label(s)[1] : s);
  return <div>
    <svg viewBox="0 0 600 470" className="mx-auto w-full max-w-lg">
      <ellipse cx="300" cy="230" rx="220" ry="160" fill="none" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="6 10" />
      {q.hub && <text x="300" y="232" fontSize="24" fontWeight="800" fill="#0f9d8a" textAnchor="middle" dominantBaseline="central">{q.hub}</text>}
      {Array.from({ length: n }, (_, i) => { const [x, y] = P(i), [x2, y2] = P((i + 1) % n), on = i + 1 < have || (have === n && i === n - 1);
        const mx = (x + x2) / 2, my = (y + y2) / 2, cx = 300 + (mx - 300) * 1.18, cy = 230 + (my - 230) * 1.18;
        return <path key={`a${i}`} d={`M${x + (x2 - x) * 0.28} ${y + (y2 - y) * 0.28} Q${cx} ${cy} ${x + (x2 - x) * 0.72} ${y + (y2 - y) * 0.72}`} stroke={on ? "#e8590c" : "#e2e8f0"} strokeWidth="5" fill="none" markerEnd={on ? "url(#rq-ar)" : undefined} />; })}
      <defs><marker id="rq-ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#e8590c" /></marker></defs>
      {Array.from({ length: n }, (_, i) => { const [x, y] = P(i), got = i < have, [e, t] = label(q.items[i]);
        return <g key={i}>
          <circle cx={x} cy={y} r={46} fill={got ? "#fff" : "#f8fafc"} stroke={got ? "#16a34a" : "#cbd5e1"} strokeWidth="4" strokeDasharray={got ? undefined : "8 7"} />
          {got ? <>{e.startsWith("@") ? <g transform={`translate(${x} ${y - 6})`}><Glyph d={e.slice(1)} s={0.6} /></g> : <Emo x={x} y={y - 8} s={40}>{e || "•"}</Emo>}<text x={x} y={y + 64} fontSize="19" fontWeight="800" fill="#14213d" textAnchor="middle">{t}</text></>
            : <text x={x} y={y + 2} fontSize="30" fontWeight="900" fill="#94a3b8" textAnchor="middle" dominantBaseline="central">{i + 1}</text>}
        </g>; })}
    </svg>
    <div className="mt-3 flex flex-wrap justify-center gap-2">
      {pool.map((c) => <button key={c.i} type="button" disabled={done || c.i < k} onClick={() => tap(c.i)}
        className={`rounded-xl border-2 px-4 py-3 text-xl transition disabled:opacity-25 ${bad === c.i ? "border-bad bg-bad/10" : "border-line bg-white hover:border-ink"}`}>{c.t.startsWith("@") ? <span className="inline-flex items-center gap-2"><svg viewBox="-46 -46 92 92" className="h-10 w-10"><Glyph d={label(c.t)[0].slice(1)} s={0.6} /></svg>{chip(c.t)}</span> : <MathText text={chip(c.t)} />}</button>)}
    </div>
  </div>;
}

function CylQ({ q, done, onRight, onWrong }: { q: Extract<Q, { type: "cylq" }>; done: boolean; onRight: () => void; onWrong: () => void }) {
  const [f, setF] = useState(done ? 1 : 0), [go, setGo] = useState(done), [bad, setBad] = useState<number | null>(null), [won, setWon] = useState(false);
  useEffect(() => { if (!go || f >= 1) return; const id = setTimeout(() => setF((x) => Math.min(1, x + 0.04)), 30); return () => clearTimeout(id); }, [go, f]);
  const fall = Math.min(1, f / 0.55), rise = Math.max(0, (f - 0.45) / 0.55), v = q.v0 + (q.v1 - q.v0) * rise, max = q.max ?? 100, k = q.n ?? 1;
  return <div>
    <svg viewBox="420 80 520 560" className="mx-auto w-full max-w-xs" onClick={() => setGo(true)} style={{ cursor: go ? "default" : "pointer" }}>
      <Cylinder x={680} y={620} h={480} w={140} max={max} v={v} id="cq">
        {Array.from({ length: k }, (_, j) => <Emo key={j} x={680 + (k > 1 ? (j - (k - 1) / 2) * 46 : 0)} y={100 + (620 - 60 - 100) * fall - j * 6} s={k > 1 ? 46 : 70}>{q.e}</Emo>)}
      </Cylinder>
      {!go && <Emo x={680} y={110} s={70}>{q.e}</Emo>}
    </svg>
    {!go ? <div className="mt-3 flex justify-center"><button type="button" onClick={() => setGo(true)} className="btn btn-ink !px-8 !py-3 text-lg">⬇️ أغمرُ {k > 1 ? "القطعَ" : "الجسمَ"} في الماء</button></div>
      : f >= 1 && <div className="mt-4 grid grid-cols-3 gap-3">{q.options.map((o, i) => <button key={i} type="button" disabled={done || won}
        onClick={() => { if (i === q.answer) { setWon(true); onRight(); } else { setBad(i); setTimeout(() => setBad(null), 500); onWrong(); } }}
        className={`rounded-xl border-2 px-3 py-4 text-xl ${(done || won) && i === q.answer ? "border-ok bg-ok/10" : bad === i ? "border-bad bg-bad/10" : "border-line bg-white hover:border-ink"}`}><span dir="ltr" className="inline-block">{o}</span></button>)}</div>}
  </div>;
}

export function SciQ({ q, done, onRight, onWrong }: { q: Q; done: boolean; onRight: () => void; onWrong: () => void }) {
  if (q.type === "label") return <LabelQ q={q} done={done} onRight={onRight} onWrong={onWrong} />;
  if (q.type === "spot") return <SpotQ q={q} done={done} onRight={onRight} onWrong={onWrong} />;
  if (q.type === "ring") return <RingQ q={q} done={done} onRight={onRight} onWrong={onWrong} />;
  return <CylQ q={q} done={done} onRight={onRight} onWrong={onWrong} />;
}
