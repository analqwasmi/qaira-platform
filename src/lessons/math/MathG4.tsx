"use client";
/* Grade 4 maths, term 2: fraction strips and pies (shade them, cross parts out to subtract), a fraction answer box
 * (with a whole part for mixed numbers), decimal grids of tenths and hundredths (shade them, or type a decimal),
 * dot plots, a spinner you can really spin, the unit-conversion chain (km → m → cm → mm), number patterns with their
 * hops, and the input / output machine. Each picture works above a question (QBase extras) and inside a video shot
 * (delay = seconds before the parts pop in). */
import { useState, type ReactNode } from "react";
import type { Question, G4FBars, G4Dots, G4Spin, G4Conv, G4Seq, G4IO } from "../schema";
import { speak } from "../speak";
import { numWord } from "./MathQ";
import { FracNum, MathText } from "./Frac";
import { G2T1Extras, g2t1Body } from "./MathG2T1";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const pop = (delay: number | undefined, k: number, step = 0.4) => (delay !== undefined ? { animation: `kv-pop .45s ease ${delay + k * step}s both` } : undefined);
const COLORS = ["#3d8bff", "#ff8a3d", "#3ccf6e", "#b45cff", "#ffc53d", "#ff5c8a"];
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const sayN = (n: number, lang: "ar" | "en") => speak(lang === "ar" ? numWord(n) : String(n), lang);

function Keypad({ onKey, onBack, dot }: { onKey: (d: string) => void; onBack: () => void; dot?: boolean }) {
  return (
    <div className="mx-auto grid w-full max-w-xs grid-cols-5 gap-2" dir="ltr">
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((d) => (
        <button key={d} type="button" onClick={() => onKey(d)} className="h-14 rounded-xl border-2 border-line bg-white text-2xl font-bold transition hover:border-ink active:scale-95">{d}</button>
      ))}
      {dot && <button type="button" onClick={() => onKey(".")} className="col-span-2 h-11 rounded-xl border-2 border-line bg-white text-3xl font-bold leading-none">.</button>}
      <button type="button" onClick={onBack} className={`${dot ? "col-span-3" : "col-span-5"} h-11 rounded-xl bg-ivory text-lg`}>⌫</button>
    </div>
  );
}
/** A text with "?" where the answer box goes (fractions in it stacked). */
const Expr = ({ expr, box }: { expr?: string; box: ReactNode }) => (
  <p className="num flex flex-wrap items-center justify-center gap-x-3 text-4xl font-bold md:text-5xl" dir="ltr">
    {expr ? expr.split("?").map((part, i, a) => <span key={i} className="inline-flex items-center gap-3">{part.trim() && <MathText text={part.trim()} />}{i < a.length - 1 && box}</span>) : box}
  </p>
);

/* ---------- fraction strips and pies ---------- */
function Pie({ d, k, x = 0, c, size, on, onTap, delay, label }: { d: number; k: number; x?: number; c: string; size: string; on?: Set<number>; onTap?: (i: number) => void; delay?: number; label?: boolean }) {
  const R = 50, pt = (i: number) => [R + R * Math.sin((2 * Math.PI * i) / d), R - R * Math.cos((2 * Math.PI * i) / d)];
  return (
    <svg viewBox="-2 -2 104 104" style={{ width: size, height: size }} className="shrink-0">
      {d === 1 ? <circle cx={R} cy={R} r={R} fill={(on ? on.has(0) : k > 0) ? c : "#fff"} stroke="#1d1b3a" strokeWidth="2" onClick={onTap ? () => onTap(0) : undefined} className={onTap ? "cursor-pointer" : ""} />
        : [...Array(d)].map((_, i) => {
          const [x1, y1] = pt(i), [x2, y2] = pt(i + 1), s = on ? on.has(i) : i < k, crossed = !on && i >= k - x && i < k;
          const [mx, my] = pt(i + 0.5), cx = R + (mx - R) * 0.6, cy = R + (my - R) * 0.6;
          return (
            <g key={i} onClick={onTap ? () => onTap(i) : undefined} className={onTap ? "cursor-pointer" : ""} style={s ? pop(delay, i, 0.25) : undefined}>
              <path d={`M${R},${R} L${x1},${y1} A${R},${R} 0 0 1 ${x2},${y2} Z`} fill={s ? c : "#fff"} stroke="#1d1b3a" strokeWidth="2" />
              {crossed && <text x={cx} y={cy + 6} textAnchor="middle" fontSize="22" fill="#e5484d" fontWeight="900">✕</text>}
              {label && d <= 8 && !crossed && <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d1b3a">1/{d}</text>}
            </g>
          );
        })}
    </svg>
  );
}
function Strip({ d, k, x = 0, c, w, h, on, onTap, delay, label }: { d: number; k: number; x?: number; c: string; w: string; h: string; on?: Set<number>; onTap?: (i: number) => void; delay?: number; label?: boolean }) {
  return (
    <div className="flex border-2 border-ink" dir="ltr" style={{ width: w, height: h }}>
      {[...Array(d)].map((_, i) => {
        const s = on ? on.has(i) : i < k, crossed = !on && i >= k - x && i < k, T = onTap ? "button" : "span";
        return (
          <T key={i} {...(onTap ? { type: "button" as const, onClick: () => onTap(i), "aria-label": `${i + 1}` } : {})}
            className={`relative grid flex-1 place-items-center border-ink ${i ? "border-l-2" : ""} ${onTap ? "transition active:scale-95" : ""}`}
            style={{ background: s ? c : "#fff", ...(s ? pop(delay, i, 0.2) : {}) }}>
            {label && <span className="text-[min(.8em,2.2vw)] font-bold"><FracNum n={1} d={d} /></span>}
            {crossed && <span className="absolute inset-0 grid place-items-center text-[1.6em] font-black leading-none text-[#e5484d]">✕</span>}
          </T>
        );
      })}
    </div>
  );
}
export function FBarsView({ f, big, delay }: { f: G4FBars; big?: boolean; delay?: number }) {
  const many = f.rows.length, side = f.side ?? f.pie;
  const w = big ? (side ? `${Math.min(46, 140 / many)}cqh` : "110cqh") : (side ? `min(${Math.min(11, 30 / many)}rem, ${80 / many}vw)` : "min(32rem, 84vw)");
  const h = big ? (side ? `${Math.min(46, 140 / many) * 0.3}cqh` : `${Math.min(10, 54 / many)}cqh`) : "2.8rem";
  const fs = big ? "3.6cqh" : "1rem";
  return (
    <div className={`mx-auto flex w-fit items-center ${side ? "flex-row flex-wrap justify-center gap-[1em]" : "flex-col gap-[.6em]"}`} dir="ltr" style={{ fontSize: fs }}>
      {f.rows.map((r, i) => (
        <div key={i} className="flex items-center gap-[.6em]" style={pop(delay, i, 0.9)}>
          {f.pie ? <Pie d={r.d} k={r.k} x={r.x} c={r.c ?? COLORS[i % COLORS.length]} size={w} delay={delay !== undefined ? delay + i * 0.9 : undefined} label={f.label} />
            : <Strip d={r.d} k={r.k} x={r.x} c={r.c ?? COLORS[i % COLORS.length]} w={w} h={h} delay={delay !== undefined ? delay + i * 0.9 : undefined} label={f.label} />}
          {r.t && <span className="font-bold" style={{ fontSize: "150%" }}><MathText text={r.t} /></span>}
        </div>
      ))}
    </div>
  );
}
/** Tap parts to colour exactly k of them (across `wholes` strips / pies of d parts each). */
export function FShadeQ({ q, lang, done, onRight, onWrong }: P<"fshade">) {
  const W = q.wholes ?? 1, [on, setOn] = useState<Set<number>[]>(() => [...Array(W)].map(() => new Set<number>()));
  const shown = done ? [...Array(W)].map((_, j) => new Set([...Array(q.d)].map((_, i) => i).filter((i) => j * q.d + i < q.k))) : on;
  const total = shown.reduce((s, x) => s + x.size, 0);
  const tap = (j: number) => (i: number) => { const x = on.map((s) => new Set(s)); if (x[j].has(i)) x[j].delete(i); else x[j].add(i); setOn(x); };
  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`flex ${q.pie ? "flex-row flex-wrap justify-center" : "flex-col"} items-center gap-3`} dir="ltr">
        {shown.map((s, j) => q.pie ? <Pie key={j} d={q.d} k={0} c="#ff8a3d" size={W > 2 ? "min(9rem, 26vw)" : "min(12rem, 40vw)"} on={s} onTap={done ? undefined : tap(j)} />
          : <Strip key={j} d={q.d} k={0} c="#ff8a3d" w="min(32rem, 84vw)" h="3.2rem" on={s} onTap={done ? undefined : tap(j)} />)}
      </div>
      <span className="rounded-full bg-[#fff3d0] px-4 py-1 text-lg font-bold">{L(lang, "الأجزاء الملوّنة", "shaded")}: <span className="num">{total}</span></span>
      {!done && <CHECK disabled={!total} onClick={() => (total === q.k ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- a fraction (or mixed number) typed into the boxes ---------- */
export function FracInQ({ q, lang, done, onRight, onWrong }: P<"fracin">) {
  const mixed = q.w !== undefined;
  const slots = mixed ? ["w", "n", "d"] : ["n", "d"];
  const [v, setV] = useState<Record<string, string>>({ w: "", n: "", d: "" });
  const [at, setAt] = useState(slots[0]);
  const want: Record<string, number> = { w: q.w ?? 0, n: q.n, d: q.d };
  const key = (d: string) => {
    const x = { ...v, [at]: (v[at] + d).slice(0, 3) }; setV(x);
    if (x[at].length >= String(want[at]).length) { const nx = slots[slots.indexOf(at) + 1]; if (nx && !x[nx]) setAt(nx); }
  };
  const check = () => {
    const W = Number(v.w || 0), N = Number(v.n), D = Number(v.d);
    if (!D) return onWrong();
    const same = (W * D + N) * q.d === ((q.w ?? 0) * q.d + q.n) * D;
    const ok = q.exact ? W === (q.w ?? 0) && N === q.n && D === q.d
      : same && (!q.simplest || gcd(N, D) === 1) && (!mixed || N < D) && (mixed || !q.improper || N >= D);
    if (ok) onRight(); else { onWrong(); setV({ w: "", n: "", d: "" }); setAt(slots[0]); }
  };
  const box = (s: string, big?: boolean) => {
    const shown = done ? String(want[s]) : v[s];
    return (
      <button type="button" disabled={done} onClick={() => setAt(s)}
        className={`num grid place-items-center rounded-xl border-2 font-bold ${big ? "h-20 min-w-16 text-5xl" : "h-14 min-w-14 text-3xl"} ${done ? "border-ok bg-ok/10 text-ok" : at === s ? "border-[#ff8a3d] bg-[#fff3d0]" : "border-ink bg-white"}`}>{shown || " "}</button>
    );
  };
  const frac = (
    <span className="inline-flex items-center gap-2" dir="ltr">
      {mixed && box("w", true)}
      <span className="inline-flex flex-col items-center gap-1">{box("n")}<span className="block h-1 w-full rounded bg-ink" />{box("d")}</span>
    </span>
  );
  return (
    <div className="flex flex-col items-center gap-5">
      <Expr expr={q.expr} box={frac} />
      {!done && <>
        <Keypad onKey={key} onBack={() => setV({ ...v, [at]: v[at].slice(0, -1) })} />
        <CHECK disabled={!v.n || !v.d} onClick={check}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- decimal grids: tenths (a strip of 10) or hundredths (10 × 10), shaded a column at a time ---------- */
export function DecGridView({ n, of, big, delay, onTap, color }: { n: number; of: 10 | 100; big?: boolean; delay?: number; onTap?: (k: number) => void; color?: string }) {
  const grids = Math.max(1, Math.ceil(n / of)), u = big ? `${Math.min(4.6, 120 / (grids * 11))}cqh` : `min(1.35rem, ${7.4 / Math.min(grids, 3)}vw)`;
  return (
    <div className="mx-auto flex w-fit flex-wrap justify-center gap-3" dir="ltr">
      {[...Array(grids)].map((_, g) => {
        const here = Math.max(0, Math.min(of, n - g * of));
        return (
          <div key={g} className="grid bg-ink p-[2px]" style={{ gridTemplateColumns: `repeat(10, ${u})`, gridTemplateRows: `repeat(${of === 100 ? 10 : 1}, ${of === 100 ? u : `calc(${u} * 10)`})`, gridAutoFlow: "column", gap: "1px" }}>
            {[...Array(of)].map((_, k) => {
              const s = k < here, T = onTap ? "button" : "span";
              return <T key={k} {...(onTap ? { type: "button" as const, onClick: () => onTap(k), "aria-label": `${k + 1}` } : {})}
                style={{ background: s ? (color ?? "#3d8bff") : "#fff", ...(s ? pop(delay, g * of + k, of === 100 ? 0.03 : 0.25) : {}) }} />;
            })}
          </div>
        );
      })}
    </div>
  );
}
/** Tap a square to shade the grid up to it (a column at a time, top to bottom). */
export function DShadeQ({ q, lang, done, onRight, onWrong }: P<"dshade">) {
  const [n, setN] = useState(0);
  const shown = done ? q.n : n;
  return (
    <div className="flex flex-col items-center gap-4">
      <DecGridView n={shown} of={q.of} onTap={done ? undefined : (k) => setN(k + 1 === n ? k : k + 1)} color="#ff8a3d" />
      <span className="rounded-full bg-[#fff3d0] px-4 py-1 text-lg font-bold">{L(lang, "المظلّل", "shaded")}: <span className="num" dir="ltr">{shown}/{q.of} = {(shown / q.of).toFixed(q.of === 100 ? 2 : 1)}</span></span>
      {!done && <CHECK disabled={!n} onClick={() => (n === q.n ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}
/** Type a decimal on a keypad with a point. */
export function DecInQ({ q, lang, done, onRight, onWrong }: P<"decin">) {
  const [v, setV] = useState("");
  const box = <span className={`num inline-grid h-20 min-w-24 place-items-center rounded-xl border-2 px-3 text-5xl ${done ? "border-ok bg-ok/10 text-ok" : "border-ink bg-white"}`}>{(done ? q.answer : v) || " "}</span>;
  return (
    <div className="flex flex-col items-center gap-5">
      <Expr expr={q.expr} box={box} />
      {!done && <>
        <Keypad dot onKey={(d) => setV((x) => (d === "." && x.includes(".") ? x : (x + d).slice(0, 8)))} onBack={() => setV(v.slice(0, -1))} />
        <CHECK disabled={!v || v === "."} onClick={() => (Math.abs(Number(v) - Number(q.answer)) < 1e-9 ? onRight() : (onWrong(), setV("")))}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- dot plots: a number line with a stack of dots over each value ---------- */
export function DotsView({ g, big, delay, heights, onSet }: { g: G4Dots; big?: boolean; delay?: number; heights?: number[]; onSet?: (i: number, n: number) => void }) {
  const H = heights ?? g.n, max = Math.max(g.max ?? 0, ...g.n, 4), fs = big ? "3.8cqh" : "1rem";
  const cw = big ? `${Math.min(16, 120 / g.xs.length)}cqh` : `min(4.2rem, ${78 / g.xs.length}vw)`, dot = big ? `${Math.min(5.2, 52 / max)}cqh` : `min(1.5rem, ${30 / max}vh)`;
  let k = 0;
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-sm" style={{ fontSize: fs }}>
      {g.title && <p className="mb-2 text-center font-bold" style={{ fontSize: "120%" }}>{g.title}</p>}
      <div className="flex items-end border-b-[3px] border-ink px-[.6em]" dir="ltr">
        {g.xs.map((x, i) => (
          <div key={i} className="flex flex-col-reverse items-center" style={{ width: cw }}>
            {[...Array(onSet ? max : H[i])].map((_, j) => {
              const s = j < H[i], T = onSet ? "button" : "span", kk = s ? k++ : 0;
              return <T key={j} {...(onSet ? { type: "button" as const, onClick: () => onSet(i, j + 1 === H[i] ? j : j + 1), "aria-label": `${x} ${j + 1}` } : {})}
                className={`my-[.12em] grid place-items-center rounded-full ${onSet && !s ? "border-2 border-dashed border-[#c9d6e8]" : ""}`}
                style={{ width: dot, height: dot, background: s ? (g.color ?? "#3ccf6e") : "transparent", ...(s ? pop(delay, kk, 0.18) : {}) }} />;
            })}
          </div>
        ))}
      </div>
      <div className="flex px-[.6em]" dir="ltr">{g.xs.map((x, i) => <span key={i} className="num text-center font-bold" style={{ width: cw }}><span className="mx-auto block h-[.5em] w-[3px] bg-ink" />{x}</span>)}</div>
      {g.label && <p className="mx-auto mt-1 w-fit rounded-lg bg-[#fff3b0] px-3 py-[.1em] text-center font-bold" style={{ fontSize: "85%" }}>{g.label}</p>}
    </div>
  );
}
export function DotSetQ({ q, lang, done, onRight, onWrong }: P<"dotset">) {
  const [h, setH] = useState<number[]>(() => q.n.map(() => 0));
  return (
    <div className="flex flex-col items-center gap-4">
      <DotsView g={{ title: q.title, xs: q.xs, n: q.n, label: q.label, max: Math.max(...q.n) + 2 }} heights={done ? q.n : h} onSet={done ? undefined : (i, n) => { const x = [...h]; x[i] = n; setH(x); sayN(n, lang); }} />
      {!done && <CHECK disabled={h.every((n) => !n)} onClick={() => (h.every((n, i) => n === q.n[i]) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- a spinner: coloured sectors and an arrow you can spin ---------- */
export function SpinView({ s, big, delay, lang = "ar" }: { s: G4Spin; big?: boolean; delay?: number; lang?: "ar" | "en" }) {
  const n = s.parts.length, [turn, setTurn] = useState((s.at ?? 0) * (360 / n) + 180 / n), [got, setGot] = useState<number | null>(null);
  const size = big ? "56cqh" : "min(15rem, 60vw)", R = 50;
  const pt = (i: number, r = R) => [R + r * Math.sin((2 * Math.PI * i) / n), R - r * Math.cos((2 * Math.PI * i) / n)];
  const spin = () => {
    const k = Math.floor(Math.random() * n), t = turn - (turn % 360) + 360 * 4 + k * (360 / n) + (0.2 + Math.random() * 0.6) * (360 / n);
    setTurn(t); setGot(null);
    setTimeout(() => { setGot(k); speak(s.parts[k].t ?? "", lang); }, 2300);
  };
  return (
    <div className="mx-auto flex w-fit flex-col items-center gap-3" style={delay !== undefined ? { animation: `kv-pop .6s ease ${delay}s both` } : undefined}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="-3 -3 106 106" className="h-full w-full drop-shadow">
          {s.parts.map((p, i) => {
            const [x1, y1] = pt(i), [x2, y2] = pt(i + 1), [tx, ty] = pt(i + 0.5, 32);
            return (
              <g key={i}>
                {n === 1 ? <circle cx={R} cy={R} r={R} fill={p.c} stroke="#1d1b3a" strokeWidth="2" />
                  : <path d={`M${R},${R} L${x1},${y1} A${R},${R} 0 0 1 ${x2},${y2} Z`} fill={p.c} stroke="#1d1b3a" strokeWidth="2" opacity={got === null || got === i ? 1 : 0.45} />}
                {p.t && <text x={n === 1 ? R : tx} y={(n === 1 ? R - 20 : ty) + 5} textAnchor="middle" fontSize={p.t.length > 2 ? 9 : 16} fontWeight="900" fill="#1d1b3a">{p.t}</text>}
              </g>
            );
          })}
          <g style={{ transform: `rotate(${turn}deg)`, transformOrigin: "50px 50px", transition: "transform 2.2s cubic-bezier(.15,.8,.2,1)" }}>
            <path d="M50,50 L50,9" stroke="#1d1b3a" strokeWidth="4" strokeLinecap="round" />
            <path d="M43,15 L50,4 L57,15 Z" fill="#1d1b3a" />
          </g>
          <circle cx={R} cy={R} r="6" fill="#1d1b3a" />
        </svg>
      </div>
      {!big && <button type="button" onClick={spin} className="rounded-full bg-[#ffc53d] px-5 py-1.5 text-lg font-bold shadow-sm active:scale-95">{L(lang, "🎯 أدِرِ المؤشّر", "🎯 Spin")}</button>}
    </div>
  );
}

/* ---------- the unit chain: bigger units on the left, × going right, ÷ coming back ---------- */
export function ConvView({ c, big, delay }: { c: G4Conv; big?: boolean; delay?: number }) {
  const fs = big ? "4.4cqh" : "min(1.05rem, 3.4vw)";
  const BUB = ["#b8f0c8", "#fff0b8", "#ffd9a8", "#cfe3ff", "#f3d4ff"];
  return (
    <div className="mx-auto flex w-fit items-center" dir="ltr" style={{ fontSize: fs }}>
      {c.units.map((u, i) => {
        const on = c.from === i || c.to === i;
        return (
          <div key={i} className="flex items-center">
            {i > 0 && (
              <div className="flex flex-col items-center px-[.3em]" style={pop(delay, i * 2 - 1, 0.5)}>
                <span className="num font-bold text-[#e5484d]">× {c.f[i - 1]}</span>
                <span className="text-[1.6em] leading-none text-[#e5484d]">⟶</span>
                <span className="text-[1.6em] leading-none text-[#3d8bff]">⟵</span>
                <span className="num font-bold text-[#3d8bff]">÷ {c.f[i - 1]}</span>
              </div>
            )}
            <span className={`num grid min-w-[3.4em] place-items-center rounded-full border-2 px-[.6em] py-[.5em] font-extrabold ${on ? "border-[#ff8a3d] ring-4 ring-[#ff8a3d]/40" : "border-ink/50"}`}
              style={{ background: BUB[i % BUB.length], fontSize: "130%", ...pop(delay, i * 2, 0.5) }}>{u}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- number patterns: the terms with the hop (the rule) between them ---------- */
export function SeqView({ s, big, delay, slots }: { s: G4Seq; big?: boolean; delay?: number; slots?: ReactNode[] }) {
  const fs = big ? `${Math.min(6, 64 / s.seq.length)}cqh` : `min(1.5rem, ${36 / s.seq.length}vw)`;
  let h = 0;
  return (
    <div className="mx-auto w-fit pt-[1.6em]" dir="ltr" style={{ fontSize: fs }}>
      <div className="flex items-center gap-[.9em]">
        {s.seq.map((v, i) => {
          const hidden = s.hide?.includes(i), slot = hidden ? slots?.[h++] : undefined;
          return (
            <div key={i} className="relative" style={pop(delay, i, 0.7)}>
              {i > 0 && s.rule && (!s.hide || s.show) && (
                <span className="absolute -top-[1.5em] right-[calc(100%-.3em)] whitespace-nowrap text-[.7em] font-bold text-[#e5484d]" style={pop(delay, i + 0.4, 0.7)}>
                  <span className="mx-auto block h-[.7em] w-[2.6em] rounded-t-full border-2 border-b-0 border-[#e5484d]" />{s.rule}
                </span>
              )}
              {slot ?? <span className={`num grid h-[2.2em] min-w-[2.4em] place-items-center rounded-xl px-[.3em] font-extrabold ${hidden ? "border-2 border-dashed border-ink/50 bg-white" : "bg-[#dff7e7]"}`}>{hidden ? "?" : v}</span>}
            </div>
          );
        })}
        {s.more && <span className="font-bold">…</span>}
      </div>
    </div>
  );
}
/** Fill the missing terms of a pattern (tap a box, type). */
export function SeqFillQ({ q, lang, done, onRight, onWrong }: P<"seqfill">) {
  const [v, setV] = useState<string[]>(() => q.hide.map(() => ""));
  const [at, setAt] = useState(0);
  const slots = q.hide.map((k, i) => (
    <button key={k} type="button" disabled={done} onClick={() => setAt(i)}
      className={`num grid h-[2.2em] min-w-[2.4em] place-items-center rounded-xl border-2 px-[.3em] font-extrabold ${done ? "border-ok bg-ok/10 text-ok" : at === i ? "border-[#ff8a3d] bg-[#fff3d0]" : "border-ink bg-white"}`}>{done ? q.seq[k] : v[i] || " "}</button>
  ));
  const key = (d: string) => { const x = [...v]; x[at] = (x[at] + d).slice(0, 6); setV(x); if (x[at].length >= String(q.seq[q.hide[at]]).length && at < q.hide.length - 1 && !x[at + 1]) setAt(at + 1); };
  return (
    <div className="flex flex-col items-center gap-5">
      <SeqView s={{ seq: q.seq, rule: q.rule, hide: q.hide, show: done, more: q.more }} slots={slots} />
      {!done && <>
        <Keypad onKey={key} onBack={() => { const x = [...v]; x[at] = x[at].slice(0, -1); setV(x); }} />
        <CHECK disabled={v.some((x) => !x)} onClick={() => (q.hide.every((k, i) => Number(v[i]) === q.seq[k]) ? onRight() : (onWrong(), setV(q.hide.map(() => "")), setAt(0)))}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- the input / output machine and its table ---------- */
export function IOView({ io, big, delay, slots }: { io: G4IO; big?: boolean; delay?: number; slots?: ReactNode[] }) {
  const fs = big ? "4.2cqh" : "min(1.15rem, 3.6vw)";
  let h = 0;
  return (
    <div className="mx-auto flex w-fit flex-col items-center gap-[.6em]" style={{ fontSize: fs }}>
      <div className="flex items-center gap-[.5em]" dir="ltr" style={pop(delay, 0)}>
        <span className="text-[1.6em]">📥</span>
        <span className="relative rounded-2xl border-[3px] border-ink bg-[#ffc53d] px-[1.2em] py-[.5em] text-center font-extrabold shadow-[0_.3em_0_#c98f00]">
          <span className="absolute -top-[.9em] left-1/2 -translate-x-1/2 text-[1.2em]">⚙️</span>
          <span className="num" dir="ltr">{io.rule}</span>
        </span>
        <span className="text-[1.6em]">📤</span>
      </div>
      <table className="border-collapse rounded-xl bg-white text-center" dir="rtl">
        <thead><tr>{io.head.map((t, k) => <th key={k} className={`border-2 border-[#c9d6e8] px-[.9em] py-[.25em] ${k ? "bg-[#ffe3cc]" : "bg-[#dff7e7]"}`}>{t}</th>)}</tr></thead>
        <tbody>{io.rows.map(([a, b], i) => {
          const hide = io.hide?.includes(i), slot = hide ? slots?.[h++] : undefined;
          return (
            <tr key={i} style={pop(delay, i + 1, 0.8)}>
              <td className="num border-2 border-[#c9d6e8] px-[.9em] py-[.25em] font-bold">{a}</td>
              <td className="num border-2 border-[#c9d6e8] px-[.6em] py-[.2em] font-bold">{slot ?? (hide ? "?" : <span style={delay !== undefined ? { animation: `kv-pop .45s ease ${delay + (i + 1) * 0.8 + 0.4}s both` } : undefined}>{b}</span>)}</td>
            </tr>
          );
        })}</tbody>
      </table>
    </div>
  );
}
export function IOTableQ({ q, lang, done, onRight, onWrong }: P<"iotable">) {
  const [v, setV] = useState<string[]>(() => q.hide.map(() => ""));
  const [at, setAt] = useState(0);
  const slots = q.hide.map((r, i) => (
    <button key={r} type="button" disabled={done} onClick={() => setAt(i)}
      className={`num min-w-[3.2em] rounded-lg border-2 px-2 py-0.5 text-xl font-extrabold ${done ? "border-ok bg-ok/10 text-ok" : at === i ? "border-[#ff8a3d] bg-[#fff3d0]" : "border-ink bg-white"}`}>{done ? q.rows[r][1] : v[i] || " "}</button>
  ));
  const key = (d: string) => { const x = [...v]; x[at] = (x[at] + d).slice(0, 6); setV(x); if (x[at].length >= String(q.rows[q.hide[at]][1]).length && at < q.hide.length - 1 && !x[at + 1]) setAt(at + 1); };
  return (
    <div className="flex flex-col items-center gap-5">
      <IOView io={{ rule: q.rule, head: q.head, rows: q.rows, hide: q.hide }} slots={slots} />
      {!done && <>
        <Keypad onKey={key} onBack={() => { const x = [...v]; x[at] = x[at].slice(0, -1); setV(x); }} />
        <CHECK disabled={v.some((x) => !x)} onClick={() => (q.hide.every((r, i) => Number(v[i]) === q.rows[r][1]) ? onRight() : (onWrong(), setV(q.hide.map(() => "")), setAt(0)))}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/** Pictures above any question (Grade 4 extras). */
export function G4Extras({ q }: { q: Question }) {
  return <>
    {q.fbars && <div className="mt-5"><FBarsView f={q.fbars} /></div>}
    {q.dgrid && <div className="mt-5"><DecGridView n={q.dgrid.n} of={q.dgrid.of} /></div>}
    {q.dots && <div className="mt-5"><DotsView g={q.dots} /></div>}
    {q.spin && <div className="mt-5"><SpinView s={q.spin} /></div>}
    {q.conv && <div className="mt-5"><ConvView c={q.conv} /></div>}
    {q.seq && q.type !== "seqfill" && <div className="mt-5"><SeqView s={q.seq} /></div>}
    {q.io && <div className="mt-5"><IOView io={q.io} /></div>}
    <G2T1Extras q={q} />
  </>;
}
export function g4Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "fshade": return <FShadeQ q={q} {...p} />;
    case "fracin": return <FracInQ q={q} {...p} />;
    case "dshade": return <DShadeQ q={q} {...p} />;
    case "decin": return <DecInQ q={q} {...p} />;
    case "dotset": return <DotSetQ q={q} {...p} />;
    case "seqfill": return <SeqFillQ q={q} {...p} />;
    case "iotable": return <IOTableQ q={q} {...p} />;
    default: return g2t1Body(q, lang, done, onRight, onWrong);
  }
}
