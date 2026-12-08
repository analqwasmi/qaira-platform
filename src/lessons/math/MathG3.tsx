"use client";
/* Grade 3 maths, term 2: column multiplication (a × one digit, with carries), long division with a quotient and a
 * remainder written the way the Jordanian book does (b)a with the quotient above), a square grid for area and
 * perimeter, fractions on a number line, bar graphs built from a tally table, Venn diagrams, two-way tables and a
 * month calendar. Each picture works above a question (QBase extras), most also as an answer widget, and all of them
 * inside a video shot (delay = seconds before the parts start popping in). */
import { useState, type ReactNode } from "react";
import type { Question, G3Bars, G3Grid, G3Venn, G3FLine, G3Cal, G3Tbl, G3Bag } from "../schema";
import { speak } from "../speak";
import { numWord } from "./MathQ";
import { G4Extras, g4Body } from "./MathG4";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const say = (n: number, lang: "ar" | "en") => speak(lang === "ar" ? numWord(n) : String(n), lang);
const AR = /[\u0600-\u06ff]/;
const numC = (t: string) => (AR.test(t) ? "" : "num ");
const pop = (delay: number | undefined, k: number, step = 0.4) => (delay !== undefined ? { animation: `kv-pop .45s ease ${delay + k * step}s both` } : undefined);
const COLORS = ["#ff8a3d", "#3d8bff", "#3ccf6e", "#b45cff", "#ffc53d", "#ff5c8a"];
const digits = (n: number) => String(n).split("").map(Number);

function Keypad({ onKey, onBack }: { onKey: (d: string) => void; onBack: () => void }) {
  return (
    <div className="mx-auto grid w-full max-w-xs grid-cols-5 gap-2" dir="ltr">
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((d) => (
        <button key={d} type="button" onClick={() => onKey(d)} className="h-14 rounded-xl border-2 border-line bg-white text-2xl font-bold transition hover:border-ink active:scale-95">{d}</button>
      ))}
      <button type="button" onClick={onBack} className="col-span-5 h-11 rounded-xl bg-ivory text-lg">⌫</button>
    </div>
  );
}

/* ---------- column multiplication: a × b with the carries above ---------- */
function carriesOf(a: number, b: number) {
  const A = digits(a).reverse(), out: number[] = []; let c = 0;
  A.forEach((d) => { const p = d * b + c; c = Math.floor(p / 10); out.push(c); });
  return out; // out[i] = carry into column i+1 (from the right)
}
/** a × b written in columns. reveal = how many product digits (from the right) are shown; delay animates them. */
export function VMulView({ a, b, big, delay, reveal, cells }: { a: number; b: number; big?: boolean; delay?: number; reveal?: number; cells?: ReactNode[] }) {
  const P = digits(a * b), W = Math.max(P.length, String(a).length) + 1, car = carriesOf(a, b);
  const u = big ? "9cqh" : "3.2rem", fs = big ? "7cqh" : "2.3rem";
  const col = (s: ReactNode, k: number, extra?: React.CSSProperties, cls = "") => <span key={k} className={`grid place-items-center ${cls}`} style={{ width: u, height: u, fontSize: fs, ...extra }}>{s}</span>;
  const row = (arr: (ReactNode | null)[], cls = "") => <div className={`flex ${cls}`}>{arr.map((s, k) => col(s ?? "", k))}</div>;
  const pad = (n: number, xs: (ReactNode | null)[]) => [...Array(n - xs.length).fill(null), ...xs];
  const shown = reveal ?? (delay !== undefined ? P.length : 0);
  const ad = digits(a), steps = ad.length;
  return (
    <div className="num mx-auto w-fit rounded-2xl bg-white p-[.6em] font-bold text-ink shadow-sm" dir="ltr" >
      <div className="flex">{pad(W, ad.map((_, k) => { const ci = steps - 1 - k; const c = ci > 0 && shown > 0 ? car[ci - 1] : 0;
        return c ? <span key={k} className="text-[#e5484d]" style={{ fontSize: "55%", ...pop(delay, steps - k, 1.4) }}>{c}</span> : null; })).map((s, k) => col(s, k, { height: `calc(${u} * .55)` }))}</div>
      {row(pad(W, ad))}
      {row(pad(W, ["×", ...pad(String(a).length, [b])]), "border-b-[.25em] border-ink")}
      <div className="flex">{pad(W, P.map((d, k) => {
        const fromRight = P.length - 1 - k;
        if (cells) return cells[k];
        return fromRight < shown ? <span key={k} className="text-[#ff8a3d]" style={pop(delay, fromRight + 0.6, 1.4)}>{d}</span> : <span className="block h-[80%] w-[80%] rounded-md border-2 border-dashed border-line" />;
      })).map((s, k) => col(s, k))}</div>
    </div>
  );
}
/** Type the product digit by digit from the ones (right) to the left; tap a carry box to cycle 1–9. */
export function ColMulQ({ q, lang, done, onRight, onWrong }: P<"colmul">) {
  const P = digits(q.a * q.b), [v, setV] = useState<number[]>([]), [bad, setBad] = useState(false);
  const cells = P.map((d, k) => {
    const fromRight = P.length - 1 - k, val = done ? d : v[fromRight];
    return <span key={k} className={`grid h-[85%] w-[85%] place-items-center rounded-lg border-2 ${done ? "border-ok bg-ok/10 text-ok" : fromRight === v.length ? "border-[#ff8a3d] bg-[#fff3e8]" : bad ? "border-[#e5484d]" : "border-line"}`}>{val ?? ""}</span>;
  });
  return (
    <div className="flex flex-col items-center gap-4">
      <VMulView a={q.a} b={q.b} cells={cells} reveal={done ? 9 : 0} />
      {!done && <>
        <p className="text-sm text-ink/60">{L(lang, "أبدأ بالآحاد: أكتب الرقم من اليمين إلى اليسار", "start with the ones, right to left")}</p>
        <Keypad onKey={(d) => { if (v.length < P.length) { setV([...v, Number(d)]); setBad(false); } }} onBack={() => setV(v.slice(0, -1))} />
        <CHECK disabled={v.length < P.length} onClick={() => { const n = Number([...v].reverse().join("")); if (n === q.a * q.b) { say(n, lang); onRight(); } else { setBad(true); onWrong(); setV([]); } }}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- long division: b)a with the quotient on top and the working below ---------- */
type Row = { at: number; text: string; minus?: boolean; line?: boolean };
function divSteps(a: number, b: number) {
  const D = digits(a), q: (number | null)[] = Array(D.length).fill(null), rows: Row[] = [];
  let cur = 0, started = false;
  D.forEach((d, i) => {
    cur = cur * 10 + d;
    if (!started && cur < b && i < D.length - 1) return;
    if (started) rows.push({ at: i, text: String(cur) });
    started = true;
    const qd = Math.floor(cur / b); q[i] = qd;
    rows.push({ at: i, text: String(qd * b), minus: true, line: true });
    cur -= qd * b;
  });
  rows.push({ at: D.length - 1, text: String(cur) });
  return { q, rows, r: cur };
}
export function LongDivView({ a, b, big, delay, work = true, slots }: { a: number; b: number; big?: boolean; delay?: number; work?: boolean; slots?: ReactNode[] }) {
  const D = digits(a), { q, rows } = divSteps(a, b), W = D.length;
  const u = big ? "8.5cqh" : "2.8rem", fs = big ? "6.6cqh" : "2rem";
  const cell = (s: ReactNode, k: number, extra?: React.CSSProperties) => <span key={k} className="grid place-items-center" style={{ width: u, height: u, fontSize: fs, ...extra }}>{s}</span>;
  const bw = String(b).length;
  const line = (r: Row, k: number) => {
    const t = r.text.split(""), start = r.at - t.length + 1;
    return (
      <div key={k} className="flex" style={{ ...(pop(delay, k + 1, 1.3) ?? {}) }}>
        {[...Array(bw)].map((_, j) => cell(j === bw - 1 && r.minus ? <span className="text-[#e5484d]">−</span> : "", -1 - j))}
        <span style={{ width: "4px" }} />
        {[...Array(W)].map((_, j) => cell(j >= start && j <= r.at ? t[j - start] : "", j, r.line && j >= start && j <= r.at ? { borderBottom: ".2em solid currentColor" } : undefined))}
      </div>
    );
  };
  return (
    <div className="num mx-auto w-fit rounded-2xl bg-white p-[.6em] font-bold text-ink shadow-sm" dir="ltr">
      <div className="flex">
        {[...Array(bw)].map((_, j) => cell("", -1 - j))}<span style={{ width: "4px" }} />
        {q.map((d, j) => cell(slots ? slots[j] : d === null ? "" : <span className="text-[#ff8a3d]" style={pop(delay, rows.length + 1 + j * 0.3, 1.3)}>{d}</span>, j))}
      </div>
      <div className="flex">
        {digits(b).map((d, j) => cell(d, -1 - j))}
        <span className="rounded-tl-[1.2em] border-l-[.22em] border-t-[.22em] border-ink" style={{ width: "4px" }} />
        <div className="flex border-t-[.22em] border-ink">{D.map((d, j) => cell(d, j))}</div>
      </div>
      {work && rows.map(line)}
    </div>
  );
}
/** Type the quotient and the remainder (q.rem shows the remainder box). The working appears when it is right. */
export function LongDivQ({ q, lang, done, onRight, onWrong }: P<"longdiv">) {
  const Q = Math.floor(q.a / q.b), R = q.a % q.b, showR = !!q.rem || R > 0;
  const [f, setF] = useState<"q" | "r">("q"), [qv, setQv] = useState(""), [rv, setRv] = useState("");
  const box = (val: string, on: boolean, onClick: () => void) => (
    <button type="button" onClick={onClick} className={`num min-w-20 rounded-xl border-2 px-3 py-1 text-4xl font-bold ${done ? "border-ok bg-ok/10 text-ok" : on ? "border-[#ff8a3d] bg-[#fff3e8]" : "border-line bg-white"}`}>{val || " "}</button>
  );
  return (
    <div className="flex flex-col items-center gap-4">
      <LongDivView a={q.a} b={q.b} work={done} slots={done ? undefined : divSteps(q.a, q.b).q.map(() => "")} />
      <div className="flex flex-wrap items-center justify-center gap-4 text-xl font-bold">
        <span>{L(lang, "الناتج", "quotient")}</span>{box(done ? String(Q) : qv, f === "q", () => setF("q"))}
        {showR && <><span>{L(lang, "الباقي", "remainder")}</span>{box(done ? String(R) : rv, f === "r", () => setF("r"))}</>}
      </div>
      {!done && <>
        <Keypad onKey={(d) => (f === "q" ? qv.length < 4 && setQv(qv + d) : rv.length < 2 && setRv(rv + d))} onBack={() => (f === "q" ? setQv(qv.slice(0, -1)) : setRv(rv.slice(0, -1)))} />
        <CHECK disabled={!qv || (showR && !rv)} onClick={() => {
          if (Number(qv) === Q && (!showR || Number(rv) === R)) onRight();
          else { onWrong(); if (Number(qv) !== Q) { setQv(""); setF("q"); } else { setRv(""); setF("r"); } }
        }}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ---------- a square grid: shaded cells with the outline drawn (perimeter) ---------- */
const perimOf = (set: Set<number>, R: number, C: number) => {
  let p = 0;
  set.forEach((k) => { const i = Math.floor(k / C), j = k % C;
    if (i === 0 || !set.has(k - C)) p++; if (i === R - 1 || !set.has(k + C)) p++; if (j === 0 || !set.has(k - 1)) p++; if (j === C - 1 || !set.has(k + 1)) p++; });
  return p;
};
export function GridView({ g, big, delay, onTap, on }: { g: G3Grid; big?: boolean; delay?: number; onTap?: (k: number) => void; on?: Set<number> }) {
  const set = on ?? new Set(g.cells), set2 = new Set(on ? [] : g.cells2 ?? []), { R, C } = g, u = big ? `${Math.min(8, 56 / R, 110 / C)}cqh` : `min(2.4rem, ${80 / C}vw)`;
  const order = [...set, ...set2].sort((x, y) => x - y), part = (n: number) => (set.has(n) ? 1 : set2.has(n) ? 2 : 0);
  return (
    <div className="mx-auto grid w-fit bg-[#c9d6e8] p-[1px]" dir="ltr" style={{ gridTemplateColumns: `repeat(${C}, ${u})`, gap: "1px" }}>
      {[...Array(R * C)].map((_, k) => {
        const pk = part(k), s = pk > 0, b = (n: number, edge: boolean) => (s && (edge || part(n) !== pk) ? "3px solid #1d1b3a" : undefined);
        const i = Math.floor(k / C), j = k % C;
        const st: React.CSSProperties = { height: u, background: pk === 2 ? (g.color2 ?? "#3ccf6e") : s ? (g.color ?? "#ffc53d") : "#fff", borderTop: b(k - C, i === 0), borderBottom: b(k + C, i === R - 1), borderLeft: b(k - 1, j === 0), borderRight: b(k + 1, j === C - 1),
          ...(s ? pop(delay, order.indexOf(k), 0.12) : {}) };
        return onTap ? <button key={k} type="button" aria-label={`${i + 1}, ${j + 1}`} onClick={() => onTap(k)} className="transition active:scale-90" style={st} /> : <span key={k} style={st} />;
      })}
    </div>
  );
}
const isRect = (set: Set<number>, C: number) => {
  if (!set.size) return false;
  const rs = [...set].map((k) => Math.floor(k / C)), cs = [...set].map((k) => k % C);
  const h = Math.max(...rs) - Math.min(...rs) + 1, w = Math.max(...cs) - Math.min(...cs) + 1;
  return h * w === set.size;
};
/** Tap squares to build a shape: area = squares, perimeter = unit sides around it. */
export function CellsQ({ q, lang, done, onRight, onWrong }: P<"cells">) {
  const [on, setOn] = useState<Set<number>>(new Set());
  const area = on.size, per = perimOf(on, q.R, q.C);
  const ok = (q.area === undefined || area === q.area) && (q.perim === undefined || per === q.perim) && (!q.rect || isRect(on, q.C));
  return (
    <div className="flex flex-col items-center gap-4">
      <GridView g={{ R: q.R, C: q.C, cells: [] }} on={on} onTap={done ? undefined : (k) => { const s = new Set(on); if (s.has(k)) s.delete(k); else s.add(k); setOn(s); }} />
      <div className="flex gap-3 text-lg font-bold">
        <span className="rounded-full bg-[#fff3d0] px-4 py-1">{L(lang, "المساحة", "area")}: <span className="num">{area}</span></span>
        <span className="rounded-full bg-[#e3efff] px-4 py-1">{L(lang, "المحيط", "perimeter")}: <span className="num">{per}</span></span>
      </div>
      {!done && <CHECK disabled={!area} onClick={() => (ok ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- fractions on a number line from 0 to w, each whole cut into d parts ---------- */
export function FLineView({ f, big, delay, onTap, picked, mark }: { f: G3FLine; big?: boolean; delay?: number; onTap?: (k: number) => void; picked?: number | null; mark?: number[] }) {
  const w = f.w ?? 1, N = f.d * w, marks = mark ?? f.mark ?? [];
  const width = big ? "120cqh" : "min(36rem, 86vw)", fs = big ? "4.6cqh" : "1rem";
  const frac = (k: number) => f.dec ? <span className="num font-bold" style={{ fontSize: fs }}>{String(+(k / f.d).toFixed(2))}</span> : k % f.d === 0 ? <span className="num font-bold" style={{ fontSize: `calc(${fs} * 1.25)` }}>{k / f.d}</span>
    : <span className="num inline-flex flex-col items-center font-bold leading-none" style={{ fontSize: fs }}><span>{k}</span><span className="my-[1px] h-[2px] w-[1.3em] bg-current" /><span>{f.d}</span></span>;
  return (
    <div className="mx-auto pb-[3.4em] pt-[2.6em]" dir="ltr" style={{ width, fontSize: fs }}>
      <div className="relative h-[3px] rounded bg-ink" style={delay !== undefined ? { animation: `kv-grow 1s ease ${delay}s both`, transformOrigin: "left" } : undefined}>
        {[...Array(N + 1)].map((_, k) => {
          const x = `${(k / N) * 100}%`, m = marks.includes(k), pk = picked === k, lab = m || (!(f.dec && (marks.includes(k - 1) || marks.includes(k + 1))) && ((f.labels && (!f.dec || f.d <= 10 || k % (f.d / 10) === 0)) || k % f.d === 0));
          const T = onTap ? "button" : "span";
          return (
            <T key={k} {...(onTap ? { type: "button" as const, onClick: () => onTap(k), "aria-label": `${k}/${f.d}` } : {})} className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: x, ...(delay !== undefined ? { animation: `kv-pop .4s ease ${delay + 0.8 + k * 0.12}s both` } : {}) }}>
              <span className={`block w-[3px] rounded ${k % f.d === 0 ? "h-[1.6em] bg-ink" : "h-[1.1em] bg-ink/70"}`} />
              {(m || pk) && <span className={`absolute -top-[2.2em] grid h-[1.7em] w-[1.7em] place-items-center rounded-full text-white ${pk ? "bg-[#e5484d]" : "bg-[#ff8a3d]"}`} style={m && delay !== undefined ? { animation: `kv-pop .5s ease ${delay + 1.6 + N * 0.12}s both` } : undefined}>●</span>}
              {onTap && <span className="absolute h-[2.6em] w-[2.2em] rounded-full hover:bg-[#ff8a3d]/15" />}
              <span className="absolute top-[1.9em]">{lab ? frac(k) : null}</span>
            </T>
          );
        })}
      </div>
    </div>
  );
}
export function FracLineQ({ q, done, onRight, onWrong }: P<"fracline">) {
  const [bad, setBad] = useState<number | null>(null);
  return <FLineView f={{ d: q.d, w: q.w, labels: q.labels, dec: q.dec }} mark={done ? [q.k] : []} picked={bad}
    onTap={done ? undefined : (k) => { if (k === q.k) onRight(); else { setBad(k); onWrong(); setTimeout(() => setBad(null), 700); } }} />;
}

/* ---------- bar graphs (vertical, or horizontal like the book's second kind) ---------- */
export function BarsView({ g, big, delay, heights, onSet }: { g: G3Bars; big?: boolean; delay?: number; heights?: number[]; onSet?: (row: number, n: number) => void }) {
  const step = g.step ?? 1, max = g.max ?? Math.ceil(Math.max(...g.rows.map((r) => r.n), 1) / step) * step, K = max / step;
  const u = big ? `${Math.min(7, 46 / K)}cqh` : `min(2rem, ${40 / K}vh)`, bw = big ? "11cqh" : "3.2rem", fs = big ? "3.6cqh" : ".85rem";
  const H = heights ?? g.rows.map((r) => r.n);
  if (g.horiz) {
    const hu = big ? `${Math.min(8, 90 / K)}cqh` : `min(2.4rem, ${60 / K}vw)`;
    return (
      <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-sm" style={{ fontSize: fs }}>
        {g.title && <p className="mb-2 text-center font-bold" style={{ fontSize: `calc(${fs} * 1.3)` }}>{g.title}</p>}
        <div className="flex flex-col gap-[.5em]" dir="rtl">
          {g.rows.map((r, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-[6.5em] text-left font-bold">{r.e} {r.t}</span>
              <div className="relative flex border-r-2 border-ink" dir="ltr" style={{ height: big ? "6cqh" : "1.8rem" }}>
                {[...Array(K)].map((_, k) => {
                  const fill = (k + 1) * step <= H[i];
                  const T = onSet ? "button" : "span";
                  return <T key={k} {...(onSet ? { type: "button" as const, onClick: () => onSet(i, (k + 1) * step === H[i] ? k * step : (k + 1) * step) } : {})} className="border border-[#c9d6e8]"
                    style={{ width: hu, background: fill ? COLORS[i % COLORS.length] : "#f6f8fb", ...(fill && delay !== undefined ? { animation: `kv-pop .3s ease ${delay + i * 0.8 + k * 0.15}s both` } : {}) }} />;
                })}
              </div>
            </div>
          ))}
          <div className="flex" dir="ltr" style={{ marginRight: "calc(6.5em + .5rem)", alignSelf: "flex-end" }}>
            {[...Array(K + 1)].map((_, k) => <span key={k} className="num text-center" style={{ width: k ? hu : "0", marginLeft: k ? 0 : "-.3em" }}>{k ? k * step : 0}</span>)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-sm" style={{ fontSize: fs }}>
      {g.title && <p className="mb-2 text-center font-bold" style={{ fontSize: `calc(${fs} * 1.3)` }}>{g.title}</p>}
      <div className="flex items-end gap-2" dir="ltr">
        <div className="flex flex-col-reverse items-end">{[...Array(K + 1)].map((_, k) => <span key={k} className="num leading-none" style={{ height: k ? u : "0", transform: "translateY(.5em)" }}>{k * step}</span>)}</div>
        <div className="flex items-end gap-[.6em] border-b-2 border-l-2 border-ink px-[.4em]" dir="rtl">
          {g.rows.map((r, i) => (
            <div key={i} className="flex flex-col-reverse" style={{ width: bw }}>
              {[...Array(K)].map((_, k) => {
                const fill = (k + 1) * step <= H[i];
                const T = onSet ? "button" : "span";
                return <T key={k} {...(onSet ? { type: "button" as const, "aria-label": `${r.t} ${(k + 1) * step}`, onClick: () => onSet(i, (k + 1) * step === H[i] ? k * step : (k + 1) * step) } : {})}
                  className="block border border-[#c9d6e8]" style={{ height: u, background: fill ? COLORS[i % COLORS.length] : onSet ? "#f6f8fb" : "transparent", ...(fill && delay !== undefined ? { animation: `kv-pop .3s ease ${delay + i * 0.8 + k * 0.15}s both` } : {}) }} />;
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-1 flex gap-[.6em] pl-[2.2em]" dir="rtl">
        {g.rows.map((r, i) => <span key={i} className="text-center font-bold leading-tight" style={{ width: bw }}>{r.e && <span className="block" style={{ fontSize: "150%" }}>{r.e}</span>}{r.t}</span>)}
      </div>
    </div>
  );
}
/** Draw each bar to its count by tapping the cell at that height (tap the top again to lower it). */
export function BarSetQ({ q, lang, done, onRight, onWrong }: P<"barset">) {
  const [h, setH] = useState<number[]>(() => q.rows.map(() => 0));
  const g: G3Bars = { title: q.title, rows: q.rows, step: q.step, max: q.max, horiz: q.horiz };
  return (
    <div className="flex flex-col items-center gap-4">
      <BarsView g={g} heights={done ? q.rows.map((r) => r.n) : h} onSet={done ? undefined : (i, n) => { const x = [...h]; x[i] = n; setH(x); say(n, lang); }} />
      {!done && <CHECK disabled={h.every((n) => !n)} onClick={() => (h.every((n, i) => n === q.rows[i].n) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- Venn diagram, two-way table, calendar ---------- */
export function VennView({ v, big, delay }: { v: G3Venn; big?: boolean; delay?: number }) {
  const fs = big ? "4.4cqh" : "1rem", W = big ? "110cqh" : "min(30rem, 88vw)";
  const chip = (s: string, k: number) => <span key={k} className={`${numC(s)}rounded-full bg-white/90 px-[.5em] py-[.1em] font-bold shadow-sm`} style={pop(delay, k, 0.3)}>{s}</span>;
  let n = 0;
  const box = (xs: string[]) => xs.map((s) => chip(s, n++));
  return (
    <div className="mx-auto" style={{ width: W, fontSize: fs }}>
      {v.title && <p className="mb-1 text-center font-bold" style={{ fontSize: "120%" }}>{v.title}</p>}
      <div className="flex justify-between px-[1em] font-bold" dir="rtl"><span className="text-[#d0642b]">{v.a}</span><span className="text-[#2b6fd0]">{v.b}</span></div>
      <div className="relative" dir="rtl" style={{ aspectRatio: "16 / 9" }}>
        <span className="absolute right-0 top-0 h-full w-[62%] rounded-[50%] border-[.25em] border-[#ff8a3d] bg-[#ff8a3d]/10" />
        <span className="absolute left-0 top-0 h-full w-[62%] rounded-[50%] border-[.25em] border-[#3d8bff] bg-[#3d8bff]/10" />
        <div className="absolute right-[4%] top-1/2 flex w-[30%] -translate-y-1/2 flex-wrap justify-center gap-[.3em]">{box(v.left)}</div>
        <div className="absolute left-1/2 top-1/2 flex w-[22%] -translate-x-1/2 -translate-y-1/2 flex-wrap justify-center gap-[.3em]">{box(v.both)}</div>
        <div className="absolute left-[4%] top-1/2 flex w-[30%] -translate-y-1/2 flex-wrap justify-center gap-[.3em]">{box(v.right)}</div>
      </div>
      {!!v.out?.length && <div className="mt-2 flex flex-wrap justify-center gap-[.3em]" dir="rtl">{box(v.out)}</div>}
    </div>
  );
}
export function TblView({ t, big, delay }: { t: G3Tbl; big?: boolean; delay?: number }) {
  const fs = big ? "4.4cqh" : "1rem";
  return (
    <div className="mx-auto w-fit overflow-x-auto" style={{ fontSize: fs }}>
      {t.title && <p className="mb-1 text-center font-bold" style={{ fontSize: "115%" }}>{t.title}</p>}
      <table className="border-collapse rounded-xl bg-white text-center" dir="rtl">
        <thead><tr>{t.head.map((h, k) => <th key={k} className="border-2 border-[#c9d6e8] bg-[#eaf2ff] px-[.7em] py-[.3em]">{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => (
          <tr key={i} style={pop(delay, i, 0.7)}>{r.map((c, k) => <td key={k} dir={/[\u0600-\u06ff]/.test(c) ? "rtl" : "ltr"} className={`${numC(c)}border-2 border-[#c9d6e8] px-[.7em] py-[.3em] ${k === 0 ? "bg-[#fff8e6] font-bold" : ""}`}>{c}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
export function CalView({ c, big, delay }: { c: G3Cal; big?: boolean; delay?: number }) {
  const fs = big ? "3.6cqh" : "min(.85rem, 2.6vw)", cells = [...Array(c.start).fill(0), ...Array.from({ length: c.days }, (_, k) => k + 1)];
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-2 shadow-sm" style={{ fontSize: fs }}>
      <p className="mb-1 rounded-lg bg-[#3d8bff] py-[.2em] text-center font-bold text-white" style={{ fontSize: "130%" }}>{c.title}</p>
      <div className="grid grid-cols-7 gap-[2px]" dir="ltr">
        {DAYS.map((d) => <span key={d} className="bg-[#eaf2ff] px-[.3em] py-[.2em] text-center font-bold">{d}</span>)}
        {cells.map((d, k) => {
          const m = !!d && c.mark?.includes(d);
          return <span key={k} className={`num grid place-items-center rounded py-[.35em] font-bold ${d ? "bg-[#f6f8fb]" : ""} ${m ? "!bg-[#ff8a3d] text-white" : ""}`} style={{ fontSize: "120%", ...(m && delay !== undefined ? { animation: `kv-pop .5s ease ${delay + 1 + (c.mark!.indexOf(d)) * 0.7}s both` } : {}) }}>{d || ""}</span>;
        })}
      </div>
    </div>
  );
}

/** Pictures above any question (Grade 3 extras). */
/* ---------- sort into a Venn diagram: tap an item, then tap its region ---------- */
const REGION = ["#ff8a3d", "#b45cff", "#3d8bff", "#8a94a6"];
export function VennSortQ({ q, lang, done, onRight, onWrong }: P<"vennsort">) {
  const [at, setAt] = useState<(number | null)[]>(() => q.items.map(() => null));
  const [sel, setSel] = useState<number | null>(null);
  const place = done ? q.items.map((it) => it.r) : at;
  const put = (r: number) => { if (done || sel === null) return; const x = [...at]; x[sel] = r; setAt(x); setSel(x.findIndex((v) => v === null)); speak(q.items[sel].t, lang); };
  const chip = (i: number) => (
    <button key={i} type="button" disabled={done} onClick={(e) => { e.stopPropagation(); setSel(i); }}
      className={`${numC(q.items[i].t)}rounded-full px-[.55em] py-[.15em] text-lg font-bold shadow-sm transition ${sel === i ? "bg-ink text-white ring-4 ring-[#ffc53d]" : "bg-white"}`}>{q.items[i].t}</button>
  );
  const inR = (r: number) => q.items.map((_, i) => i).filter((i) => place[i] === r).map(chip);
  const zone = "absolute top-1/2 flex -translate-y-1/2 flex-wrap justify-center gap-1";
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="mx-auto w-[min(30rem,92vw)]">
        <div className="flex justify-between px-4 font-bold" dir="rtl"><span className="text-[#d0642b]">{q.a}</span><span className="text-[#2b6fd0]">{q.b}</span></div>
        <div className="relative" dir="rtl" style={{ aspectRatio: "16 / 9" }}>
          <button type="button" aria-label={q.a} onClick={() => put(0)} className="absolute right-0 top-0 h-full w-[62%] rounded-[50%] border-[5px] border-[#ff8a3d] bg-[#ff8a3d]/10" />
          <button type="button" aria-label={q.b} onClick={() => put(2)} className="absolute left-0 top-0 h-full w-[62%] rounded-[50%] border-[5px] border-[#3d8bff] bg-[#3d8bff]/10" />
          <button type="button" aria-label="both" onClick={() => put(1)} className="absolute left-1/2 top-[18%] h-[64%] w-[22%] -translate-x-1/2 rounded-[50%] border-2 border-dashed border-[#b45cff] bg-[#b45cff]/10" />
          <div className={`${zone} pointer-events-none right-[4%] w-[30%] [&>*]:pointer-events-auto`}>{inR(0)}</div>
          <div className={`${zone} pointer-events-none left-1/2 w-[20%] -translate-x-1/2 [&>*]:pointer-events-auto`}>{inR(1)}</div>
          <div className={`${zone} pointer-events-none left-[4%] w-[30%] [&>*]:pointer-events-auto`}>{inR(2)}</div>
        </div>
        <button type="button" onClick={() => put(3)} className="mt-2 flex min-h-12 w-full flex-wrap items-center justify-center gap-1 rounded-2xl border-2 border-dashed px-2 py-1" style={{ borderColor: REGION[3] }}>
          <span className="text-sm text-[#8a94a6]">{L(lang, "خارجَ الدائرتين", "Outside")}</span>{inR(3)}
        </button>
      </div>
      {!done && <div className="flex min-h-10 flex-wrap justify-center gap-2" dir="rtl">{q.items.map((_, i) => i).filter((i) => at[i] === null).map(chip)}</div>}
      {!done && <p className="text-sm text-[#5b6578]">{L(lang, "أختارُ بطاقةً، ثمّ أضغطُ مكانَها في الشكل", "Pick a card, then tap where it goes")}</p>}
      {!done && <CHECK disabled={at.some((v) => v === null)} onClick={() => (at.every((v, i) => v === q.items[i].r) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ---------- a bag of coloured pieces (certain / possible / impossible) ---------- */
export function BagView({ b, big, delay, onTap }: { b: G3Bag; big?: boolean; delay?: number; onTap?: (i: number) => void }) {
  const fs = big ? "7cqh" : "1.9rem", W = big ? "52cqh" : "11rem";
  return (
    <div className="relative mx-auto" style={{ width: W, fontSize: fs }}>
      <div className="mx-auto h-[.9em] w-[45%] rounded-t-[40%] border-[.08em] border-b-0 border-[#a0703c] bg-[#e9c896]" />
      <div className="flex min-h-[3.2em] flex-wrap content-center items-center justify-center gap-[.15em] rounded-[45%_45%_40%_40%] border-[.08em] border-[#a0703c] bg-[#f3dcb4] px-[.6em] py-[.5em]">
        {b.items.map((e, k) => onTap
          ? <button key={k} type="button" onClick={() => onTap(k)} className="leading-none transition active:scale-90">{e}</button>
          : <span key={k} className="leading-none" style={pop(delay, k, 0.3)}>{e}</span>)}
        {!b.items.length && <span className="text-[45%] text-[#a0703c]">…</span>}
      </div>
      {b.pick && <span className="absolute -left-[.6em] -top-[.2em] rounded-full bg-white px-[.15em] shadow" style={{ fontSize: "70%" }}>🖐️{b.pick}</span>}
    </div>
  );
}
export function BagFillQ({ q, lang, done, onRight, onWrong }: P<"bagfill">) {
  const [bag, setBag] = useState<string[]>([]);
  const ok = (xs: string[]) => { const k = xs.filter((x) => x === q.pick).length; return q.rule === "certain" ? k === xs.length : q.rule === "impossible" ? k === 0 : k > 0 && k < xs.length; };
  const sample = q.rule === "certain" ? Array(q.n).fill(q.pick) : q.rule === "impossible" ? Array(q.n).fill(q.palette.find((c) => c !== q.pick) ?? q.pick) : [q.pick, ...Array(q.n - 1).fill(q.palette.find((c) => c !== q.pick) ?? q.pick)];
  return (
    <div className="flex flex-col items-center gap-4">
      <BagView b={{ items: done && !ok(bag) ? sample : bag }} onTap={done ? undefined : (i) => setBag(bag.filter((_, k) => k !== i))} />
      {!done && <div className="flex gap-2">{q.palette.map((c) => (
        <button key={c} type="button" disabled={bag.length >= q.n} onClick={() => setBag([...bag, c])} className="h-14 w-14 rounded-xl border-2 border-line bg-white text-3xl transition hover:border-ink active:scale-95 disabled:opacity-40">{c}</button>
      ))}</div>}
      {!done && <p className="num text-sm text-[#5b6578]">{bag.length} / {q.n}</p>}
      {!done && <CHECK disabled={bag.length !== q.n} onClick={() => (ok(bag) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

export function G3Extras({ q }: { q: Question }) {
  return <>
    {q.vmul && <div className="mt-5"><VMulView a={q.vmul.a} b={q.vmul.b} reveal={q.vmul.show ? 9 : 0} /></div>}
    {q.ldiv && <div className="mt-5"><LongDivView a={q.ldiv.a} b={q.ldiv.b} work={!!q.ldiv.show} slots={q.ldiv.show ? undefined : divSteps(q.ldiv.a, q.ldiv.b).q.map(() => "")} /></div>}
    {q.grid && <div className="mt-5"><GridView g={q.grid} /></div>}
    {q.bars && <div className="mt-5"><BarsView g={q.bars} /></div>}
    {q.venn && <div className="mt-5"><VennView v={q.venn} /></div>}
    {q.fline && <div className="mt-3"><FLineView f={q.fline} /></div>}
    {q.cal && <div className="mt-5"><CalView c={q.cal} /></div>}
    {q.tbl && <div className="mt-5"><TblView t={q.tbl} /></div>}
    {q.bag && <div className="mt-5"><BagView b={q.bag} /></div>}
    <G4Extras q={q} />
  </>;
}
export function g3Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "colmul": return <ColMulQ q={q} {...p} />;
    case "longdiv": return <LongDivQ q={q} {...p} />;
    case "cells": return <CellsQ q={q} {...p} />;
    case "fracline": return <FracLineQ q={q} {...p} />;
    case "barset": return <BarSetQ q={q} {...p} />;
    case "vennsort": return <VennSortQ q={q} {...p} />;
    case "bagfill": return <BagFillQ q={q} {...p} />;
    default: return g4Body(q, lang, done, onRight, onWrong);
  }
}
