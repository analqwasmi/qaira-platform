"use client";
/* Grade 3 term 1 English activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   dayclock  a real wall clock: turn the minute hand with a finger (the hour hand follows, the sky outside changes)
 *             to each time in the task list; task ids are "HH:MM" in 24-hour time
 *   wardrobe  dress Sami for dress-up day: carry each piece of clothing onto him (socks before trainers)
 *   travel    off to work: pick up each worker (you hear how they go to work) and drop them on the right transport;
 *             task ids are "job:vehicle"
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";

type P2 = [number, number];
const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(160, children.length * 7.6 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".78" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };

/* ------------------------------------------------------------------ dayclock */
const CC: P2 = [430, 205], CR = 135;
const skyOf = (h: number) => h < 5 || h >= 20 ? ["#0b1640", "#25306b"] : h < 8 ? ["#f7a35c", "#fde2b5"] : h < 16 ? ["#5fb2ef", "#cfeafd"] : h < 18 ? ["#f2b35c", "#fbe0b0"] : ["#6b4c9a", "#e79b6a"];
const partOf = (h: number) => h < 5 || h >= 20 ? "night" : h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
function DayClockLab(a: SApi) {
  const warn = useWarn(a.say);
  const items = a.items ?? [], order = items.map((i) => i.id);
  const [m, setM] = useState(6 * 60), mR = useRef(6 * 60), lastA = useRef<number | null>(null);
  const next = order.find((k) => !a.done.has(k));
  const grip = useSvgDrags((_k, _dx, _dy, x, y) => {
    const A = Math.atan2(x - CC[0], CC[1] - y); // 0 at 12 o'clock, clockwise
    if (lastA.current !== null) { let d = A - lastA.current; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; mR.current = (mR.current + (d / (2 * Math.PI)) * 60 + 1440) % 1440; setM(mR.current); }
    lastA.current = A;
  }, () => {
    lastA.current = null; mR.current = Math.round(mR.current / 5) * 5 % 1440; setM(mR.current);
    if (!next) return; const [hh, mm] = next.split(":").map(Number), want = hh * 60 + mm;
    if (Math.abs((mR.current % 720) - (want % 720)) < 1) { mR.current = want; setM(want); a.mark(next); a.say(next); chime(true); }
    else warn("try");
  });
  const minA = ((m % 60) / 60) * 360, hrA = ((m % 720) / 720) * 360, h = Math.floor(m / 60);
  const [s0, s1] = skyOf(h), hand = (deg: number, len: number) => [CC[0] + Math.sin((deg * Math.PI) / 180) * len, CC[1] - Math.cos((deg * Math.PI) / 180) * len];
  const [mx, my] = hand(minA, CR - 22), [hx, hy] = hand(hrA, CR - 62);
  const cur = items.find((i) => i.id === next);
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="dc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s0} /><stop offset="1" stopColor={s1} /></linearGradient>
      <radialGradient id="dc-face" cx=".45" cy=".4" r=".7"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e9edf2" /></radialGradient>
      <linearGradient id="dc-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4ead8" /><stop offset="1" stopColor="#e6d6b8" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#dc-wall)" />
    {/* the window: the sky follows the clock */}
    <rect x="34" y="70" width="210" height="190" rx="8" fill="url(#dc-sky)" stroke="#fff" strokeWidth="10" />
    {h >= 5 && h < 20 ? <circle cx={60 + ((h - 5) / 15) * 160} cy={200 - Math.sin(((h - 5) / 15) * Math.PI) * 100} r="18" fill="#ffd23f" />
      : <g><circle cx="190" cy="110" r="16" fill="#f5f3ce" /><circle cx="198" cy="104" r="14" fill="#0b1640" />{[[70, 100], [110, 140], [160, 180], [90, 210]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2" fill="#fff" />)}</g>}
    <path d="M34 230 q50 -30 105 -6 q55 24 105 -10 V260 H34z" fill="#5e9e4a" opacity=".9" /><path d="M139 70 v190 M34 165 h210" stroke="#fff" strokeWidth="6" />
    <text x="139" y="292" fontSize="22" fontWeight="800" textAnchor="middle" fill="#334155">{`in the ${partOf(h)}`.replace("in the night", "at night")}</text>
    {/* the clock */}
    <circle cx={CC[0] + 4} cy={CC[1] + 6} r={CR + 14} fill="#0002" /><circle cx={CC[0]} cy={CC[1]} r={CR + 14} fill="#7a4e24" /><circle cx={CC[0]} cy={CC[1]} r={CR} fill="url(#dc-face)" />
    {Array.from({ length: 60 }, (_, i) => { const [x1, y1] = hand(i * 6, CR - (i % 5 ? 8 : 16)), [x2, y2] = hand(i * 6, CR - 3); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#334155" strokeWidth={i % 5 ? 1.5 : 4} />; })}
    {Array.from({ length: 12 }, (_, i) => { const [x, y] = hand((i + 1) * 30, CR - 34); return <text key={i} x={x} y={y} fontSize="22" fontWeight="800" textAnchor="middle" dominantBaseline="central" fill="#1f2937" direction="ltr">{i + 1}</text>; })}
    <line x1={CC[0]} y1={CC[1]} x2={hx} y2={hy} stroke="#1f2937" strokeWidth="10" strokeLinecap="round" />
    <line x1={CC[0]} y1={CC[1]} x2={mx} y2={my} stroke="#c0392b" strokeWidth="6" strokeLinecap="round" />
    <circle cx={CC[0]} cy={CC[1]} r="9" fill="#1f2937" />
    <g {...grip("minute")}><circle cx={mx} cy={my} r="30" fill="transparent" /><circle cx={mx} cy={my} r="14" fill="#c0392b" stroke="#fff" strokeWidth="3" /></g>
    {/* what to set next */}
    <rect x="34" y="310" width="210" height="62" rx="14" fill="#fff" stroke="#e2e8f0" />
    <text x="139" y="332" fontSize="13" fill="#64748b" textAnchor="middle">{next ? "Set the clock:" : "All done!"}</text>
    <text x="139" y="356" fontSize="17" fontWeight="800" fill="#0f172a" textAnchor="middle">{cur ? cur.t : next ? next : "Great job! ⭐"}</text>
    <Pill x={320} y={26}>{next ? "👆 Turn the red minute hand" : "You can tell the time!"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ wardrobe */
const CLOTHES: [string, P2][] = [["shirt", [70, 120]], ["jeans", [70, 250]], ["socks", [70, 360]], ["trainers", [570, 360]], ["scarf", [570, 120]], ["cap", [570, 240]]];
const BODY: P2 = [320, 230];
function WardrobeLab(a: SApi) {
  const warn = useWarn(a.say), t = useT();
  const home = Object.fromEntries(CLOTHES) as Record<string, P2>;
  const [pos, setPos] = useState(home), cur = useRef(home);
  const grip = useSvgDrags((k, dx, dy) => { if (a.done.has(k)) return; cur.current = { ...cur.current, [k]: [cur.current[k][0] + dx, cur.current[k][1] + dy] }; setPos(cur.current); },
    (k) => { if (a.done.has(k)) return; const [x, y] = cur.current[k];
      if (Math.abs(x - BODY[0]) < 110 && Math.abs(y - BODY[1]) < 170) {
        if (k === "trainers" && !a.done.has("socks")) { warn("socks-first"); }
        else { a.mark(k); a.say(k); chime(true); }
      }
      cur.current = { ...cur.current, [k]: home[k] }; setPos(cur.current); });
  const on = (k: string) => a.done.has(k);
  const icon = (k: string, x: number, y: number): ReactNode => k === "shirt" ? <g><path d={`M${x - 34} ${y - 26} l18 -10 h32 l18 10 l12 22 l-16 8 l-6 -10 v44 h-48 v-44 l-6 10 l-16 -8z`} fill="#2f80ed" /><path d={`M${x - 8} ${y - 36} l8 10 l8 -10`} fill="#fff" /></g>
    : k === "jeans" ? <g><path d={`M${x - 26} ${y - 34} h52 l4 70 h-22 l-8 -50 l-8 50 h-22z`} fill="#2c4a7c" /><path d={`M${x - 26} ${y - 26} h52`} stroke="#1f365c" strokeWidth="3" /></g>
    : k === "socks" ? <g>{[-14, 14].map((d) => <path key={d} d={`M${x + d - 8} ${y - 26} h16 v26 q0 10 -10 10 h-12 q-6 0 -6 -6 q0 -6 8 -8 h4z`} fill="#f2f2f2" stroke="#c0392b" strokeWidth="3" />)}</g>
    : k === "trainers" ? <g>{[-22, 22].map((d) => <g key={d}><path d={`M${x + d - 20} ${y} q0 -16 14 -16 l10 6 h12 q8 0 8 10 z`} fill="#f39c12" /><rect x={x + d - 20} y={y} width="44" height="6" rx="3" fill="#fff" /></g>)}</g>
    : k === "scarf" ? <g><path d={`M${x - 30} ${y - 10} q30 18 60 0 v12 q-30 18 -60 0z`} fill="#c0392b" /><path d={`M${x + 14} ${y + 4} l6 34 h-14 l-4 -32z`} fill="#a93226" /></g>
    : <g><path d={`M${x - 26} ${y + 4} q0 -30 26 -30 q26 0 26 30z`} fill="#27ae60" /><path d={`M${x} ${y + 4} h44 q4 6 -4 8 h-40z`} fill="#1e8449" /></g>;
  const [bx, by] = BODY, sway = Math.sin(t * 1.6) * 2;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="wd-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf2e3" /><stop offset="1" stopColor="#f3dcc0" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#wd-bg)" /><rect y="350" width="640" height="50" fill="#c9935a" />
    {/* wardrobe doors on both sides */}
    {[[0, 140], [500, 140]].map(([x, w], i) => <g key={i}><rect x={x} y="60" width={w} height="290" fill="#a0673a" /><rect x={x + 8} y="68" width={w - 16} height="274" fill="#b87b48" /><path d={`M${x + 12} 94 h${w - 24}`} stroke="#6b4220" strokeWidth="4" /></g>)}
    {/* Sami */}
    <g transform={`rotate(${sway} ${bx} ${by + 150})`}>
      <ellipse cx={bx} cy={by + 150} rx="70" ry="10" fill="#0002" />
      {/* legs and feet */}
      <rect x={bx - 26} y={by + 30} width="22" height="110" rx="10" fill="#f1c9a5" /><rect x={bx + 4} y={by + 30} width="22" height="110" rx="10" fill="#f1c9a5" />
      {on("jeans") && <path d={`M${bx - 32} ${by + 20} h64 l4 112 h-30 l-6 -84 l-6 84 h-30z`} fill="#2c4a7c" />}
      {on("socks") && [-15, 15].map((d) => <rect key={d} x={bx + d - 12} y={by + 122} width="24" height="22" rx="4" fill="#f2f2f2" stroke="#c0392b" strokeWidth="2" />)}
      {on("trainers") ? [-15, 15].map((d) => <g key={d}><path d={`M${bx + d - 16} ${by + 152} q0 -14 12 -14 l10 4 h10 q8 0 8 10z`} fill="#f39c12" /><rect x={bx + d - 16} y={by + 150} width="40" height="5" rx="2" fill="#fff" /></g>)
        : [-15, 15].map((d) => <ellipse key={d} cx={bx + d + 2} cy={by + 148} rx="14" ry="6" fill="#e8b48f" />)}
      {/* body */}
      <rect x={bx - 36} y={by - 50} width="72" height="84" rx="18" fill={on("shirt") ? "#2f80ed" : "#f1c9a5"} />
      {!on("shirt") && <rect x={bx - 36} y={by - 10} width="72" height="44" rx="10" fill="#e5e7eb" />}
      {on("shirt") && <path d={`M${bx - 8} ${by - 50} l8 12 l8 -12`} fill="#fff" />}
      <rect x={bx - 58} y={by - 44} width="22" height="70" rx="10" fill={on("shirt") ? "#2f80ed" : "#f1c9a5"} /><rect x={bx + 36} y={by - 44} width="22" height="70" rx="10" fill={on("shirt") ? "#2f80ed" : "#f1c9a5"} />
      <circle cx={bx - 47} cy={by + 32} r="10" fill="#f1c9a5" /><circle cx={bx + 47} cy={by + 32} r="10" fill="#f1c9a5" />
      {/* head */}
      <circle cx={bx} cy={by - 92} r="38" fill="#f1c9a5" /><path d={`M${bx - 38} ${by - 98} q4 -40 38 -40 q34 0 38 40 q-14 -16 -38 -18 q-24 2 -38 18z`} fill="#3b2a1a" />
      <circle cx={bx - 13} cy={by - 92} r="4" fill="#1f2937" /><circle cx={bx + 13} cy={by - 92} r="4" fill="#1f2937" /><path d={`M${bx - 12} ${by - 74} q12 10 24 0`} stroke="#9a3412" strokeWidth="3" fill="none" />
      {on("scarf") && <g><path d={`M${bx - 34} ${by - 56} q34 18 68 0 v14 q-34 18 -68 0z`} fill="#c0392b" /><path d={`M${bx + 16} ${by - 40} l8 40 h-16 l-4 -38z`} fill="#a93226" /></g>}
      {on("cap") && <g><path d={`M${bx - 38} ${by - 106} q0 -36 38 -36 q38 0 38 36z`} fill="#27ae60" /><path d={`M${bx} ${by - 106} h56 q4 8 -6 10 h-50z`} fill="#1e8449" /></g>}
    </g>
    {CLOTHES.map(([k]) => !on(k) && <g key={k} {...grip(k)}><rect x={pos[k][0] - 45} y={pos[k][1] - 45} width="90" height="90" fill="transparent" />{icon(k, pos[k][0], pos[k][1])}</g>)}
    <Pill x={320} y={26}>{CLOTHES.every(([k]) => on(k)) ? "You look cool, Sami!" : "👆 Drag the clothes onto Sami"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ travel: off to work */
const VEH: Record<string, P2> = { bus: [110, 330], car: [320, 330], motorbike: [530, 330], train: [110, 205], underground: [320, 205], boat: [530, 205] };
const WHO: Record<string, string> = { teacher: "👩‍🏫", doctor: "🧑‍⚕️", nurse: "👩‍⚕️", firefighter: "🧑‍🚒", astronaut: "🧑‍🚀", pilot: "🧑‍✈️", "police officer": "👮", builder: "👷", chef: "🧑‍🍳", artist: "🧑‍🎨" };
function Vehicle({ k, x, y, t, go }: { k: string; x: number; y: number; t: number; go: boolean }) {
  const dx = go ? Math.sin(t * 3) * 3 : 0;
  return <g transform={`translate(${x + dx} ${y})`}>
    {k === "bus" ? <g><rect x="-62" y="-40" width="124" height="48" rx="8" fill="#f4b400" /><rect x="-54" y="-32" width="92" height="18" rx="3" fill="#bfe3ff" /><rect x="44" y="-32" width="12" height="30" fill="#bfe3ff" /><circle cx="-36" cy="10" r="11" fill="#222" /><circle cx="36" cy="10" r="11" fill="#222" /></g>
      : k === "car" ? <g><rect x="-56" y="-22" width="112" height="28" rx="10" fill="#e74c3c" /><path d="M-34 -22 l14 -20 h40 l16 20z" fill="#c0392b" /><path d="M-26 -22 l9 -14 h16 v14z M6 -22 v-14 h14 l10 14z" fill="#bfe3ff" /><circle cx="-32" cy="8" r="11" fill="#222" /><circle cx="32" cy="8" r="11" fill="#222" /></g>
      : k === "motorbike" ? <g><circle cx="-34" cy="4" r="16" fill="none" stroke="#222" strokeWidth="6" /><circle cx="34" cy="4" r="16" fill="none" stroke="#222" strokeWidth="6" /><path d="M-34 4 L-6 -20 H20 L34 4 M-6 -20 L4 4 H20" stroke="#2563eb" strokeWidth="7" fill="none" strokeLinejoin="round" /><path d="M20 -20 l8 -14" stroke="#222" strokeWidth="5" /></g>
      : k === "train" ? <g><rect x="-66" y="-40" width="132" height="44" rx="10" fill="#16a34a" /><rect x="-56" y="-32" width="30" height="16" fill="#bfe3ff" /><rect x="-16" y="-32" width="30" height="16" fill="#bfe3ff" /><rect x="24" y="-32" width="30" height="16" fill="#bfe3ff" /><path d="M-70 10 H70" stroke="#6b7280" strokeWidth="4" /><circle cx="-40" cy="6" r="7" fill="#222" /><circle cx="40" cy="6" r="7" fill="#222" /></g>
      : k === "underground" ? <g><path d="M-74 10 V-30 q0 -34 74 -34 q74 0 74 34 V10z" fill="#374151" /><rect x="-58" y="-34" width="116" height="40" rx="8" fill="#dc2626" /><rect x="-50" y="-26" width="100" height="14" fill="#fde68a" /><circle cx="0" cy="-50" r="10" fill="#fff" stroke="#dc2626" strokeWidth="4" /><path d="M-12 -50 h24" stroke="#1e3a8a" strokeWidth="5" /></g>
      : <g><path d="M-74 0 q74 12 148 0" stroke="#2563eb" strokeWidth="10" fill="none" opacity=".5" /><path d="M-56 -14 h112 l-16 22 h-80z" fill="#f8fafc" stroke="#475569" strokeWidth="2" /><path d="M-6 -14 V-56 l34 36z" fill="#f97316" /></g>}
    <text x="0" y="40" fontSize="15" fontWeight="800" textAnchor="middle" fill="#1f2937">{k}</text>
  </g>;
}
function TravelLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const pairs = (a.items ?? []).map((i) => i.id.split(":") as [string, string]);
  const home = Object.fromEntries(pairs.map(([j], i) => [j, [60 + i * (520 / Math.max(1, pairs.length - 1)), 70] as P2])) as Record<string, P2>;
  const [pos, setPos] = useState(home), cur = useRef(home), asked = useRef("");
  const grip = useSvgDrags((k, dx, dy) => {
    const id = pairs.find(([j]) => j === k)!.join(":"); if (a.done.has(id)) return;
    if (asked.current !== k) { asked.current = k; a.say(`ask-${k}`); }
    cur.current = { ...cur.current, [k]: [cur.current[k][0] + dx, cur.current[k][1] + dy] }; setPos(cur.current);
  }, (k) => {
    asked.current = ""; const [, v] = pairs.find(([j]) => j === k)!, id = `${k}:${v}`; if (a.done.has(id)) return;
    const [x, y] = cur.current[k], hit = Object.keys(VEH).find((q) => Math.abs(x - VEH[q][0]) < 70 && Math.abs(y - VEH[q][1] + 20) < 50);
    if (hit === v) { a.mark(id); a.say(id); chime(true); cur.current = { ...cur.current, [k]: [VEH[v][0], VEH[v][1] - 52] }; }
    else { if (hit) warn("no"); cur.current = { ...cur.current, [k]: home[k] }; }
    setPos(cur.current);
  });
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="tv-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9bd3f5" /><stop offset="1" stopColor="#e8f6ff" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#tv-sky)" />
    <rect y="110" width="640" height="4" fill="#94a3b8" opacity=".5" />
    <rect x="0" y="218" width="425" height="6" fill="#6b7280" /><rect x="425" y="200" width="215" height="40" fill="#60a5fa" opacity=".7" />
    <rect y="342" width="640" height="58" fill="#4b5563" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 84 + 10} y="368" width="44" height="5" fill="#f8fafc" />)}
    {Object.entries(VEH).map(([k, [x, y]]) => <Vehicle key={k} k={k} x={x} y={y} t={t} go={pairs.some(([j, v]) => v === k && a.done.has(`${j}:${v}`))} />)}
    {pairs.map(([j]) => <g key={j} {...grip(j)}><circle cx={pos[j][0]} cy={pos[j][1]} r="30" fill="#fff" stroke="#f59e0b" strokeWidth="3" />
      <text x={pos[j][0]} y={pos[j][1] + 2} fontSize="30" textAnchor="middle" dominantBaseline="central">{WHO[j] ?? "🙂"}</text>
      <text x={pos[j][0]} y={pos[j][1] + 44} fontSize="12" fontWeight="800" textAnchor="middle" fill="#1f2937">{j}</text></g>)}
    <Pill x={320} y={24}>{pairs.every(([j, v]) => a.done.has(`${j}:${v}`)) ? "Off to work they go!" : "👆 Pick up a worker, listen, and drop them on their transport"}</Pill>
  </svg>);
}

export const G3T1_ENGLISH: Record<string, (a: SApi) => ReactNode> = {
  dayclock: (a) => <DayClockLab {...a} />, wardrobe: (a) => <WardrobeLab {...a} />, travel: (a) => <TravelLab {...a} />,
};
