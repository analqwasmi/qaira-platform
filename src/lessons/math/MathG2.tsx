"use client";
/* Grade 2 maths, term 2: arrays (equal rows, a grid shaded r × c), sharing equally into plates (division),
 * a ruler in centimetres under an object, and the fluency drill (times tables / division facts on a keypad with a
 * streak; wrong facts come back at the end). Each picture works above a question (QBase extras), as an answer
 * widget, and inside a video shot. Banknotes, 5-minute clock setting and the pentagon live with their term-1 kin. */
import { useState, type ReactNode } from "react";
import type { Question } from "../schema";
import { speak } from "../speak";
import { numWord } from "./MathQ";
import { G3Extras, g3Body } from "./MathG3";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const say = (n: number, lang: "ar" | "en") => speak(lang === "ar" ? numWord(n) : String(n), lang);
const pop = (delay: number | undefined, k: number, step = 0.12) => (delay !== undefined ? { animation: `kv-pop .45s ease ${delay + k * step}s both` } : undefined);
export type Arr = { r: number; c: number; e?: string; R?: number; C?: number };

/* ---------- arrays: r equal rows of c (emoji), or an R × C grid with r × c shaded ---------- */
export function ArrayView({ a, big, delay }: { a: Arr; big?: boolean; delay?: number }) {
  if (a.R || a.C) {
    const R = a.R ?? a.r, C = a.C ?? a.c, u = big ? `${Math.min(8, 52 / Math.max(R, C))}cqh` : "2.1rem";
    return (
      <div className="mx-auto grid w-fit gap-[3px] rounded-xl bg-[#1d1b3a] p-[3px]" dir="ltr" style={{ gridTemplateColumns: `repeat(${C}, ${u})` }}>
        {[...Array(R * C)].map((_, k) => {
          const on = Math.floor(k / C) < a.r && k % C < a.c;
          return <span key={k} className="grid overflow-hidden rounded-[4px] bg-white" style={{ height: u }}>{on && <span className="block h-full w-full bg-[#ff8a3d]" style={pop(delay, Math.floor(k / C) * a.c + (k % C), 0.1)} />}</span>;
        })}
      </div>
    );
  }
  const z = big ? "7cqh" : a.c > 6 ? "1.8rem" : "2.3rem";
  return (
    <div className="mx-auto flex w-fit flex-col gap-1.5 rounded-2xl bg-ivory p-3" dir="ltr">
      {[...Array(a.r)].map((_, i) => (
        <div key={i} className="flex gap-1.5 rounded-xl px-1" style={{ ...(delay !== undefined ? { animation: `kv-pop .45s ease ${delay + i * 0.6}s both` } : {}) }}>
          {[...Array(a.c)].map((_, j) => <span key={j} className="leading-none" style={{ fontSize: z }}>{a.e ?? "🔴"}</span>)}
        </div>
      ))}
    </div>
  );
}
/** Tap a cell: the rectangle from the corner to it is shaded; make exactly r rows of c (any = c rows of r is fine too). */
export function ArrayQ({ q, lang, done, onRight, onWrong }: P<"array">) {
  const R = q.R ?? Math.min(10, Math.max(q.r, q.c) + 2), C = q.C ?? R;
  const [sel, setSel] = useState<[number, number]>([0, 0]);
  const [r, c] = done ? [q.r, q.c] : sel;
  const ok = (sel[0] === q.r && sel[1] === q.c) || (!!q.any && sel[0] === q.c && sel[1] === q.r);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid w-fit gap-[3px] rounded-xl bg-[#1d1b3a] p-[3px]" dir="ltr" style={{ gridTemplateColumns: `repeat(${C}, minmax(0, 2.6rem))` }}>
        {[...Array(R * C)].map((_, k) => {
          const i = Math.floor(k / C), j = k % C, on = i < r && j < c;
          return <button key={k} type="button" disabled={done} aria-label={`${i + 1} × ${j + 1}`}
            onClick={() => { setSel([i + 1, j + 1]); say((i + 1) * (j + 1), lang); }}
            className="aspect-square w-[min(2.6rem,8vw)] rounded-[5px] transition active:scale-90" style={{ background: on ? (done ? "#3ccf6e" : "#ff8a3d") : "#fff" }} />;
        })}
      </div>
      <p className="num text-4xl font-bold" dir="ltr">{r} × {c} = <span className={done ? "text-ok" : "text-[#ff8a3d]"}>{r * c}</span></p>
      {!done && <CHECK disabled={!sel[0]} onClick={() => (ok ? onRight() : (onWrong(), setSel([0, 0])))}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- sharing equally: total items dealt into k plates ---------- */
export function ShareView({ total, k, e, big, delay }: { total: number; k: number; e: string; big?: boolean; delay?: number }) {
  const each = Math.floor(total / k), z = big ? "6cqh" : "1.8rem";
  return (
    <div className="mx-auto flex w-fit flex-wrap items-center justify-center gap-[2.5cqh]" dir="ltr">
      {[...Array(k)].map((_, p) => (
        <div key={p} className="flex min-h-[3em] min-w-[3.6em] flex-wrap content-center items-center justify-center gap-0.5 rounded-full border-[.2em] border-[#d4a017] bg-[#fff8e1] p-[.4em]" style={{ fontSize: z, maxWidth: "6.4em" }}>
          {[...Array(each)].map((_, j) => <span key={j} className="leading-none" style={{ fontSize: "1em", ...pop(delay, j * k + p, 0.3) }}>{e}</span>)}
        </div>
      ))}
    </div>
  );
}
/** Grouping (division as "how many groups of size?"): each tap on the pile moves one picture into the open group. */
function GroupQ({ q, lang, done, onRight }: P<"share">) {
  const size = q.size!, [moved, setMoved] = useState(0), n = done ? q.total : moved;
  const groups = [...Array(Math.ceil(n / size))].map((_, g) => Math.min(size, n - g * size));
  return (
    <div className="flex flex-col items-center gap-4">
      <button type="button" disabled={done || moved >= q.total} onClick={() => { setMoved(moved + 1); if ((moved + 1) % size === 0) say((moved + 1) / size, lang); }}
        className="flex min-h-16 w-full max-w-xl flex-wrap items-center justify-center gap-1 rounded-2xl bg-ivory p-3 text-3xl transition hover:ring-2 hover:ring-ink" dir="ltr">
        {q.total - n ? [...Array(q.total - n)].map((_, j) => <span key={j}>{q.e}</span>) : <span className="text-xl font-bold text-ok">✓</span>}
      </button>
      <div className="flex flex-wrap justify-center gap-3" dir="ltr">
        {groups.map((g, k) => (
          <div key={k} className={`flex min-h-20 min-w-20 max-w-36 flex-wrap content-center items-center justify-center gap-0.5 rounded-2xl border-4 border-dashed p-2 text-2xl ${g === size ? "border-ok bg-ok/5" : "border-[#d4a017] bg-[#fff8e1]"}`}>
            {[...Array(g)].map((_, j) => <span key={j}>{q.e}</span>)}
          </div>
        ))}
      </div>
      <p className="num text-3xl font-bold" dir="ltr">{L(lang, "عدد المجموعات", "groups")}: <span className="text-[#ff8a3d]">{groups.filter((g) => g === size).length}</span></p>
      {!done && <CHECK disabled={moved < q.total} onClick={onRight}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}
export function ShareQ(props: P<"share">) {
  return props.q.size ? <GroupQ {...props} /> : <ShareK {...props} />;
}
function ShareK({ q, lang, done, onRight, onWrong }: P<"share">) {
  const [plates, setPlates] = useState<number[]>(() => Array(q.k).fill(0));
  const left = q.total - plates.reduce((s, n) => s + n, 0);
  const shown = done ? Array(q.k).fill(Math.floor(q.total / q.k)) : plates;
  const fair = left === 0 && plates.every((n) => n === plates[0]);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex min-h-16 w-full max-w-xl flex-wrap items-center justify-center gap-1 rounded-2xl bg-ivory p-3 text-3xl" dir="ltr">
        {done ? <span className="text-xl font-bold text-ok">{L(lang, "لا يبقى شيء", "nothing left")} ✓</span> : [...Array(left)].map((_, j) => <span key={j}>{q.e}</span>)}
      </div>
      <div className="flex flex-wrap justify-center gap-3" dir="ltr">
        {shown.map((n, p) => (
          <div key={p} className="flex flex-col items-center gap-1">
            <button type="button" disabled={done || !left} onClick={() => { const s = [...plates]; s[p]++; setPlates(s); say(s[p], lang); }}
              className={`flex min-h-24 w-28 flex-wrap content-center items-center justify-center gap-0.5 rounded-full border-4 p-2 text-2xl transition active:scale-95 ${done ? "border-ok bg-ok/10" : "border-[#d4a017] bg-[#fff8e1] hover:border-ink"}`}>
              {[...Array(n)].map((_, j) => <span key={j}>{q.e}</span>)}
            </button>
            <span className="num text-xl font-bold">{n}</span>
            {!done && n > 0 && <button type="button" onClick={() => { const s = [...plates]; s[p]--; setPlates(s); }} className="text-sm text-ink/60 underline">{L(lang, "أرجِع واحداً", "take one back")}</button>}
          </div>
        ))}
      </div>
      {!done && <CHECK disabled={left > 0} onClick={() => (fair ? onRight() : (onWrong(), setPlates(Array(q.k).fill(0))))}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- a ruler in centimetres under an object ---------- */
export function RulerView({ e, cm, max, big, delay }: { e: string; cm: number; max?: number; big?: boolean; delay?: number }) {
  const M = max ?? Math.min(20, cm + 3), u = big ? `${Math.min(8, 120 / (M + 1))}cqh` : "min(1.9rem, 4.6vw)";
  return (
    <div className="mx-auto w-fit" dir="ltr">
      <div className="flex items-center" style={{ height: `calc(${u} * 1.6)`, paddingLeft: `calc(${u} * .5)` }}>
        <div className="relative flex items-center rounded-full" style={{ width: `calc(${u} * ${cm})`, height: `calc(${u} * .8)`, background: "linear-gradient(#ffd166,#f4a300)", boxShadow: "inset 0 -4px 0 rgba(0,0,0,.15)", ...(delay !== undefined ? { animation: `kv-grow 1.2s ease ${delay}s both`, transformOrigin: "left" } : {}) }}>
          <span className="absolute -top-[.2em] left-1/2 -translate-x-1/2 leading-none" style={{ fontSize: `calc(${u} * 1.1)` }}>{e}</span>
        </div>
      </div>
      <div className="relative rounded-md border-2 border-[#9c6b1d] bg-[#ffe9a8]" style={{ width: `calc(${u} * ${M + 1})`, height: `calc(${u} * 1.5)` }} aria-label="centimetre ruler">
        {[...Array(M * 2 + 1)].map((_, k) => (
          <span key={k} className="absolute top-0 w-[2px] bg-[#5b3a0b]" style={{ left: `calc(${u} * ${0.5 + k / 2})`, height: k % 2 ? "28%" : "48%" }} />
        ))}
        {[...Array(M + 1)].map((_, k) => (
          <span key={k} className="num absolute bottom-[2px] -translate-x-1/2 font-bold leading-none text-[#5b3a0b]" style={{ left: `calc(${u} * ${0.5 + k})`, fontSize: `calc(${u} * .5)` }}>{k}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- fluency drill: facts on a keypad, a streak, wrong facts come back ---------- */
type Fact = [number, "×" | "÷" | "+" | "-", number];
const value = ([a, op, b]: Fact) => (op === "×" ? a * b : op === "÷" ? a / b : op === "+" ? a + b : a - b);
export function DrillQ({ q, lang, done, onRight }: P<"drill">) {
  const [queue, setQueue] = useState<Fact[]>(q.facts as Fact[]);
  const [v, setV] = useState(""), [streak, setStreak] = useState(0), [best, setBest] = useState(0), [miss, setMiss] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const f = queue[0], total = q.facts.length;
  if (done || !f) return (
    <div className="flex flex-col items-center gap-2 rounded-3xl bg-ok/10 p-6 text-center">
      <span className="text-5xl">🏆</span>
      <p className="text-2xl font-bold text-ok">{L(lang, `أنجزتَ ${total} مسائل`, `${total} facts done`)}</p>
      {best > 1 && <p className="text-lg">🔥 {L(lang, `أطول سلسلة: ${best}`, `best streak: ${best}`)}</p>}
    </div>
  );
  const check = () => {
    const ok = Number(v) === value(f);
    if (ok) {
      const s = streak + 1; setStreak(s); setBest(Math.max(best, s)); setRight(right + 1); setMiss(null);
      const rest = queue.slice(1); setQueue(rest); setV("");
      if (!rest.length) onRight();
    } else {
      setStreak(0); setMiss(`${f[0]} ${f[1]} ${f[2]} = ${value(f)}`); setQueue([...queue.slice(1), f]); setV("");
    }
  };
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-sm items-center gap-3" dir="ltr">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-ivory"><div className="h-full rounded-full bg-ok transition-all" style={{ width: `${(right / total) * 100}%` }} /></div>
        <span className={`num rounded-full px-3 py-1 text-lg font-bold ${streak > 1 ? "bg-[#ff8a3d] text-white" : "bg-ivory"}`}>🔥 {streak}</span>
      </div>
      <p className="num text-6xl font-bold" dir="ltr">{f[0]} {f[1]} {f[2]} = <span className="inline-grid min-w-20 place-items-center rounded-xl border-2 border-ink bg-white px-3">{v || " "}</span></p>
      {miss && <p className="num rounded-xl bg-[#fff6d6] px-4 py-1 text-xl" dir="ltr">{L(lang, "انتبه:", "Look:")} {miss}</p>}
      <div className="mx-auto grid w-full max-w-xs grid-cols-5 gap-2" dir="ltr">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((d) => (
          <button key={d} type="button" disabled={v.length >= 3} onClick={() => setV(v + d)}
            className="h-14 rounded-xl border-2 border-line bg-white text-2xl font-bold transition hover:border-ink active:scale-95 disabled:opacity-40">{d}</button>
        ))}
        <button type="button" onClick={() => setV(v.slice(0, -1))} className="col-span-2 h-11 rounded-xl bg-ivory text-lg">⌫</button>
        <button type="button" disabled={!v} onClick={check} className="col-span-3 h-11 rounded-xl bg-ink text-lg font-bold text-white disabled:opacity-40">{L(lang, "تحقّق", "Check")}</button>
      </div>
    </div>
  );
}

/** Pictures above any question (Grade 2 extras). */
export function G2Extras({ q }: { q: Question }) {
  return <>
    {q.arr && <div className="mt-5"><ArrayView a={q.arr} /></div>}
    {q.ruler && <div className="mt-5 overflow-x-auto"><RulerView {...q.ruler} /></div>}
    <G3Extras q={q} />
  </>;
}
export function g2Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "array": return <ArrayQ q={q} {...p} />;
    case "share": return <ShareQ q={q} {...p} />;
    case "drill": return <DrillQ q={q} {...p} />;
    default: return g3Body(q, lang, done, onRight, onWrong);
  }
}
