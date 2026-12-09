"use client";
/* Grade 1 maths, term 2: column sums in a tens/ones table, analog and digital clocks (read and set the time),
 * fractions of a shape (equal / unequal parts, shade a half or a quarter), Jordanian coins (read a total, make an
 * amount), and measurement pictures (lengths as bars or counted units, a balance for mass, containers for capacity).
 * Every picture works above a question (QBase extras), as an answer widget, and inside a video shot. */
import { useEffect, useState, type ReactNode } from "react";
import type { Question, Frac, Measure, Item } from "../schema";
import { speak } from "../speak";
import { ItemView, numWord } from "./MathQ";
import { G2Extras, g2Body } from "./MathG2";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- column sum: a ± b in a tens / ones table ---------- */
export function ColSum({ a, b, op, show, big }: { a: number; b: number; op: "+" | "-"; show?: boolean | "ones"; big?: boolean }) {
  const r = op === "+" ? a + b : a - b;
  const cell = `num grid place-items-center font-extrabold ${big ? "h-[13cqh] w-[13cqh] text-[10cqh]" : "h-14 w-14 text-4xl"}`;
  const head = `grid place-items-center font-bold text-white ${big ? "h-[8cqh] text-[4.5cqh]" : "h-9 text-base"}`;
  const digits = (n: number) => [Math.floor(n / 10), n % 10];
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-2 shadow-[0_4px_0_rgba(0,0,0,.08)]" dir="ltr">
      <div className="grid grid-cols-[auto_auto_auto] gap-x-1">
        <span /><span className={`${head} rounded-t-xl bg-[#2f9bff] px-2`}>عشرات</span><span className={`${head} rounded-t-xl bg-[#2c9c3f] px-2`}>آحاد</span>
        <span className={cell} />{digits(a).map((d, k) => <span key={k} className={`${cell} ${k ? "bg-[#effaf1]" : "bg-[#eef6ff]"}`}>{d}</span>)}
        <span className={`${cell} text-[#ff4f8b]`}>{op}</span>{digits(b).map((d, k) => <span key={k} className={`${cell} ${k ? "bg-[#effaf1]" : "bg-[#eef6ff]"}`}>{d}</span>)}
        <span className="col-span-3 my-1 h-1.5 rounded bg-ink" />
        <span className={cell} />
        {digits(r).map((d, k) => (
          <span key={k} className={`${cell} rounded-lg border-2 border-dashed ${k ? "border-[#2c9c3f]" : "border-[#2f9bff]"} ${big ? "kv-pop" : ""}`}
            style={big ? { animationDelay: `${k ? 2.5 : 5}s` } : undefined}>{show === true || (show === "ones" && k === 1) ? d : big ? d : "?"}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- clock ---------- */
export function Clock({ h, m, size = 220, digital, glow, animate }: { h: number; m: number; size?: number; digital?: boolean; glow?: boolean; animate?: number }) {
  const [t, setT] = useState(animate !== undefined ? { h: 12, m: 0 } : { h, m });
  useEffect(() => {
    if (animate === undefined) { setT({ h, m }); return; }
    const id = setTimeout(() => setT({ h, m }), animate * 1000); return () => clearTimeout(id);
  }, [h, m, animate]);
  const ha = ((t.h % 12) + t.m / 60) * 30, ma = t.m * 6;
  const hand = (deg: number, len: number, w: number, c: string) => (
    <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: "100px 100px", transition: animate !== undefined ? "transform 2.2s cubic-bezier(.4,.1,.2,1)" : "transform .35s ease" }}>
      <line x1="100" y1="108" x2="100" y2={100 - len} stroke={c} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 200 200" width={size} height={size} style={{ filter: glow ? "drop-shadow(0 0 10px #3ccf6e)" : "drop-shadow(0 6px 0 rgba(0,0,0,.12))" }}>
        <circle cx="100" cy="100" r="96" fill="#2f6fde" /><circle cx="100" cy="100" r="86" fill="#fff" />
        {[...Array(60)].map((_, k) => {
          const a = (k * 6 * Math.PI) / 180, r1 = k % 5 ? 80 : 75;
          return <line key={k} x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * 84} y2={100 - Math.cos(a) * 84} stroke="#1d1b3a" strokeWidth={k % 5 ? 1 : 2.5} />;
        })}
        {[...Array(12)].map((_, k) => {
          const n = k + 1, a = (n * 30 * Math.PI) / 180;
          return <text key={n} x={100 + Math.sin(a) * 63} y={100 - Math.cos(a) * 63 + 7} textAnchor="middle" fontSize="19" fontWeight="800" fill="#1d1b3a" fontFamily="Rubik, sans-serif">{n}</text>;
        })}
        {hand(ha, 42, 7, "#e63946")}
        {hand(ma, 66, 4.5, "#1d1b3a")}
        <circle cx="100" cy="100" r="6" fill="#ffc61a" stroke="#1d1b3a" strokeWidth="2" />
      </svg>
      {digital && <span className="num rounded-xl bg-[#1d1b3a] px-4 py-1 font-mono text-3xl font-bold tracking-widest text-[#ff5a5f] shadow-[inset_0_0_0_3px_#2f6fde]" dir="ltr" style={{ fontSize: size * 0.16 }}>{pad(h)}:{pad(m)}</span>}
    </div>
  );
}
export function ClockSetQ({ q, lang, done, onRight, onWrong }: P<"clockset">) {
  const [h, setH] = useState(12), [m, setM] = useState(0);
  const btn = "rounded-xl border-2 border-line bg-white px-4 py-2 text-lg transition hover:border-ink";
  const ok = (h % 12) === (q.h % 12) && m === q.m;
  return (
    <div className="flex flex-col items-center gap-4">
      <Clock h={done ? q.h : h} m={done ? q.m : m} glow={done} digital={done && q.m % 30 !== 0} />
      {!done && <>
        <div className="flex flex-wrap justify-center gap-2" dir="rtl">
          <button type="button" className={btn} onClick={() => setH(h === 1 ? 12 : h - 1)}>◀ {L(lang, "ساعة", "hour")}</button>
          <button type="button" className={btn} onClick={() => setH(h === 12 ? 1 : h + 1)}>{L(lang, "ساعة", "hour")} ▶</button>
          {q.m % 30 ? <>
            <button type="button" className={btn} onClick={() => setM((m + 55) % 60)}>◀ {L(lang, "5 دقائق", "5 min")}</button>
            <button type="button" className={btn} onClick={() => setM((m + 5) % 60)}>{L(lang, "5 دقائق", "5 min")} ▶</button>
            {q.m % 5 ? <>
              <button type="button" className={btn} onClick={() => setM((m + 59) % 60)}>◀ {L(lang, "دقيقة", "1 min")}</button>
              <button type="button" className={btn} onClick={() => setM((m + 1) % 60)}>{L(lang, "دقيقة", "1 min")} ▶</button>
            </> : null}
          </> : <button type="button" className={btn} onClick={() => setM(m === 0 ? 30 : 0)}>{L(lang, m === 0 ? "نصف ساعة" : "ساعة كاملة", m === 0 ? "half past" : "o’clock")}</button>}
        </div>
        <CHECK onClick={() => (ok ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- fractions of a shape ---------- */
function parts(f: Frac): { d: string; cx: number; cy: number }[] {
  const n = f.parts, out: { d: string; cx: number; cy: number }[] = [];
  if (f.shape === "circle") {
    const cuts = f.unequal ? [0, 0.42, 1].slice(0, n + 1) : [...Array(n + 1)].map((_, k) => k / n);
    for (let k = 0; k < n; k++) {
      const a0 = cuts[k] * 2 * Math.PI, a1 = cuts[k + 1] * 2 * Math.PI, R = 90, large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a: number) => `${100 + Math.sin(a) * R} ${100 - Math.cos(a) * R}`;
      const mid = (a0 + a1) / 2;
      out.push({ d: n === 1 ? "M10 100a90 90 0 1 0 180 0a90 90 0 1 0 -180 0" : `M100 100L${p(a0)}A${R} ${R} 0 ${large} 1 ${p(a1)}Z`, cx: 100 + Math.sin(mid) * 50, cy: 100 - Math.cos(mid) * 50 });
    }
    return out;
  }
  const W = f.shape === "rect" ? 180 : 170, H = f.shape === "rect" ? 110 : 170, x0 = (200 - W) / 2, y0 = (200 - H) / 2;
  if (f.shape === "square" && n === 4 && !f.unequal) {
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) out.push({ d: `M${x0 + c * W / 2} ${y0 + r * H / 2}h${W / 2}v${H / 2}h${-W / 2}Z`, cx: x0 + c * W / 2 + W / 4, cy: y0 + r * H / 2 + H / 4 });
    return out;
  }
  const cuts = f.unequal ? [0, 0.66, 1] : [...Array(n + 1)].map((_, k) => k / n);
  for (let k = 0; k < n; k++) {
    const a = x0 + cuts[k] * W, b = x0 + cuts[k + 1] * W;
    out.push({ d: `M${a} ${y0}H${b}V${y0 + H}H${a}Z`, cx: (a + b) / 2, cy: y0 + H / 2 });
  }
  return out;
}
export function FracShape({ f, size = 200, onTap, delay }: { f: Frac; size?: number; onTap?: (k: number) => void; delay?: number }) {
  const ps = parts(f), shaded = new Set(f.shaded);
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={{ filter: "drop-shadow(0 5px 0 rgba(0,0,0,.12))" }}>
      {ps.map((p, k) => (
        <path key={k} d={p.d} fill={shaded.has(k) ? f.color ?? "#ff8c1a" : "#fff"} stroke="#1d1b3a" strokeWidth="4" strokeLinejoin="round"
          onClick={onTap ? () => onTap(k) : undefined} style={{ cursor: onTap ? "pointer" : undefined, transition: "fill .25s", ...(delay !== undefined && shaded.has(k) ? { animation: `kv-flash 1s ease ${delay + k * 0.4}s both`, transformBox: "fill-box", transformOrigin: "center" } : {}) }} />
      ))}
    </svg>
  );
}
export function ShadeQ({ q, lang, done, onRight, onWrong }: P<"shade">) {
  const [on, setOn] = useState<number[]>([]);
  const f: Frac = { shape: q.shape, parts: q.parts, shaded: done ? [...Array(q.need)].map((_, k) => k) : on };
  return (
    <div className="flex flex-col items-center gap-4">
      <FracShape f={f} size={230} onTap={done ? undefined : (k) => setOn(on.includes(k) ? on.filter((x) => x !== k) : [...on, k])} />
      {!done && <CHECK disabled={!on.length} onClick={() => (on.length === q.need ? onRight() : (onWrong(), setOn([])))}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- Jordanian coins (piastres): 1, 5, 10, 25 (ربع دينار), 50 (نصف دينار) ---------- */
const hept = (r: number) => [...Array(7)].map((_, k) => { const a = (k * 2 * Math.PI) / 7; return `${50 + Math.sin(a) * r},${50 - Math.cos(a) * r}`; }).join(" ");
/** Jordanian coins as the Grade 1 book shows them (Central Bank of Jordan series): 1 qirsh round copper; 5 and 10 qirsh
 *  round silver with the lattice design and a milled edge; ¼ dinar seven-sided silver with a floral ring; ½ dinar
 *  seven-sided bimetallic, a gold ring round a silver centre. Sizes follow the real diameters (22, 26, 28, 26.5, 29 mm). */
export function Coin({ v, size = 64 }: { v: number; size?: number }) {
  if (v >= 100) return <Note jd={v / 100} size={size} />;
  const z = size * ({ 1: 0.78, 5: 0.9, 10: 0.97, 25: 0.92, 50: 1 } as Record<number, number>)[v];
  const C = ({ 1: ["#9c4f1d", "#d9864a"], 5: ["#7d8a96", "#d7dee5"], 10: ["#7d8a96", "#dfe5ea"], 25: ["#7d8a96", "#d3d9de"], 50: ["#b8860b", "#f2c94c"] } as Record<number, string[]>)[v];
  const hep = v >= 25, milled = v === 5 || v === 10;
  const big = hep ? (v === 25 ? "¼" : "½") : String(v), small = hep ? "دينار" : v === 1 ? "قرش" : "قروش";
  return (
    <svg viewBox="0 0 100 100" width={z} height={z} style={{ filter: "drop-shadow(0 3px 0 rgba(0,0,0,.18))" }} role="img" aria-label={coinName(v)}>
      {hep ? <polygon points={hept(48)} fill={C[0]} /> : <circle cx="50" cy="50" r="48" fill={C[0]} />}
      {milled && <circle cx="50" cy="50" r="46" fill="none" stroke="#5f6b76" strokeWidth="3" strokeDasharray="1.6 2.2" />}
      {hep ? <polygon points={hept(42)} fill={C[1]} /> : <circle cx="50" cy="50" r="42" fill={C[1]} />}
      {v === 50 && <circle cx="50" cy="50" r="28" fill="#d7dee5" stroke="#8e9aa6" strokeWidth="2" />}
      {!hep && <g stroke={C[0]} strokeOpacity=".35" strokeWidth="1.5">{[30, 40, 60, 70].map((x) => <line key={x} x1={x} y1="24" x2={x} y2="76" />)}{[34, 66].map((y) => <line key={y} x1="24" y1={y} x2="76" y2={y} />)}</g>}
      {v === 25 && <circle cx="50" cy="50" r="33" fill="none" stroke={C[0]} strokeOpacity=".5" strokeWidth="3" strokeDasharray="5 3" />}
      <text x="50" y={hep ? 60 : 58} textAnchor="middle" fontSize={hep ? 38 : v >= 10 ? 30 : 34} fontWeight="900" fill="#1d1b3a" fontFamily="Rubik, sans-serif">{big}</text>
      <text x="50" y="79" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d1b3a">{small}</text>
    </svg>
  );
}
export const coinName = (v: number) => ({ 1: "قرش", 5: "خمسة قروش", 10: "عشرة قروش", 25: "ربع دينار", 50: "نصف دينار",
  100: "دينار واحد", 500: "خمسة دنانير", 1000: "عشرة دنانير", 2000: "عشرون ديناراً", 5000: "خمسون ديناراً" } as Record<number, string>)[v];
/** Jordanian paper money (values in piastres ≥ 100 = JD v/100): 1, 5, 10, 20, 50 dinars, each in its own colour. */
const NOTE: Record<number, [string, string]> = { 1: ["#3f7d3a", "#cfe8c4"], 5: ["#b23a48", "#f6d3d6"], 10: ["#2f5fb3", "#cfdcf6"], 20: ["#167a78", "#c6ecea"], 50: ["#7a4b26", "#ecd9c4"] };
export function Note({ jd, size = 64 }: { jd: number; size?: number }) {
  const [dark, light] = NOTE[jd] ?? NOTE[1], w = size * 1.7, h = size * 0.86;
  return (
    <svg viewBox="0 0 170 86" width={w} height={h} style={{ filter: "drop-shadow(0 3px 0 rgba(0,0,0,.18))" }} role="img" aria-label={coinName(jd * 100)}>
      <rect x="1" y="1" width="168" height="84" rx="7" fill={light} stroke={dark} strokeWidth="2" />
      <rect x="7" y="7" width="156" height="72" rx="4" fill="none" stroke={dark} strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="132" cy="43" r="24" fill={dark} fillOpacity=".18" /><circle cx="132" cy="43" r="15" fill="none" stroke={dark} strokeOpacity=".5" strokeWidth="2" />
      <text x="18" y="30" fontSize="18" fontWeight="900" fill={dark} fontFamily="Rubik, sans-serif">{jd}</text>
      <text x="66" y="56" textAnchor="middle" fontSize="38" fontWeight="900" fill={dark} fontFamily="Rubik, sans-serif">{jd}</text>
      <text x="66" y="76" textAnchor="middle" fontSize="13" fontWeight="800" fill={dark}>{jd === 1 || jd > 10 ? "دينار" : "دنانير"}</text>
    </svg>
  );
}
export function Coins({ coins, size = 64, delay }: { coins: number[]; size?: number; delay?: number }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" dir="ltr">
      {coins.map((v, k) => <span key={k} className={delay !== undefined ? "kv-pop" : ""} style={delay !== undefined ? { animationDelay: `${delay + k * 0.5}s` } : undefined}><Coin v={v} size={size} /></span>)}
    </div>
  );
}
export function CoinsQ({ q, lang, done, onRight, onWrong }: P<"coins">) {
  const [pick, setPick] = useState<number[]>([]);  // indexes into q.avail
  const total = pick.reduce((s, k) => s + q.avail[k], 0);
  const show = done ? solve(q.avail, q.target) : pick;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`flex min-h-28 w-full max-w-md flex-wrap items-center justify-center gap-2 rounded-[2rem] border-4 border-dashed p-3 ${done ? "border-ok bg-ok/5" : "border-[#d4a017] bg-[#fff8e1]"}`} dir="ltr">
        <span className="text-4xl">👛</span>
        {show.map((k) => <button key={k} type="button" disabled={done} onClick={() => setPick(pick.filter((x) => x !== k))}><Coin v={q.avail[k]} size={80} /></button>)}
        {done && <span className="num text-3xl font-bold text-ok">= {q.target >= 100 && q.target % 100 === 0 ? `${q.target / 100} ${L(lang, q.target / 100 > 2 && q.target / 100 < 11 ? "دنانير" : "دينار", "JD")}` : q.target}</span>}
      </div>
      {!done && <>
        <div className="flex flex-wrap justify-center gap-2" dir="ltr">
          {q.avail.map((v, k) => <button key={k} type="button" disabled={pick.includes(k)} onClick={() => { setPick([...pick, k]); speak(coinName(v), lang); }} className="transition active:scale-90 disabled:opacity-20"><Coin v={v} size={80} /></button>)}
        </div>
        <CHECK disabled={!pick.length} onClick={() => (total === q.target ? onRight() : (onWrong(), setPick([])))}>{L(lang, "ادفع", "Pay")}</CHECK>
      </>}
    </div>
  );
}
/** A set of coin indexes that adds up to target (biggest first), for showing the answer. */
function solve(avail: number[], target: number): number[] {
  const idx = avail.map((v, k) => k).sort((x, y) => avail[y] - avail[x]);
  const go = (i: number, left: number, acc: number[]): number[] | null => {
    if (left === 0) return acc;
    if (i >= idx.length || left < 0) return null;
    return go(i + 1, left - avail[idx[i]], [...acc, idx[i]]) ?? go(i + 1, left, acc);
  };
  return go(0, target, []) ?? [];
}

/* ---------- measurement pictures ---------- */
export function MeasureView({ ms, big, delay }: { ms: Measure; big?: boolean; delay?: number }) {
  const u = big ? "6.5cqh" : "2.4rem";
  const pop = (k: number) => (delay !== undefined ? { animation: `kv-pop .5s ease ${delay + k * 0.35}s both` } : undefined);
  if (ms.kind === "len") {
    const cols = ["#ff5a5f", "#2f9bff", "#3ccf6e", "#ffc61a", "#8e44ad"];
    return (
      <div className="mx-auto flex w-fit flex-col gap-3" dir="ltr">
        {ms.items.map((it, r) => (
          <div key={r} className="flex items-center gap-2">
            <span style={{ fontSize: `calc(${u} * 1.1)` }}>{it.e}</span>
            <div className="flex flex-col gap-1">
              <div className="rounded-full" style={{ width: `calc(${u} * ${it.v})`, height: `calc(${u} * .55)`, background: cols[r % 5], boxShadow: "inset 0 -4px 0 rgba(0,0,0,.15)", ...(delay !== undefined ? { animation: `kv-grow 1s ease ${delay + r * 0.6}s both`, transformOrigin: "left" } : {}) }} />
              {ms.unit && <div className="flex" style={{ width: `calc(${u} * ${it.v})` }}>{[...Array(it.v)].map((_, k) => <span key={k} className="grid place-items-center leading-none" style={{ width: u, fontSize: `calc(${u} * .75)`, ...pop(r * it.v + k) }}>{ms.unit}</span>)}</div>}
            </div>
            {it.t && <span className="text-lg font-semibold">{it.t}</span>}
          </div>
        ))}
      </div>
    );
  }
  if (ms.kind === "mass") {
    const [l, r] = ms.items, right = r ?? { e: ms.unit ?? "🧊", v: l.v };
    const tilt = ms.unit && !r ? 0 : Math.max(-14, Math.min(14, (right.v - l.v) * 4));  // + = right side down
    const pan = (it: { e: string; v: number }, isUnits: boolean) => (
      <div className="flex min-h-[3.5em] w-[7em] flex-wrap items-end justify-center gap-0.5" style={{ fontSize: big ? "5cqh" : "1.6rem" }}>
        {isUnits ? [...Array(it.v)].map((_, k) => <span key={k} style={pop(k)}>{it.e}</span>) : <span style={{ fontSize: "2.2em" }}>{it.e}</span>}
      </div>
    );
    return (
      <div className="mx-auto flex w-fit flex-col items-center" dir="ltr" style={{ fontSize: big ? "5cqh" : "1.6rem" }}>
        <div className="flex items-end gap-[1em] transition-transform" style={{ transform: `rotate(${tilt}deg)`, transition: "transform 1.2s ease 1s" }}>
          <div className="flex flex-col items-center">{pan(l, false)}<span className="h-[.35em] w-[7em] rounded-full bg-[#8e9aa6]" /></div>
          <div className="flex flex-col items-center">{pan(right, !r)}<span className="h-[.35em] w-[7em] rounded-full bg-[#8e9aa6]" /></div>
        </div>
        <span className="h-[3em] w-[.45em] bg-[#5b6470]" /><span className="h-[.5em] w-[5em] rounded-t-lg bg-[#5b6470]" />
      </div>
    );
  }
  // capacity: containers with water up to v / max; with a unit, the cups it takes are shown under it
  const max = Math.max(...ms.items.map((x) => x.v), 1);
  return (
    <div className="mx-auto flex w-fit flex-wrap items-end justify-center gap-6" dir="ltr">
      {ms.items.map((it, k) => {
        const hgt = 3 + it.v / max * 2.2;
        return (
          <div key={k} className="flex flex-col items-center gap-1" style={{ fontSize: big ? "5cqh" : "1.5rem" }}>
            <span style={{ fontSize: "1.6em" }}>{it.e}</span>
            <div className="relative overflow-hidden rounded-b-[1em] rounded-t-[.3em] border-[.18em] border-[#2f6fde] bg-white" style={{ width: `${2.6 + k * 0.2}em`, height: `${hgt}em` }}>
              <span className="absolute inset-x-0 bottom-0 bg-[#38b6ff]/70" style={{ height: `${(it.v / max) * 85}%`, ...(delay !== undefined ? { animation: `kv-fill 1.5s ease ${delay + k * 0.8}s both` } : {}) }} />
            </div>
            {ms.unit && <div className="flex max-w-[6em] flex-wrap justify-center">{[...Array(it.v)].map((_, j) => <span key={j} style={pop(k * 6 + j)}>{ms.unit}</span>)}</div>}
            {it.t && <span className="text-base font-semibold">{it.t}</span>}
          </div>
        );
      })}
    </div>
  );
}

/** A row of pictures or shapes (patterns: the missing one is an Item with e "❓"). */
export function ItemRow({ items, scale = 1, delay }: { items: Item[]; scale?: number; delay?: number }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" dir="ltr">
      {items.map((it, k) => (
        <span key={k} className={`grid place-items-center rounded-2xl p-1.5 ${it.e === "❓" ? "bg-[#fff6d6] ring-4 ring-dashed ring-[#ffd23f]" : "bg-ivory"}`}
          style={delay !== undefined ? { animation: `kv-pop .5s ease ${delay + k * 0.35}s both` } : undefined}><ItemView it={it} scale={scale} /></span>
      ))}
    </div>
  );
}

/** Pictures shown above any question (QBase extras added in term 2). */
export function T2Extras({ q }: { q: Question }) {
  return <>
    {q.col && <div className="mt-5"><ColSum {...q.col} /></div>}
    {q.clock && q.type !== "clockset" && <div className="mt-5 flex justify-center"><Clock h={q.clock.h} m={q.clock.m} digital={q.clock.digital} size={200} /></div>}
    {q.frac && <div className="mt-5 flex justify-center"><FracShape f={q.frac} size={190} /></div>}
    {q.coins && <div className="mt-5"><Coins coins={q.coins} size={92} /></div>}
    {q.measure && <div className="mt-5"><MeasureView ms={q.measure} /></div>}
    {q.row && <div className="mt-5"><ItemRow items={q.row} /></div>}
    <G2Extras q={q} />
  </>;
}

export function t2Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "clockset": return <ClockSetQ q={q} {...p} />;
    case "shade": return <ShadeQ q={q} {...p} />;
    case "coins": return <CoinsQ q={q} {...p} />;
    default: return g2Body(q, lang, done, onRight, onWrong);
  }
}
export { numWord };
