"use client";
/* Grade 3 maths, term 1, all by hand:
 *   pvmat (≥ 1000)  a four-column place-value mat: drag thousands cubes, hundreds flats, tens rods and ones cubes onto it
 *   colcalc (≥ 1000) four-digit column addition / subtraction: carry by tapping the box, regroup by tapping a top digit
 *   angle    turn the arm of an angle with a finger to make a right, an acute or an obtuse angle; a paper corner checks it
 *   geopick  tap the figure that matches (point, segment, ray, line, parallel, perpendicular, crossing lines, angles)
 * Pictures for questions and video shots: PV4View, Col4View (the working appears column by column), GeoView, AngleView. */
import { useRef, useState, type ReactNode } from "react";
import type { Question, GeoKey } from "../schema";
import { speak } from "../speak";
import { numWord } from "./MathQ";
import { useSvgDrags } from "../Viewer";
import { Flat, Rod, Cube, SHINE } from "./MathG2T1";
import { G4T1Extras, g4t1Body } from "./MathG4T1";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const anim = (delay: number | undefined, k: number, step = 0.3) => (delay !== undefined ? { animation: `kv-pop .45s ease ${delay + k * step}s both` } : undefined);
const sayN = (n: number, lang: "ar" | "en") => speak(lang === "ar" ? numWord(n) : String(n), lang);
const ORANGE = "#f39c12", BLUE = "#3d8bff", GREEN = "#2fb35a", PINK = "#ff6b9a";
const PLACES = [["آلاف", "Thousands", ORANGE, "#fff3df"], ["مئات", "Hundreds", BLUE, "#e7f0ff"], ["عشرات", "Tens", GREEN, "#e8f8ee"], ["آحاد", "Ones", PINK, "#ffeaf0"]] as const;

/** A thousands cube: ten hundreds flats stacked, drawn in 3-D. */
export function Big({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 l12 -12 h40 l-12 12z" fill="#ffd08a" /><path d="M40 0 l12 -12 v40 l-12 12z" fill="#c9770a" />
    <rect width="40" height="40" fill={ORANGE} stroke="#a9620a" strokeWidth="1" />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><line x1={(i + 1) * 4} y1="0" x2={(i + 1) * 4} y2="40" stroke="#a9620a" strokeWidth=".5" /><line x1="0" y1={(i + 1) * 4} x2="40" y2={(i + 1) * 4} stroke="#a9620a" strokeWidth=".5" />
      <line x1={40 + (i + 1) * 1.2} y1={-(i + 1) * 1.2} x2={40 + (i + 1) * 1.2} y2={40 - (i + 1) * 1.2} stroke="#8f5208" strokeWidth=".4" /></g>)}
    <rect width="40" height="40" fill="url(#pv-shine)" />
  </g>);
}

/** n (up to 9999) as base-ten blocks with the four-column chart under them. */
export function PV4View({ n, big, delay, chart = true }: { n: number; big?: boolean; delay?: number; chart?: boolean }) {
  const d4 = [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
  const [th, h, t, o] = d4;
  const x1 = Math.max(1, th) * 30 + 14, x2 = x1 + Math.max(1, h) * 34 + 12, x3 = x2 + Math.max(1, t) * 9 + 14;
  const W = x3 + Math.max(1, Math.ceil(o / 5)) * 10 + 16;
  let k = 0;
  return (
    <div className="mx-auto flex w-fit flex-col items-center gap-2" dir="ltr">
      <svg viewBox={`-6 -12 ${W} 64`} style={{ width: big ? `${Math.min(150, W * 0.62)}cqh` : `min(${W * 1.9}px, 92vw)`, margin: "0 auto" }}>
        {SHINE}
        {Array.from({ length: th }, (_, i) => <g key={`k${i}`} style={anim(delay, k++, 0.35)}><Big x={i * 30} y={4} s={0.6} /></g>)}
        {Array.from({ length: h }, (_, i) => <g key={`h${i}`} style={anim(delay, k++)}><Flat x={x1 + i * 34} y={0} s={0.6} /></g>)}
        {Array.from({ length: t }, (_, i) => <g key={`t${i}`} style={anim(delay, k++, 0.2)}><Rod x={x2 + i * 9} y={0} s={1} /></g>)}
        {Array.from({ length: o }, (_, i) => <g key={`o${i}`} style={anim(delay, k++, 0.15)}><Cube x={x3 + Math.floor(i / 5) * 10} y={22 + (i % 5) * 7} s={1.1} /></g>)}
      </svg>
      {chart && <div dir="ltr" className="grid grid-cols-4 overflow-hidden rounded-xl border-2 border-ink/10 text-center font-bold" style={{ fontSize: big ? "4.2cqh" : "1.05rem", ...(delay !== undefined ? { animation: `kv-pop .5s ease ${delay + k * 0.2 + 0.3}s both` } : {}) }}>
        {PLACES.map(([l, , c, bg], i) => (
          <div key={l} className="px-3 py-1" style={{ background: bg }}><div style={{ color: c }}>{l}</div><div className="num text-ink" style={{ fontSize: big ? "7cqh" : "1.7rem" }}>{d4[i]}</div></div>))}
      </div>}
    </div>
  );
}

/* ------------------------------------------------------------------ four-column place-value mat */
type K = "k" | "h" | "t" | "o";
type Blk = { id: number; k: K; x: number; y: number };
const COL4: Record<K, [number, number]> = { k: [10, 170], h: [174, 330], t: [334, 484], o: [488, 630] };
const VAL: Record<K, number> = { k: 1000, h: 100, t: 10, o: 1 };
function slot(k: K, i: number): [number, number] {
  if (k === "k") return [22 + (i % 3) * 50, 62 + Math.floor(i / 3) * 56];
  if (k === "h") return [186 + (i % 3) * 48, 62 + Math.floor(i / 3) * 52];
  if (k === "t") return [350 + (i % 9) * 14, 72 + Math.floor(i / 9) * 70];
  return [504 + (i % 5) * 22, 80 + Math.floor(i / 5) * 24];
}
export function PV4MatQ({ q, lang, done, onRight, onWrong }: P<"pvmat">) {
  const [blocks, setBlocks] = useState<Blk[]>([]), [drag, setDrag] = useState<Blk | null>(null);
  const cur = useRef(drag); cur.current = drag;
  const bl = useRef(blocks); bl.current = blocks;
  const nid = useRef(1);
  const layout = (bs: Blk[]) => { const c: Record<K, number> = { k: 0, h: 0, t: 0, o: 0 }; return bs.map((b) => { const [x, y] = slot(b.k, c[b.k]++); return { ...b, x, y }; }); };
  const total = (bs: Blk[]) => bs.reduce((s, b) => s + VAL[b.k], 0);
  const grip = useSvgDrags((key, dx, dy, x, y) => {
    if (done) return;
    const d = cur.current;
    if (!d) {
      if (key.startsWith("src-")) setDrag({ id: nid.current++, k: key.slice(4) as K, x, y });
      else { const b = bl.current.find((b2) => `b${b2.id}` === key); if (b) { setBlocks(layout(bl.current.filter((b2) => b2.id !== b.id))); setDrag({ ...b, x, y }); } }
      return;
    }
    setDrag({ ...d, x: d.x + dx, y: d.y + dy });
  }, () => {
    const d = cur.current; if (!d) return; setDrag(null);
    if (!(d.y > 30 && d.y < 262 && d.x > 0 && d.x < 636)) return;
    const into = (Object.keys(COL4) as K[]).find((k) => d.x < COL4[k][1]) ?? "o";
    if (into !== d.k) { speak(L(lang, "كلُّ قطعةٍ في عمودِ منزلتِها.", "Put it in its own column."), lang); return; }
    if (bl.current.filter((b) => b.k === d.k).length >= 9) { speak(L(lang, "عشرةٌ من نوعٍ واحدٍ تساوي قطعةً من المنزلةِ الأكبر!", "Ten of these make one of the next!"), lang); return; }
    const nb = layout([...bl.current, d]); setBlocks(nb); sayN(total(nb), lang);
  });
  const mk = (k: K, c: number, base: number): Blk[] => [...Array(c)].map((_, i) => ({ id: base - i, k, x: 0, y: 0 }));
  const T = q.target, n = total(blocks);
  const show = done ? layout([...mk("k", Math.floor(T / 1000), -1), ...mk("h", Math.floor(T / 100) % 10, -100), ...mk("t", Math.floor(T / 10) % 10, -200), ...mk("o", T % 10, -300)]) : blocks;
  const draw = (b: { k: K; x: number; y: number }) => b.k === "k" ? <Big x={b.x} y={b.y} s={0.95} /> : b.k === "h" ? <Flat x={b.x} y={b.y} s={0.8} /> : b.k === "t" ? <Rod x={b.x} y={b.y - 10} s={1.2} /> : <Cube x={b.x} y={b.y} s={2.6} />;
  const off: Record<K, [number, number]> = { k: [20, 20], h: [20, 20], t: [3, 20], o: [6, 6] };
  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 640 350" className="w-full max-w-2xl select-none rounded-2xl" style={{ touchAction: "none" }}>
        {SHINE}
        <rect width="640" height="350" rx="18" fill="#f7f1e3" />
        {(Object.keys(COL4) as K[]).map((k, i) => { const [l, , c, bg] = PLACES[i]; return (
          <g key={k}><rect x={COL4[k][0]} y="10" width={COL4[k][1] - COL4[k][0] - 4} height="248" rx="12" fill={bg} stroke={c} strokeOpacity=".35" strokeWidth="2" />
            <text x={(COL4[k][0] + COL4[k][1]) / 2 - 2} y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill={c}>{l}</text>
            <text x={(COL4[k][0] + COL4[k][1]) / 2 - 2} y="250" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1d1b3a">{show.filter((b) => b.k === k).length}</text></g>); })}
        {show.map((b) => <g key={b.id} {...(done ? {} : grip(`b${b.id}`))}>{draw(b)}</g>)}
        <rect x="10" y="268" width="620" height="76" rx="14" fill="#5b3a1c" /><rect x="10" y="268" width="620" height="8" rx="4" fill="#7a4f28" />
        {!done && <>
          <g {...grip("src-k")}><rect x="30" y="276" width="130" height="64" fill="transparent" /><Big x={70} y={290} s={1} /><Big x={60} y={296} s={1} /></g>
          <g {...grip("src-h")}><rect x="190" y="276" width="130" height="64" fill="transparent" /><Flat x={226} y={282} s={0.95} /><Flat x={220} y={286} s={0.95} /></g>
          <g {...grip("src-t")}><rect x="350" y="276" width="120" height="64" fill="transparent" />{[0, 1, 2, 3, 4].map((i) => <Rod key={i} x={376 + i * 14} y={284} s={1.05} />)}</g>
          <g {...grip("src-o")}><rect x="500" y="276" width="120" height="64" fill="transparent" />{[0, 1, 2, 3, 4, 5].map((i) => <Cube key={i} x={520 + (i % 3) * 22} y={290 + Math.floor(i / 3) * 22} s={2.6} />)}</g>
        </>}
        {drag && <g opacity=".85">{draw({ k: drag.k, x: drag.x - off[drag.k][0], y: drag.y - off[drag.k][1] })}</g>}
      </svg>
      <div className="num text-4xl font-extrabold" dir="ltr">{done ? T : n}</div>
      {!done && <CHECK disabled={!blocks.length} onClick={() => (n === T ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
      {!done && <p className="text-sm text-muted">{L(lang, "اسحبْ القطعَ من الصندوقِ إلى اللوحة، واسحبْ القطعةَ خارجَها لتُعيدَها.", "Drag blocks onto the mat; drag one off to take it back.")}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ four-digit column working */
const width = (a: number, b: number, r: number) => Math.max(String(a).length, String(b).length, String(r).length);
const dg = (n: number, w: number) => String(n).padStart(w, "0").split("").map(Number);
function working(a: number, b: number, op: "+" | "-", w: number) {
  const A = dg(a, w), B = dg(b, w);
  if (op === "+") { const c = Array(w).fill(0); let carry = 0; for (let i = w - 1; i >= 0; i--) { const s = A[i] + B[i] + carry; carry = s >= 10 ? 1 : 0; if (i > 0) c[i - 1] = carry; } return { top: A, carry: c, changed: Array(w).fill(false) }; }
  const top = [...A], changed = Array(w).fill(false);
  for (let i = w - 1; i > 0; i--) if (top[i] < B[i]) { let j = i - 1; while (top[j] === 0 && j > 0) j--; for (let m = j; m < i; m++) { top[m] -= 1; changed[m] = true; top[m + 1] += 10; changed[m + 1] = true; } }
  return { top, carry: Array(w).fill(0), changed };
}
const PLACES6 = [["مئات الألوف", "100 000s", "#8e44ad", "#f4ecf7"], ["عشرات الألوف", "10 000s", "#16a085", "#e8f6f3"], ...PLACES] as const;
const heads = (w: number) => PLACES6.slice(6 - w);
export function Col4View({ a, b, op, big, delay, show = true }: { a: number; b: number; op: "+" | "-"; big?: boolean; delay?: number; show?: boolean }) {
  const r = op === "+" ? a + b : a - b, w = width(a, b, r), Wk = working(a, b, op, w);
  const cell = big ? "h-[11cqh] w-[11cqh] text-[8cqh]" : "h-11 w-11 text-3xl", small = big ? "h-[5.5cqh] text-[4cqh]" : "h-6 text-sm";
  const at = (col: number) => (delay !== undefined ? delay + (w - 1 - col) * 2.2 : undefined);
  const lead = (n: number, i: number) => i < w - String(n).length;
  const A = dg(a, w), B = dg(b, w), R = dg(r, w);
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-2 shadow-[0_4px_0_rgba(0,0,0,.08)]" dir="ltr">
      <div className="grid gap-x-1" style={{ gridTemplateColumns: `repeat(${w + 1}, auto)` }}>
        <span />{heads(w).map(([l, , c]) => <span key={l} className={`grid place-items-center rounded-t-xl px-2 font-bold text-white ${small}`} style={{ background: c }}>{l}</span>)}
        <span />{A.map((_, i) => (
          <span key={i} className={`num grid place-items-center font-bold text-[#ff4f8b] ${small}`} style={show && i + 1 < w && at(i + 1) !== undefined ? { animation: `kv-pop .4s ease ${at(i + 1)! + 1.2}s both` } : undefined}>
            {show && op === "+" && Wk.carry[i] ? "1" : show && op === "-" && Wk.changed[i] && Wk.top[i] !== A[i] ? String(Wk.top[i]) : ""}</span>))}
        <span className={cell} />{A.map((d, i) => <span key={i} className={`num relative grid place-items-center font-extrabold ${cell}`}>{lead(a, i) ? "" : d}
          {show && op === "-" && Wk.top[i] !== A[i] && <span className="absolute inset-x-1 top-1/2 h-1 -rotate-12 rounded bg-[#ff4f8b]" style={at(i + 1) !== undefined ? { animation: `kv-pop .4s ease ${at(i + 1)! + 1}s both` } : undefined} />}</span>)}
        <span className={`num grid place-items-center font-extrabold text-[#ff4f8b] ${cell}`}>{op === "-" ? "−" : "+"}</span>{B.map((d, i) => <span key={i} className={`num grid place-items-center font-extrabold ${cell}`}>{lead(b, i) ? "" : d}</span>)}
        <span className="my-1 h-1.5 rounded bg-ink" style={{ gridColumn: `span ${w + 1}` }} />
        <span className={cell} />{R.map((d, i) => (
          <span key={i} className={`num grid place-items-center rounded-lg border-2 border-dashed font-extrabold ${cell}`} style={{ borderColor: heads(w)[i][2], ...(at(i) !== undefined ? { animation: `kv-pop .45s ease ${at(i)! + 1.8}s both` } : {}) }}>{show ? (lead(r, i) ? "" : d) : "?"}</span>))}
      </div>
    </div>
  );
}
export function Col4CalcQ({ q, lang, done, onRight, onWrong }: P<"colcalc">) {
  const r = q.op === "+" ? q.a + q.b : q.a - q.b, w = width(q.a, q.b, r);
  const A = dg(q.a, w), B = dg(q.b, w), R = dg(r, w);
  const need = R.map((d, i) => (i < w - String(r).length ? null : d));
  const [ans, setAns] = useState<(number | null)[]>(Array(w).fill(null)), [focus, setFocus] = useState(w - 1);
  const [carry, setCarry] = useState<boolean[]>(Array(w).fill(false)), [top, setTop] = useState<number[]>(A), [crossed, setCrossed] = useState<boolean[]>(Array(w).fill(false));
  const key = (d: number) => { if (done) return; const a2 = [...ans]; a2[focus] = d; setAns(a2); for (let i = focus - 1; i >= 0; i--) if (need[i] !== null) { setFocus(i); break; } };
  const regroup = (i: number) => {
    if (done || q.op !== "-" || i === w - 1 || top[i] <= 0) return;
    const t2 = [...top]; t2[i] -= 1; t2[i + 1] += 10; setTop(t2); const c = [...crossed]; c[i] = true; c[i + 1] = true; setCrossed(c);
    speak(L(lang, "أعدتُ التجميع: أخذتُ واحداً من هذه المنزلة، فصار عشرةً في المنزلةِ التي بعدها.", "Regrouped: one from here is ten in the next column."), lang);
  };
  const cell = "h-12 w-12 text-3xl sm:h-14 sm:w-14";
  const final = done ? need : ans;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-fit rounded-2xl bg-white p-2 shadow-[0_4px_0_rgba(0,0,0,.08)]" dir="ltr">
        <div className="grid gap-x-1" style={{ gridTemplateColumns: `repeat(${w + 1}, auto)` }}>
          <span />{heads(w).map(([l, , c]) => <span key={l} className="grid h-8 place-items-center rounded-t-xl px-2 text-sm font-bold text-white" style={{ background: c }}>{l}</span>)}
          <span />{A.map((_, i) => q.op === "+" ? (
            <button key={i} type="button" disabled={done || i === w - 1} onClick={() => { const c = [...carry]; c[i] = !c[i]; setCarry(c); }}
              className={`num mx-auto my-1 grid h-8 w-8 place-items-center rounded-md border-2 text-lg font-bold ${i === w - 1 ? "invisible" : carry[i] ? "border-[#ff4f8b] text-[#ff4f8b]" : "border-dashed border-line text-transparent"}`}>1</button>
          ) : <span key={i} className="num grid h-8 place-items-center text-lg font-bold text-[#ff4f8b]">{crossed[i] ? top[i] : ""}</span>)}
          <span className={cell} />{A.map((d, i) => (
            <button key={i} type="button" onClick={() => regroup(i)} disabled={done || q.op !== "-"} className={`num relative grid place-items-center font-extrabold ${cell} ${q.op === "-" && i < w - 1 && !done ? "rounded-lg hover:bg-[#fff1f5]" : ""}`}>
              {i < w - String(q.a).length ? "" : d}{crossed[i] && <span className="absolute inset-x-1 top-1/2 h-1 -rotate-12 rounded bg-[#ff4f8b]" />}</button>))}
          <span className={`num grid place-items-center font-extrabold text-[#ff4f8b] ${cell}`}>{q.op === "-" ? "−" : "+"}</span>
          {B.map((d, i) => <span key={i} className={`num grid place-items-center font-extrabold ${cell}`}>{i < w - String(q.b).length ? "" : d}</span>)}
          <span className="my-1 h-1.5 rounded bg-ink" style={{ gridColumn: `span ${w + 1}` }} />
          <span className={cell} />{need.map((nd, i) => (
            <button key={i} type="button" disabled={done || nd === null} onClick={() => setFocus(i)}
              className={`num grid place-items-center rounded-lg border-2 font-extrabold ${cell} ${nd === null ? "invisible" : focus === i && !done ? "border-ink bg-[#fffbe6]" : "border-dashed"}`} style={{ borderColor: focus === i && !done ? undefined : heads(w)[i][2] }}>
              {final[i] ?? ""}</button>))}
        </div>
      </div>
      {!done && <>
        <div className="grid w-full max-w-xs grid-cols-5 gap-2" dir="ltr">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d) => <button key={d} type="button" onClick={() => key(d)} className="h-12 rounded-xl border-2 border-line bg-white text-2xl font-bold active:scale-95">{d}</button>)}
        </div>
        <p className="text-sm text-muted">{q.op === "+" ? L(lang, "ابدأ بالآحاد. إذا زاد المجموعُ على 9 المسْ مربّعَ الحمل لتحمل 1.", "Start with the ones; tap a box to carry 1.") : L(lang, "ابدأ بالآحاد. إذا كان الرقمُ العلويُّ أصغر، المسْ الرقمَ الذي على يساره لتعيدَ التجميع.", "Start with the ones; tap the digit on the left to regroup.")}</p>
        <CHECK disabled={need.some((d, i) => d !== null && ans[i] === null)} onClick={() => (need.every((d, i) => d === null || ans[i] === d) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>
      </>}
    </div>
  );
}

/* ------------------------------------------------------------------ geometry figures */
const INK = "#1d1b3a", HI = "#ff4f8b";
const Arrow = ({ x, y, a, c = INK }: { x: number; y: number; a: number; c?: string }) => <path d="M0 0 l-12 -6 v12z" fill={c} transform={`translate(${x} ${y}) rotate(${a})`} />;
const Dot = ({ x, y, t }: { x: number; y: number; t?: string }) => <g><circle cx={x} cy={y} r="6" fill={HI} stroke="#fff" strokeWidth="2" />{t && <text x={x} y={y - 12} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{t}</text>}</g>;
/** An angle of deg degrees: a fixed arm to the right and a turned arm, with its arc (a square mark when it is right). */
function AngleShape({ deg, cx = 70, cy = 100, len = 90, color = "#2563eb", mark = true }: { deg: number; cx?: number; cy?: number; len?: number; color?: string; mark?: boolean }) {
  const r = (deg * Math.PI) / 180, ex = cx + Math.cos(r) * len, ey = cy - Math.sin(r) * len, R = 26;
  const right = Math.abs(deg - 90) < 0.5;
  return (<g>
    {mark && (right ? <path d={`M${cx + 18} ${cy} v-18 h-18`} fill="none" stroke={HI} strokeWidth="3" />
      : <path d={`M${cx + R} ${cy} A${R} ${R} 0 0 0 ${cx + Math.cos(r) * R} ${cy - Math.sin(r) * R}`} fill="none" stroke={HI} strokeWidth="3" />)}
    <line x1={cx} y1={cy} x2={cx + len} y2={cy} stroke={color} strokeWidth="6" strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={color} strokeWidth="6" strokeLinecap="round" />
    <circle cx={cx} cy={cy} r="6" fill={INK} />
  </g>);
}
export function GeoView({ k, big, delay }: { k: GeoKey; big?: boolean; delay?: number }) {
  const body: Record<GeoKey, ReactNode> = {
    point: <Dot x={100} y={62} t="أ" />,
    segment: <g><line x1="30" y1="70" x2="170" y2="50" stroke={INK} strokeWidth="5" strokeLinecap="round" /><Dot x={30} y={70} t="أ" /><Dot x={170} y={50} t="ب" /></g>,
    ray: <g><line x1="30" y1="70" x2="176" y2="50" stroke={INK} strokeWidth="5" /><Arrow x={184} y={49} a={-7.8} /><Dot x={30} y={70} t="أ" /><Dot x={110} y={59} t="ب" /></g>,
    line: <g><line x1="22" y1="71" x2="178" y2="49" stroke={INK} strokeWidth="5" /><Arrow x={186} y={48} a={-7.8} /><Arrow x={14} y={72} a={172.2} /><Dot x={70} y={64} t="أ" /><Dot x={130} y={56} t="ب" /></g>,
    parallel: <g>{[38, 86].map((y) => <g key={y}><line x1="24" y1={y} x2="176" y2={y} stroke={INK} strokeWidth="5" /><Arrow x={184} y={y} a={0} /><Arrow x={16} y={y} a={180} /></g>)}</g>,
    perp: <g><line x1="20" y1="90" x2="180" y2="90" stroke={INK} strokeWidth="5" /><Arrow x={188} y={90} a={0} /><Arrow x={12} y={90} a={180} />
      <line x1="100" y1="112" x2="100" y2="18" stroke="#2563eb" strokeWidth="5" /><Arrow x={100} y={10} a={-90} c="#2563eb" /><path d="M100 72 h18 v18" fill="none" stroke={HI} strokeWidth="3" /></g>,
    cross: <g><line x1="24" y1="100" x2="176" y2="24" stroke={INK} strokeWidth="5" /><Arrow x={183} y={20} a={-26.6} /><Arrow x={17} y={104} a={153.4} />
      <line x1="24" y1="30" x2="176" y2="94" stroke="#2563eb" strokeWidth="5" /><Arrow x={183} y={97} a={22.8} c="#2563eb" /><Arrow x={17} y={27} a={202.8} c="#2563eb" /></g>,
    right: <AngleShape deg={90} cx={60} cy={104} />,
    acute: <AngleShape deg={45} cx={50} cy={104} len={110} />,
    obtuse: <AngleShape deg={130} cx={120} cy={104} len={80} />,
  };
  return <svg viewBox="0 0 200 124" style={{ width: big ? "80cqh" : "100%", maxWidth: big ? undefined : 240, ...(delay !== undefined ? { animation: `kv-pop .5s ease ${delay}s both` } : {}) }}>{body[k]}</svg>;
}
export function AngleView({ deg, big, delay }: { deg: number; big?: boolean; delay?: number }) {
  return (
    <svg viewBox="0 0 240 150" style={{ width: big ? "90cqh" : "min(20rem, 80vw)" }}>
      <g style={delay !== undefined ? { transformOrigin: "100px 120px", animation: `ga-in 1.4s ease ${delay}s both` } : undefined}><AngleShape deg={deg} cx={100} cy={120} len={110} /></g>
      <style>{`@keyframes ga-in { from { opacity: 0; transform: scale(.6) } to { opacity: 1; transform: scale(1) } }`}</style>
    </svg>
  );
}
export function GeoPickQ({ q, lang, done, onRight, onWrong }: P<"geopick">) {
  const [bad, setBad] = useState<number | null>(null);
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3">
      {q.opts.map((k, i) => (
        <button key={i} type="button" disabled={done} onClick={() => { if (i === q.answer) onRight(); else { setBad(i); onWrong(); setTimeout(() => setBad(null), 700); } }}
          className={`grid place-items-center rounded-2xl border-4 bg-white p-2 transition active:scale-95 ${done && i === q.answer ? "border-ok bg-ok/5" : bad === i ? "animate-[shake_.4s] border-[#ff4f8b]" : "border-line"}`}
          aria-label={L(lang, `الشكل ${i + 1}`, `figure ${i + 1}`)}>
          <GeoView k={k} />
        </button>))}
    </div>
  );
}

/* ------------------------------------------------------------------ make an angle by hand */
const kindOf = (deg: number) => (Math.abs(deg - 90) < 0.5 ? "right" : deg < 90 ? "acute" : "obtuse");
export function AngleQ({ q, lang, done, onRight, onWrong }: P<"angle">) {
  const CX = 200, CY = 230, LEN = 160;
  const start = q.want === "acute" ? 130 : 45;
  const [deg, setDeg] = useState(start), [paper, setPaper] = useState(false);
  const grip = useSvgDrags((_k, _dx, _dy, x, y) => {
    if (done) return;
    let d = (Math.atan2(CY - y, x - CX) * 180) / Math.PI; d = Math.max(8, Math.min(172, d));
    setDeg(Math.abs(d - 90) < 4 ? 90 : d);
  }, () => { if (!done && Math.abs(deg - 90) < 4) speak(L(lang, "طَق! صارت زاويةً قائمة.", "Click! A right angle."), lang); });
  const shown = done ? (q.want === "right" ? 90 : q.want === "acute" ? 45 : 130) : deg;
  const r = (shown * Math.PI) / 180, hx = CX + Math.cos(r) * LEN, hy = CY - Math.sin(r) * LEN;
  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 400 270" className="w-full max-w-lg select-none rounded-2xl" style={{ touchAction: "none", direction: "ltr" }}>
        <defs><pattern id="ga-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0 H0 V20" fill="none" stroke="#dbe7f5" strokeWidth="1" /></pattern></defs>
        <rect width="400" height="270" rx="16" fill="#f8fbff" /><rect width="400" height="270" rx="16" fill="url(#ga-grid)" />
        {paper && <g opacity=".9"><path d={`M${CX} ${CY} h70 v-70 h-70z`} fill="#fff7c2" stroke="#e5c84a" strokeWidth="2" /><path d={`M${CX + 70} ${CY - 70} l-14 0 l14 14z`} fill="#f1dc7a" /></g>}
        <AngleShape deg={shown} cx={CX} cy={CY} len={LEN} />
        {!done && <g {...grip("arm")}><circle cx={hx} cy={hy} r="30" fill="transparent" /><circle cx={hx} cy={hy} r="15" fill="#ffb020" stroke="#b36b00" strokeWidth="3" /></g>}
      </svg>
      {!done && <>
        <p className="text-sm text-muted">{L(lang, "اسحبِ الدائرةَ البرتقاليّةَ لتدويرِ ضلعِ الزاوية.", "Drag the orange dot to turn the arm.")}</p>
        <div className="flex gap-3">
          <button type="button" onClick={() => setPaper((v) => !v)} className="btn !px-5 !py-2">🗒️ {L(lang, paper ? "أُبعدُ زاويةَ الورقة" : "أتحقّقُ بزاويةِ الورقة", paper ? "Hide the paper corner" : "Check with a paper corner")}</button>
          <CHECK onClick={() => (kindOf(deg) === q.want ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>
        </div>
      </>}
    </div>
  );
}

/* ------------------------------------------------------------------ wiring */
export function G3T1Extras({ q }: { q: Question }) {
  return <>
    {q.geo && <div className="mt-5 flex justify-center"><GeoView k={q.geo} /></div>}
    {q.ang !== undefined && <div className="mt-5 flex justify-center"><AngleView deg={q.ang} /></div>}
    <G4T1Extras q={q} />
  </>;
}
export function g3t1Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "angle": return <AngleQ q={q} {...p} />;
    case "geopick": return <GeoPickQ q={q} {...p} />;
    default: return g4t1Body(q, lang, done, onRight, onWrong);
  }
}
export const big4 = (a: number, b: number, op: "+" | "-") => Math.max(a, b, op === "+" ? a + b : a - b) >= 1000;
