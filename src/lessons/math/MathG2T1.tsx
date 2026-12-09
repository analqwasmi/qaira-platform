"use client";
/* Grade 2 maths, term 1, all by hand:
 *   pvmat   a place-value mat: drag hundreds flats, tens rods and ones cubes onto the mat to build a number (drag one off to take it away)
 *   colcalc three-digit column addition / subtraction: type each digit from the ones; tap a carry box to carry 1, or tap a digit
 *           on top to regroup (it is crossed out, one less, and the next column gets ten more)
 *   round   rounding on a hill: the number is a ball on a hill between two tens (or hundreds); roll it down to the nearer one
 *   tally   collect data: count the pictures (tap them to tick them off) and tap each row to draw its tally marks
 * Pictures for questions and video shots: PVView (base-ten blocks), Col3View (the working appears column by column),
 * RoundView (the ball rolls down), TallyView (marks drawn in fives). */
import { useRef, useState, type ReactNode } from "react";
import type { Question, G2Tally } from "../schema";
import { speak } from "../speak";
import { numWord } from "./MathQ";
import { useSvgDrags } from "../Viewer";
import { PV4View, PV4MatQ, Col4View, Col4CalcQ, G3T1Extras, g3t1Body, big4 } from "./MathG3T1";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);
const anim = (delay: number | undefined, k: number, step = 0.3) => (delay !== undefined ? { animation: `kv-pop .45s ease ${delay + k * step}s both` } : undefined);
const sayN = (n: number, lang: "ar" | "en") => speak(lang === "ar" ? numWord(n) : String(n), lang);
const BLUE = "#3d8bff", GREEN = "#2fb35a", PINK = "#ff6b9a";

/* ------------------------------------------------------------------ base-ten blocks, drawn like the wooden ones */
export function Flat({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 h50 l6 -6 v50 l-6 6z" fill="#1f5fbf" /><path d="M0 0 l6 -6 h50 l-6 6z" fill="#8cc0ff" />
    <rect width="50" height="50" fill={BLUE} stroke="#1a4fa0" strokeWidth="1" />
    {Array.from({ length: 9 }, (_, i) => <g key={i}><line x1={(i + 1) * 5} y1="0" x2={(i + 1) * 5} y2="50" stroke="#1a4fa0" strokeWidth=".6" /><line x1="0" y1={(i + 1) * 5} x2="50" y2={(i + 1) * 5} stroke="#1a4fa0" strokeWidth=".6" /></g>)}
    <rect width="50" height="50" fill="url(#pv-shine)" />
  </g>);
}
export function Rod({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M5 0 l3 -3 v50 l-3 3z" fill="#1d8a44" /><path d="M0 0 l3 -3 h5 l-3 3z" fill="#9be3b2" />
    <rect width="5" height="50" fill={GREEN} stroke="#17693a" strokeWidth=".6" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1="0" y1={(i + 1) * 5} x2="5" y2={(i + 1) * 5} stroke="#17693a" strokeWidth=".6" />)}
  </g>);
}
export function Cube({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M5 0 l3 -3 v5 l-3 3z" fill="#d1405f" /><path d="M0 0 l3 -3 h5 l-3 3z" fill="#ffc0d2" /><rect width="5" height="5" fill={PINK} stroke="#b02c4c" strokeWidth=".5" />
  </g>);
}
export const SHINE = <defs><linearGradient id="pv-shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>;

/** n as hundreds flats, tens rods and ones cubes, with the place-value chart under them. */
export function PVView({ n, big, delay, chart = true }: { n: number; big?: boolean; delay?: number; chart?: boolean }) {
  const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10;
  const W = Math.max(1, h) * 34 + 18 + Math.max(1, t) * 9 + 18 + Math.max(1, Math.ceil(o / 5)) * 10 + 20;
  let k = 0;
  return (
    <div className="mx-auto flex w-fit flex-col items-center gap-2" dir="ltr">
      <svg viewBox={`-6 -10 ${W} 62`} style={{ width: big ? `${Math.min(125, W * 0.8)}cqh` : `min(${W * 2.3}px, 90vw)`, margin: "0 auto" }}>
        {SHINE}
        {Array.from({ length: h }, (_, i) => <g key={`h${i}`} style={anim(delay, k++)}><Flat x={i * 34} y={0} s={0.6} /></g>)}
        {Array.from({ length: t }, (_, i) => <g key={`t${i}`} style={anim(delay, k++, 0.2)}><Rod x={Math.max(1, h) * 34 + 10 + i * 9} y={0} s={1} /></g>)}
        {Array.from({ length: o }, (_, i) => <g key={`o${i}`} style={anim(delay, k++, 0.15)}><Cube x={Math.max(1, h) * 34 + 18 + Math.max(1, t) * 9 + 10 + Math.floor(i / 5) * 10} y={22 + (i % 5) * 7} s={1.1} /></g>)}
      </svg>
      {chart && <div dir="ltr" className="grid grid-cols-3 overflow-hidden rounded-xl border-2 border-ink/10 text-center font-bold" style={{ fontSize: big ? "4.5cqh" : "1.1rem", ...(delay !== undefined ? { animation: `kv-pop .5s ease ${delay + k * 0.2 + 0.3}s both` } : {}) }}>
        {[["مئات", "#e7f0ff", BLUE, h], ["عشرات", "#e8f8ee", GREEN, t], ["آحاد", "#ffeaf0", PINK, o]].map(([l, bg, c, v]) => (
          <div key={l as string} className="px-4 py-1" style={{ background: bg as string }}><div style={{ color: c as string }}>{l as string}</div><div className="num text-ink" style={{ fontSize: big ? "7cqh" : "1.8rem" }}>{v as number}</div></div>))}
      </div>}
    </div>
  );
}

/* ------------------------------------------------------------------ place-value mat: build a number by hand */
type Blk = { id: number; k: "h" | "t" | "o"; x: number; y: number };
const COL = { h: [10, 190], t: [200, 330], o: [340, 470] } as const;
function slot(k: "h" | "t" | "o", i: number): [number, number] {
  if (k === "h") return [22 + (i % 3) * 56, 60 + Math.floor(i / 3) * 56];
  if (k === "t") return [212 + (i % 9) * 13, 70 + Math.floor(i / 9) * 70];
  return [356 + (i % 5) * 22, 80 + Math.floor(i / 5) * 24];
}
export function PVMatQ({ q, lang, done, onRight, onWrong }: P<"pvmat">) {
  const [blocks, setBlocks] = useState<Blk[]>([]), [drag, setDrag] = useState<Blk | null>(null);
  const cur = useRef(drag); cur.current = drag;
  const bl = useRef(blocks); bl.current = blocks;
  const nid = useRef(1);
  const count = (k: Blk["k"]) => blocks.filter((b) => b.k === k).length;
  const layout = (bs: Blk[]) => { const c = { h: 0, t: 0, o: 0 }; return bs.map((b) => { const [x, y] = slot(b.k, c[b.k]++); return { ...b, x, y }; }); };
  const total = (bs: Blk[]) => bs.reduce((s, b) => s + (b.k === "h" ? 100 : b.k === "t" ? 10 : 1), 0);
  const grip = useSvgDrags((key, dx, dy, x, y) => {
    if (done) return;
    const d = cur.current;
    if (!d) {
      if (key.startsWith("src-")) { const k = key.slice(4) as Blk["k"]; setDrag({ id: nid.current++, k, x, y }); }
      else { const b = bl.current.find((q2) => `b${q2.id}` === key); if (b) { setBlocks(layout(bl.current.filter((q2) => q2.id !== b.id))); setDrag({ ...b, x, y }); } }
      return;
    }
    setDrag({ ...d, x: d.x + dx, y: d.y + dy });
  }, () => {
    const d = cur.current; if (!d) return; setDrag(null);
    const onMat = d.y > 30 && d.y < 250 && d.x > 0 && d.x < 480;
    if (!onMat) return;
    const into = d.x < COL.h[1] ? "h" : d.x < COL.t[1] ? "t" : "o";
    if (into !== d.k) { speak(L(lang, d.k === "h" ? "المئاتُ في عمودِ المئات." : d.k === "t" ? "العشراتُ في عمودِ العشرات." : "الآحادُ في عمودِ الآحاد.", "Put it in its own column."), lang); return; }
    const lim = d.k === "o" ? 9 : 9;
    if (bl.current.filter((b) => b.k === d.k).length >= lim) { speak(L(lang, "عشرةٌ من نوعٍ واحدٍ تساوي قطعةً من المنزلةِ الأكبر!", "Ten of these make one of the next!"), lang); return; }
    const nb = layout([...bl.current, d]); setBlocks(nb); sayN(total(nb), lang);
  });
  const mk = (k: Blk["k"], c: number, base: number): Blk[] => [...Array(c)].map((_, i) => ({ id: base - i, k, x: 0, y: 0 }));
  const n = total(blocks), show = done ? layout([...mk("h", Math.floor(q.target / 100), -1), ...mk("t", Math.floor(q.target / 10) % 10, -100), ...mk("o", q.target % 10, -200)]) : blocks;
  const draw = (b: { k: Blk["k"]; x: number; y: number }) => b.k === "h" ? <Flat x={b.x} y={b.y} s={0.95} /> : b.k === "t" ? <Rod x={b.x} y={b.y - 10} s={1.2} /> : <Cube x={b.x} y={b.y} s={2.6} />;
  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 480 340" className="w-full max-w-xl select-none rounded-2xl" style={{ touchAction: "none" }}>
        {SHINE}
        <rect width="480" height="340" rx="18" fill="#f7f1e3" />
        {([["h", "مئات", BLUE, "#e7f0ff"], ["t", "عشرات", GREEN, "#e8f8ee"], ["o", "آحاد", PINK, "#ffeaf0"]] as const).map(([k, t, c, bg]) => (
          <g key={k}><rect x={COL[k][0]} y="10" width={COL[k][1] - COL[k][0] - 4} height="236" rx="12" fill={bg} stroke={c} strokeOpacity=".35" strokeWidth="2" />
            <text x={(COL[k][0] + COL[k][1]) / 2 - 2} y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill={c}>{t}</text>
            <text x={(COL[k][0] + COL[k][1]) / 2 - 2} y="236" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1d1b3a">{show.filter((b) => b.k === k).length}</text></g>))}
        {show.map((b) => <g key={b.id} {...(done ? {} : grip(`b${b.id}`))}>{draw(b)}</g>)}
        {/* the tray */}
        <rect x="10" y="258" width="460" height="74" rx="14" fill="#5b3a1c" /><rect x="10" y="258" width="460" height="8" rx="4" fill="#7a4f28" />
        {!done && <>
          <g {...grip("src-h")}><rect x="40" y="266" width="110" height="62" fill="transparent" /><Flat x={66} y={272} s={1} /><Flat x={60} y={276} s={1} /></g>
          <g {...grip("src-t")}><rect x="200" y="266" width="90" height="62" fill="transparent" />{[0, 1, 2, 3].map((i) => <Rod key={i} x={220 + i * 14} y={272} s={1.05} />)}</g>
          <g {...grip("src-o")}><rect x="340" y="266" width="110" height="62" fill="transparent" />{[0, 1, 2, 3, 4, 5].map((i) => <Cube key={i} x={360 + (i % 3) * 22} y={280 + Math.floor(i / 3) * 22} s={2.6} />)}</g>
        </>}
        {drag && <g opacity=".85">{draw({ k: drag.k, x: drag.x - (drag.k === "h" ? 24 : drag.k === "t" ? 3 : 6), y: drag.y - (drag.k === "h" ? 24 : drag.k === "t" ? 20 : 6) })}</g>}
      </svg>
      <div className="num text-4xl font-extrabold" dir="ltr">{done ? q.target : n}</div>
      {!done && <CHECK disabled={!blocks.length} onClick={() => (n === q.target ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
      {!done && <p className="text-sm text-muted">{L(lang, "اسحبْ القطعَ من الصندوقِ إلى اللوحة، واسحبْ القطعةَ خارجَها لتُعيدَها.", "Drag blocks onto the mat; drag one off to take it back.")}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ three-digit column working */
const digs = (n: number, w = 3) => String(n).padStart(w, " ").split("").map((c) => (c === " " ? null : Number(c)));
/** carries (addition) or regrouped tops (subtraction), per column h, t, o */
function working(a: number, b: number, op: "+" | "-") {
  const A = [Math.floor(a / 100), Math.floor(a / 10) % 10, a % 10], B = [Math.floor(b / 100), Math.floor(b / 10) % 10, b % 10];
  if (op === "+") { const c = [0, 0, 0]; let carry = 0; for (let i = 2; i >= 0; i--) { const s = A[i] + B[i] + carry; carry = s >= 10 ? 1 : 0; if (i > 0) c[i - 1] = carry; } return { top: A, carry: c, borrowed: [false, false, false] }; }
  const top = [...A], borrowed = [false, false, false];
  for (let i = 2; i > 0; i--) if (top[i] < B[i]) { let j = i - 1; while (top[j] === 0 && j > 0) j--; for (let m = j; m < i; m++) { top[m] -= 1; borrowed[m] = true; top[m + 1] += 10; borrowed[m + 1] = true; } }
  return { top, carry: [0, 0, 0], borrowed };
}
export function Col3View({ a, b, op, big, delay, show = true }: { a: number; b: number; op: "+" | "-"; big?: boolean; delay?: number; show?: boolean }) {
  const r = op === "+" ? a + b : a - b, w = Math.max(3, String(r).length), W = working(a, b, op);
  const cell = big ? "h-[12cqh] w-[12cqh] text-[9cqh]" : "h-12 w-12 text-3xl", small = big ? "h-[6cqh] text-[4.5cqh]" : "h-6 text-base";
  const at = (col: number) => (delay !== undefined ? delay + (2 - col) * 2.2 : undefined); // ones first
  const rd = digs(r, w).slice(-3), ad = digs(a), bd = digs(b);
  const hd = ["مئات", "عشرات", "آحاد"], hc = [BLUE, GREEN, PINK];
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-2 shadow-[0_4px_0_rgba(0,0,0,.08)]" dir="ltr">
      <div className="grid grid-cols-[auto_auto_auto_auto] gap-x-1">
        <span />{hd.map((h, i) => <span key={h} className={`grid place-items-center rounded-t-xl px-2 font-bold text-white ${small}`} style={{ background: hc[i] }}>{h}</span>)}
        <span />{[0, 1, 2].map((i) => (
          <span key={i} className={`num grid place-items-center font-bold text-[#ff4f8b] ${small}`} style={show && at(i + 1) !== undefined ? { animation: `kv-pop .4s ease ${at(i + 1)! + 1.2}s both` } : undefined}>
            {show && op === "+" && W.carry[i] ? "1" : show && op === "-" && W.borrowed[i] && W.top[i] !== ad[i] ? String(W.top[i]) : ""}</span>))}
        <span className={`${cell}`} />{ad.map((d, i) => <span key={i} className={`num relative grid place-items-center font-extrabold ${cell}`}>{d ?? ""}
          {show && op === "-" && W.top[i] !== ad[i] && <span className="absolute inset-x-1 top-1/2 h-1 -rotate-12 rounded bg-[#ff4f8b]" style={at(i + 1) !== undefined ? { animation: `kv-pop .4s ease ${at(i + 1)! + 1}s both` } : undefined} />}</span>)}
        <span className={`num grid place-items-center font-extrabold text-[#ff4f8b] ${cell}`}>{op === "-" ? "−" : "+"}</span>{bd.map((d, i) => <span key={i} className={`num grid place-items-center font-extrabold ${cell}`}>{d ?? ""}</span>)}
        <span className="col-span-4 my-1 h-1.5 rounded bg-ink" />
        <span className={cell} />{rd.map((d, i) => (
          <span key={i} className={`num grid place-items-center rounded-lg border-2 border-dashed font-extrabold ${cell}`} style={{ borderColor: hc[i], ...(at(i) !== undefined ? { animation: `kv-pop .45s ease ${at(i)! + 1.8}s both` } : {}) }}>{show ? (d ?? "") : "?"}</span>))}
      </div>
      {String(r).length > 3 && <div className="num text-center text-2xl font-bold">{r}</div>}
    </div>
  );
}
export function ColCalcQ({ q, lang, done, onRight, onWrong }: P<"colcalc">) {
  const r = q.op === "+" ? q.a + q.b : q.a - q.b;
  const ad = [Math.floor(q.a / 100), Math.floor(q.a / 10) % 10, q.a % 10], bd = digs(q.b);
  const [ans, setAns] = useState<(number | null)[]>([null, null, null]), [focus, setFocus] = useState(2);
  const [carry, setCarry] = useState([false, false, false]), [top, setTop] = useState<number[]>(ad), [crossed, setCrossed] = useState([false, false, false]);
  const need = digs(r).map((d, i) => (d === null && i < 2 && r < 10 ** (2 - i) ? null : d));
  const key = (d: number) => { if (done) return; const a2 = [...ans]; a2[focus] = d; setAns(a2); const nx = [2, 1, 0].find((i) => i < focus && need[i] !== null); if (nx !== undefined) setFocus(nx); };
  const regroup = (i: number) => {
    if (done || q.op !== "-" || i === 2 || top[i] <= 0) return;
    const t2 = [...top]; t2[i] -= 1; t2[i + 1] += 10; setTop(t2); const c = [...crossed]; c[i] = true; c[i + 1] = true; setCrossed(c);
    speak(L(lang, "أعدتُ التجميع: أخذتُ واحداً من هذه المنزلة، فصار عشرةً في المنزلةِ التي بعدها.", "Regrouped: one from here is ten in the next column."), lang);
  };
  const cell = "h-14 w-14 text-3xl";
  const hc = [BLUE, GREEN, PINK];
  const final = done ? digs(r) : ans;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-fit rounded-2xl bg-white p-2 shadow-[0_4px_0_rgba(0,0,0,.08)]" dir="ltr">
        <div className="grid grid-cols-[auto_auto_auto_auto] gap-x-1">
          <span />{["مئات", "عشرات", "آحاد"].map((h, i) => <span key={h} className="grid h-8 place-items-center rounded-t-xl px-2 text-sm font-bold text-white" style={{ background: hc[i] }}>{h}</span>)}
          <span />{[0, 1, 2].map((i) => q.op === "+" ? (
            <button key={i} type="button" disabled={done || i === 2} onClick={() => { const c = [...carry]; c[i] = !c[i]; setCarry(c); }}
              className={`num mx-auto my-1 grid h-8 w-8 place-items-center rounded-md border-2 text-lg font-bold ${i === 2 ? "invisible" : carry[i] ? "border-[#ff4f8b] text-[#ff4f8b]" : "border-dashed border-line text-transparent"}`}>1</button>
          ) : <span key={i} className="num grid h-8 place-items-center text-lg font-bold text-[#ff4f8b]">{crossed[i] ? top[i] : ""}</span>)}
          <span className={cell} />{ad.map((d, i) => (
            <button key={i} type="button" onClick={() => regroup(i)} disabled={done || q.op !== "-"} className={`num relative grid place-items-center font-extrabold ${cell} ${q.op === "-" && i < 2 && !done ? "rounded-lg hover:bg-[#fff1f5]" : ""}`}>
              {d || i === 2 || q.a >= 10 ** (2 - i) ? d : ""}{crossed[i] && <span className="absolute inset-x-1 top-1/2 h-1 -rotate-12 rounded bg-[#ff4f8b]" />}</button>))}
          <span className={`num grid place-items-center font-extrabold text-[#ff4f8b] ${cell}`}>{q.op === "-" ? "−" : "+"}</span>
          {bd.map((d, i) => <span key={i} className={`num grid place-items-center font-extrabold ${cell}`}>{d ?? ""}</span>)}
          <span className="col-span-4 my-1 h-1.5 rounded bg-ink" />
          <span className={cell} />{[0, 1, 2].map((i) => (
            <button key={i} type="button" disabled={done || need[i] === null} onClick={() => setFocus(i)}
              className={`num grid place-items-center rounded-lg border-2 font-extrabold ${cell} ${need[i] === null ? "invisible" : focus === i && !done ? "border-ink bg-[#fffbe6]" : "border-dashed"}`} style={{ borderColor: focus === i && !done ? undefined : hc[i] }}>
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

/* ------------------------------------------------------------------ rounding hill */
export function RoundView({ n, to, big, delay, ball }: { n: number; to: 10 | 100 | 1000 | 10000; big?: boolean; delay?: number; ball?: number }) {
  const lo = Math.floor(n / to) * to, hi = lo + to, step = to / 10;
  const X = (v: number) => 30 + ((v - lo) / to) * 340, Y = (v: number) => 150 - Math.sin(((v - lo) / to) * Math.PI) * 90;
  const end = n - lo >= to / 2 ? hi : lo, bx = ball ?? n;
  return (
    <svg viewBox="0 0 400 210" style={{ width: big ? "110cqh" : "min(30rem, 92vw)", direction: "ltr" }}>
      <defs><linearGradient id="rh-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd36b" /><stop offset="1" stopColor="#3f8a33" /></linearGradient></defs>
      <path d={`M30 150 ${Array.from({ length: 41 }, (_, i) => `L${X(lo + (i / 40) * to)} ${Y(lo + (i / 40) * to)}`).join(" ")} L370 150 Z`} fill="url(#rh-g)" />
      <line x1="20" y1="150" x2="380" y2="150" stroke="#1d1b3a" strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => { const v = lo + i * step, main = i === 0 || i === 10; return (
        <g key={i}><line x1={X(v)} y1="144" x2={X(v)} y2="158" stroke="#1d1b3a" strokeWidth={main ? 3 : 1.5} />
          {(main || String(hi).length < 5 || i === 5) && <text x={X(v)} y={main ? 186 : 174} textAnchor="middle" fontSize={main ? (String(hi).length > 5 ? 15 : String(hi).length > 4 ? 17 : 20) : 11} fontWeight={main ? 900 : 600} fill={main ? "#ff4f8b" : "#475569"}>{v}</text>}</g>); })}
      <g style={delay !== undefined ? { animation: `rh-roll 1.6s ease-in ${delay + 1.5}s both`, ["--dx" as string]: `${X(end) - X(n)}px`, ["--dy" as string]: `${150 - Y(n) - 14 + 14}px` } : undefined}>
        <circle cx={X(bx)} cy={Y(bx) - 14} r="13" fill="#ffb020" stroke="#b36b00" strokeWidth="2" /><text x={X(bx)} y={Y(bx) - 30 - 4} textAnchor="middle" fontSize="16" fontWeight="900" fill="#1d1b3a">{n}</text>
      </g>
      <style>{`@keyframes rh-roll { from { transform: translate(0,0) } to { transform: translate(var(--dx), var(--dy)) } }`}</style>
    </svg>
  );
}
export function RoundQ({ q, lang, done, onRight, onWrong }: P<"round">) {
  const lo = Math.floor(q.n / q.to) * q.to, hi = lo + q.to, ans = q.n - lo >= q.to / 2 ? hi : lo;
  const X = (v: number) => 30 + ((v - lo) / q.to) * 340, Y = (v: number) => 150 - Math.sin(((v - lo) / q.to) * Math.PI) * 90;
  const [v, setV] = useState(q.n), [rolled, setRolled] = useState<number | null>(null);
  const cur = useRef(v); cur.current = v;
  const grip = useSvgDrags((_k, dx) => { if (!done && rolled === null) setV((x) => Math.max(lo, Math.min(hi, x + (dx / 340) * q.to))); }, () => {
    if (done || rolled !== null) return;
    const x = cur.current;
    if (Math.abs(x - q.n) < q.to * 0.08) { setV(q.n); return; }
    const to = x > q.n ? hi : lo;
    setV(to); setRolled(to);
    if (to === ans) { sayN(to, lang); setTimeout(onRight, 500); } else { onWrong(); setTimeout(() => { setV(q.n); setRolled(null); }, 900); }
  });
  const bx = done ? ans : v;
  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 400 210" className="w-full max-w-lg select-none" style={{ touchAction: "none", direction: "ltr" }}>
        <defs><linearGradient id="rq-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd36b" /><stop offset="1" stopColor="#3f8a33" /></linearGradient></defs>
        <rect width="400" height="210" rx="16" fill="#e9f7ff" />
        <path d={`M30 150 ${Array.from({ length: 41 }, (_, i) => `L${X(lo + (i / 40) * q.to)} ${Y(lo + (i / 40) * q.to)}`).join(" ")} L370 150 Z`} fill="url(#rq-g)" />
        <line x1="20" y1="150" x2="380" y2="150" stroke="#1d1b3a" strokeWidth="3" />
        {Array.from({ length: 11 }, (_, i) => { const t = lo + (i * q.to) / 10, main = i === 0 || i === 10; return (
          <g key={i}><line x1={X(t)} y1="144" x2={X(t)} y2="158" stroke="#1d1b3a" strokeWidth={main ? 3 : 1.5} />
            {(main || String(hi).length < 5 || i === 5) && <text x={X(t)} y={main ? 186 : 174} textAnchor="middle" fontSize={main ? (String(hi).length > 5 ? 15 : String(hi).length > 4 ? 17 : 20) : 11} fontWeight={main ? 900 : 600} fill={main ? "#ff4f8b" : "#475569"}>{t}</text>}</g>); })}
        <g {...(done ? {} : grip("ball"))} style={{ transition: rolled !== null ? "transform .7s ease-in" : undefined }}>
          <circle cx={X(bx)} cy={Y(bx) - 14} r="22" fill="transparent" />
          <circle cx={X(bx)} cy={Y(bx) - 14} r="13" fill="#ffb020" stroke="#b36b00" strokeWidth="2" />
          <text x={X(bx)} y={Y(bx) - 34} textAnchor="middle" fontSize="16" fontWeight="900" fill="#1d1b3a">{q.n}</text>
        </g>
      </svg>
      {!done && <p className="text-sm text-muted">{L(lang, "دحرج الكرةَ بإصبعك نحو العددِ الأقرب.", "Roll the ball to the nearer number.")}</p>}
      {done && <div className="num text-3xl font-extrabold" dir="ltr">{q.n} ← {ans}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ tally marks */
function Marks({ n, big, delay }: { n: number; big?: boolean; delay?: number }) {
  const h = big ? 30 : 26;
  return (
    <svg viewBox={`0 0 ${Math.ceil(Math.max(n, 1) / 5) * 34 + 4} 32`} style={{ height: big ? "6cqh" : h }}>
      {Array.from({ length: n }, (_, i) => { const g = Math.floor(i / 5), k = i % 5, x = g * 34 + 4 + k * 6;
        return k < 4 ? <line key={i} x1={x} y1="3" x2={x} y2="29" stroke="#1d1b3a" strokeWidth="2.6" strokeLinecap="round" style={anim(delay, i, 0.25)} />
          : <line key={i} x1={g * 34} y1="25" x2={g * 34 + 26} y2="7" stroke="#ff4f8b" strokeWidth="2.6" strokeLinecap="round" style={anim(delay, i, 0.25)} />; })}
    </svg>
  );
}
export function TallyView({ t, big, delay, counts = true }: { t: G2Tally; big?: boolean; delay?: number; counts?: boolean }) {
  let k = 0;
  return (
    <div className="mx-auto w-fit overflow-hidden rounded-2xl border-2 border-ink/10 bg-white" style={{ fontSize: big ? "4.2cqh" : "1rem" }}>
      {t.title && <div className="bg-[#1d1b3a] px-4 py-1 text-center font-bold text-white">{t.title}</div>}
      <div className="grid grid-cols-[auto_1fr_auto]">
        <div className="bg-[#f3f4f8] px-3 py-1 font-bold">{t.head?.[0] ?? "النوع"}</div><div className="bg-[#f3f4f8] px-3 py-1 font-bold">{t.head?.[1] ?? "الإشارات"}</div><div className="bg-[#f3f4f8] px-3 py-1 font-bold">{t.head?.[2] ?? "العدد"}</div>
        {t.rows.map((r) => { const d = delay !== undefined ? delay + k * 0.25 : undefined; k += r.n; return (
          <div key={r.t} className="contents"><div className="border-t px-3 py-1">{r.e} {r.t}</div><div className="border-t px-3 py-1" dir="ltr"><Marks n={r.n} big={big} delay={d} /></div>
            <div className="num border-t px-3 py-1 text-center font-bold">{counts ? r.n : ""}</div></div>); })}
      </div>
    </div>
  );
}
export function TallyQ({ q, lang, done, onRight, onWrong }: P<"tally">) {
  const pile = useRef<{ e: string; x: number; y: number; r: number }[]>([]);
  if (!pile.current.length) {
    let seed = q.rows.reduce((s, r) => s + r.n * 7 + r.t.length, 3); const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const all = q.rows.flatMap((r) => Array.from({ length: r.n }, () => r.e)).sort(() => rnd() - 0.5);
    const cols = Math.ceil(Math.sqrt(all.length * 2.2));
    pile.current = all.map((e, i) => ({ e, x: (i % cols) + rnd() * 0.5, y: Math.floor(i / cols) + rnd() * 0.4, r: (rnd() - 0.5) * 30 }));
  }
  const [ticked, setTicked] = useState<boolean[]>(() => pile.current.map(() => false)), [m, setM] = useState<number[]>(() => q.rows.map(() => 0));
  const cols = Math.max(...pile.current.map((p) => p.x)) + 1.5, rows = Math.max(...pile.current.map((p) => p.y)) + 1.4;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-full max-w-md rounded-2xl bg-[#fff7e6]" style={{ aspectRatio: `${cols} / ${rows}` }}>
        {pile.current.map((p, i) => (
          <button key={i} type="button" disabled={done} onClick={() => { const t = [...ticked]; t[i] = !t[i]; setTicked(t); }}
            className="absolute text-3xl transition" style={{ left: `${(p.x / cols) * 100}%`, top: `${(p.y / rows) * 100}%`, transform: `rotate(${p.r}deg)`, opacity: ticked[i] || done ? 0.3 : 1 }}>{p.e}{ticked[i] && <span className="absolute -right-1 -top-1 text-base">✔️</span>}</button>))}
      </div>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-ink/10 bg-white">
        {q.rows.map((r, i) => { const n = done ? r.n : m[i]; return (
          <div key={r.t} className="flex items-center gap-2 border-t px-3 py-2 first:border-t-0">
            <span className="w-28 shrink-0 font-bold">{r.e} {r.t}</span>
            <button type="button" disabled={done} onClick={() => { const x = [...m]; x[i] += 1; setM(x); }} className="flex min-h-10 flex-1 items-center rounded-xl border-2 border-dashed border-line px-2 text-start" dir="ltr"><Marks n={n} /></button>
            {!done && <button type="button" disabled={!m[i]} onClick={() => { const x = [...m]; x[i] -= 1; setM(x); }} className="h-9 w-9 rounded-lg bg-ivory text-lg disabled:opacity-30">↩</button>}
            <span className="num w-8 text-center text-xl font-bold">{n}</span>
          </div>); })}
      </div>
      {!done && <p className="text-sm text-muted">{L(lang, "المسْ الصورةَ لتعلّمَ عليها، ثمّ المسْ سطرَها لترسمَ إشارة.", "Tap a picture to tick it, then tap its row to draw a mark.")}</p>}
      {!done && <CHECK disabled={m.every((x) => !x)} onClick={() => (m.every((x, i) => x === q.rows[i].n) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/* ------------------------------------------------------------------ a number line in tens or hundreds: drag the flag to the number */
export function PLineView({ min, max, step, minor, at, big, delay, onDrag, grip }: { min: number; max: number; step: number; minor?: number; at?: number; big?: boolean; delay?: number;
  onDrag?: boolean; grip?: Record<string, unknown> }) {
  const X = (v: number) => 30 + ((v - min) / (max - min)) * 540, mn = minor ?? step;
  const ticks = Array.from({ length: Math.round((max - min) / mn) + 1 }, (_, i) => min + i * mn);
  const long = String(max).length, fs = long >= 6 ? 13.5 : long >= 5 ? 15.5 : 17, fw = Math.max(50, String(at ?? "").length * 10 + 12);   // big numbers: smaller labels, room at the ends
  return (
    <svg viewBox={long >= 5 ? "-26 0 652 130" : "0 0 600 130"} style={{ width: big ? "120cqh" : "100%", direction: "ltr", touchAction: "none" }} className={big ? "" : "max-w-2xl select-none"}>
      <line x1="16" y1="80" x2="584" y2="80" stroke="#1d1b3a" strokeWidth="4" strokeLinecap="round" />
      <path d="M584 80 l-10 -6 v12z M16 80 l10 -6 v12z" fill="#1d1b3a" />
      {ticks.map((v) => { const main = (v - min) % step === 0; return (
        <g key={v}><line x1={X(v)} y1={main ? 68 : 73} x2={X(v)} y2={main ? 92 : 87} stroke="#1d1b3a" strokeWidth={main ? 3 : 1.6} />
          {main && <text x={X(v)} y="114" textAnchor="middle" fontSize={fs} fontWeight="800" fill="#1d1b3a">{v}</text>}</g>); })}
      {at !== undefined && <g {...(grip ?? {})} style={delay !== undefined ? { animation: `kv-pop .5s ease ${delay}s both` } : undefined}>
        <rect x={X(at) - 26} y="0" width="52" height="84" fill="transparent" />
        <line x1={X(at)} y1="24" x2={X(at)} y2="80" stroke="#ff4f8b" strokeWidth="3" />
        <rect x={X(at) - (onDrag ? 25 : fw / 2)} y="4" width={onDrag ? 50 : fw} height="24" rx="8" fill="#ff4f8b" /><text x={X(at)} y="21" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff">{onDrag ? "؟" : at}</text>
        <circle cx={X(at)} cy="80" r="7" fill="#ff4f8b" stroke="#fff" strokeWidth="2" /></g>}
    </svg>
  );
}
export function PLineQ({ q, lang, done, onRight, onWrong }: P<"pline">) {
  const mn = q.minor ?? q.step, [v, setV] = useState(q.min + Math.round((q.max - q.min) / 2 / mn) * mn), raw = useRef(v);
  const grip = useSvgDrags((_k, dx) => { if (done) return; raw.current = Math.max(q.min, Math.min(q.max, raw.current + (dx / 540) * (q.max - q.min))); setV(Math.round((raw.current - q.min) / mn) * mn + q.min); }, () => { raw.current = v; });
  return (
    <div className="flex flex-col items-center gap-4">
      <PLineView min={q.min} max={q.max} step={q.step} minor={q.minor} at={done ? q.answer : v} onDrag={!done} grip={done ? undefined : grip("flag")} />
      {!done && <p className="text-sm text-muted">{L(lang, "اسحب العلمَ إلى مكانِ العدد.", "Drag the flag to the number.")}</p>}
      {!done && <CHECK onClick={() => (Math.abs(v - q.answer) <= (q.tol ?? 0) ? onRight() : onWrong())}>{L(lang, "انتهيت", "Done")}</CHECK>}
    </div>
  );
}

/** Pictures above any question (Grade 2 term 1 extras). */
export function G2T1Extras({ q }: { q: Question }) {
  return <>
    {q.pv !== undefined && <div className="mt-5">{q.pv >= 1000 ? <PV4View n={q.pv} chart={!q.pvHide} /> : <PVView n={q.pv} chart={!q.pvHide} />}</div>}
    {q.col3 && <div className="mt-5">{big4(q.col3.a, q.col3.b, q.col3.op) ? <Col4View {...q.col3} show={false} /> : <Col3View {...q.col3} show={false} />}</div>}
    {q.pl && <div className="mt-5"><PLineView {...q.pl} /></div>}
    {q.tally && <div className="mt-5"><TallyView t={q.tally} counts={!q.tally.hideCounts} /></div>}
    <G3T1Extras q={q} />
  </>;
}
export function g2t1Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "pvmat": return q.target >= 1000 ? <PV4MatQ q={q} {...p} /> : <PVMatQ q={q} {...p} />;
    case "colcalc": return big4(q.a, q.b, q.op) ? <Col4CalcQ q={q} {...p} /> : <ColCalcQ q={q} {...p} />;
    case "round": return <RoundQ q={q} {...p} />;
    case "tally": return <TallyQ q={q} {...p} />;
    case "pline": return <PLineQ q={q} {...p} />;
    default: return g3t1Body(q, lang, done, onRight, onWrong);
  }
}
