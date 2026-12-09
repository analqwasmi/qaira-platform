"use client";
/* Grade 4 maths, term 1, all by hand:
 *   pv6        carry digit tiles into a six-column place-value chart (two periods: thousands and ones)
 *   protractor turn the arm of an angle on a protractor with a finger until it shows `deg` degrees
 *   mirror     tap squares on the other side of the mirror line to reflect the shape (symmetry and reflection)
 * Column addition and subtraction up to six digits reuse colcalc (MathG3T1.tsx), long division reuses longdiv (MathG3.tsx). */
import { useMemo, useRef, useState, type ReactNode } from "react";
import type { Question } from "../schema";
import { speak } from "../speak";
import { numWord } from "./MathQ";
import { useSvgDrags } from "../Viewer";

type Q<T extends Question["type"]> = Extract<Question, { type: T }>;
type P<T extends Question["type"]> = { q: Q<T>; lang: "ar" | "en"; done: boolean; onRight: () => void; onWrong: () => void };
type P2 = [number, number];
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const CHECK = ({ onClick, children, disabled }: { onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" onClick={onClick} disabled={disabled} className="btn btn-ink !px-8 !py-3 text-lg disabled:opacity-40">{children}</button>
);

/* ------------------------------------------------------------------ pv6: digits into the place-value chart */
export const PV6 = [["مئات الألوف", "100 000s", "#8e44ad"], ["عشرات الألوف", "10 000s", "#16a085"], ["آحاد الألوف", "1000s", "#f39c12"],
  ["مئات", "Hundreds", "#3d8bff"], ["عشرات", "Tens", "#2fb35a"], ["آحاد", "Ones", "#ff6b9a"]] as const;
const COLX = (i: number) => 70 + i * 100;
export function Pv6Q({ q, lang, done, onRight, onWrong }: P<"pv6">) {
  const ds = String(q.n).padStart(6, "x").split(""), first = ds.findIndex((d) => d !== "x");
  const tiles = useMemo(() => {
    const t = ds.map((d, i) => ({ id: `t${i}`, d, col: i })).filter((t) => t.d !== "x");
    for (let i = t.length - 1; i > 0; i--) { const j = (i * 7 + 3) % (i + 1); [t[i], t[j]] = [t[j], t[i]]; }      // a fixed shuffle
    return t;
  }, [q.n]); // eslint-disable-line react-hooks/exhaustive-deps
  const home = (k: number): P2 => [320 - (tiles.length - 1) * 42 + k * 84, 250];
  const [slot, setSlot] = useState<Record<string, number | null>>({}), sR = useRef(slot); sR.current = slot;
  const [drag, setDrag] = useState<{ id: string; p: P2 } | null>(null), dR = useRef(drag); dR.current = drag;
  const [bad, setBad] = useState(false);
  const pos = (id: string, k: number): P2 => { const s = slot[id]; if (drag?.id === id) return drag.p; return s != null ? [COLX(s), 118] : home(k); };
  const grip = useSvgDrags((id, dx, dy) => { if (done) return; const k = tiles.findIndex((t) => t.id === id); const p = dR.current?.id === id ? dR.current.p : pos(id, k); setDrag({ id, p: [p[0] + dx, p[1] + dy] }); },
    (id) => {
      const p = dR.current?.p; setDrag(null); if (!p) return;
      const col = Math.round((p[0] - 70) / 100), taken = Object.entries(sR.current).some(([o, c]) => o !== id && c === col);
      const next = { ...sR.current, [id]: p[1] < 170 && col >= first && col <= 5 && !taken ? col : null };
      setSlot(next); setBad(false);
      if (tiles.every((t) => next[t.id] != null)) {
        const n = Number(Array.from({ length: 6 }, (_, c) => tiles.find((t) => next[t.id] === c)?.d ?? "").join(""));
        if (n === q.n) { speak(lang === "ar" ? numWord(n) : String(n), lang); onRight(); }
        else { setBad(true); onWrong(); setSlot(Object.fromEntries(tiles.map((t) => [t.id, next[t.id] === t.col ? t.col : null]))); }
      }
    });
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <svg viewBox="0 0 640 300" className="w-full max-w-2xl select-none" direction="ltr">
        <rect x="20" y="20" width="300" height="26" rx="8" fill="#fff3df" /><text x="170" y="34" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="800" fill="#b45309">{L(lang, "دورةُ الألوف", "Thousands period")}</text>
        <rect x="320" y="20" width="300" height="26" rx="8" fill="#e7f0ff" /><text x="470" y="34" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="800" fill="#1d4ed8">{L(lang, "دورةُ الآحاد", "Ones period")}</text>
        {PV6.map(([ar, en, c], i) => <g key={i}>
          <rect x={COLX(i) - 48} y="50" width="96" height="30" rx="6" fill={c} /><text x={COLX(i)} y="65" textAnchor="middle" dominantBaseline="central" fontSize={lang === "ar" ? 12.5 : 12} fontWeight="800" fill="#fff">{lang === "ar" ? ar : en}</text>
          <rect x={COLX(i) - 48} y="82" width="96" height="72" rx="8" fill={i < first ? "#f1f5f9" : "#fff"} stroke={c} strokeWidth="2.5" strokeDasharray={i < first ? "4 4" : undefined} />
        </g>)}
        <line x1="320" y1="20" x2="320" y2="156" stroke="#0f172a" strokeWidth="3" />
        {tiles.map((t, k) => { const [x, y] = done ? [COLX(t.col), 118] as P2 : pos(t.id, k);
          return <g key={t.id} {...grip(t.id)} transform={`translate(${x} ${y})`} style={{ cursor: done ? "default" : "grab" }}>
            <rect x="-30" y="-30" width="60" height="60" rx="12" fill={done ? "#e8f8ee" : bad ? "#fff1f2" : "#fffbe6"} stroke={done ? "#2fb35a" : "#f59e0b"} strokeWidth="3" />
            <text textAnchor="middle" dominantBaseline="central" fontSize="34" fontWeight="900" fill="#0f172a">{t.d}</text></g>; })}
      </svg>
      {!done && <p className="text-sm text-muted">{L(lang, "اسحبْ كلَّ رقمٍ إلى منزلتِه في اللوحة.", "Drag each digit to its place in the chart.")}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ protractor: make an angle of q.deg degrees */
const PC: P2 = [320, 300], PR = 240;
const polar = (deg: number, r: number): P2 => [PC[0] + Math.cos((deg * Math.PI) / 180) * r, PC[1] - Math.sin((deg * Math.PI) / 180) * r];
export function ProtractorView({ deg, arm = true }: { deg?: number; arm?: boolean }) {
  return <g pointerEvents="none">
    <path d={`M${PC[0] - PR} ${PC[1]} A${PR} ${PR} 0 0 1 ${PC[0] + PR} ${PC[1]} Z`} fill="#e0f2fe" fillOpacity=".55" stroke="#0369a1" strokeWidth="2" />
    <path d={`M${PC[0] - PR + 70} ${PC[1]} A${PR - 70} ${PR - 70} 0 0 1 ${PC[0] + PR - 70} ${PC[1]}`} fill="none" stroke="#0369a1" strokeOpacity=".35" />
    {Array.from({ length: 181 }, (_, d) => { const l = d % 10 === 0 ? 18 : d % 5 === 0 ? 12 : 6; const [x1, y1] = polar(d, PR), [x2, y2] = polar(d, PR - l);
      return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0c4a6e" strokeWidth={d % 10 === 0 ? 1.6 : 0.8} />; })}
    {Array.from({ length: 19 }, (_, i) => { const d = i * 10, [x, y] = polar(d, PR - 32), [xi, yi] = polar(d, PR - 54);
      return <g key={d}><text x={x} y={y} fontSize="13" fontWeight="800" fill="#0c4a6e" textAnchor="middle" dominantBaseline="central">{d}</text>
        <text x={xi} y={yi} fontSize="10.5" fontWeight="700" fill="#64748b" textAnchor="middle" dominantBaseline="central">{180 - d}</text></g>; })}
    <circle cx={PC[0]} cy={PC[1]} r="5" fill="#0c4a6e" />
    <line x1={PC[0]} y1={PC[1]} x2={PC[0] + PR + 30} y2={PC[1]} stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
    {arm && deg !== undefined && <line x1={PC[0]} y1={PC[1]} x2={polar(deg, PR + 30)[0]} y2={polar(deg, PR + 30)[1]} stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />}
    {deg !== undefined && <path d={`M${PC[0] + 46} ${PC[1]} A46 46 0 0 0 ${polar(deg, 46)[0]} ${polar(deg, 46)[1]}`} fill="none" stroke="#ef4444" strokeWidth="3" />}
  </g>;
}
export function ProtractorQ({ q, lang, done, onRight, onWrong }: P<"protractor">) {
  const [deg, setDeg] = useState(q.deg > 90 ? 30 : 150), dR = useRef(deg); dR.current = deg;
  const [made, setMade] = useState<number | null>(null);
  const grip = useSvgDrags((_k, _dx, _dy, x, y) => {
    if (done) return; let d = Math.round((Math.atan2(PC[1] - y, x - PC[0]) * 180) / Math.PI); if (d < 0) d = d < -90 ? 180 : 0;
    setDeg(Math.max(0, Math.min(180, d))); setMade(null);
  }, () => {});
  const tip = polar(done ? q.deg : deg, PR + 30);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <svg viewBox="0 0 640 340" className="w-full max-w-2xl touch-none select-none" direction="ltr">
        <ProtractorView deg={done ? q.deg : deg} />
        {!done && <g {...grip("arm")} style={{ cursor: "grab" }}><circle cx={tip[0]} cy={tip[1]} r="26" fill="#ef4444" fillOpacity=".18" /><circle cx={tip[0]} cy={tip[1]} r="13" fill="#ef4444" stroke="#fff" strokeWidth="3" /></g>}
        {(done || made !== null) && <text x="320" y="326" textAnchor="middle" fontSize="18" fontWeight="900" fill={done ? "#15803d" : "#be123c"}>{done ? `${q.deg}°` : L(lang, `رسمتَ ${made}°`, `You made ${made}°`)}</text>}
      </svg>
      {!done && <>
        <p className="text-sm text-muted">{L(lang, "اسحبِ النقطةَ الحمراءَ، واقرأِ التدريجَ الخارجيَّ من الصفر.", "Drag the red dot and read the outer scale from zero.")}</p>
        <CHECK onClick={() => { if (Math.abs(dR.current - q.deg) <= 2) { speak(L(lang, `${numWord(q.deg)} درجة`, `${q.deg} degrees`), lang); onRight(); } else { setMade(dR.current); onWrong(); } }}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ------------------------------------------------------------------ mirror: reflect the shape */
export function MirrorQ({ q, lang, done, onRight, onWrong }: P<"mirror">) {
  const S = Math.min(46, Math.floor(560 / q.w)), W = q.w * S, H = q.h * S;
  const given = new Set(q.cells.map(([r, c]) => `${r}:${c}`));
  const want = new Set(q.cells.map(([r, c]) => (q.axis === "v" ? `${r}:${q.w - 1 - c}` : `${q.h - 1 - r}:${c}`)));
  const [on, setOn] = useState<Set<string>>(new Set()), [bad, setBad] = useState(false);
  const mine = (r: number, c: number) => (q.axis === "v" ? c >= q.w / 2 : r >= q.h / 2) !== (q.axis === "v" ? q.cells[0][1] >= q.w / 2 : q.cells[0][0] >= q.h / 2);
  const tap = (r: number, c: number) => { if (done || !mine(r, c)) return; const k = `${r}:${c}`, n = new Set(on); if (n.has(k)) n.delete(k); else n.add(k); setOn(n); setBad(false); };
  const show = done ? want : on;
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <svg viewBox={`-6 -6 ${W + 12} ${H + 12}`} className="w-full max-w-xl select-none" direction="ltr">
        {Array.from({ length: q.h * q.w }, (_, i) => { const r = Math.floor(i / q.w), c = i % q.w, k = `${r}:${c}`;
          const fill = given.has(k) ? "#3d8bff" : show.has(k) ? (done ? "#2fb35a" : "#f59e0b") : mine(r, c) ? "#fff" : "#f8fafc";
          return <rect key={k} x={c * S} y={r * S} width={S} height={S} fill={fill} stroke="#cbd5e1" onClick={() => tap(r, c)} style={{ cursor: mine(r, c) && !done ? "pointer" : "default" }} />; })}
        {q.axis === "v" ? <line x1={W / 2} y1={-6} x2={W / 2} y2={H + 6} stroke="#ef4444" strokeWidth="4" strokeDasharray="10 6" />
          : <line x1={-6} y1={H / 2} x2={W + 6} y2={H / 2} stroke="#ef4444" strokeWidth="4" strokeDasharray="10 6" />}
      </svg>
      {!done && <>
        <p className="text-sm text-muted">{L(lang, "المسِ المربّعاتِ في الجهةِ الأخرى من خطِّ التماثل لترسمَ الصورة.", "Tap squares on the other side of the mirror line to draw the image.")}</p>
        {bad && <p className="text-sm font-bold text-[#e5484d]">{L(lang, "كلُّ مربّعٍ يبعدُ عن الخطِّ بقدرِ ما يبعدُ أصلُه. انظرْ مرّةً أخرى.", "Each square is as far from the line as its partner. Look again.")}</p>}
        <CHECK disabled={!on.size} onClick={() => { if (on.size === want.size && [...on].every((k) => want.has(k))) onRight(); else { setBad(true); onWrong(); } }}>{L(lang, "تحقّق", "Check")}</CHECK>
      </>}
    </div>
  );
}

/* ------------------------------------------------------------------ wiring */
export function G4T1Extras({ q }: { q: Question }) {
  return q.prot !== undefined ? <div className="mt-5 flex justify-center"><svg viewBox="0 0 640 330" className="w-full max-w-xl" direction="ltr"><ProtractorView deg={q.prot} /></svg></div> : null;
}
export function g4t1Body(q: Question, lang: "ar" | "en", done: boolean, onRight: () => void, onWrong: () => void): ReactNode | null {
  const p = { lang, done, onRight, onWrong };
  switch (q.type) {
    case "pv6": return <Pv6Q q={q} {...p} />;
    case "protractor": return <ProtractorQ q={q} {...p} />;
    case "mirror": return <MirrorQ q={q} {...p} />;
    default: return null;
  }
}
