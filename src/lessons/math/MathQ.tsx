"use client";
/* Mathematics question types for QAIRA lessons: ten-frame, number line, keypad answers, comparing, base-ten blocks,
 * number bonds, missing numbers, position words and "tap exactly n". Built for small fingers: big targets, instant
 * feedback, and the right answer is shown after two tries (`done`). Digits are 0-9, as in the Jordanian maths books. */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Question, Item, DataChart } from "../schema";
import { speak } from "../speak";
import { t2Body } from "./MathT2";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const AR_NUM = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر", "عشرون"];
const TENS = ["", "عشرة", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const HUNDS = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستّمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];
export const numWord = (n: number): string => AR_NUM[n] ?? (n < 100 ? (n % 10 ? `${AR_NUM[n % 10]} و${TENS[Math.floor(n / 10)]}` : TENS[n / 10])
  : n < 1000 ? HUNDS[Math.floor(n / 100)] + (n % 100 ? ` و${numWord(n % 100)}` : "")
  : n < 10000 ? (({ 1: "ألف", 2: "ألفان" } as Record<number, string>)[Math.floor(n / 1000)] ?? `${AR_NUM[Math.floor(n / 1000)]} آلاف`) + (n % 1000 ? ` و${numWord(n % 1000)}` : "") : String(n));
const say = (n: number, lang: "ar" | "en") => speak(lang === "ar" ? numWord(n) : String(n), lang);

const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const Num = ({ children, className = "" }: { children: ReactNode; className?: string }) => <span dir="ltr" className={`num tabular-nums ${className}`}>{children}</span>;

/* ---------- ten-frame: tap cells to place counters ---------- */
export function TenFrame({ filled, size = 2, emoji, onTap, highlight }: { filled: number; size?: number; emoji?: string; onTap?: (i: number) => void; highlight?: boolean }) {
  const frames = Math.max(1, Math.ceil(Math.max(filled, size) / 10));
  return (
    <div className="flex flex-wrap justify-center gap-4" dir="ltr">
      {[...Array(frames)].map((_, f) => (
        <div key={f} className={`grid grid-cols-5 gap-1.5 rounded-2xl border-4 p-2 ${highlight ? "border-ok bg-ok/5" : "border-[#2f9bff] bg-white"}`}>
          {[...Array(10)].map((_, c) => {
            const i = f * 10 + c, on = i < filled;
            return (
              <button key={c} type="button" disabled={!onTap} onClick={() => onTap?.(i)} aria-label={`cell ${i + 1}`}
                className="grid h-12 w-12 place-items-center rounded-lg border-2 border-[#cfe3ff] bg-[#f5f9ff] text-3xl transition active:scale-90 md:h-14 md:w-14">
                {on && <span className="animate-[kv-pop_.4s_ease_both]">{emoji ?? <span className="block h-8 w-8 rounded-full bg-[#ff4f8b] shadow-[inset_0_-4px_0_rgba(0,0,0,.18)] md:h-9 md:w-9" />}</span>}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
export function TenFrameQ({ q, lang, done, onRight, onWrong }: P<"tenframe">) {
  const [n, setN] = useState(0);
  const shown = done ? q.target : n;
  const tap = (i: number) => { if (done) return; const v = i < n ? i : n + 1; setN(v); say(v, lang); };
  return (
    <div className="flex flex-col items-center gap-5">
      <TenFrame filled={shown} size={q.target > 10 ? 20 : 10} emoji={q.emoji} onTap={done ? undefined : tap} highlight={done} />
      <p className="text-xl">{L(lang, "وضعتَ", "You placed")} <Num className="text-3xl font-bold text-[#ff4f8b]">{shown}</Num></p>
      {!done && <div className="flex gap-3">
        <button type="button" onClick={() => setN(0)} className="btn btn-line !py-3">{L(lang, "ابدأ من جديد", "Start again")}</button>
        <CHECK onClick={() => (n === q.target ? onRight() : (onWrong(), setN(0)))}>{L(lang, "انتهيت", "Done")}</CHECK>
      </div>}
    </div>
  );
}

/* ---------- number line ---------- */
export function NumberLine({ min, max, mark, start, hops, onTap, picked }: { min: number; max: number; mark?: number; start?: number; hops?: number[]; onTap?: (n: number) => void; picked?: number | null }) {
  const n = max - min, W = 100 / (n + 1);
  const x = (v: number) => (v - min + 0.5) * W;
  let at = start ?? 0;
  const arcs = (hops ?? []).map((h) => { const a = at; at += h; return [a, at] as const; });
  return (
    <div className="relative mx-auto w-full max-w-3xl select-none pt-14" dir="ltr">
      <svg viewBox="0 0 100 14" className="absolute inset-x-0 top-0 h-14 w-full overflow-visible" preserveAspectRatio="none">
        {arcs.map(([a, b], i) => (
          <path key={i} d={`M${x(a)} 13 Q${(x(a) + x(b)) / 2} ${-2} ${x(b)} 13`} fill="none" stroke="#ff8a3d" strokeWidth="0.9" vectorEffect="non-scaling-stroke"
            style={{ strokeWidth: 3, strokeDasharray: 200, strokeDashoffset: 200, animation: `kv-stroke .7s ease ${i * 0.55}s forwards` }} />
        ))}
      </svg>
      <div className="relative h-2 rounded-full bg-ink" />
      <div className="relative -mt-3 flex">
        {[...Array(n + 1)].map((_, i) => {
          const v = min + i, isStart = v === start, isMark = v === mark, isPick = v === picked;
          return (
            <button key={v} type="button" disabled={!onTap} onClick={() => onTap?.(v)} style={{ width: `${W}%` }} className="group flex flex-col items-center">
              <span className={`h-4 w-1 rounded ${isMark ? "bg-ok" : "bg-ink"}`} />
              <span className={`mt-1 grid h-11 w-11 place-items-center rounded-full text-xl font-bold transition md:h-12 md:w-12 md:text-2xl
                ${isMark ? "bg-ok text-white" : isPick ? "bg-bad/15 text-bad" : isStart ? "bg-[#ffd23f]" : onTap ? "bg-white ring-2 ring-line group-hover:ring-ink" : ""}`}>{v}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
export function NumberLineQ({ q, done, onRight, onWrong }: P<"numberline">) {
  const [bad, setBad] = useState<number | null>(null);
  const hops = q.start !== undefined && q.jump ? [...Array(Math.abs(q.jump))].map(() => Math.sign(q.jump!)) : undefined;
  return (
    <NumberLine min={q.min} max={q.max} start={q.start} mark={done ? q.answer : undefined} hops={done ? hops : undefined} picked={bad}
      onTap={done ? undefined : (v) => { if (v === q.answer) onRight(); else { setBad(v); onWrong(); setTimeout(() => setBad(null), 600); } }} />
  );
}

/* ---------- keypad answer ---------- */
function Keypad({ value, onKey, max = 2, neg = false, dot = false }: { value: string; onKey: (v: string) => void; max?: number; neg?: boolean; dot?: boolean }) {
  return (
    <div className="mx-auto grid w-full max-w-xs grid-cols-5 gap-2" dir="ltr">
      {neg && <button type="button" onClick={() => onKey(value.startsWith("−") ? value.slice(1) : "−" + value)}
        className="col-span-5 h-11 rounded-xl border-2 border-line bg-white text-2xl font-bold transition hover:border-ink">− / +</button>}
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((d) => (
        <button key={d} type="button" disabled={value.length >= max} onClick={() => onKey(value + d)}
          className="h-14 rounded-xl border-2 border-line bg-white text-2xl font-bold transition hover:border-ink active:scale-95 disabled:opacity-40">{d}</button>
      ))}
      {dot && <button type="button" disabled={value.includes(".") || value.length >= max} onClick={() => onKey(value + ".")}
        className="col-span-2 h-11 rounded-xl border-2 border-line bg-white text-3xl font-bold leading-none disabled:opacity-40">.</button>}
      <button type="button" onClick={() => onKey(value.slice(0, -1))} className={`${dot ? "col-span-3" : "col-span-5"} h-11 rounded-xl bg-ivory text-lg`}>⌫</button>
    </div>
  );
}
export function Groups({ groups, emoji }: { groups: number[]; emoji: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4" dir="ltr">
      {groups.map((g, i) => (
        <div key={i} className="flex max-w-[16rem] flex-wrap justify-center gap-1.5 rounded-2xl bg-ivory p-3 text-4xl">
          {[...Array(g)].map((_, k) => <span key={k}>{emoji}</span>)}
        </div>
      ))}
    </div>
  );
}
export function NumberQ({ q, lang, done, onRight, onWrong }: P<"number">) {
  const [v, setV] = useState("");
  const shown = done ? String(q.answer).replace("-", "−") : v;
  const box = <span className={`inline-grid min-w-16 place-items-center rounded-xl border-2 px-3 ${done ? "border-ok bg-ok/10 text-ok" : "border-ink bg-white"}`}>{shown || " "}</span>;
  return (
    <div className="flex flex-col items-center gap-5">
      {q.emoji && (q.groups || q.n !== undefined) && <Groups groups={q.groups ?? [q.n!]} emoji={q.emoji} />}
      <p className="num text-5xl font-bold" dir="ltr">
        {q.expr ? q.expr.split("?").map((part, i, a) => <span key={i}>{part}{i < a.length - 1 && box}</span>) : box}
      </p>
      {!done && <>
        <Keypad value={v} onKey={setV} max={String(q.answer).length + 1} neg={q.answer < 0 || !!q.signed} dot={!Number.isInteger(q.answer)} />
        <CHECK disabled={!v || v === "−" || v === "." || v === "−."} onClick={() => (Number(v.replace("−", "-")) === q.answer ? onRight() : (onWrong(), setV("")))}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- compare ---------- */
export function CompareQ({ q, lang, done, onRight, onWrong }: P<"compare">) {
  const right = q.a > q.b ? ">" : q.a < q.b ? "<" : "=";
  const [bad, setBad] = useState<string | null>(null);
  const side = (n: number) => (
    <div className="flex min-h-40 min-w-0 flex-1 flex-col items-center justify-center gap-3 rounded-3xl bg-ivory p-3 sm:p-4">
      {q.emoji && <div className="flex max-w-[14rem] flex-wrap justify-center gap-1.5 text-4xl">{[...Array(n)].map((_, k) => <span key={k}>{q.emoji}</span>)}</div>}
      <Num className={`${String(n).length > 6 ? "text-2xl sm:text-4xl" : String(n).length > 4 ? "text-3xl sm:text-5xl" : "text-5xl"} font-bold`}>{n}</Num>
    </div>
  );
  const pick = (s: string) => { if (s === right) onRight(); else { setBad(s); onWrong(); setTimeout(() => setBad(null), 500); } };
  if (!q.symbols) {
    // "which group has more / fewer?": tap the side. answer side = the bigger one (prompt says more), `=` button if equal
    return (
      <div className="flex flex-col items-center gap-4">
        <div className="flex w-full gap-4" dir="ltr">
          {[q.a, q.b].map((n, i) => (
            <button key={i} type="button" disabled={done} onClick={() => pick(i === 0 ? ">" : "<")}
              className={`flex flex-1 rounded-3xl border-4 transition ${done && ((i === 0 && right === ">") || (i === 1 && right === "<")) ? "border-ok" : bad === (i === 0 ? ">" : "<") ? "border-bad" : "border-transparent hover:border-ink"}`}>{side(n)}</button>
          ))}
        </div>
        <button type="button" disabled={done} onClick={() => pick("=")} className={`rounded-full border-2 px-6 py-2 text-xl ${done && right === "=" ? "border-ok bg-ok/10" : "border-line bg-white"}`}>{L(lang, "متساويتان", "The same")} =</button>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex w-full items-center gap-4" dir="ltr">
        {side(q.a)}
        <span className={`grid h-20 w-20 shrink-0 place-items-center rounded-full border-4 text-5xl font-bold ${done ? "border-ok bg-ok/10 text-ok" : "border-dashed border-ink"}`}>{done ? right : "?"}</span>
        {side(q.b)}
      </div>
      {!done && <div className="flex gap-3" dir="ltr">
        {[">", "<", "="].map((s) => (
          <button key={s} type="button" onClick={() => pick(s)} className={`h-16 w-16 rounded-2xl border-2 text-4xl font-bold ${bad === s ? "border-bad bg-bad/10" : "border-line bg-white hover:border-ink"}`}>{s}</button>
        ))}
      </div>}
    </div>
  );
}

/* ---------- linking-cube train: a red cubes then b green cubes; ten = gap after the 10th cube ---------- */
export function CubeTrain({ a, b, ten, u = "2.25rem", step = 0 }: { a: number; b: number; ten?: boolean; u?: string; step?: number }) {
  const cube = (k: number) => (
    <span key={k} className="relative animate-[kv-pop_.4s_ease_both] rounded-[18%]"
      style={{ width: u, height: u, background: k < a ? "#ff5a5f" : "#3ccf6e", boxShadow: "inset -0.18em -0.18em 0 rgba(0,0,0,.18)", fontSize: u, animationDelay: `${step * k}s` }}>
      <span className="absolute inset-[30%] rounded-full bg-white/35" />
    </span>
  );
  const all = [...Array(a + b)].map((_, k) => k);
  const cut = ten && a + b > 10 ? 10 : a;
  return (
    <div className="flex flex-wrap items-end justify-center" dir="ltr" style={{ gap: `calc(${u} * .55)` }}>
      {[all.slice(0, cut), all.slice(cut)].filter((g) => g.length).map((g, i) => (
        <div key={i} className="flex flex-col items-center" style={{ gap: `calc(${u} * .15)` }}>
          {ten && i === 0 && cut === 10 && <span className="num font-black text-[#7c5cff]" style={{ fontSize: `calc(${u} * .7)` }}>10</span>}
          <div className="flex rounded-[.3em] p-[2px]" style={{ gap: 2, boxShadow: ten && i === 0 && cut === 10 ? "0 0 0 3px #7c5cff" : undefined }}>{g.map(cube)}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- base-ten blocks ---------- */
export function Blocks({ tens, ones }: { tens: number; ones: number }) {
  return (
    <div className="flex min-h-48 items-end justify-center gap-8" dir="ltr">
      <div className="flex items-end gap-1.5">
        {[...Array(tens)].map((_, i) => (
          <div key={i} className="flex w-7 animate-[kv-pop_.4s_ease_both] flex-col gap-px rounded bg-[#2f9bff] p-px shadow-[inset_-3px_0_0_rgba(0,0,0,.15)]">
            {[...Array(10)].map((_, k) => <span key={k} className="h-3.5 rounded-[2px] bg-[#6fbcff]" />)}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 content-end gap-1.5">
        {[...Array(ones)].map((_, i) => <span key={i} className="h-7 w-7 animate-[kv-pop_.4s_ease_both] rounded bg-[#53d769] shadow-[inset_-3px_-3px_0_rgba(0,0,0,.15)]" />)}
      </div>
    </div>
  );
}
export function BlocksQ({ q, lang, done, onRight, onWrong }: P<"blocks">) {
  const [t, setT] = useState(0), [o, setO] = useState(0);
  const tens = done ? Math.floor(q.target / 10) : t, ones = done ? q.target % 10 : o;
  const btn = "rounded-xl border-2 border-line bg-white px-4 py-2 text-lg transition hover:border-ink disabled:opacity-30";
  return (
    <div className="flex flex-col items-center gap-4">
      <Blocks tens={tens} ones={ones} />
      <div className="flex items-center gap-6 text-xl">
        <span>{L(lang, "آحاد", "ones")}: <Num className="text-3xl font-bold text-[#2c9c3f]">{ones}</Num></span>
        <span>{L(lang, "عشرات", "tens")}: <Num className="text-3xl font-bold text-[#2f9bff]">{tens}</Num></span>
      </div>
      {!done && <>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className={btn} disabled={t >= 9} onClick={() => setT(t + 1)}>+ {L(lang, "عشرة", "ten")} ▮</button>
          <button type="button" className={btn} disabled={t <= 0} onClick={() => setT(t - 1)}>− {L(lang, "عشرة", "ten")}</button>
          <button type="button" className={btn} disabled={o >= 9} onClick={() => setO(o + 1)}>+ {L(lang, "واحد", "one")} ■</button>
          <button type="button" className={btn} disabled={o <= 0} onClick={() => setO(o - 1)}>− {L(lang, "واحد", "one")}</button>
        </div>
        <CHECK onClick={() => (t * 10 + o === q.target ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- number bond (part-part-whole) ---------- */
export function BondQ({ q, lang, done, onRight, onWrong }: P<"bond">) {
  const vals = [q.whole, q.parts[0], q.parts[1]], answer = vals[q.hide];
  const [v, setV] = useState("");
  const cell = (k: number, cls: string) => (
    <div className={`grid h-24 w-24 place-items-center rounded-full border-4 text-4xl font-bold ${cls} ${k === q.hide ? (done ? "border-ok bg-ok/10 text-ok" : "border-dashed border-[#ff4f8b] bg-white") : "border-[#2f9bff] bg-[#eaf4ff]"}`}>
      <Num>{k === q.hide ? (done ? answer : v || "?") : vals[k]}</Num>
    </div>
  );
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative flex flex-col items-center" dir="ltr">
        {cell(0, "")}
        <svg viewBox="0 0 200 50" className="h-12 w-56"><path d="M100 0 L40 50 M100 0 L160 50" stroke="#121C2B" strokeWidth="4" strokeLinecap="round" /></svg>
        <div className="flex gap-16">{cell(1, "")}{cell(2, "")}</div>
      </div>
      {!done && <>
        <Keypad value={v} onKey={setV} max={2} />
        <CHECK disabled={!v} onClick={() => (Number(v) === answer ? onRight() : (onWrong(), setV("")))}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- missing numbers in a row ---------- */
export function MissingQ({ q, lang, done, onRight, onWrong }: P<"missing">) {
  const [vals, setVals] = useState<Record<number, string>>({});
  const [cur, setCur] = useState(q.hide[0]);
  const all = q.hide.every((i) => vals[i]);
  useEffect(() => { setVals({}); setCur(q.hide[0]); }, [q.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const check = () => {
    const wrong = q.hide.filter((i) => Number(vals[i]) !== q.seq[i]);
    if (!wrong.length) onRight(); else { onWrong(); const v = { ...vals }; wrong.forEach((i) => delete v[i]); setVals(v); setCur(wrong[0]); }
  };
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap justify-center" dir="ltr">
        {q.seq.map((n, i) => {
          const hidden = q.hide.includes(i);
          return (
            <button key={i} type="button" disabled={!hidden || done} onClick={() => setCur(i)}
              className={`num -ms-[2px] grid h-16 w-14 place-items-center border-2 text-3xl font-bold md:w-16
                ${hidden ? (done ? "border-ok bg-ok/10 text-ok" : cur === i ? "z-10 border-[#ff4f8b] bg-[#fff0f5]" : "border-ink bg-white") : "border-ink bg-ivory"}`}>
              {hidden ? (done ? n : vals[i] ?? "") : n}
            </button>
          );
        })}
      </div>
      {!done && <>
        <Keypad value={vals[cur] ?? ""} max={2} onKey={(x) => {
          const v = { ...vals, [cur]: x }; setVals(v);
          if (x.length >= String(q.seq[cur]).length) { const nx = q.hide.find((i) => !v[i]); if (nx !== undefined) setCur(nx); }
        }} />
        <CHECK disabled={!all} onClick={check}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- position words ---------- */
const POS: Record<string, { ar: string; en: string }> = {
  above: { ar: "فوق", en: "above" }, under: { ar: "تحت", en: "under" }, front: { ar: "أمام", en: "in front" },
  behind: { ar: "خلف", en: "behind" }, left: { ar: "يسار", en: "left" }, right: { ar: "يمين", en: "right" },
};
/** A table (or box / tree) with the thing placed relative to it. Shared with the video shot. */
export function PosScene({ scene, emoji, where, className = "" }: { scene: "tree" | "table" | "box"; emoji: string; where: string; className?: string }) {
  const top = scene === "tree" ? 22 : scene === "box" ? 36 : 50;
  const thing = { above: [100, top], under: [100, 116], front: [100, 118], behind: [100, scene === "box" ? 60 : 64], left: [30, 104], right: [170, 104] }[where] ?? [100, 100];
  const behind = where === "behind", fs = where === "under" ? 34 : where === "front" ? 58 : 44;
  return (
    <svg viewBox="0 0 200 150" className={className}>
      {behind && <text x={thing[0]} y={thing[1]} fontSize={fs} textAnchor="middle" dominantBaseline="middle" opacity=".95">{emoji}</text>}
      {scene === "table" && <g><rect x="45" y="72" width="110" height="12" rx="3" fill="#b5651d" /><rect x="52" y="84" width="9" height="50" fill="#8b4513" /><rect x="139" y="84" width="9" height="50" fill="#8b4513" /></g>}
      {scene === "box" && <g><rect x="62" y="70" width="76" height="64" rx="6" fill="#7a6cff" /><path d="M62 70 L80 58 L156 58 L138 70Z" fill="#9b8fff" /><path d="M138 70 L156 58 L156 122 L138 134Z" fill="#5a4ed6" /></g>}
      {scene === "tree" && <g><rect x="92" y="80" width="16" height="56" fill="#8b5a2b" /><circle cx="100" cy="66" r="36" fill="#43b54a" /><circle cx="76" cy="80" r="20" fill="#5cc35a" /><circle cx="124" cy="80" r="20" fill="#5cc35a" /></g>}
      <path d="M10 136 H190" stroke="#8ee07a" strokeWidth="6" strokeLinecap="round" />
      {!behind && <text x={thing[0]} y={thing[1]} fontSize={fs} textAnchor="middle" dominantBaseline="middle">{emoji}</text>}
    </svg>
  );
}
export function PositionQ({ q, lang, done, onRight, onWrong }: P<"position">) {
  const opts = (["left", "right"].includes(q.answer) ? ["right", "left"] : ["above", "under", "front", "behind"]) as (keyof typeof POS)[];
  const [bad, setBad] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-5">
      <PosScene scene={q.scene} emoji={q.emoji} where={q.answer} className="h-56 w-auto" />
      <div className="grid w-full max-w-xl grid-cols-2 gap-3 md:grid-cols-4">
        {opts.map((o) => (
          <button key={o} type="button" disabled={done} onClick={() => { if (o === q.answer) onRight(); else { setBad(o); onWrong(); setTimeout(() => setBad(null), 500); } }}
            className={`rounded-2xl border-2 px-4 py-4 text-2xl transition ${done && o === q.answer ? "border-ok bg-ok/10" : bad === o ? "border-bad bg-bad/10" : "border-line bg-white hover:border-ink"}`}>
            {o === "left" ? "⬅️ " : o === "right" ? "➡️ " : ""}{POS[o][lang]}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- tap exactly n of the pictures ---------- */
export function TapCountQ({ q, lang, done, onRight, onWrong }: P<"tapcount">) {
  const [on, setOn] = useState<Set<number>>(new Set());
  const shown = useMemo(() => (done ? new Set([...Array(q.n)].map((_, i) => i)) : on), [done, on, q.n]);
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex max-w-xl flex-wrap justify-center gap-3" dir="ltr">
        {[...Array(q.total)].map((_, i) => (
          <button key={i} type="button" disabled={done} onClick={() => { const s = new Set(on); if (s.has(i)) s.delete(i); else s.add(i); setOn(s); say(s.size, lang); }}
            className={`grid h-16 w-16 place-items-center rounded-2xl border-4 text-4xl transition active:scale-90 ${shown.has(i) ? "border-[#ff4f8b] bg-[#fff0f5]" : "border-transparent bg-ivory"}`}>{q.emoji}</button>
        ))}
      </div>
      <p className="text-xl">{L(lang, "اخترتَ", "Chosen")} <Num className="text-3xl font-bold text-[#ff4f8b]">{shown.size}</Num></p>
      {!done && <CHECK disabled={!on.size} onClick={() => (on.size === q.n ? onRight() : (onWrong(), setOn(new Set())))}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- hundred chart (لوحة الأعداد) ---------- */
export function HundredChart({ mark = [], hide = [], ok, bad, onTap, light = [] }: { mark?: number[]; hide?: number[]; ok?: number; bad?: number | null; onTap?: (n: number) => void; light?: number[] }) {
  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-10 gap-[3px] rounded-2xl bg-ink p-[3px]" dir="ltr">
      {[...Array(100)].map((_, n) => {
        const blank = hide.includes(n) && n !== ok;
        return (
          <button key={n} type="button" disabled={!onTap} onClick={() => onTap?.(n)}
            className={`num aspect-square rounded-[4px] text-[11px] font-bold transition sm:text-sm
              ${n === ok ? "bg-ok text-white" : n === bad ? "bg-bad/30" : light.includes(n) ? "bg-[#ffd23f]" : mark.includes(n) ? "bg-[#8cc8ff]" : "bg-white"} ${onTap ? "hover:bg-[#fff0f5]" : ""}`}>
            {blank ? "" : n}
          </button>
        );
      })}
    </div>
  );
}
export function HundredQ({ q, done, onRight, onWrong }: P<"hundred">) {
  const [bad, setBad] = useState<number | null>(null);
  return <HundredChart mark={q.mark} hide={q.hide} ok={done ? q.answer : undefined} bad={bad}
    onTap={done ? undefined : (n) => { if (n === q.answer) onRight(); else { setBad(n); onWrong(); setTimeout(() => setBad(null), 600); } }} />;
}

/** Renders a maths question body, or null for other types. */
/* ---------- data handling: items to sort, pictographs and data tables ---------- */
const SZ = { s: 30, m: 46, l: 66 };
/* 3-D solids drawn with a light face, the base colour and a dark face */
const shade = (c: string, k: number) => { const n = parseInt(c.slice(1), 16), f = (x: number) => Math.max(0, Math.min(255, Math.round(x * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
const SOLIDS: Record<string, (c: string) => ReactNode> = {
  cube: (c) => <><polygon points="20,32 62,32 62,90 20,90" fill={c} /><polygon points="20,32 40,12 82,12 62,32" fill={shade(c, 1.3)} /><polygon points="62,32 82,12 82,70 62,90" fill={shade(c, 0.7)} /></>,
  cuboid: (c) => <><polygon points="6,42 70,42 70,88 6,88" fill={c} /><polygon points="6,42 26,24 92,24 70,42" fill={shade(c, 1.3)} /><polygon points="70,42 92,24 92,70 70,88" fill={shade(c, 0.7)} /></>,
  sphere: (c) => <><defs><radialGradient id={`sp${c.slice(1)}`} cx=".35" cy=".3" r=".75"><stop offset="0" stopColor={shade(c, 1.6)} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={shade(c, 0.6)} /></radialGradient></defs><circle cx="50" cy="52" r="42" fill={`url(#sp${c.slice(1)})`} /></>,
  cylinder: (c) => <><path d="M18 22v58a32 10 0 0 0 64 0V22Z" fill={c} /><path d="M66 22v58a32 10 0 0 0 16 -8V22Z" fill={shade(c, 0.75)} /><ellipse cx="50" cy="22" rx="32" ry="10" fill={shade(c, 1.35)} /></>,
  cone: (c) => <><path d="M50 8L16 80a34 11 0 0 0 68 0Z" fill={c} /><path d="M50 8L84 80a34 11 0 0 1 -18 9Z" fill={shade(c, 0.72)} /></>,
  pyramid: (c) => <><polygon points="50,8 12,82 58,92" fill={c} /><polygon points="50,8 58,92 90,74" fill={shade(c, 0.7)} /></>,
};
export function ItemView({ it, scale = 1 }: { it: Item; scale?: number }) {
  const z = SZ[it.size ?? "m"] * scale, c = it.color ?? "#2f6fde";
  if (it.e) return <span className="leading-none" style={{ fontSize: z * 0.9 }}>{it.e}</span>;
  const solid = SOLIDS[it.shape ?? ""];
  if (solid) return <svg viewBox="0 0 100 100" width={z * 1.15} height={z * 1.15} style={{ filter: "drop-shadow(0 3px 0 rgba(0,0,0,.15))" }}>{solid(c)}</svg>;
  const shape = (() => {
    switch (it.shape) {
      case "circle": return <circle cx="50" cy="50" r="46" />;
      case "triangle": return <polygon points="50,6 95,92 5,92" />;
      case "rect": return <rect x="2" y="28" width="96" height="44" rx="4" />;
      case "star": return <polygon points="50,4 61,37 96,37 68,58 78,92 50,71 22,92 32,58 4,37 39,37" />;
      case "hexagon": return <polygon points="27,6 73,6 96,50 73,94 27,94 4,50" />;
      case "pentagon": return <polygon points="50,4 96,38 78,94 22,94 4,38" />;
      default: return <rect x="6" y="6" width="88" height="88" rx="6" />;
    }
  })();
  return <svg viewBox="0 0 100 100" width={z} height={z} fill={c} style={{ filter: "drop-shadow(0 3px 0 rgba(0,0,0,.15))" }}>{shape}</svg>;
}
export function ClassifyQ({ q, lang, done, onRight, onWrong }: P<"classify">) {
  const [on, setOn] = useState<Set<number>>(new Set());
  const shown = done ? new Set(q.answer) : on;
  const check = () => (on.size === q.answer.length && q.answer.every((i) => on.has(i)) ? onRight() : (onWrong(), setOn(new Set())));
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3" dir="ltr">
        {q.sample && <><div className="grid h-24 min-w-24 place-items-center rounded-2xl bg-[#fff6d6] p-2 ring-4 ring-[#ffd23f]"><ItemView it={q.sample} /></div><span className="mx-1 h-20 w-1.5 rounded bg-ink" /></>}
        {q.items.map((it, i) => (
          <button key={i} type="button" disabled={done} onClick={() => { const s = new Set(on); if (s.has(i)) s.delete(i); else s.add(i); setOn(s); }}
            className={`grid h-24 min-w-24 place-items-center rounded-2xl border-4 border-dashed p-2 transition active:scale-90 ${shown.has(i) ? "border-[#ff4f8b] bg-[#fff0f5]" : "border-transparent bg-ivory"}`}>
            <ItemView it={it} />
          </button>
        ))}
      </div>
      {!done && <CHECK disabled={!on.size} onClick={check}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}
export function Chart({ c, fill, onTap, ok, delay }: { c: DataChart; fill?: number[]; onTap?: (row: number, n: number) => void; ok?: boolean; delay?: number }) {
  const max = Math.max(...c.rows.map((r) => r.n), ...(fill ?? []), onTap ? 8 : 0);
  return (
    <div className={`mx-auto w-fit max-w-full overflow-hidden rounded-2xl border-4 bg-white ${ok ? "border-ok" : "border-[#e8c547]"}`}>
      <div className="bg-[#fff3b0] px-4 py-1.5 text-center text-lg font-bold">{c.title}</div>
      {c.rows.map((r, ri) => {
        const n = fill ? fill[ri] : r.n;
        return (
          <div key={ri} className="flex items-stretch border-t-2 border-[#f0e2a0]">
            <div className="flex w-28 shrink-0 items-center gap-1.5 border-l-2 border-[#f0e2a0] bg-[#fffbe6] px-2 py-1"><span className="text-3xl">{r.e}</span><span className="text-sm font-semibold">{r.t}</span></div>
            {c.sym ? (
              <div className="flex flex-wrap items-center gap-0.5 px-1.5 py-1" dir="rtl">
                {[...Array(max)].map((_, k) => (
                  <button key={k} type="button" disabled={!onTap} onClick={() => onTap?.(ri, k + 1 === n ? k : k + 1)}
                    className={`grid h-10 w-10 place-items-center rounded-md text-2xl ${onTap ? "border-2 border-dashed border-[#e8dca0]" : ""}`}>
                    {k < n && <span className="animate-[kv-pop_.35s_ease_both]" style={delay !== undefined ? { animationDelay: `${delay + ri * 1.2 + k * 0.15}s` } : undefined}>{c.sym}</span>}
                  </button>
                ))}
              </div>
            ) : <div className="num grid w-20 place-items-center text-2xl font-bold">{n}</div>}
          </div>
        );
      })}
      {c.sym && <div className="border-t-2 border-[#f0e2a0] bg-[#fff3b0] px-4 py-1 text-center text-sm">{c.key ?? `المفتاح: كلّ ${c.sym} يمثّل شخصاً`}</div>}
    </div>
  );
}
export function PictographQ({ q, lang, done, onRight, onWrong }: P<"pictograph">) {
  const [fill, setFill] = useState<number[]>(q.rows.map(() => 0));
  const c: DataChart = { title: q.title, sym: q.sym, rows: q.rows };
  const right = fill.every((n, i) => n === q.rows[i].n);
  return (
    <div className="flex flex-col items-center gap-4">
      <Chart c={c} fill={done ? q.rows.map((r) => r.n) : fill} ok={done} onTap={done ? undefined : (ri, n) => { const f = [...fill]; f[ri] = n; setFill(f); say(n, lang); }} />
      {!done && <CHECK disabled={fill.every((n) => !n)} onClick={() => (right ? onRight() : onWrong())}>{L(lang, "تحقّق", "Check")}</CHECK>}
    </div>
  );
}

export function mathBody(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "tenframe": return <TenFrameQ q={q} {...p} />;
    case "numberline": return <NumberLineQ q={q} {...p} />;
    case "number": return <NumberQ q={q} {...p} />;
    case "compare": return <CompareQ q={q} {...p} />;
    case "blocks": return <BlocksQ q={q} {...p} />;
    case "bond": return <BondQ q={q} {...p} />;
    case "missing": return <MissingQ q={q} {...p} />;
    case "position": return <PositionQ q={q} {...p} />;
    case "tapcount": return <TapCountQ q={q} {...p} />;
    case "hundred": return <HundredQ q={q} {...p} />;
    case "classify": return <ClassifyQ q={q} {...p} />;
    case "pictograph": return <PictographQ q={q} {...p} />;
    default: return t2Body(q, lang, done, onRight, onWrong);
  }
}
