"use client";
/* Grade 3 term 1 social-studies activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   tidy       my room: drag the toys into the toy box, the books onto the shelf, and pull the blanket over the bed
 *   litter     a park after a picnic: carry each piece of rubbish to the right recycling bin
 *   resources  save the Earth's gifts: turn the dripping tap off, flip the light switch down, and carry the solar panel to the roof
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";

type P2 = [number, number];
const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(160, children.length * 8.2 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".78" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
/** Things the child carries; drop() answers where it lands (a point) or null to fly home. */
function useCarry(home: Record<string, P2>, drop: (k: string, x: number, y: number) => P2 | null) {
  const [pos, setPos] = useState<Record<string, P2>>(home), cur = useRef(pos); cur.current = pos;
  const [held, setHeld] = useState<string | null>(null), [put, setPut] = useState<Set<string>>(new Set()), putR = useRef(put);
  const grip = useSvgDrags((k, dx, dy) => { if (putR.current.has(k)) return; setHeld(k); const n: P2 = [cur.current[k][0] + dx, cur.current[k][1] + dy]; cur.current = { ...cur.current, [k]: n }; setPos(cur.current); },
    (k) => { if (putR.current.has(k)) return; setHeld(null); const [x, y] = cur.current[k]; const to = drop(k, x, y);
      if (to) { putR.current = new Set(putR.current).add(k); setPut(putR.current); setPos((p) => ({ ...p, [k]: to })); } else setPos((p) => ({ ...p, [k]: home[k] })); });
  return { pos, held, grip, put };
}

/* ------------------------------------------------------------------ tidy: my room */
const TOYS = ["car", "ball", "bear"], BOOKS = ["b0", "b1", "b2"];
const TD_HOME: Record<string, P2> = { car: [250, 360], ball: [340, 372], bear: [440, 350], b0: [140, 372], b1: [530, 372], b2: [600, 360] };
const BOX: P2 = [90, 300], SHELF = { x: 470, y: 130 };
function TidyLab(a: SApi) {
  const warn = useWarn(a.say);
  const [cover, setCover] = useState(0), cR = useRef(0);
  const { pos, grip, put } = useCarry(TD_HOME, (k, x, y) => {
    if (TOYS.includes(k)) { if (Math.abs(x - BOX[0]) < 70 && Math.abs(y - BOX[1]) < 60) { const n = TOYS.filter((q) => q === k || put.has(q)).length; chime(true); if (n === 3) { a.mark("toys"); a.say("toys"); } return [BOX[0] - 30 + TOYS.indexOf(k) * 30, BOX[1] - 30]; }
      if (Math.abs(x - SHELF.x - 60) < 90 && Math.abs(y - SHELF.y) < 40) warn("no-toy"); return null; }
    if (Math.abs(x - SHELF.x - 60) < 90 && Math.abs(y - SHELF.y) < 50) { const n = BOOKS.filter((q) => q === k || put.has(q)).length; chime(true); if (n === 3) { a.mark("books"); a.say("books"); } return [SHELF.x + 20 + BOOKS.indexOf(k) * 26, SHELF.y - 4]; }
    if (Math.abs(x - BOX[0]) < 70 && Math.abs(y - BOX[1]) < 60) warn("no-book"); return null;
  });
  const gripB = useSvgDrags((_k, dx) => { if (cR.current >= 1) return; cR.current = Math.max(0, Math.min(1, cR.current + dx / 180)); setCover(cR.current); if (cR.current >= 1) { a.mark("bed"); a.say("bed"); chime(true); } });
  const BCOL = ["#c0392b", "#2f6fd6", "#2fae5a"];
  const draw = (k: string, x: number, y: number): ReactNode => k === "car" ? <g><rect x={x - 26} y={y - 18} width="52" height="16" rx="5" fill="#e74c3c" /><path d={`M${x - 14} ${y - 18} l6 -12 h18 l6 12z`} fill="#c0392b" /><path d={`M${x - 8} ${y - 18} l4 -9 h8 v9z`} fill="#bfe3ff" /><circle cx={x - 14} cy={y - 1} r="7" fill="#222" /><circle cx={x + 14} cy={y - 1} r="7" fill="#222" /></g>
    : k === "ball" ? <g><circle cx={x} cy={y - 16} r="16" fill="#f4d03f" /><path d={`M${x - 16} ${y - 16} q16 -10 32 0 M${x} ${y - 32} q-8 16 0 32`} stroke="#e67e22" strokeWidth="3" fill="none" /></g>
    : k === "bear" ? <g><circle cx={x - 12} cy={y - 50} r="8" fill="#a0522d" /><circle cx={x + 12} cy={y - 50} r="8" fill="#a0522d" /><circle cx={x} cy={y - 40} r="16" fill="#b5651d" /><ellipse cx={x} cy={y - 14} rx="18" ry="16" fill="#b5651d" /><ellipse cx={x} cy={y - 34} rx="7" ry="5" fill="#e8c39e" /><circle cx={x - 6} cy={y - 44} r="2" fill="#111" /><circle cx={x + 6} cy={y - 44} r="2" fill="#111" /></g>
    : <g><rect x={x - 10} y={y - 46} width="20" height="46" rx="2" fill={BCOL[BOOKS.indexOf(k)]} /><rect x={x - 10} y={y - 38} width="20" height="5" fill="#fff" opacity=".6" /></g>;
  const done = a.done.has("toys") && a.done.has("books") && a.done.has("bed");
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="td-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdebd3" /><stop offset="1" stopColor="#f6d9b4" /></linearGradient>
      <linearGradient id="td-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9935a" /><stop offset="1" stopColor="#9c6b3a" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#td-wall)" /><rect y="320" width="640" height="80" fill="url(#td-floor)" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={i * 100} y1="320" x2={i * 100 - 40} y2="400" stroke="#8a5a2b" strokeOpacity=".3" />)}
    {/* window with the morning sun */}
    <rect x="200" y="40" width="130" height="100" rx="6" fill="#bfe3ff" stroke="#fff" strokeWidth="8" /><circle cx="300" cy="70" r="16" fill="#ffd23f" /><path d="M265 40 v100 M200 90 h130" stroke="#fff" strokeWidth="5" />
    {/* the shelf */}
    <rect x={SHELF.x} y={SHELF.y} width="140" height="10" fill="#8a5a2b" /><path d={`M${SHELF.x + 10} ${SHELF.y + 10} l10 16 M${SHELF.x + 130} ${SHELF.y + 10} l-10 16`} stroke="#6b4220" strokeWidth="4" />
    {!a.done.has("books") && <rect x={SHELF.x + 6} y={SHELF.y - 52} width="128" height="50" rx="6" fill="none" stroke="#8a5a2b" strokeDasharray="6 5" strokeOpacity=".6" />}
    {/* the bed */}
    <rect x="240" y="230" width="240" height="70" rx="8" fill="#f8f9fb" stroke="#c7ccd6" strokeWidth="2" /><rect x="228" y="190" width="18" height="130" rx="4" fill="#8a5a2b" /><rect x="476" y="240" width="14" height="80" rx="4" fill="#8a5a2b" />
    <ellipse cx="280" cy="232" rx="32" ry="14" fill="#fff" stroke="#c7ccd6" />
    <g {...gripB("blanket")}><path d={`M${300 - (1 - cover) * 0} 238 h${60 + cover * 120} q8 30 0 62 h${-(60 + cover * 120)}z`} fill="#4f7fd6" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={312 + i * (10 + cover * 20)} cy={262 + (i % 2) * 14} r="4" fill="#fff" opacity=".6" />)}
      {cover < 1 && <path d={`M${370 + cover * 120} 246 q30 -6 40 30 q-14 20 -40 24z`} fill="#3d68b8" />}</g>
    {/* the toy box */}
    <rect x={BOX[0] - 60} y={BOX[1] - 40} width="120" height="62" rx="6" fill="#d98c3a" stroke="#8a5a2b" strokeWidth="3" /><rect x={BOX[0] - 60} y={BOX[1] - 48} width="120" height="12" rx="4" fill="#e9a65a" stroke="#8a5a2b" strokeWidth="3" />
    <text x={BOX[0]} y={BOX[1] + 4} fontSize="14" fontWeight="800" fill="#fff" textAnchor="middle">صندوقُ الألعاب</text>
    {[...TOYS, ...BOOKS].map((k) => <g key={k} {...grip(k)}><rect x={pos[k][0] - 30} y={pos[k][1] - 60} width="60" height="64" fill="transparent" />{draw(k, pos[k][0], pos[k][1])}</g>)}
    <Pill x={320} y={24}>{done ? "غرفتي مرتّبة! أنا أحافظُ على غرفتي" : !a.done.has("toys") ? "👆 اسحب الألعاب إلى صندوق الألعاب" : !a.done.has("books") ? "👆 ضع الكتب على الرفّ" : "👆 اسحب البطّانية لترتّب السرير"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ litter: recycle in the park */
const BINS: Record<string, { x: number; c: string; t: string }> = { paper: { x: 400, c: "#2f6fd6", t: "ورق" }, plastic: { x: 490, c: "#f2b705", t: "بلاستيك" }, food: { x: 580, c: "#2e8b57", t: "بقايا طعام" } };
const TRASH: [string, string, P2][] = [["news", "paper", [70, 330]], ["box", "paper", [250, 360]], ["bottle", "plastic", [150, 350]], ["cup", "plastic", [320, 340]], ["peel", "food", [200, 300]], ["apple", "food", [100, 380]]];
function LitterLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const home = Object.fromEntries(TRASH.map(([k, , p]) => [k, p])) as Record<string, P2>;
  const { pos, grip, put } = useCarry(home, (k, x, y) => {
    const want = TRASH.find((q) => q[0] === k)![1], bin = Object.keys(BINS).find((b) => Math.abs(x - BINS[b].x) < 42 && y > 190 && y < 345);
    if (!bin) return null;
    if (bin !== want) { warn(`no-${want}`); return null; }
    chime(true); const left = TRASH.filter((q) => q[1] === want && q[0] !== k && !put.has(q[0])).length;
    if (left === 0) { a.mark(want); a.say(want); } else a.say("ok");
    return [BINS[bin].x, 1000];
  });
  const draw = (k: string, x: number, y: number) => k === "news" ? <g><path d={`M${x - 22} ${y - 4} l4 -18 l38 4 l-4 18z`} fill="#eceff1" stroke="#90a4ae" /><path d={`M${x - 14} ${y - 14} h20 M${x - 15} ${y - 9} h24`} stroke="#78909c" /></g>
    : k === "box" ? <g><path d={`M${x - 20} ${y} v-22 h40 v22z`} fill="#c8a165" stroke="#8a6a3a" /><path d={`M${x - 20} ${y - 22} l8 -8 h40 l-8 8z`} fill="#d8b47a" stroke="#8a6a3a" /></g>
    : k === "bottle" ? <g transform={`rotate(70 ${x} ${y - 8})`}><rect x={x - 8} y={y - 36} width="16" height="36" rx="5" fill="#9fd3f5" fillOpacity=".8" stroke="#5ea7d6" /><rect x={x - 4} y={y - 44} width="8" height="9" fill="#2f6fd6" /></g>
    : k === "cup" ? <g><path d={`M${x - 12} ${y - 26} h24 l-3 26 h-18z`} fill="#fff" stroke="#b0bec5" /><path d={`M${x - 12} ${y - 20} h24`} stroke="#e57373" strokeWidth="3" /></g>
    : k === "peel" ? <g><path d={`M${x - 18} ${y} q8 -24 18 -4 q8 -22 18 4 q-18 6 -36 0z`} fill="#f4d03f" stroke="#c9a227" /></g>
    : <g><path d={`M${x - 8} ${y - 18} q8 -8 16 0 q4 10 -2 18 h-12 q-6 -8 -2 -18z`} fill="#e8c39e" stroke="#c0392b" strokeWidth="2" /><path d={`M${x} ${y - 20} v-6`} stroke="#5a3a1a" strokeWidth="2" /></g>;
  const done = ["paper", "plastic", "food"].every((b) => a.done.has(b));
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="lt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4f2" /><stop offset="1" stopColor="#e3f4ff" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#lt-sky)" /><path d="M0 180 q160 -40 320 -10 t320 0 v230 h-640z" fill="#8cc35a" /><path d="M0 250 q300 -20 640 0 v150 h-640z" fill="#7bb34c" />
    {/* trees, swings and a bench */}
    {[[60, 190], [560, 180]].map(([x, y], i) => <g key={i}><rect x={x - 7} y={y - 10} width="14" height="60" fill="#6b4220" /><circle cx={x} cy={y - 30} r="40" fill="#3f8f3a" /><circle cx={x - 20} cy={y - 14} r="26" fill="#4ea347" /><circle cx={x + 18} cy={y - 50} r="22" fill="#5bb453" /></g>)}
    <path d="M200 240 v-90 h120 v90" stroke="#d33a2c" strokeWidth="6" fill="none" /><g transform={`rotate(${Math.sin(t * 1.6) * 12} 240 150)`}><path d="M240 150 v60" stroke="#555" strokeWidth="2" /><rect x="228" y="210" width="24" height="6" fill="#2f6fd6" /></g>
    <g transform={`rotate(${Math.sin(t * 1.6 + 1) * 12} 290 150)`}><path d="M290 150 v60" stroke="#555" strokeWidth="2" /><rect x="278" y="210" width="24" height="6" fill="#f2b705" /></g>
    {/* the bins */}
    {Object.entries(BINS).map(([id, b]) => (<g key={id}><path d={`M${b.x - 34} 240 h68 l-6 80 h-56z`} fill={b.c} stroke="#0003" strokeWidth="2" /><rect x={b.x - 38} y="228" width="76" height="14" rx="4" fill={b.c} stroke="#0003" />
      <text x={b.x} y="276" fontSize="22" textAnchor="middle" fill="#fff">♻</text><text x={b.x} y="304" fontSize="12" fontWeight="800" textAnchor="middle" fill="#fff">{b.t}</text>
      {a.done.has(id) && <text x={b.x} y="218" fontSize="18" textAnchor="middle">✅</text>}</g>))}
    {TRASH.map(([k]) => !put.has(k) && <g key={k} {...grip(k)}><circle cx={pos[k][0]} cy={pos[k][1] - 14} r="30" fill="transparent" />{draw(k, pos[k][0], pos[k][1])}</g>)}
    <Pill x={320} y={26}>{done ? "حديقتُنا نظيفة! أحافظُ على المرافقِ العامّة" : "👆 اسحب كلّ نفاية إلى الحاوية المناسبة"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ resources: tap, light, sun */
function ResourcesLab(a: SApi) {
  const t = useT();
  const [tap, setTap] = useState(0), tR = useRef(0), lastA = useRef<number | null>(null);
  const [sw, setSw] = useState(0), sR = useRef(0);
  const [panel, setPanel] = useState<P2>([90, 360]), pR = useRef(panel);
  const TAP: P2 = [470, 170];
  const grip = useSvgDrags((k, dx, dy, x, y) => {
    if (k === "tap") { if (tR.current >= 1) return; const A = Math.atan2(y - TAP[1], x - TAP[0]); if (lastA.current !== null) { let d = A - lastA.current; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; tR.current = Math.max(0, Math.min(1, tR.current + Math.abs(d) / (2 * Math.PI))); setTap(tR.current); if (tR.current >= 1) { a.mark("tap"); a.say("tap"); chime(true); } } lastA.current = A; return; }
    if (k === "sw") { if (sR.current >= 1) return; sR.current = Math.max(0, Math.min(1, sR.current + dy / 40)); setSw(sR.current); if (sR.current >= 1) { a.mark("light"); a.say("light"); chime(true); } return; }
    if (a.done.has("sun")) return; const p: P2 = [pR.current[0] + dx, pR.current[1] + dy]; pR.current = p; setPanel(p);
  }, (k) => { if (k === "tap") lastA.current = null;
    if (k === "panel" && !a.done.has("sun")) { if (Math.abs(pR.current[0] - 200) < 70 && Math.abs(pR.current[1] - 112) < 50) { pR.current = [200, 112]; setPanel(pR.current); a.mark("sun"); a.say("sun"); chime(true); } else { pR.current = [90, 360]; setPanel(pR.current); } } });
  const on = a.done.has("sun"), dark = !on && sw >= 1;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="rs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb9ee" /><stop offset="1" stopColor="#dff2ff" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#rs-sky)" />
    <g transform={`translate(560 60) rotate(${t * 20})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -46 l5 10 h-10z" fill="#ffcf33" transform={`rotate(${i * 36})`} />)}<circle r="30" fill="#ffd23f" /></g>
    <path d="M0 330 h640 v70 h-640z" fill="#8cc35a" />
    {/* the house with its roof (the solar panel goes there) and the room inside */}
    <path d="M90 170 L200 90 L310 170z" fill="#b5523b" stroke="#7a3322" strokeWidth="3" /><rect x="100" y="170" width="200" height="160" fill="#f3e3c3" stroke="#a88a5a" strokeWidth="3" />
    {!on && <rect x="150" y="92" width="100" height="40" rx="4" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="6 5" transform="rotate(-36 200 112)" />}
    <rect x="130" y="200" width="70" height="60" fill={on || sw < 1 ? "#fff6c9" : "#4b5563"} stroke="#fff" strokeWidth="5" />
    {(on || sw < 1) && <circle cx="165" cy="214" r="8" fill="#ffe066" />}
    <rect x="230" y="250" width="44" height="80" fill="#8a5a2b" /><circle cx="264" cy="290" r="3" fill="#f2c230" />
    {/* the light switch */}
    <rect x="220" y="196" width="34" height="48" rx="5" fill="#fff" stroke="#9ca3af" strokeWidth="2" />
    <g {...grip("sw")}><rect x="210" y="186" width="54" height="68" fill="transparent" /><rect x="230" y={204 + sw * 16} width="14" height="16" rx="3" fill={sw >= 1 ? "#9ca3af" : "#22c55e"} /></g>
    <text x="237" y="186" fontSize="11" textAnchor="middle" fill="#334155">{dark ? "مُطفأ" : "مُضاء"}</text>
    {/* the sink and the dripping tap */}
    <rect x="400" y="210" width="150" height="20" rx="6" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2" /><path d="M410 230 q65 60 130 0" fill="#d1d5db" stroke="#9ca3af" strokeWidth="2" /><rect x="466" y="250" width="14" height="80" fill="#cbd5e1" />
    <path d={`M${TAP[0]} ${TAP[1] + 10} v20 h30 v10`} stroke="#94a3b8" strokeWidth="10" fill="none" strokeLinejoin="round" />
    {tap < 1 && Array.from({ length: 4 }, (_, i) => { const ph = (t * (2 - tap * 1.5) + i / 4) % 1; return <path key={i} d={`M${TAP[0] + 30} ${TAP[1] + 46 + ph * 40} q-3 6 0 8 q3 -2 0 -8z`} fill="#3b9be0" opacity={1 - tap * 0.8} />; })}
    <g {...grip("tap")}><circle cx={TAP[0]} cy={TAP[1]} r="34" fill="transparent" /><g transform={`rotate(${tap * 360} ${TAP[0]} ${TAP[1]})`}><circle cx={TAP[0]} cy={TAP[1]} r="16" fill="#e5e7eb" stroke="#64748b" strokeWidth="3" />
      {[0, 90, 180, 270].map((r) => <rect key={r} x={TAP[0] - 4} y={TAP[1] - 30} width="8" height="18" rx="3" fill="#94a3b8" transform={`rotate(${r} ${TAP[0]} ${TAP[1]})`} />)}<circle cx={TAP[0]} cy={TAP[1]} r="5" fill={tap >= 1 ? "#22c55e" : "#3b82f6"} /></g></g>
    {/* the solar panel */}
    <g {...grip("panel")} transform={`rotate(${on ? -36 : 0} ${panel[0]} ${panel[1]})`}><rect x={panel[0] - 50} y={panel[1] - 20} width="100" height="40" rx="3" fill="#1e3a8a" stroke="#cbd5e1" strokeWidth="3" />
      {[1, 2, 3].map((i) => <line key={i} x1={panel[0] - 50 + i * 25} x2={panel[0] - 50 + i * 25} y1={panel[1] - 20} y2={panel[1] + 20} stroke="#93c5fd" strokeOpacity=".6" />)}<line x1={panel[0] - 50} x2={panel[0] + 50} y1={panel[1]} y2={panel[1]} stroke="#93c5fd" strokeOpacity=".6" />
      {on && <rect x={panel[0] - 50} y={panel[1] - 20} width="100" height="40" fill="#fff" opacity={0.15 + Math.sin(t * 3) * 0.1} />}</g>
    {on && <path d="M200 112 L560 60" stroke="#ffd23f" strokeWidth="3" strokeDasharray="8 8" strokeDashoffset={-t * 30} opacity=".7" />}
    <Pill x={320} y={24}>{!a.done.has("tap") ? "👆 أدر مقبض الصنبور بإصبعك لتغلقه" : !a.done.has("light") ? "👆 اسحب المفتاح إلى الأسفل لتطفئ الضوء" : !on ? "👆 ضع اللوح الشمسيّ على السطح" : "أحافظُ على الماءِ والكهرباء، وأستفيدُ من الشمس"}</Pill>
  </svg>);
}

export const G3T1_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  tidy: (a) => <TidyLab {...a} />, litter: (a) => <LitterLab {...a} />, resources: (a) => <ResourcesLab {...a} />,
};
