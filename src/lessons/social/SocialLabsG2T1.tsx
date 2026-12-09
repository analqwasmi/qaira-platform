"use client";
/* Grade 2 term 1 social-studies activities (shown through the "lab" step like the ones in SocialLabs.tsx), all by hand:
 *   familytree  a family tree: drag each family member's photo to their place (grandparents at the top, parents, then the children)
 *   hazards     a home with dangers: touch each dangerous thing to make it safe (cover the socket, put the matches away, turn off the gas, dry the floor)
 *   maze        a sick child: drag him along the streets to the hospital, without crossing the walls
 *   coffee      welcome the guests the Jordanian way: pour Arabic coffee from the dallah into each guest's cup
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { Child } from "../science/props2";
import { useLoop } from "../science/kit";

const Tx = ({ x, y, s = 16, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit", paintOrder: "stroke", stroke: "#ffffffd0", strokeWidth: 3 }}>{children}</text>
);
const Pill = ({ x, y, children, c = "#0b1226" }: { x: number; y: number; children: string; c?: string }) => {
  const w = Math.max(140, children.length * 8.2 + 34);
  return <g><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill={c} fillOpacity=".8" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };

/* ------------------------------------------------------------------ a face, for the family tree */
function Face({ x, y, r = 30, skin = "#f2c9a0", hair = "#3b2a1a", old = false, girl = false, scarf, beard = false }: { x: number; y: number; r?: number; skin?: string; hair?: string; old?: boolean; girl?: boolean; scarf?: string; beard?: boolean }) {
  return (<g transform={`translate(${x} ${y}) scale(${r / 30})`}>
    {scarf ? <path d="M-30 30 q-4 -62 30 -62 q34 0 30 62z" fill={scarf} /> : girl && <path d="M-28 20 q-6 -50 28 -52 q34 2 28 52 q-6 -10 -8 -30 h-40 q-2 20 -8 30z" fill={hair} />}
    <circle r="22" fill={skin} />
    {!scarf && <path d={`M-22 -4 q2 -24 22 -24 q20 0 22 24 q-6 -12 -22 -12 q-16 0 -22 12z`} fill={old ? "#d9d9d9" : hair} />}
    {beard && <path d="M-18 4 q18 26 36 0 q-4 18 -18 20 q-14 -2 -18 -20z" fill={old ? "#e5e5e5" : hair} />}
    <circle cx="-8" cy="-2" r="2.6" fill="#222" /><circle cx="8" cy="-2" r="2.6" fill="#222" />
    {old && <><circle cx="-8" cy="-2" r="6" fill="none" stroke="#6b7280" strokeWidth="1.5" /><circle cx="8" cy="-2" r="6" fill="none" stroke="#6b7280" strokeWidth="1.5" /><path d="M-2 -2 h4" stroke="#6b7280" strokeWidth="1.5" /></>}
    <path d="M-7 9 q7 6 14 0" stroke="#9a3b2e" strokeWidth="2.2" fill="none" strokeLinecap="round" /><circle cx="-13" cy="6" r="3.5" fill="#f08a8a" opacity=".35" /><circle cx="13" cy="6" r="3.5" fill="#f08a8a" opacity=".35" />
  </g>);
}
type Mem = { k: string; at: [number, number]; home: [number, number]; f: Parameters<typeof Face>[0] extends infer P ? Omit<P & object, "x" | "y"> : never };
const MEMBERS: Mem[] = [
  { k: "grandpa", at: [235, 92], home: [60, 362], f: { old: true, beard: true } }, { k: "grandma", at: [365, 92], home: [140, 362], f: { old: true, scarf: "#ece6f6" } },
  { k: "dad", at: [190, 182], home: [220, 362], f: { hair: "#2b1d12", beard: true } }, { k: "mum", at: [410, 182], home: [300, 362], f: { scarf: "#c86b8a" } },
  { k: "me", at: [300, 230], home: [380, 362], f: { hair: "#3b2a1a", r: 26 } }, { k: "brother", at: [210, 268], home: [460, 362], f: { hair: "#4a3020", r: 24 } },
  { k: "sister", at: [390, 268], home: [540, 362], f: { girl: true, hair: "#6b3d1f", r: 24 } },
];
function FamilyTreeLab(a: SApi) {
  const mem = MEMBERS.filter((m) => a.has(m.k));
  const [pos, setPos] = useState<Record<string, [number, number]>>(Object.fromEntries(mem.map((m) => [m.k, m.home])));
  const cur = useRef(pos); cur.current = pos;
  const grip = useSvgDrags((k, dx, dy) => setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] })), (k) => {
    const [x, y] = cur.current[k], m = mem.find((q) => q.k === k)!;
    const hit = mem.find((q) => Math.hypot(x - q.at[0], y - q.at[1]) < 36 && !a.done.has(q.k));
    if (hit && hit.k === k) { setPos((p) => ({ ...p, [k]: m.at })); a.mark(k); a.say(k); chime(true); return; }
    setPos((p) => ({ ...p, [k]: m.home })); if (hit) { a.say("no"); chime(false); }
  });
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="ft-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe6fb" /><stop offset="1" stopColor="#f2fbff" /></linearGradient>
      <radialGradient id="ft-leaf" cx=".5" cy=".4" r=".7"><stop offset="0" stopColor="#6cc04a" /><stop offset="1" stopColor="#2f7d2a" /></radialGradient></defs>
    <rect width="600" height="430" fill="url(#ft-sky)" /><rect y="330" width="600" height="100" fill="#9fd06a" />
    <path d="M270 340 q-6 -80 10 -130 q-30 -30 -70 -40 M330 340 q6 -80 -10 -130 q30 -30 70 -40 M290 220 q10 -60 -50 -110 M310 220 q-10 -60 50 -110" stroke="#7a4f26" strokeWidth="18" fill="none" strokeLinecap="round" />
    <path d="M262 342 q38 -16 76 0z" fill="#6b4422" />
    <ellipse cx="300" cy="170" rx="240" ry="150" fill="url(#ft-leaf)" />{[[120, 120], [480, 120], [200, 60], [400, 60], [300, 40], [110, 230], [490, 230]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="48" fill="#4fa13a" opacity=".85" />)}
    {mem.map((m) => <g key={`s-${m.k}`}><circle cx={m.at[0]} cy={m.at[1]} r="32" fill="#ffffffcc" stroke="#ffffff" strokeWidth="4" />
      {!a.done.has(m.k) && <Tx x={m.at[0]} y={m.at[1]} s={12} c="#4b5563">{({ grandpa: "الجَدّ", grandma: "الجَدّة", dad: "الأب", mum: "الأمّ", me: "أنا", brother: "أخي", sister: "أختي" } as Record<string, string>)[m.k]}</Tx>}</g>)}
    {mem.map((m) => { const [x, y] = pos[m.k]; return (<g key={m.k} {...(a.done.has(m.k) ? {} : grip(m.k))}><circle cx={x} cy={y} r="34" fill="transparent" />
      <Face x={x} y={y} r={(m.f as { r?: number }).r ?? 28} {...(m.f as object)} /></g>); })}
    <Pill x={300} y={410}>{mem.every((m) => a.done.has(m.k)) ? "هذه شجرةُ عائلتي!" : "👆 اسحبْ كلَّ فردٍ إلى مكانِه في شجرةِ العائلة"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ hazards: make the home safe */
function HazardsLab(a: SApi) {
  const t = useT();
  const fix = (k: string) => { if (a.done.has(k) || !a.has(k)) return; a.mark(k); a.say(k); chime(true); };
  const safe = (k: string) => a.done.has(k);
  const spot = (k: string, x: number, y: number) => !safe(k) && a.has(k) && <circle cx={x} cy={y} r={30 + Math.sin(t * 5) * 3} fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="6 5" opacity=".85" pointerEvents="none" />;
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <rect width="600" height="430" fill="#fbf1dc" /><rect y="320" width="600" height="110" fill="#d8c3a0" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 100} 320 v110`} stroke="#c3ab84" />)}
    {/* kitchen counter + stove with gas */}
    <rect x="380" y="200" width="210" height="120" fill="#c9d3dc" /><rect x="380" y="194" width="210" height="10" fill="#9aa8b5" />
    <rect x="410" y="214" width="150" height="90" rx="6" fill="#4b5563" /><circle cx="450" cy="250" r="16" fill="#1f2937" /><circle cx="520" cy="250" r="16" fill="#1f2937" />
    {!safe("gas") && [450, 520].map((cx) => <g key={cx}>{Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2, x = cx + Math.cos(a) * 12, h = 14 + Math.sin(t * 11 + i * 2) * 4;
      return <path key={i} d={`M${x - 4} 248 q4 ${-h * 0.6} ${2 + Math.sin(t * 8 + i)} ${-h} q3 ${h * 0.5} 6 ${h}z`} fill={i % 2 ? "#60a5fa" : "#2563eb"} opacity=".9" />; })}
      <ellipse cx={cx} cy="248" rx="14" ry="3" fill="#93c5fd" opacity=".8" /></g>)}
    <g onClick={() => fix("gas")} style={{ cursor: "pointer" }}><circle cx="430" cy="292" r="9" fill="#e5e7eb" stroke="#111" /><path d={`M430 292 l${safe("gas") ? 0 : 7} ${safe("gas") ? -8 : -5}`} stroke="#111" strokeWidth="3" />
      <circle cx="430" cy="292" r="30" fill="transparent" /></g>{spot("gas", 430, 292)}
    {/* wall socket */}
    <g onClick={() => fix("socket")} style={{ cursor: "pointer" }}><rect x="70" y="250" width="44" height="44" rx="6" fill="#f8fafc" stroke="#94a3b8" />
      {safe("socket") ? <rect x="78" y="258" width="28" height="28" rx="5" fill="#fbbf24" /> : <><circle cx="84" cy="272" r="4" fill="#1f2937" /><circle cx="100" cy="272" r="4" fill="#1f2937" /></>}
      <circle cx="92" cy="272" r="32" fill="transparent" /></g>{spot("socket", 92, 272)}
    {!safe("socket") && <g transform="translate(140 330)"><Child x={0} y={0} s={0.55} t={t} shirt="#3b82f6" arm={-1} mood="calm" /></g>}
    {/* matches on the low table */}
    <rect x="170" y="300" width="130" height="14" rx="3" fill="#a06a3f" /><rect x="180" y="314" width="8" height="40" fill="#7a4f26" /><rect x="282" y="314" width="8" height="40" fill="#7a4f26" />
    <g onClick={() => fix("matches")} style={{ cursor: "pointer" }}>{safe("matches") ? null : <><rect x="216" y="286" width="40" height="14" rx="2" fill="#d33b3b" /><rect x="220" y="289" width="32" height="8" fill="#f4e2c0" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${228 + i * 10} 290) rotate(${-20 + i * 18})`}><rect x="-1.5" y="-18" width="3" height="18" fill="#e9c07a" /><circle cx="0" cy="-19" r="3" fill="#b91c1c" /></g>)}</>}
      <circle cx="236" cy="292" r="30" fill="transparent" /></g>{spot("matches", 236, 292)}
    {/* high shelf the matches go to */}
    <rect x="150" y="96" width="150" height="10" fill="#a06a3f" />{safe("matches") && <><rect x="206" y="82" width="40" height="14" rx="2" fill="#d33b3b" /><rect x="210" y="85" width="32" height="8" fill="#f4e2c0" /></>}
    {/* wet floor */}
    <g onClick={() => fix("wet")} style={{ cursor: "pointer" }}>{!safe("wet") && <><ellipse cx="320" cy="390" rx="70" ry="16" fill="#7dd3fc" opacity=".7" /><ellipse cx="300" cy="386" rx="20" ry="4" fill="#fff" opacity=".6" /></>}
      {safe("wet") && <g transform="translate(320 380)"><rect x="-4" y="-60" width="8" height="60" fill="#a16207" /><path d="M-22 0 h44 l-6 12 h-32z" fill="#60a5fa" /></g>}
      <ellipse cx="320" cy="390" rx="74" ry="26" fill="transparent" /></g>{spot("wet", 320, 390)}
    {/* the window */}
    <rect x="40" y="60" width="90" height="110" rx="4" fill="#bfe3fb" stroke="#fff" strokeWidth="7" /><path d="M85 60 v110 M40 115 h90" stroke="#fff" strokeWidth="5" />
    <Pill x={330} y={30}>{["socket", "matches", "gas", "wet"].filter((k) => a.has(k)).every(safe) ? "أصبحَ البيتُ آمناً!" : "👆 المسِ الأشياءَ الخطرةَ لتجعلَ البيتَ آمناً"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ maze: take the sick child to the hospital */
// the streets: a grid of 6 x 4 cells, open passages listed as pairs of cells
const MW = 6, MH = 4, CW = 80, X0 = 60, Y0 = 70;
const OPEN = new Set(["0,0-1,0", "1,0-1,1", "1,1-0,1", "0,1-0,2", "0,2-1,2", "1,2-2,2", "2,2-2,1", "2,1-2,0", "2,0-3,0", "3,0-4,0", "4,0-4,1", "4,1-3,1", "3,1-3,2", "3,2-3,3",
  "3,3-4,3", "4,3-4,2", "4,2-5,2", "5,2-5,3", "5,1-5,2", "5,0-5,1", "0,2-0,3", "0,3-1,3", "1,3-2,3", "2,3-2,2"]);
const open = (a: string, b: string) => OPEN.has(`${a}-${b}`) || OPEN.has(`${b}-${a}`);
const cellAt = (x: number, y: number) => { const i = Math.floor((x - X0) / CW), j = Math.floor((y - Y0) / CW); return i >= 0 && i < MW && j >= 0 && j < MH ? `${i},${j}` : null; };
function MazeLab(a: SApi) {
  const t = useT();
  const [cell, setCell] = useState("0,0"), [p, setP] = useState<[number, number]>([X0 + CW / 2, Y0 + CW / 2]), [trail, setTrail] = useState<string[]>(["0,0"]);
  const warned = useRef(0), cellR = useRef("0,0"), posR = useRef(p);
  const goal = "5,3";
  const grip = useSvgDrags((_k, dx, dy) => {
    if (a.done.has("hospital")) return;
    const [x, y] = posR.current, nx = x + dx, ny = y + dy, c = cellAt(nx, ny);
    if (!c) return;
    if (c !== cellR.current) {
      if (!open(cellR.current, c)) { if (performance.now() - warned.current > 2500) { warned.current = performance.now(); a.say("wall"); chime(false); } return; }
      cellR.current = c; setCell(c); setTrail((tr) => [...tr, c]);
      if (c === goal) { a.mark("hospital"); a.say("hospital"); chime(true); }
    }
    posR.current = [nx, ny]; setP([nx, ny]);
  }, () => { const [i, j] = cellR.current.split(",").map(Number); posR.current = [X0 + i * CW + CW / 2, Y0 + j * CW + CW / 2]; setP(posR.current); });
  const walls: ReactNode[] = [];
  for (let i = 0; i < MW; i++) for (let j = 0; j < MH; j++) {
    const x = X0 + i * CW, y = Y0 + j * CW;
    if (i < MW - 1 && !open(`${i},${j}`, `${i + 1},${j}`)) walls.push(<path key={`v${i}${j}`} d={`M${x + CW} ${y} v${CW}`} />);
    if (j < MH - 1 && !open(`${i},${j}`, `${i},${j + 1}`)) walls.push(<path key={`h${i}${j}`} d={`M${x} ${y + CW} h${CW}`} />);
  }
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <rect width="600" height="430" fill="#cde9f7" />
    <rect x={X0} y={Y0} width={MW * CW} height={MH * CW} fill="#55606b" rx="6" />
    {trail.map((c, n) => { const [i, j] = c.split(",").map(Number); return <rect key={n} x={X0 + i * CW + 14} y={Y0 + j * CW + 14} width={CW - 28} height={CW - 28} rx="10" fill="#fde68a" opacity=".25" />; })}
    <g stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="8 8" opacity=".55">{[...OPEN].map((e) => { const [[i, j], [k, l]] = e.split("-").map((c) => c.split(",").map(Number));
      return <path key={e} d={`M${X0 + i * CW + CW / 2} ${Y0 + j * CW + CW / 2} L${X0 + k * CW + CW / 2} ${Y0 + l * CW + CW / 2}`} />; })}</g>
    <g stroke="#7cc05a" strokeWidth="16" strokeLinecap="square">{walls}</g>
    <rect x={X0} y={Y0} width={MW * CW} height={MH * CW} fill="none" stroke="#9bd27a" strokeWidth="16" rx="6" />
    {/* the hospital */}
    <g transform={`translate(${X0 + 5 * CW + CW / 2} ${Y0 + 3 * CW + CW / 2})`}><rect x="-28" y="-26" width="56" height="48" rx="4" fill="#fff" /><rect x="-8" y="-20" width="16" height="36" fill="#ef4444" /><rect x="-18" y="-10" width="36" height="16" fill="#ef4444" /></g>
    <Tx x={X0 + 5 * CW + CW / 2} y={Y0 + 4 * CW + 18} s={14}>المستشفى</Tx>
    <g {...grip("kid")}><circle cx={p[0]} cy={p[1]} r="32" fill="transparent" /><Child x={p[0]} y={p[1] + 26} s={0.42} t={t} walk mood={a.done.has("hospital") ? "happy" : "sad"} shirt="#f59e0b" /></g>
    <Pill x={300} y={30}>{a.done.has("hospital") ? "وصلَ الطفلُ إلى المستشفى ليتلقّى العلاج" : "👆 اسحبِ الطفلَ المريضَ في الطرقِ حتّى يصلَ إلى المستشفى"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ coffee: welcome the guests */
const GUESTS = [[150, 250], [300, 230], [450, 250]] as const;
function CoffeeLab(a: SApi) {
  const t = useT();
  const [dal, setDal] = useState<[number, number]>([530, 360]), [fill, setFill] = useState([0, 0, 0]);
  const fillR = useRef([0, 0, 0]), posR = useRef(dal);
  const grip = useSvgDrags((_k, dx, dy) => {
    const n: [number, number] = [posR.current[0] + dx, posR.current[1] + dy]; posR.current = n; setDal(n);
    const g = GUESTS.findIndex(([gx, gy]) => Math.abs(n[0] - (gx + 50)) < 40 && Math.abs(n[1] - (gy + 20)) < 40);
    if (g >= 0 && fillR.current[g] < 1) { const f = [...fillR.current]; f[g] = Math.min(1, f[g] + 0.03); fillR.current = f; setFill(f);
      if (f[g] >= 1) { const k = `g${g + 1}`; a.mark(k); a.say(k); chime(true); } }
  }, () => { posR.current = [530, 360]; setDal([530, 360]); });
  const pouring = GUESTS.findIndex(([gx, gy]) => Math.abs(dal[0] - (gx + 50)) < 40 && Math.abs(dal[1] - (gy + 20)) < 40);
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="cf-tent" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b2a20" /><stop offset="1" stopColor="#5a4030" /></linearGradient></defs>
    <rect width="600" height="430" fill="url(#cf-tent)" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 55} 0 v170`} stroke="#2c1f17" strokeWidth="3" />)}
    <rect y="170" width="600" height="260" fill="#8b2f2f" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${190 + i * 24} h600`} stroke={i % 2 ? "#c79a3a" : "#1f2937"} strokeWidth="5" opacity=".55" />)}
    {GUESTS.map(([gx, gy], i) => (<g key={i}>
      <path d={`M${gx - 40} ${gy + 110} q0 -80 40 -86 q40 6 40 86z`} fill={["#f5f5f4", "#e7e5e4", "#fafaf9"][i]} />
      <path d={`M${gx - 34} ${gy + 44} q-4 -40 4 -58 q30 -36 60 0 q8 18 4 58z`} fill="#fafafa" stroke="#e5e7eb" />
      <path d={`M${gx - 30} ${gy - 12} q30 -32 60 0`} stroke="#d4232b" strokeWidth="3" strokeDasharray="5 4" fill="none" />
      <ellipse cx={gx} cy={gy + 4} rx="20" ry="23" fill="#d9a77a" /><path d={`M${gx - 20} ${gy - 6} q20 -14 40 0`} fill="#fafafa" />
      <path d={`M${gx - 26} ${gy - 14} q26 -14 52 0`} stroke="#111" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d={`M${gx - 12} ${gy + 14} q12 10 24 0`} fill="#3b2a20" opacity=".55" />
      <circle cx={gx - 8} cy={gy + 2} r="2.6" fill="#222" /><circle cx={gx + 8} cy={gy + 2} r="2.6" fill="#222" /><path d={`M${gx - 7} ${gy + 13} q7 ${fill[i] >= 1 ? 6 : 2} 14 0`} stroke="#5b2a1e" strokeWidth="2.5" fill="none" />
      {/* the finjan, held out */}
      <g transform={`translate(${gx + 40} ${gy + 36})`}><path d="M-12 -10 h24 l-4 16 h-16z" fill="#f8fafc" stroke="#cbd5e1" /><path d={`M-11 ${-8 + (1 - fill[i]) * 12} h22 l-3 ${14 - (1 - fill[i]) * 12} h-16z`} fill="#c7a145" opacity={fill[i] > 0 ? 1 : 0} />
        <path d="M-12 -10 h24" stroke="#c79a3a" strokeWidth="2" /></g>
      {fill[i] >= 1 && <Tx x={gx} y={gy - 46} s={14} c="#fde68a">{"شكراً! 🤲"}</Tx>}
    </g>))}
    {pouring >= 0 && fill[pouring] < 1 && <path d={`M${dal[0] - 40} ${dal[1] - 26} q-4 14 ${GUESTS[pouring][0] + 40 - (dal[0] - 40)} ${GUESTS[pouring][1] + 28 - (dal[1] - 26)}`} stroke="#c7a145" strokeWidth="4" fill="none" />}
    <g {...grip("dallah")} transform={`translate(${dal[0]} ${dal[1]}) rotate(${pouring >= 0 ? -35 : 0})`}><circle r="44" fill="transparent" />
      <path d="M-20 30 q-6 -30 6 -46 q-10 -8 0 -16 h28 q10 8 0 16 q12 16 6 46z" fill="#d4a62a" /><path d="M-14 -32 q14 -16 28 0" fill="#e5bd45" /><circle cx="0" cy="-40" r="5" fill="#b8891a" />
      <path d="M-14 -10 q-26 -6 -32 -22 l6 -2 q8 14 28 16z" fill="#b8891a" /><path d="M20 -10 q20 4 18 26 q-2 12 -14 14" stroke="#b8891a" strokeWidth="5" fill="none" />
      <path d="M-14 6 h28" stroke="#fff" strokeWidth="3" opacity=".3" /></g>
    <Pill x={300} y={30}>{fill.every((f) => f >= 1) ? "أكرمنا ضيوفَنا! هذه من عاداتِنا الأصيلة" : `👆 اسحبِ الدَّلّةَ وصُبَّ القهوةَ لكلِّ ضيف ${"☕".repeat(1)} ${Math.round(t) % 2 ? "" : ""}`.trim()}</Pill>
  </svg>);
}

export const G2T1_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  familytree: (a) => <FamilyTreeLab {...a} />, hazards: (a) => <HazardsLab {...a} />, maze: (a) => <MazeLab {...a} />, coffee: (a) => <CoffeeLab {...a} />,
};
