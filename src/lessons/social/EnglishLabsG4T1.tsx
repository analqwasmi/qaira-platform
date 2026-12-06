"use client";
/* Grade 4 term 1 English activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   timetable  Hamed's school week: read each sentence ("We have Maths on Sundays at 8 o'clock.") and carry the subject
 *              card into the right day and time; items: id = subject key, t = the sentence, bin = "day:row" (0–4 : 0–3)
 *   picnic4    a picnic: carry each food or drink into its container (a can of lemonade, a bowl of soup …);
 *              items: id = container (can bottle bowl cup glass plate box bag), e/t = the food, bin = container
 *   compare    stretch the landscape with a finger: pull the mountain up until it is higher than the hill, the lake
 *              bottom down until it is deeper than the river, the river bank out until it is wider than the road
 *   jobs4      give each worker the thing they work with; they start working ("He's cutting some wood.");
 *              items: id = job, e/t = the tool, bin = job
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";

type P2 = [number, number];
const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(160, children.length * 7.6 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".8" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const Tx = ({ x, y, s = 13, c = "#1f2937", children }: { x: number; y: number; s?: number; c?: string; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight="700" textAnchor="middle" dominantBaseline="central" pointerEvents="none"
    style={{ paintOrder: "stroke", stroke: c === "#fff" ? "#0f172acc" : "#ffffffd8", strokeWidth: 3 }}>{children}</text>
);
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
/** cards that are carried by hand and spring home unless dropped well */
function useCarry(home: Record<string, P2>, drop: (k: string, p: P2) => P2 | null | undefined) {
  const [pos, setPos] = useState(home), cur = useRef(home); cur.current = { ...home, ...cur.current };
  const grip = useSvgDrags((k, dx, dy) => { const p = cur.current[k]; cur.current = { ...cur.current, [k]: [p[0] + dx, p[1] + dy] }; setPos(cur.current); },
    (k) => { const to = drop(k, cur.current[k]); cur.current = { ...cur.current, [k]: to ?? home[k] }; setPos(cur.current); });
  return { pos: { ...home, ...pos }, grip };
}

/* ------------------------------------------------------------------ timetable */
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], TIMES = ["8 o'clock", "9 o'clock", "10 o'clock", "11 o'clock"];
const SUBJ: Record<string, [string, string]> = { maths: ["Maths", "#2563eb"], science: ["Science", "#16a34a"], arabic: ["Arabic", "#b45309"], english: ["English", "#dc2626"],
  art: ["Art", "#db2777"], pe: ["PE", "#ea580c"], islamic: ["Islamic Studies", "#0f766e"], social: ["Social Studies", "#7c3aed"], digital: ["Digital Skills", "#0284c7"] };
const TT = { x0: 132, y0: 74, w: 98, h: 62 };
const cellAt = (p: P2) => { const c = Math.floor((p[0] - TT.x0) / TT.w), r = Math.floor((p[1] - TT.y0) / TT.h); return c >= 0 && c < 5 && r >= 0 && r < 4 ? `${c}:${r}` : null; };
const cellXY = (b: string): P2 => { const [c, r] = b.split(":").map(Number); return [TT.x0 + c * TT.w + TT.w / 2, TT.y0 + r * TT.h + TT.h / 2]; };
function SubjectCard({ k, e }: { k: string; e: string }) {
  const [name, col] = SUBJ[k] ?? [k, "#475569"];
  return <g><rect x="-46" y="-24" width="92" height="48" rx="10" fill="#fff" stroke={col} strokeWidth="3" /><rect x="-46" y="-24" width="92" height="12" rx="6" fill={col} />
    <text x="0" y="-1" fontSize="17" textAnchor="middle" dominantBaseline="central">{e}</text><text x="0" y="15" fontSize={name.length > 10 ? 9.5 : 12} fontWeight="800" fill="#1f2937" textAnchor="middle" dominantBaseline="central">{name}</text></g>;
}
function TimetableLab(a: SApi) {
  const warn = useWarn(a.say), items = a.items ?? [];
  const home = Object.fromEntries(items.map((it, i) => [it.id, [70 + i * (500 / Math.max(1, items.length - 1)), 384] as P2]));
  const { pos, grip } = useCarry(home, (k, p) => {
    if (a.done.has(k)) return cellXY(items.find((i) => i.id === k)!.bin);
    const c = cellAt(p); if (!c) return null;
    const it = items.find((i) => i.id === k)!;
    if (c === it.bin) { a.mark(k); a.say(k); chime(true); return cellXY(c); }
    warn("no"); return null;
  });
  const next = items.find((i) => !a.done.has(i.id));
  return (<svg viewBox="0 0 640 440" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="tt-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f1e4" /><stop offset="1" stopColor="#d6e5cf" /></linearGradient></defs>
    <rect width="640" height="440" fill="url(#tt-bg)" />
    {/* a cork board with the timetable pinned on it */}
    <rect x="14" y="44" width="612" height="306" rx="12" fill="#c8a47a" stroke="#8b6b45" strokeWidth="4" />
    <rect x="26" y="52" width="588" height="290" rx="6" fill="#fffdf6" />
    {DAYS.map((d, c) => <g key={d}><Tx x={TT.x0 + c * TT.w + TT.w / 2} y={63} s={13} c="#0f3a5f">{d}</Tx></g>)}
    {TIMES.map((t, r) => <g key={t}><Tx x={80} y={TT.y0 + r * TT.h + TT.h / 2} s={13} c="#0f3a5f">{t}</Tx></g>)}
    {Array.from({ length: 20 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); const hot = next && next.bin === `${c}:${r}` && false;
      return <rect key={i} x={TT.x0 + c * TT.w + 3} y={TT.y0 + r * TT.h + 3} width={TT.w - 6} height={TT.h - 6} rx="8" fill={hot ? "#fef3c7" : r % 2 ? "#f1f5f9" : "#fff"} stroke="#cbd5e1" />; })}
    {[[34, 56], [606, 56], [34, 336], [606, 336]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#dc2626" stroke="#7f1d1d" />)}
    {items.map((it) => <g key={it.id} {...grip(it.id)} transform={`translate(${pos[it.id][0]} ${pos[it.id][1]})`} style={{ cursor: "grab" }}><SubjectCard k={it.id} e={it.e} /></g>)}
    <Pill x={320} y={22}>{next ? next.t : "Hamed's timetable is ready!"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ picnic4 */
const CONT: Record<string, P2> = { can: [72, 296], bottle: [144, 296], bowl: [222, 306], cup: [300, 306], glass: [372, 298], plate: [446, 310], box: [520, 292], bag: [588, 296] };
function Container({ k, fill, e }: { k: string; fill: boolean; e: string }) {
  switch (k) {
    case "can": return <g><rect x="-18" y="-34" width="36" height="62" rx="6" fill="#facc15" stroke="#a16207" strokeWidth="2" /><ellipse cx="0" cy="-34" rx="18" ry="5" fill="#d4d4d8" stroke="#71717a" /><rect x="-18" y="-10" width="36" height="16" fill="#fde047" />{fill && <text y="0" fontSize="14" textAnchor="middle" dominantBaseline="central">{e}</text>}</g>;
    case "bottle": return <g><path d="M-8 -48 h16 v12 q14 8 14 22 v42 q0 6 -6 6 h-32 q-6 0 -6 -6 v-42 q0 -14 14 -22z" fill={fill ? "#bae6fd" : "#e0f2fe"} fillOpacity=".8" stroke="#0284c7" strokeWidth="2" /><rect x="-9" y="-54" width="18" height="8" rx="2" fill="#2563eb" />{fill && <path d="M-14 -8 h28 v32 h-28z" fill="#38bdf8" opacity=".5" />}</g>;
    case "bowl": return <g><path d="M-38 -8 h76 q-4 34 -38 36 q-34 -2 -38 -36z" fill="#fef3c7" stroke="#b45309" strokeWidth="2" /><ellipse cx="0" cy="-8" rx="38" ry="8" fill={fill ? "#f97316" : "#fde68a"} stroke="#b45309" />{fill && <text y="-12" fontSize="18" textAnchor="middle" dominantBaseline="central">{e}</text>}</g>;
    case "cup": return <g><ellipse cx="0" cy="24" rx="30" ry="7" fill="#fff" stroke="#94a3b8" /><path d="M-20 -14 h40 l-4 34 h-32z" fill="#fff" stroke="#64748b" strokeWidth="2" /><path d="M20 -6 q14 0 12 12 q-2 8 -14 8" stroke="#64748b" strokeWidth="3" fill="none" /><ellipse cx="0" cy="-14" rx="20" ry="5" fill={fill ? "#78350f" : "#f1f5f9"} stroke="#64748b" />{fill && [0, 1].map((i) => <path key={i} d={`M${-6 + i * 10} -22 q-5 -8 0 -16`} stroke="#94a3b8" strokeWidth="2" fill="none" />)}</g>;
    case "glass": return <g><path d="M-18 -36 h36 l-4 64 h-28z" fill="#e2e8f0" fillOpacity=".5" stroke="#64748b" strokeWidth="2" />{fill && <path d="M-16 -18 h32 l-3 44 h-26z" fill="#fff" stroke="#e2e8f0" />}</g>;
    case "plate": return <g><ellipse cx="0" cy="10" rx="40" ry="13" fill="#fff" stroke="#94a3b8" strokeWidth="2" /><ellipse cx="0" cy="10" rx="28" ry="8" fill="none" stroke="#cbd5e1" />{fill && <text y="2" fontSize="22" textAnchor="middle" dominantBaseline="central">{e}</text>}</g>;
    case "box": return <g><path d="M-22 -40 h44 v70 h-44z" fill="#f97316" stroke="#9a3412" strokeWidth="2" /><path d="M-22 -40 l8 -8 h44 l-8 8z M22 -40 l8 -8 v70 l-8 8z" fill="#ea580c" stroke="#9a3412" /><rect x="-16" y="-30" width="32" height="20" rx="3" fill="#fff7ed" /><text y="-20" fontSize="9" fontWeight="800" fill="#9a3412" textAnchor="middle" dominantBaseline="central">{fill ? "CEREAL" : "BOX"}</text>{fill && <text y="10" fontSize="16" textAnchor="middle" dominantBaseline="central">{e}</text>}</g>;
    case "bag": return <g><path d="M-22 -30 h44 l6 60 h-56z" fill="#d6b27c" stroke="#8b6b45" strokeWidth="2" /><path d="M-22 -30 l6 -8 h32 l6 8" fill="#c79d62" stroke="#8b6b45" />{fill && <text y="-30" fontSize="20" textAnchor="middle" dominantBaseline="central">{e}</text>}</g>;
    default: return null;
  }
}
function PicnicLab(a: SApi) {
  const warn = useWarn(a.say), items = a.items ?? [], t = useT();
  const home = Object.fromEntries(items.map((it, i) => [it.id, [60 + (i % 4) * 150 + (i >= 4 ? 70 : 0), 78 + Math.floor(i / 4) * 64] as P2]));
  const { pos, grip } = useCarry(home, (k, p) => {
    if (a.done.has(k)) return null;
    const it = items.find((i) => i.id === k)!;
    const hit = Object.entries(CONT).find(([, c]) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 38);
    if (!hit) return null;
    if (hit[0] === it.bin) { a.mark(k); a.say(k); chime(true); return [-400, -400]; }
    warn("no"); return null;
  });
  const conts = Object.keys(CONT).filter((k) => items.some((i) => i.bin === k));
  return (<svg viewBox="0 0 640 420" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="pc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ed8f7" /><stop offset="1" stopColor="#e3f4fb" /></linearGradient>
      <pattern id="pc-check" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#fff" /><rect width="14" height="14" fill="#ef4444" /><rect x="14" y="14" width="14" height="14" fill="#ef4444" /></pattern></defs>
    <rect width="640" height="420" fill="url(#pc-sky)" /><circle cx={570 + Math.sin(t / 4) * 3} cy="54" r="26" fill="#fde047" opacity=".9" />
    <path d="M0 180 q160 -40 320 0 t320 -10 v250 h-640z" fill="#86c26b" /><path d="M0 220 q200 -30 640 0 v200 h-640z" fill="#6fae57" />
    {[[40, 170], [600, 165]].map(([x, y], i) => <g key={i}><rect x={x - 6} y={y - 20} width="12" height="40" fill="#7c5a2e" /><circle cx={x} cy={y - 34} r="28" fill="#3f8a3a" /><circle cx={x - 14} cy={y - 24} r="18" fill="#4a9a44" /></g>)}
    {/* the picnic blanket and the containers on it */}
    <path d="M30 250 L610 250 L636 380 L4 380 Z" fill="url(#pc-check)" opacity=".92" stroke="#b91c1c" strokeWidth="2" />
    {conts.map((k, ci) => { const it = items.find((i) => i.bin === k)!; const f = a.done.has(it.id);
      return <g key={k} transform={`translate(${CONT[k][0]} ${CONT[k][1]})`}><ellipse cx="0" cy="32" rx="30" ry="6" fill="#0002" /><Container k={k} fill={f} e={it.e} />
        <Tx x={0} y={ci % 2 ? 72 : 50} s={10.5} c={f ? "#065f46" : "#334155"}>{f ? `a ${k} of ${it.t}` : `a ${k}`}</Tx></g>; })}
    {/* food and drink to carry */}
    {items.map((it) => !a.done.has(it.id) && <g key={it.id} {...grip(it.id)} transform={`translate(${pos[it.id][0]} ${pos[it.id][1]})`} style={{ cursor: "grab" }}>
      <rect x="-52" y="-22" width="104" height="44" rx="22" fill="#fff" stroke="#f59e0b" strokeWidth="2.5" /><text x="-30" y="0" fontSize="20" textAnchor="middle" dominantBaseline="central">{it.e}</text>
      <text x="12" y="0" fontSize={it.t.length > 9 ? 11 : 13} fontWeight="800" fill="#1f2937" textAnchor="middle" dominantBaseline="central">{it.t}</text></g>)}
    <Pill x={320} y={22}>{items.every((i) => a.done.has(i.id)) ? "There's a lot of food at our picnic!" : "👆 Put each food or drink in its container"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ compare */
function CompareLab(a: SApi) {
  const t = useT();
  const [peak, setPeak] = useState(250), pR = useRef(250);         // the mountain's top (the hill's top is at 190)
  const [depth, setDepth] = useState(232), dR = useRef(232);       // the lake's bottom (the river's bottom is at 262)
  const [width, setWidth] = useState(40), wR = useRef(40);         // the river's width (the road is 70 wide)
  const fin = (k: string) => { if (a.done.has(k)) return; a.mark(k); a.say(k); chime(true); };
  const grip = useSvgDrags((k, _dx, dy, x) => {
    if (k === "peak" && !a.done.has("high")) { pR.current = Math.max(90, Math.min(300, pR.current + dy)); setPeak(pR.current); }
    if (k === "lake" && !a.done.has("deep")) { dR.current = Math.max(220, Math.min(330, dR.current + dy)); setDepth(dR.current); }
    if (k === "bank" && !a.done.has("wide")) { wR.current = Math.max(24, Math.min(124, (x - 570) * 2)); setWidth(wR.current); }
  }, (k) => {
    if (k === "peak" && pR.current < 160) fin("high");
    if (k === "lake" && dR.current > 292) fin("deep");
    if (k === "bank" && wR.current > 100) fin("wide");
  });
  const wave = (i: number) => Math.sin(t * 2 + i) * 2;
  return (<svg viewBox="0 0 640 420" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="cp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4f0" /><stop offset="1" stopColor="#e3f4fb" /></linearGradient>
      <linearGradient id="cp-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b7d6b" /><stop offset="1" stopColor="#5b4f40" /></linearGradient>
      <linearGradient id="cp-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#0c4a6e" /></linearGradient></defs>
    <rect width="640" height="420" fill="#f8fafc" />
    {/* panel 1: hill and mountain */}
    <g><rect x="8" y="44" width="200" height="368" rx="12" fill="url(#cp-sky)" />
      <path d="M8 340 Q60 190 120 340 Z" fill="#6fae57" /><Tx x={62} y={300} s={12}>hill</Tx>
      <path d={`M90 340 L150 ${peak} L208 340 Z`} fill="url(#cp-rock)" />{peak < 200 && <path d={`M150 ${peak} l-${(200 - peak) / 6} ${(200 - peak) / 3} h${(200 - peak) / 3} z`} fill="#fff" />}
      <rect x="8" y="340" width="200" height="72" rx="0" fill="#a3c585" /><Tx x={150} y={326} s={12} c="#fff">mountain</Tx>
      <line x1="8" x2="208" y1="190" y2="190" stroke="#16a34a" strokeDasharray="5 5" />
      <g {...grip("peak")}><circle cx="150" cy={peak} r="22" fill="transparent" />{!a.done.has("high") && <><circle cx="150" cy={peak} r="9" fill="#fbbf24" stroke="#fff" strokeWidth="3" /><Tx x={150} y={peak - 22} s={11}>⬆️ pull</Tx></>}</g>
      <Tx x={108} y={392} s={12} c={a.done.has("high") ? "#065f46" : "#334155"}>{a.done.has("high") ? "higher than the hill ✓" : "high"}</Tx></g>
    {/* panel 2: river and lake, cut open so you see how deep they are */}
    <g><rect x="220" y="44" width="200" height="368" rx="12" fill="#cfe8f6" /><rect x="220" y="44" width="200" height="176" rx="12" fill="url(#cp-sky)" />
      <path d={`M220 220 h200 v192 h-200z`} fill="#b08a5a" />
      <path d={`M232 220 q26 ${262 - 220} 52 0z`} fill="url(#cp-water)" /><Tx x={258} y={206} s={12}>river</Tx>
      <path d={`M300 220 Q360 ${depth * 2 - 220} 412 220 Z`} fill="url(#cp-water)" /><Tx x={356} y={206} s={12}>lake</Tx>
      {[0, 1, 2].map((i) => <path key={i} d={`M${312 + i * 30} ${224 + wave(i)} q8 -4 16 0`} stroke="#e0f2fe" strokeWidth="2" fill="none" />)}
      <line x1="220" x2="420" y1="262" y2="262" stroke="#0284c7" strokeDasharray="5 5" />
      <g {...grip("lake")}><circle cx="356" cy={depth} r="22" fill="transparent" />{!a.done.has("deep") && <><circle cx="356" cy={depth} r="9" fill="#fbbf24" stroke="#fff" strokeWidth="3" /><Tx x={356} y={depth + 22} s={11}>⬇️ pull</Tx></>}</g>
      <Tx x={320} y={392} s={12} c={a.done.has("deep") ? "#065f46" : "#334155"}>{a.done.has("deep") ? "deeper than the river ✓" : "deep"}</Tx></g>
    {/* panel 3: a road and a river seen from above */}
    <g><rect x="432" y="44" width="200" height="368" rx="12" fill="#86c26b" />
      <rect x="440" y="80" width="70" height="300" fill="#6b7280" /><line x1="475" x2="475" y1="84" y2="378" stroke="#fde047" strokeWidth="3" strokeDasharray="14 10" /><Tx x={475} y={70} s={12}>road</Tx>
      <rect x={570 - width / 2} y="80" width={width} height="300" fill="#38bdf8" /><path d={`M${570 - width / 2 + 6} 100 v280`} stroke="#e0f2fe" strokeWidth="2" strokeDasharray="10 18" strokeDashoffset={-t * 30} />
      <Tx x={570} y={70} s={12}>river</Tx>
      <g {...grip("bank")}><rect x={570 + width / 2 - 14} y="80" width="28" height="300" fill="transparent" />{!a.done.has("wide") && <><circle cx={570 + width / 2} cy="230" r="9" fill="#fbbf24" stroke="#fff" strokeWidth="3" /><Tx x={570 + width / 2} y={252} s={11}>➡️</Tx></>}</g>
      <Tx x={532} y={392} s={12} c={a.done.has("wide") ? "#065f46" : "#334155"}>{a.done.has("wide") ? "wider than the road ✓" : "wide"}</Tx></g>
    <Pill x={320} y={22}>{["high", "deep", "wide"].every((k) => a.done.has(k)) ? "Higher, deeper, wider. Well done!" : "👆 Pull the yellow dots with your finger"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ jobs4 */
const LOOK: Record<string, { hat: string; coat: string; kind: "chef" | "helmet" | "cap" | "straw" | "none" }> = {
  chef: { hat: "#fff", coat: "#fff", kind: "chef" }, carpenter: { hat: "#f59e0b", coat: "#92400e", kind: "helmet" }, doctor: { hat: "", coat: "#f8fafc", kind: "none" },
  vet: { hat: "", coat: "#5eead4", kind: "none" }, firefighter: { hat: "#dc2626", coat: "#1f2937", kind: "helmet" }, farmer: { hat: "#eab308", coat: "#2563eb", kind: "straw" },
  mechanic: { hat: "#1d4ed8", coat: "#1e40af", kind: "cap" }, "police officer": { hat: "#1e3a8a", coat: "#1e3a8a", kind: "cap" }, teacher: { hat: "", coat: "#be185d", kind: "none" },
  waiter: { hat: "", coat: "#111827", kind: "none" }, scientist: { hat: "", coat: "#fff", kind: "none" }, "bus driver": { hat: "#334155", coat: "#475569", kind: "cap" },
};
function Worker({ job, x, y, busy, tool, t }: { job: string; x: number; y: number; busy: boolean; tool: string; t: number }) {
  const L = LOOK[job] ?? { hat: "", coat: "#64748b", kind: "none" as const };
  const arm = busy ? Math.sin(t * 6) * 18 : 0;
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="62" rx="30" ry="6" fill="#0002" />
    <rect x="-12" y="30" width="10" height="32" rx="4" fill="#334155" /><rect x="2" y="30" width="10" height="32" rx="4" fill="#334155" />
    <rect x="-20" y="-14" width="40" height="50" rx="10" fill={L.coat} stroke="#0003" />
    {job === "doctor" && <path d="M-8 -10 q-4 22 8 24 q12 -2 8 -24" stroke="#334155" strokeWidth="2" fill="none" />}
    {job === "waiter" && <path d="M-4 -12 l4 6 l4 -6z" fill="#fff" />}
    <rect x="-28" y="-10" width="9" height="34" rx="4" fill={L.coat} stroke="#0003" />
    <g transform={`rotate(${-arm} 23 -8)`}><rect x="19" y="-10" width="9" height="34" rx="4" fill={L.coat} stroke="#0003" />{busy && <text x="28" y="30" fontSize="22" textAnchor="middle" dominantBaseline="central">{tool}</text>}</g>
    <rect x="-5" y="-22" width="10" height="9" fill="#e8b48e" /><circle cx="0" cy="-34" r="15" fill="#e8b48e" />
    <circle cx="-5" cy="-35" r="1.8" fill="#1f2937" /><circle cx="5" cy="-35" r="1.8" fill="#1f2937" /><path d={busy ? "M-5 -27 q5 5 10 0" : "M-4 -27 h8"} stroke="#9a3412" strokeWidth="2" fill="none" />
    {L.kind === "chef" && <path d="M-14 -46 q-8 -14 4 -18 q6 -10 14 -2 q12 -4 10 12 v8 h-28z" fill="#fff" stroke="#cbd5e1" />}
    {L.kind === "helmet" && <path d="M-17 -40 q17 -22 34 0 h4 v4 h-42 v-4z" fill={L.hat} />}
    {L.kind === "cap" && <path d="M-15 -42 q15 -16 30 0 v2 h8 v3 h-38z" fill={L.hat} />}
    {L.kind === "straw" && <g><ellipse cx="0" cy="-44" rx="26" ry="6" fill={L.hat} /><path d="M-12 -44 q12 -16 24 0z" fill={L.hat} /></g>}
    {L.kind === "none" && <path d="M-15 -38 q2 -16 15 -15 q14 0 15 14 q-8 -8 -15 -7 q-8 0 -15 8z" fill="#3b2314" />}
  </g>;
}
function JobsLab(a: SApi) {
  const warn = useWarn(a.say), items = a.items ?? [], t = useT();
  const spots: P2[] = items.map((_, i) => [110 + (i % 3) * 210, 118 + Math.floor(i / 3) * 140]);
  const home = Object.fromEntries(items.map((it, i) => [it.id, [64 + i * (512 / Math.max(1, items.length - 1)), 388] as P2]));
  const { pos, grip } = useCarry(home, (k, p) => {
    if (a.done.has(k)) return [-400, -400];
    const it = items.find((i) => i.id === k)!;
    const w = items.findIndex((j) => Math.hypot(p[0] - spots[items.indexOf(j)][0], p[1] - spots[items.indexOf(j)][1]) < 56);
    if (w < 0) return null;
    if (items[w].bin === it.bin) { a.mark(k); a.say(k); chime(true); return [-400, -400]; }
    warn("no"); return null;
  });
  return (<svg viewBox="0 0 640 420" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="jb-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fef3c7" /><stop offset="1" stopColor="#fde68a" /></linearGradient></defs>
    <rect width="640" height="420" fill="url(#jb-bg)" /><rect y="344" width="640" height="76" fill="#d6b27c" />
    {items.map((it, i) => <g key={it.id}><rect x={spots[i][0] - 92} y={spots[i][1] - 72} width="184" height="136" rx="14" fill="#fff" fillOpacity=".55" stroke={a.done.has(it.id) ? "#22c55e" : "#e5c07b"} strokeWidth="2" />
      <Worker job={it.bin} x={spots[i][0] - 30} y={spots[i][1] - 6} busy={a.done.has(it.id)} tool={it.e} t={t} />
      <Tx x={spots[i][0] + 48} y={spots[i][1] - 40} s={13} c="#7c2d12">{it.bin}</Tx>
      {!a.done.has(it.id) && <circle cx={spots[i][0] + 48} cy={spots[i][1] + 10} r="24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="5 5" />}</g>)}
    {items.map((it) => !a.done.has(it.id) && <g key={it.id} {...grip(it.id)} transform={`translate(${pos[it.id][0]} ${pos[it.id][1]})`} style={{ cursor: "grab" }}>
      <circle r="30" fill="#fff" stroke="#b45309" strokeWidth="2.5" /><text y="-4" fontSize="24" textAnchor="middle" dominantBaseline="central">{it.e}</text>
      <text y="18" fontSize="9.5" fontWeight="800" fill="#1f2937" textAnchor="middle" dominantBaseline="central">{it.t}</text></g>)}
    <Pill x={320} y={22}>{items.every((i) => a.done.has(i.id)) ? "Everyone is working hard!" : "👆 Give each worker the thing they need"}</Pill>
  </svg>);
}

export const G4T1_ENGLISH: Record<string, (a: SApi) => ReactNode> = {
  timetable: (a) => <TimetableLab {...a} />, picnic4: (a) => <PicnicLab {...a} />, compare: (a) => <CompareLab {...a} />, jobs4: (a) => <JobsLab {...a} />,
};
