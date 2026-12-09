"use client";
import { createPortal } from "react-dom";
/* Social-studies activities, shown through the same "lab" lesson step as the science labs (Labs.tsx):
 *   day      sort my day into morning / afternoon / evening, under a sky and clock that follow along
 *   compass  put the sun, the tree, the star and the fish in the four main directions
 *   jordan   a map of Jordan: its neighbours in each direction (mode "dirs") or its landforms (mode "land")
 *   weather  a weather station: pick the weather and watch the sky, the thermometer and the clothes change
 *   sort     a generic sorting activity whose bins and cards come from the lesson JSON
 * Every sentence an activity says is in the lesson JSON (s.msgs), so it is recorded like any other line. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import { freeScroll, holdScroll } from "../noScroll";
import { Relief, Shadow } from "./mapfx";
import { G2_SOCIAL } from "./SocialLabsG2";
import { G3_SOCIAL } from "./SocialLabsG3";
import { G4_SOCIAL } from "./SocialLabsG4";
import { G4_ENGLISH } from "./EnglishLabsG4";
import { G1T1_SOCIAL } from "./SocialLabsG1T1";
import { G1T1_ENGLISH } from "./EnglishLabsG1T1";
import { G2T1_ENGLISH } from "./EnglishLabsG2T1";
import { G2T1_ARABIC } from "./ArabicLabsG2T1";
import { G2T1_SOCIAL } from "./SocialLabsG2T1";
import { G2T1_ISLAMIC } from "./IslamicLabsG2T1";
import { G3T1_SOCIAL } from "./SocialLabsG3T1";
import { G4T1_SOCIAL } from "./SocialLabsG4T1";
import { G3T1_ISLAMIC } from "./IslamicLabsG3T1";
import { G4T1_ISLAMIC } from "./IslamicLabsG4T1";
import { G3T1_ENGLISH } from "./EnglishLabsG3T1";
import { G4T1_ENGLISH } from "./EnglishLabsG4T1";

export type SApi = {
  say: (k: string) => void; mark: (k: string) => void; done: Set<string>;
  mode?: string; bins?: { id: string; t: string; e: string }[]; items?: { id: string; t: string; e: string; bin: string }[];
  has: (k: string) => boolean; lang?: "ar" | "en";
};

function useLoop(on: boolean, f: (t: number) => void) {
  const fr = useRef(f); fr.current = f;
  useEffect(() => {
    if (!on) return;
    let id = 0; const t0 = performance.now();
    const tick = (now: number) => { fr.current((now - t0) / 1000); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on]);
}
const Btn = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" onClick={onClick}
    className={`rounded-2xl border-2 px-4 py-2.5 text-lg transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{children}</button>
);
const E = ({ x, y, s = 40, children, onClick }: { x: number; y: number; s?: number; children: string; onClick?: () => void }) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" dominantBaseline="central" onClick={onClick} style={{ cursor: onClick ? "pointer" : undefined }}>{children}</text>
);
const Tx = ({ x, y, s = 20, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: string }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{children}</text>
);

/* ------------------------------------------------------------------ sort (generic) */
function Sorter({ a, top }: { a: SApi; top?: (last: string | null) => ReactNode }) {
  const bins = a.bins ?? [], items = a.items ?? [];
  const [placed, setPlaced] = useState<Set<string>>(new Set()), [sel, setSel] = useState<string | null>(null);
  const [last, setLast] = useState<string | null>(null), [bad, setBad] = useState<string | null>(null);
  /* cards are dragged by hand onto a box (a tap on a card and then on a box works too) */
  const [ghost, setGhost] = useState<{ id: string; x: number; y: number } | null>(null), [over, setOver] = useState<string | null>(null);
  const binAt = (x: number, y: number) => (document.elementFromPoint(x, y)?.closest("[data-bin]") as HTMLElement | null)?.dataset.bin ?? null;
  const grab = (id: string) => (e: React.PointerEvent) => {
    holdScroll(e.pointerId);
    if (e.button > 0) return;
    setSel(id); const x0 = e.clientX, y0 = e.clientY; let moved = false;
    const mv = (ev: PointerEvent) => { if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; moved = true; ev.preventDefault(); setGhost({ id, x: ev.clientX, y: ev.clientY }); setOver(binAt(ev.clientX, ev.clientY)); };
    const up = (ev: PointerEvent) => { freeScroll(ev.pointerId); window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); setGhost(null); setOver(null);
      if (moved) { const b = binAt(ev.clientX, ev.clientY); if (b) drop(b, id); } };
    window.addEventListener("pointermove", mv, { passive: false }); window.addEventListener("pointerup", up);
  };
  const drop = (bin: string, id = sel) => {
    const it = items.find((i) => i.id === id); if (!it) return;
    if (it.bin !== bin) { chime(false); setBad(bin); a.say(a.has(`no-${it.id}`) ? `no-${it.id}` : "no"); setTimeout(() => setBad(null), 600); return; }
    chime(true);
    const n = new Set(placed).add(it.id); setPlaced(n); setSel(null); setLast(bin);
    a.say(a.has(it.id) ? it.id : "ok");
    if (items.filter((i) => i.bin === bin).every((i) => n.has(i.id))) a.mark(bin);
  };
  const left = items.filter((i) => !placed.has(i.id));
  return (<>
    {top?.(last)}
    <div className="mt-3 flex min-h-[64px] px-12 flex-wrap justify-center gap-2">
      {left.map((i) => (
        <button key={i.id} type="button" onClick={() => setSel(i.id)} onPointerDown={grab(i.id)} style={{ touchAction: "none", opacity: ghost?.id === i.id ? 0.35 : 1 }}
          className={`cursor-grab rounded-2xl border-2 px-3 py-2 text-lg transition ${sel === i.id ? "-translate-y-1 border-ink bg-[#fff7e0] shadow-lg" : "border-line bg-white hover:border-ink"}`}>
          <span className="text-2xl">{i.e}</span> {i.t}
        </button>))}
      {!left.length && <p className="self-center text-lg font-bold text-ok">{a.lang === "en" ? "✅ Well done! All the cards are sorted." : "✅ أحسنت! صنّفتَ كلَّ البطاقات."}</p>}
    </div>
    <div className="mt-4 grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(bins.length, 3)}, minmax(0,1fr))` }}>
      {bins.map((b) => (
        <button key={b.id} type="button" data-bin={b.id} onClick={() => drop(b.id)} disabled={!sel && !ghost}
          className={`min-h-[130px] rounded-3xl border-4 border-dashed p-3 text-center transition ${bad === b.id ? "animate-pulse border-[#ef476f] bg-[#ffe5ea]" : over === b.id ? "scale-[1.03] border-[#1d6fa5] bg-[#dbeeff]" : a.done.has(b.id) ? "border-ok bg-ok/10" : sel ? "border-[#1d6fa5] bg-[#eef7ff]" : "border-line bg-white"}`}>
          <div className="text-3xl">{b.e}</div><div className="text-lg font-bold">{b.t}</div>
          <div className="mt-2 flex flex-wrap justify-center gap-1">
            {items.filter((i) => i.bin === b.id && placed.has(i.id)).map((i) => <span key={i.id} className="rounded-full bg-white px-2 py-0.5 text-sm shadow">{i.e} {i.t}</span>)}
          </div>
        </button>))}
    </div>
    <p className="mt-3 text-center text-slate">{a.lang === "en" ? "Drag each card to where it goes." : "👆 اسحبْ كلَّ بطاقةٍ بإصبعك إلى مكانِها المناسب."}</p>
    {ghost && (() => { const i = items.find((x) => x.id === ghost.id); return i ? createPortal(<div className="pointer-events-none fixed z-[90] -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-2xl border-2 border-ink bg-[#fff7e0] px-3 py-2 text-lg shadow-2xl" style={{ left: ghost.x, top: ghost.y }}><span className="text-2xl">{i.e}</span> {i.t}</div>, document.body) : null; })()}
  </>);
}

/* ------------------------------------------------------------------ day */
const SKY: Record<string, { bg: string; x: number; y: number; e: string; h: number; m: string }> = {
  morning: { bg: "#bfe6ff", x: 110, y: 120, e: "🌅", h: 7, m: "الصَّبَاحُ" },
  afternoon: { bg: "#8fd3ff", x: 300, y: 55, e: "☀️", h: 2, m: "بَعْدَ الظُّهْرِ" },
  evening: { bg: "#23305e", x: 480, y: 70, e: "🌙", h: 8, m: "الْمَسَاءُ" },
};
function DayScene({ last }: { last: string | null }) {
  const k = SKY[last ?? "morning"], a = (k.h % 12) * 30 * Math.PI / 180;
  return (
    <svg viewBox="0 0 600 200" className="w-full select-none rounded-2xl transition-colors duration-700" style={{ background: k.bg }}>
      {last === "evening" && [[60, 40], [200, 30], [380, 50], [540, 30], [250, 90]].map(([x, y], i) => <E key={i} x={x} y={y} s={16}>⭐</E>)}
      <E x={k.x} y={k.y} s={56}>{k.e}</E>
      <rect x="0" y="170" width="600" height="30" fill="#9bd47a" />
      <E x={200} y={150} s={44}>🏠</E><E x={420} y={150} s={44}>🏫</E>
      <g transform="translate(540 135)">
        <circle r="30" fill="#fff" stroke="#374151" strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={24 * Math.sin(i * Math.PI / 6)} cy={-24 * Math.cos(i * Math.PI / 6)} r="2" fill="#374151" />)}
        <line x1="0" y1="0" x2={15 * Math.sin(a)} y2={-15 * Math.cos(a)} stroke="#ef476f" strokeWidth="5" strokeLinecap="round" />
        <line x1="0" y1="0" x2="0" y2="-22" stroke="#1f2937" strokeWidth="3" strokeLinecap="round" />
      </g>
      <Tx x={300} y={185} s={18} c={last === "evening" ? "#fff" : "#1f2937"}>{k.m}</Tx>
    </svg>);
}

/* ------------------------------------------------------------------ compass */
const SLOT: Record<string, [number, number, string]> = { north: [300, 85, "الشَّمَالُ"], south: [300, 335, "الْجَنُوبُ"], east: [500, 210, "الشَّرْقُ"], west: [100, 210, "الْغَرْبُ"] };
const THINGS = [["sun", "☀️", "east", "الشَّمْسُ"], ["tree", "🌳", "west", "الشَّجَرَةُ"], ["star", "⭐", "north", "النَّجْمَةُ"], ["fish", "🐟", "south", "السَّمَكَةُ"]] as const;
function Rose({ x, y, r }: { x: number; y: number; r: number }) {
  const p = (a: number, d: number) => `${x + d * Math.sin(a)},${y - d * Math.cos(a)}`;
  return (<g>{[0, 1, 2, 3].map((i) => { const a = i * Math.PI / 2; return (<g key={i}>
    <polygon points={`${p(a, r)} ${p(a + 0.35, r * 0.25)} ${x},${y}`} fill="#1f2937" />
    <polygon points={`${p(a, r)} ${p(a - 0.35, r * 0.25)} ${x},${y}`} fill="#6b7280" /></g>); })}
    {[0, 1, 2, 3].map((i) => { const a = Math.PI / 4 + i * Math.PI / 2; return <polygon key={i} points={`${p(a, r * 0.55)} ${p(a + 0.4, r * 0.18)} ${x},${y} ${p(a - 0.4, r * 0.18)}`} fill="#9ca3af" />; })}
    <circle cx={x} cy={y} r={r * 0.08} fill="#fff" stroke="#1f2937" strokeWidth="2" /></g>);
}
function CompassLab(a: SApi) {
  const [sel, setSel] = useState<string | null>(null), [put, setPut] = useState<Record<string, string>>({}), [bad, setBad] = useState<string | null>(null);
  const drop = (dir: string) => {
    const th = THINGS.find((t) => t[0] === sel); if (!th) return;
    if (th[2] !== dir) { chime(false); setBad(dir); a.say("no"); setTimeout(() => setBad(null), 600); return; }
    chime(true); setPut((p) => ({ ...p, [dir]: th[1] })); setSel(null); a.say(th[0]); a.mark(th[0]);
  };
  return (<>
    <svg viewBox="0 0 600 420" className="w-full select-none rounded-2xl" style={{ background: "#f3fbe9" }}>
      <Rose x={300} y={210} r={80} />
      {Object.entries(SLOT).map(([k, [x, y, t]]) => (
        <g key={k} onClick={() => drop(k)} style={{ cursor: sel ? "pointer" : undefined }}>
          <rect x={x - 62} y={y - 36} width="124" height="72" rx="18" fill={bad === k ? "#ffe5ea" : put[k] ? "#e6f8ec" : "#fff"} stroke={sel && !put[k] ? "#1d6fa5" : "#9ad1d4"} strokeWidth="4" strokeDasharray={put[k] ? undefined : "8 6"} />
          {put[k] ? <E x={x} y={y - 4} s={40}>{put[k]}</E> : null}
          <Tx x={x} y={y + (k === "north" ? -52 : 52)} s={20} c="#c2185b">{t}</Tx>
        </g>))}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {THINGS.filter((t) => !a.done.has(t[0])).map(([k, e, , t]) => <Btn key={k} on={sel === k} onClick={() => setSel(k)}><span className="text-2xl">{e}</span> {t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">أختارُ الصورة، ثمّ ألمسُ الجهةَ المناسبةَ لها.</p>
  </>);
}

/* ------------------------------------------------------------------ jordan */
const P = (lon: number, lat: number) => [60 + (lon - 34.8) * 105, 30 + (33.45 - lat) * 105] as const;
const JO: [number, number][] = [[35.57, 32.64], [35.8, 32.72], [36.1, 32.52], [36.48, 32.38], [36.84, 32.31], [38.79, 33.37], [39.29, 32.24], [37.0, 31.5],
  [38.0, 30.5], [37.67, 30.34], [37.5, 29.97], [36.75, 29.87], [36.5, 29.5], [36.07, 29.19], [34.96, 29.36], [35.0, 29.6], [35.33, 30.5], [35.42, 31.1], [35.55, 31.75], [35.55, 32.4]];
const JOPTS = JO.map(([lo, la]) => P(lo, la).join(",")).join(" ");
const NB: Record<string, [number, number, string, string]> = {
  north: [36.6, 33.2, "سُورِيَا", "⬆️ شَمَال"], east: [39.5, 32.55, "الْعِرَاقُ", "➡️ شَرْق"],
  south: [37.4, 29.45, "السُّعُودِيَّةُ", "⬇️ جَنُوب"], west: [34.93, 31.3, "فِلَسْطِينُ", "⬅️ غَرْب"],
};
/* each landform: its real place on the map, where its marker sits (off the narrow north-west, with a leader line), emoji, name */
/* Grade 2: the landforms of Jordan named in the book (lesson «أشكال سطح الأرض») */
const LAND2: Record<string, [number, number, number, number, string, string]> = {
  mountain: [35.75, 32.33, 34.95, 32.6, "⛰️", "جِبَالُ عَجْلُونَ"], plain: [35.95, 32.5, 36.55, 33.15, "🌾", "سُهُولُ إِرْبِدَ"],
  deadsea: [35.5, 31.5, 34.95, 31.75, "🧂", "الْبَحْرُ الْمَيِّتُ"], falls: [35.6, 31.6, 34.95, 31.05, "♨️", "حَمَّامَاتُ مَاعِينَ"],
  plateau: [37.5, 31.8, 38.35, 32.55, "🏜️", "هَضْبَةُ الْبَادِيَةِ"], oasis: [36.82, 31.88, 37.35, 31.1, "🌴", "وَاحَةُ الْأَزْرَقِ"],
  valley: [35.42, 29.6, 36.35, 29.45, "🪨", "وَادِي رَمٍّ"], gulf: [34.98, 29.45, 34.95, 30.2, "🌊", "خَلِيجُ الْعَقَبَةِ"],
};
const LAND: Record<string, [number, number, number, number, string, string]> = {
  mountain: [35.75, 32.33, 34.95, 32.3, "⛰️", "جِبَالُ عَجْلُونَ"], plain: [35.95, 32.5, 36.9, 32.95, "🌾", "سُهُولُ إِرْبِدَ"],
  river: [35.75, 32.7, 35.15, 33.2, "🏞️", "نَهْرُ الْيَرْمُوكِ"], valley: [35.42, 29.6, 36.35, 29.45, "🏜️", "وَادِي رَمٍّ"],
  sea: [34.98, 29.45, 34.95, 30.05, "🌊", "خَلِيجُ الْعَقَبَةِ"],
};
/* Grade 3: the natural landmarks of Jordan (lesson «المعالم الطبيعية في وطني») */
const LAND3: Record<string, [number, number, number, number, string, string]> = {
  rayyan: [35.68, 32.48, 35.35, 33.22, "🏞️", "وَادِي الرَّيَّانِ"], hauran: [36.1, 32.45, 36.55, 33.15, "🌾", "سَهْلُ حَوْرَانَ"],
  jvalley: [35.57, 32.2, 34.95, 32.35, "🍌", "وَادِي الْأُرْدُنِّ"], deadsea: [35.5, 31.5, 34.95, 31.55, "🧂", "الْبَحْرُ الْمَيِّتُ"],
  badia: [37.5, 31.8, 38.3, 32.5, "🐪", "الْبَادِيَةُ الْأُرْدُنِّيَّةُ"], gulf: [34.98, 29.45, 34.95, 30.25, "🌊", "خَلِيجُ الْعَقَبَةِ"],
  rum: [35.42, 29.6, 36.55, 29.8, "🌕", "وَادِي رَمٍّ"], ummdami: [35.37, 29.32, 36.7, 29.3, "⛰️", "جَبَلُ أُمِّ الدَّامِي"],
};
/* Grade 1 science: the nature reserves of Jordan named in the book (lesson «المحميّات الطبيعيّة») */
const RES: Record<string, [number, number, number, number, string, string]> = {
  barqash: [35.73, 32.42, 34.98, 32.95, "🐦", "مَحْمِيَّةُ غَابَاتِ بُرْقُشَ"], ajloun: [35.78, 32.36, 36.6, 33.1, "🌳", "مَحْمِيَّةُ عَجْلُونَ"],
  azraq: [36.82, 31.83, 37.55, 32.45, "🦆", "مَحْمِيَّةُ الْأَزْرَقِ الْمَائِيَّةُ"], shaumari: [36.95, 31.74, 37.75, 31.25, "🦌", "مَحْمِيَّةُ الشُّومَرِيِّ"],
  dana: [35.62, 30.67, 34.98, 30.4, "🐐", "مَحْمِيَّةُ ضَانَا"],
};
/* the twelve governorate centres: real place, marker place (leader line), emoji, name */
const CITY: Record<string, [number, number, number, number, string, string]> = {
  irbid: [35.85, 32.55, 35.6, 33.28, "🌾", "إِرْبِدُ"], jerash: [35.9, 32.28, 36.45, 33.05, "🏛️", "جَرَشُ"], mafraq: [36.21, 32.34, 37.1, 32.75, "🐪", "الْمَفْرَقُ"],
  ajloun: [35.75, 32.33, 34.98, 32.98, "🏰", "عَجْلُونُ"], salt: [35.73, 32.04, 34.98, 32.28, "🏘️", "السَّلْطُ"], zarqa: [36.09, 32.07, 37.15, 32.05, "🏭", "الزَّرْقَاءُ"],
  amman: [35.93, 31.95, 36.75, 31.55, "🏙️", "عَمَّانُ"], madaba: [35.79, 31.72, 34.98, 31.58, "🧩", "مَادَبَا"], karak: [35.7, 31.18, 34.98, 30.88, "🏯", "الْكَرَكُ"],
  tafila: [35.6, 30.84, 36.35, 30.9, "⛰️", "الطَّفِيلَةُ"], maan: [35.73, 30.19, 36.45, 30.2, "🪨", "مَعَانُ"], aqaba: [35.0, 29.53, 35.95, 29.62, "🌊", "الْعَقَبَةُ"],
};
function JordanLab(a: SApi) {
  const [on, setOn] = useState<string | null>(null);
  const go = (k: string) => { setOn(k); a.say(k); a.mark(k); };
  const land = a.mode === "land" || a.mode === "land2" || a.mode === "land3" || a.mode === "reserves", cities = a.mode === "cities", [cx, cy] = cities ? P(38.1, 31.6) : P(36.6, 31.2);
  const MARK = cities ? CITY : a.mode === "reserves" ? RES : a.mode === "land3" ? LAND3 : a.mode === "land2" ? LAND2 : land ? LAND : null;
  return (<>
    <svg viewBox="0 0 640 500" className="w-full select-none rounded-2xl">
      <defs>
        <linearGradient id="g1jo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a55" /><stop offset=".35" stopColor="#e9cd92" /><stop offset="1" stopColor="#f3e2b6" /></linearGradient>
        <Relief id="g1jrel" scale={3} freq={0.035} /><Relief id="g1jbg" scale={1.5} freq={0.025} /><Shadow id="g1jsh" o={0.3} d={4} />
      </defs>
      <rect width="640" height="500" fill="#efe7d4" /><rect width="640" height="500" fill="#e4d6b4" opacity=".5" filter="url(#g1jbg)" />
      <g filter="url(#g1jsh)"><polygon points={JOPTS} fill="url(#g1jo)" filter="url(#g1jrel)" strokeLinejoin="round" /></g>
      <polygon points={JOPTS} fill="none" stroke="#7a5a2e" strokeWidth="3" strokeDasharray="12 5" strokeLinejoin="round" />
      <Tx x={cx} y={cy} s={30} c="#8a6d3b" w={800}>الْأُرْدُنُّ</Tx>
      {!cities && (() => { const [x, y] = P(35.93, 31.95); return <g><circle cx={x} cy={y} r="7" fill="#ef476f" /><Tx x={x + 34} y={y} s={16}>عَمَّانُ</Tx></g>; })()}
      {!MARK && Object.entries(NB).map(([k, [lo, la, t]]) => { const [x, y] = P(lo, la); return (
        <g key={k}>
          {on === k && <line x1={cx} y1={cy} x2={x} y2={y} stroke="#ef476f" strokeWidth="4" strokeDasharray="8 6" />}
          <rect x={x - 58} y={y - 20} width="116" height="40" rx="20" fill={on === k ? "#ef476f" : a.done.has(k) ? "#e6f8ec" : "#fff"} stroke="#9ca3af" strokeWidth="2" />
          <Tx x={x} y={y} s={18} c={on === k ? "#fff" : "#1f2937"}>{a.done.has(k) || on === k ? t : "؟"}</Tx>
        </g>); })}
      {!MARK && <Rose x={570} y={430} r={45} />}
      {MARK && Object.entries(MARK).map(([k, [plo, pla, lo, la, e, t]]) => { const [x, y] = P(lo, la), [px, py] = P(plo, pla); return (
        <g key={k} onClick={() => go(k)} style={{ cursor: "pointer" }}>
          <line x1={px} y1={py} x2={x} y2={y} stroke="#1d6fa5" strokeWidth="2" strokeDasharray="4 4" /><circle cx={px} cy={py} r="5" fill="#1d6fa5" />
          <circle cx={x} cy={y} r="24" fill={on === k ? "#ffd166" : a.done.has(k) ? "#e6f8ec" : "#fff"} stroke="#1d6fa5" strokeWidth="3" />
          <E x={x} y={y} s={26}>{e}</E>
          {cities ? <Tx x={x} y={y + 36} s={15} c={on === k ? "#c2185b" : "#1f2937"} w={on === k ? 800 : 600}>{t}</Tx>
            : on === k && (() => { const w = Math.max(150, t.length * 8), lx = x + 26 + w > 636 ? x - 26 - w : x + 26; return <g><rect x={lx} y={y - 16} width={w} height="32" rx="16" fill="#fff" stroke="#1d6fa5" /><Tx x={lx + w / 2} y={y} s={16}>{t}</Tx></g>; })()}
        </g>); })}
    </svg>
    {!MARK && <div className="mt-4 flex flex-wrap justify-center gap-2">
      {Object.entries(NB).map(([k, v]) => <Btn key={k} on={on === k} onClick={() => go(k)}>{v[3]}</Btn>)}
    </div>}
    <p className="mt-3 text-center text-slate">{cities ? "ألمسُ كلَّ مدينةٍ على الخريطة لأتعرّفَ إليها." : a.mode === "reserves" ? "👆 ألمسُ كلَّ محميّةٍ على الخريطة لأتعرّفَ إليها." : land ? "ألمسُ كلَّ علامةٍ على الخريطة لأتعرّفَ إلى شكلِ سطحِ الأرضِ فيها." : "ألمسُ كلَّ جهة لأعرفَ الدولةَ التي تحدُّ الأردنَّ منها."}</p>
  </>);
}

/* ------------------------------------------------------------------ weather */
const WX: Record<string, { bg: string; temp: number; kid: string; b: string }> = {
  hot: { bg: "#ffd59e", temp: 0.92, kid: "🧢🩳", b: "☀️ حارّ" }, cold: { bg: "#dbe9f6", temp: 0.1, kid: "🧥🧣", b: "❄️ بارد" },
  clear: { bg: "#9fd8ff", temp: 0.6, kid: "👕", b: "🌤️ صافٍ" }, rainy: { bg: "#8a9bb0", temp: 0.35, kid: "☂️🥾", b: "🌧️ ماطر" },
  cloudy: { bg: "#b8c4d0", temp: 0.45, kid: "🧥", b: "☁️ غائم" },
};
/* a drawn child dressed for the weather */
function Kid({ w, t }: { w: string | null; t: number }) {
  const coat = w === "cold" || w === "cloudy", shorts = w === "hot" || w === "clear";
  const shirt = w === "hot" ? "#ffb347" : w === "clear" ? "#4fa3e0" : "#4fa3e0", coatC = w === "cold" ? "#c0392b" : "#5d6d7e";
  const sway = w === "rainy" ? Math.sin(t * 3) * 2 : 0;
  return (<g transform="translate(300 170)">
    <ellipse cx="0" cy="102" rx="34" ry="6" fill="#000" opacity=".15" />
    {/* legs */}
    {shorts ? <><rect x="-14" y="62" width="11" height="34" rx="5" fill="#f1c7a3" /><rect x="3" y="62" width="11" height="34" rx="5" fill="#f1c7a3" /><path d="M-17 50 h34 v20 h-15 l-2 -6 l-2 6 h-15z" fill="#2f4f7f" /></>
      : <><rect x="-15" y="52" width="13" height="46" rx="5" fill="#2f4f7f" /><rect x="2" y="52" width="13" height="46" rx="5" fill="#2f4f7f" /></>}
    {w === "rainy" || w === "cold" ? <><rect x="-18" y="86" width="16" height="14" rx="4" fill={w === "rainy" ? "#f2c230" : "#5a3a20"} /><rect x="2" y="86" width="16" height="14" rx="4" fill={w === "rainy" ? "#f2c230" : "#5a3a20"} /></>
      : <><ellipse cx="-9" cy="98" rx="10" ry="5" fill="#fff" stroke="#999" /><ellipse cx="9" cy="98" rx="10" ry="5" fill="#fff" stroke="#999" /></>}
    {/* body */}
    <path d="M-20 10 q20 -8 40 0 l4 46 h-48z" fill={coat ? coatC : w === "rainy" ? "#f2c230" : shirt} />
    {coat && <path d="M0 6 v50" stroke="#00000033" strokeWidth="2" />}
    {coat && [18, 30, 42].map((y) => <circle key={y} cx="4" cy={y} r="1.8" fill="#222" />)}
    {/* arms */}
    <rect x="-30" y="12" width="11" height={coat || w === "rainy" ? 40 : 26} rx="5" fill={coat ? coatC : w === "rainy" ? "#f2c230" : shirt} transform="rotate(10 -24 12)" />
    {!(coat || w === "rainy") && <rect x="-28" y="36" width="9" height="14" rx="4" fill="#f1c7a3" transform="rotate(10 -24 12)" />}
    <rect x="19" y="12" width="11" height={coat || w === "rainy" ? 40 : 26} rx="5" fill={coat ? coatC : w === "rainy" ? "#f2c230" : shirt} transform={`rotate(${w === "rainy" ? -150 : -10} 24 12)`} />
    {!(coat || w === "rainy") && <rect x="20" y="36" width="9" height="14" rx="4" fill="#f1c7a3" transform="rotate(-10 24 12)" />}
    {/* head */}
    <rect x="-5" y="-2" width="10" height="10" fill="#e8b48f" />
    <circle cx="0" cy="-20" r="20" fill="#f1c7a3" /><path d="M-20 -22 q4 -22 22 -20 q18 0 18 18 q-8 -10 -20 -10 q-12 0 -20 12z" fill="#3b2a1a" />
    <circle cx="-7" cy="-18" r="2.4" fill="#222" /><circle cx="7" cy="-18" r="2.4" fill="#222" /><path d={w === "rainy" || w === "cold" ? "M-6 -8 q6 -3 12 0" : "M-7 -9 q7 6 14 0"} fill="none" stroke="#a0522d" strokeWidth="2" strokeLinecap="round" />
    <circle cx="-12" cy="-12" r="3.5" fill="#f08080" opacity=".45" /><circle cx="12" cy="-12" r="3.5" fill="#f08080" opacity=".45" />
    {w === "hot" && <><path d="M-22 -28 q22 -18 44 0 z" fill="#e74c3c" /><path d="M14 -30 l18 4 l-2 4 l-18 -2z" fill="#c0392b" />
      <circle cx="17" cy="-36" r="2.5" fill="#7fd3ff" className="kv-w-drip" /></>}
    {w === "cold" && <><path d="M-20 -26 q20 -26 40 0 z" fill="#2e86c1" /><circle cx="0" cy="-46" r="5" fill="#fff" /><path d="M-16 0 q16 8 32 0 l0 8 q-16 8 -32 0z" fill="#f4d03f" /><rect x="8" y="4" width="8" height="22" rx="3" fill="#f4d03f" /></>}
    {w === "rainy" && <g transform={`rotate(${sway} 30 -40)`}><path d="M30 -10 V-46" stroke="#444" strokeWidth="2.5" /><path d="M-6 -46 q36 -40 72 0 q-6 -5 -12 0 q-6 -5 -12 0 q-6 -5 -12 0 q-6 -5 -12 0 q-6 -5 -12 0 q-6 -5 -12 0z" fill="#e74c3c" /><path d="M30 -84 v-6" stroke="#444" strokeWidth="2" /></g>}
  </g>);
}
const Cloud = ({ x, y, s = 1, c = "#fff", d = "#c9d3de" }: { x: number; y: number; s?: number; c?: string; d?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="14" rx="62" ry="18" fill={d} /><circle cx="-30" cy="0" r="24" fill={c} /><circle cx="6" cy="-12" r="32" fill={c} /><circle cx="40" cy="2" r="22" fill={c} />
    <ellipse cx="4" cy="16" rx="58" ry="12" fill={d} opacity=".7" />
  </g>);
function WeatherLab(a: SApi) {
  const [w, setW] = useState<string | null>(null), [t, setT] = useState(0);
  useLoop(true, setT);
  const k = WX[w ?? "clear"];
  const go = (x: string) => { setW(x); a.say(x); a.mark(x); };
  const sky = { hot: ["#ffb35c", "#ffe3a8"], cold: ["#9fb3c8", "#e7eef5"], clear: ["#4fa8e8", "#c9e8fa"], rainy: ["#5d6d7e", "#a9b6c3"], cloudy: ["#8fa0b2", "#d5dde5"] }[w ?? "clear"]!;
  const drops = Array.from({ length: 60 }, (_, i) => [(i * 97.3) % 620 - 10, ((i * 53.7) % 300 + t * (w === "cold" ? 30 : 380)) % 300]);
  return (<>
    <svg viewBox="0 0 600 320" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="wxsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} style={{ transition: "stop-color .8s" }} /><stop offset="1" stopColor={sky[1]} style={{ transition: "stop-color .8s" }} /></linearGradient>
        <radialGradient id="wxsun"><stop offset="0" stopColor="#fffbe0" /><stop offset=".4" stopColor="#ffd54a" /><stop offset="1" stopColor="#ffb300" stopOpacity="0" /></radialGradient></defs>
      <rect width="600" height="320" fill="url(#wxsky)" />
      {(w === "hot" || w === "clear" || !w) && <g>
        <circle cx="110" cy="80" r={w === "hot" ? 110 : 70} fill="url(#wxsun)" opacity=".8" />
        <g transform={`rotate(${t * 8} 110 80)`}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M110 80 L104 10 L116 10Z" fill="#fff3b0" opacity=".35" transform={`rotate(${i * 30} 110 80)`} />)}</g>
        <circle cx="110" cy="80" r={w === "hot" ? 40 : 30} fill="#ffd54a" /><circle cx="100" cy="70" r={w === "hot" ? 18 : 12} fill="#fff7c9" opacity=".7" /></g>}
      {(w === "clear" || !w) && <><g transform={`translate(${(t * 12) % 700 - 100} 0)`}><Cloud x={300} y={60} s={0.8} /></g>
        <g transform={`translate(${(t * 20) % 700 - 300} 0)`} fill="none" stroke="#2b3440" strokeWidth="1.6">{[0, 14, 26].map((x, i) => <path key={i} d={`M${400 + x} ${90 + (i % 2) * 6} q4 ${-4 + Math.sin(t * 8 + i) * 2} 8 0 q4 ${-4 + Math.sin(t * 8 + i) * 2} 8 0`} />)}</g></>}
      {w === "cloudy" && <>{[[130, 70, 1.1], [330, 55, 1.4], [480, 95, 0.9], [240, 120, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${Math.sin(t * 0.3 + i) * 14} 0)`}><Cloud x={x} y={y} s={s} c="#eef2f6" d="#aab6c3" /></g>)}</>}
      {w === "rainy" && <>{[[120, 50, 1.3], [320, 40, 1.6], [500, 60, 1.2]].map(([x, y, s], i) => <Cloud key={i} x={x} y={y} s={s} c="#8a97a5" d="#5f6b78" />)}
        {drops.map(([x, y], i) => <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 16} stroke="#d6e6f5" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round" />)}
        {(t * 0.4) % 1 < 0.04 && <rect width="600" height="320" fill="#fff" opacity=".35" />}</>}
      {w === "cold" && <><Cloud x={150} y={50} s={1.3} c="#f4f7fa" d="#c4d0dc" /><Cloud x={420} y={60} s={1.2} c="#f4f7fa" d="#c4d0dc" />
        {drops.map(([x, y], i) => <circle key={i} cx={x + Math.sin(t * 2 + i) * 6} cy={y} r={1.5 + (i % 3)} fill="#fff" />)}</>}
      {/* hills, trees and ground */}
      <path d="M0 250 Q120 205 260 240 T600 225 L600 320 L0 320Z" fill={w === "cold" ? "#e9f0f6" : w === "hot" ? "#c9b45a" : "#7fb85a"} style={{ transition: "fill .8s" }} />
      {[60, 520].map((x, i) => <g key={x} transform={`translate(${x} 250) rotate(${w === "rainy" ? Math.sin(t * 3 + i) * 4 : 0})`}>
        <rect x="-4" y="-10" width="8" height="40" fill="#6b4a2e" />
        <circle cx="0" cy="-26" r="28" fill={w === "cold" ? "#dfe8ee" : w === "hot" ? "#8a9a3a" : "#3f8a3a"} style={{ transition: "fill .8s" }} /><circle cx="-10" cy="-34" r="12" fill="#fff" opacity={w === "cold" ? 0.9 : 0.12} /></g>)}
      <rect y="280" width="600" height="40" fill={w === "cold" ? "#ffffff" : w === "hot" ? "#d9c27a" : "#9bd47a"} style={{ transition: "fill .8s" }} />
      {w === "rainy" && [120, 230, 420].map((x) => <ellipse key={x} cx={x} cy="300" rx={26 + Math.sin(t * 4 + x) * 2} ry="5" fill="#9fb6cc" opacity=".8" />)}
      {w === "hot" && <rect y="200" width="600" height="80" fill="#fff" opacity={0.05 + 0.05 * Math.sin(t * 6)} />}
      <Kid w={w} t={t} />
      <g transform="translate(540 40)">
        <rect x="-14" y="0" width="28" height="200" rx="14" fill="#ffffffdd" stroke="#374151" strokeWidth="3" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="4" x2="12" y1={20 + i * 40} y2={20 + i * 40} stroke="#374151" strokeWidth="1.5" />)}
        <rect x="-7" y={200 - 190 * (w ? k.temp : 0.5)} width="14" height={190 * (w ? k.temp : 0.5)} rx="7" fill="#e63946" style={{ transition: "all .7s" }} />
        <circle cx="0" cy="215" r="20" fill="#e63946" stroke="#374151" strokeWidth="3" /><circle cx="-6" cy="209" r="5" fill="#fff" opacity=".4" />
      </g>
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {Object.entries(WX).map(([x, v]) => <Btn key={x} on={w === x} onClick={() => go(x)}>{v.b}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ build (English): a funny friend (mode "body") or a paper doll (mode "dress") */
const BODY: Record<string, ReactNode> = {
  body: <rect key="body" x="250" y="150" width="100" height="120" rx="40" fill="#ff9f1c" stroke="#7a4a00" strokeWidth="4" />,
  head: <circle key="head" cx="300" cy="100" r="55" fill="#8ecae6" stroke="#1d6fa5" strokeWidth="4" />,
  hair: <path key="hair" d="M250 80 L262 35 L278 70 L292 25 L305 68 L322 28 L333 70 L350 40 L352 85 Z" fill="#9b5de5" stroke="#5a189a" strokeWidth="3" />,
  face: <g key="face"><circle cx="280" cy="95" r="9" fill="#fff" stroke="#111" strokeWidth="2" /><circle cx="320" cy="95" r="9" fill="#fff" stroke="#111" strokeWidth="2" /><circle cx="282" cy="97" r="4" /><circle cx="318" cy="97" r="4" /><path d="M278 122 Q300 140 322 122" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" /></g>,
  arms: <g key="arms" stroke="#06d6a0" strokeWidth="14" strokeLinecap="round"><line x1="255" y1="175" x2="185" y2="225" /><line x1="345" y1="175" x2="415" y2="225" /></g>,
  hands: <g key="hands" fill="#ffd166" stroke="#b08900" strokeWidth="3"><circle cx="178" cy="232" r="17" /><circle cx="422" cy="232" r="17" /></g>,
  legs: <g key="legs" stroke="#ef476f" strokeWidth="16" strokeLinecap="round"><line x1="278" y1="265" x2="262" y2="335" /><line x1="322" y1="265" x2="338" y2="335" /></g>,
  feet: <g key="feet" fill="#118ab2" stroke="#073b4c" strokeWidth="3"><ellipse cx="248" cy="345" rx="30" ry="14" /><ellipse cx="352" cy="345" rx="30" ry="14" /></g>,
};
const BODY_ORDER = ["legs", "feet", "arms", "hands", "body", "head", "hair", "face"];
const CLOTH: Record<string, ReactNode> = {
  "t-shirt": <path key="t" d="M255 150 L345 150 L375 185 L352 198 L345 190 L345 255 L255 255 L255 190 L248 198 L225 185 Z" fill="#ff9f1c" stroke="#7a4a00" strokeWidth="3" />,
  jumper: <path key="j" d="M255 150 L345 150 L388 240 L366 248 L345 200 L345 262 L255 262 L255 200 L234 248 L212 240 Z" fill="#06d6a0" stroke="#05775a" strokeWidth="3" />,
  jacket: <g key="k"><path d="M252 148 L298 148 L298 268 L252 268 L252 200 L230 252 L206 244 Z M302 148 L348 148 L394 244 L370 252 L348 200 L348 268 L302 268 Z" fill="#1d6fa5" stroke="#0b3c5d" strokeWidth="3" /></g>,
  dress: <path key="d" d="M262 150 L338 150 L350 200 L385 320 L215 320 L250 200 Z" fill="#9b5de5" stroke="#5a189a" strokeWidth="3" />,
  skirt: <path key="s" d="M258 255 L342 255 L372 310 L228 310 Z" fill="#f15bb5" stroke="#9d174d" strokeWidth="3" />,
  jeans: <path key="n" d="M256 255 L344 255 L340 345 L308 345 L300 285 L292 345 L260 345 Z" fill="#3a86ff" stroke="#1e3a8a" strokeWidth="3" />,
  socks: <g key="o" fill="#fff" stroke="#9ca3af" strokeWidth="3"><rect x="262" y="335" width="26" height="22" rx="6" /><rect x="312" y="335" width="26" height="22" rx="6" /></g>,
  /* Grade 2 (unit «It's windy!») */
  trousers: <path key="tr" d="M256 255 L344 255 L342 340 L310 340 L300 280 L290 340 L258 340 Z" fill="#6b7280" stroke="#374151" strokeWidth="3" />,
  shorts: <path key="sh" d="M256 255 L344 255 L346 300 L306 300 L300 278 L294 300 L254 300 Z" fill="#2a9d8f" stroke="#155e56" strokeWidth="3" />,
  coat: <g key="c"><path d="M250 146 L298 146 L298 300 L246 300 L250 200 L228 258 L204 250 Z M302 146 L350 146 L396 250 L372 258 L350 200 L354 300 L302 300 Z" fill="#e9c46a" stroke="#8a6d1d" strokeWidth="3" /><circle cx="300" cy="190" r="5" fill="#8a6d1d" /><circle cx="300" cy="230" r="5" fill="#8a6d1d" /></g>,
  shoes: <g key="sz" fill="#264653" stroke="#0b1d24" strokeWidth="3"><path d="M256 340 L290 340 L292 360 L244 360 Z" /><path d="M310 340 L344 340 L356 360 L308 360 Z" /></g>,
  hat: <path key="h" d="M250 70 Q300 20 350 70 L372 78 L228 78 Z" fill="#e63946" stroke="#7f1d1d" strokeWidth="3" />,
  boots: <g key="b" fill="#8a5a2b" stroke="#4a2c10" strokeWidth="3"><path d="M258 330 L290 330 L292 362 L246 362 L246 350 L258 348 Z" /><path d="M310 330 L342 330 L354 348 L354 362 L308 362 Z" /></g>,
};
const CLOTH_ORDER = ["socks", "shoes", "boots", "jeans", "trousers", "shorts", "skirt", "t-shirt", "jumper", "dress", "jacket", "coat", "hat"];
function BuildLab(a: SApi) {
  const dress = a.mode === "dress";
  const [on, setOn] = useState<Set<string>>(new Set()), [last, setLast] = useState<string | null>(null);
  const keys = (dress ? CLOTH_ORDER : BODY_ORDER).filter((k) => a.has(k));
  const tap = (k: string) => { setOn((o) => { const n = new Set(o); if (dress && n.has(k)) n.delete(k); else n.add(k); return n; }); setLast(k); a.say(k); a.mark(k); };
  return (<>
    <svg viewBox="0 0 600 380" className="w-full select-none rounded-2xl" style={{ background: dress ? "#fff4e6" : "#eef7ff" }}>
      {dress ? (<g>
        <circle cx="300" cy="100" r="48" fill="#f2c8a0" stroke="#8a5a2b" strokeWidth="3" />
        <path d="M252 95 Q256 40 300 42 Q344 40 348 95 Q330 70 300 72 Q270 70 252 95 Z" fill="#4a2c10" />
        <circle cx="284" cy="100" r="5" /><circle cx="316" cy="100" r="5" /><path d="M285 120 Q300 132 315 120" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <rect x="262" y="150" width="76" height="110" rx="20" fill="#f2c8a0" opacity=".55" />
        <line x1="280" y1="260" x2="276" y2="345" stroke="#f2c8a0" strokeWidth="18" strokeLinecap="round" /><line x1="320" y1="260" x2="324" y2="345" stroke="#f2c8a0" strokeWidth="18" strokeLinecap="round" />
        {CLOTH_ORDER.filter((k) => on.has(k)).map((k) => CLOTH[k])}
      </g>) : (<g>
        <g opacity=".18" fill="none" stroke="#1f2937" strokeWidth="3" strokeDasharray="8 6"><circle cx="300" cy="100" r="55" /><rect x="250" y="150" width="100" height="120" rx="40" /></g>
        {BODY_ORDER.filter((k) => on.has(k)).map((k) => BODY[k])}
      </g>)}
      {last && <Tx x={dress ? 110 : 490} y={50} s={30} c="#c2185b" w={800}>{last}</Tx>}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2" dir="ltr">
      {keys.map((k) => <Btn key={k} on={on.has(k)} onClick={() => tap(k)}>{a.done.has(k) ? "✓ " : ""}{k}</Btn>)}
    </div>
  </>);
}

export const SOCIAL_LABS: Record<string, (a: SApi) => ReactNode> = {
  sort: (a) => <Sorter a={a} />, day: (a) => <Sorter a={a} top={(last) => <DayScene last={last} />} />,
  compass: (a) => <CompassLab {...a} />, build: (a) => <BuildLab {...a} />, jordan: (a) => <JordanLab {...a} />, weather: (a) => <WeatherLab {...a} />,
  ...G1T1_SOCIAL, ...G1T1_ENGLISH, ...G2T1_SOCIAL, ...G2T1_ISLAMIC, ...G2T1_ENGLISH, ...G2T1_ARABIC, ...G3T1_SOCIAL, ...G4T1_SOCIAL, ...G3T1_ISLAMIC, ...G4T1_ISLAMIC, ...G3T1_ENGLISH, ...G4T1_ENGLISH, ...G2_SOCIAL, ...G3_SOCIAL, ...G4_SOCIAL, ...G4_ENGLISH,
};
