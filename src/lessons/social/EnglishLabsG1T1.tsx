"use client";
/* Grade 1 English term 1 activities (shown through the "lab" step like the ones in SocialLabs.tsx), all by hand:
 *   bag        pack my school bag: drag each classroom object into the open bag ("I've got a pen."); toys stay out
 *   classroom  a real classroom: touch the window, door, whiteboard... ("It's a window."), then follow the teacher:
 *              "Put the book on the chair." drag each thing onto the chair, the desk or the floor
 *   toys       my toy box: the toys are grey; drag the right paint onto each toy ("Make the car red.")
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";
import { Teddy } from "../science/props";

const Tx = ({ x, y, s = 18, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }} direction="ltr">{children}</text>
);
const Pill = ({ x, y, children, c = "#0b1226" }: { x: number; y: number; children: string; c?: string }) => {
  const w = Math.max(120, children.length * 8.4 + 40);
  return <g><rect x={x - w / 2} y={y - 17} width={w} height="34" rx="17" fill={c} fillOpacity=".82" /><Tx x={x} y={y + 1} s={16} c="#fff">{children}</Tx></g>;
};

/* ------------------------------------------------------------------ the things, drawn once */
function Thing({ k, x, y, s = 1, c }: { k: string; x: number; y: number; s?: number; c?: string }) {
  const g = (body: ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{body}</g>;
  switch (k) {
    case "pen": return g(<><rect x="-36" y="-5" width="62" height="10" rx="4" fill={c ?? "#1f5fbf"} /><rect x="-36" y="-5" width="62" height="4" rx="2" fill="#fff" opacity=".25" />
      <path d="M26 -5 l14 5 l-14 5z" fill="#e8e2d6" /><path d="M36 -1.4 l4 1.4 l-4 1.4z" fill="#1b1b1b" /><rect x="-30" y="-8" width="20" height="3" rx="1.5" fill="#c9ced6" /></>);
    case "pens": return g(<><Thing k="pen" x={0} y={-8} c="#1f5fbf" /><Thing k="pen" x={4} y={6} c="#d33b3b" /></>);
    case "pencil": return g(<><rect x="-36" y="-5" width="58" height="10" fill="#f6c33b" /><rect x="-36" y="-5" width="58" height="3.5" fill="#fff" opacity=".3" />
      <rect x="-42" y="-5" width="7" height="10" rx="2" fill="#ef8aa0" /><rect x="-36" y="-5" width="4" height="10" fill="#b8bec7" /><path d="M22 -5 l16 5 l-16 5z" fill="#f2d3a6" /><path d="M33 -1.6 l5 1.6 l-5 1.6z" fill="#333" /></>);
    case "ruler": return g(<><rect x="-48" y="-9" width="96" height="18" rx="2" fill="#f1e2a8" stroke="#c6b16a" />
      {Array.from({ length: 19 }, (_, i) => <line key={i} x1={-44 + i * 4.8} x2={-44 + i * 4.8} y1="-9" y2={i % 2 ? -4 : 0} stroke="#6b5d2e" strokeWidth="1" />)}</>);
    case "book": return g(<><path d="M-30 18 h60 v-40 h-60z" fill={c ?? "#2f7fc1"} /><path d="M-26 14 h52 v-4 h-52z" fill="#f4efe2" /><path d="M-30 -22 h8 v40 h-8z" fill="#000" opacity=".18" />
      <rect x="-16" y="-14" width="36" height="12" rx="2" fill="#fff" opacity=".85" /><path d="M-12 -8 h28" stroke="#9aa7b6" strokeWidth="2" /></>);
    case "crayon": return g(<><rect x="-30" y="-6" width="50" height="12" rx="2" fill={c ?? "#e2483d"} /><rect x="-22" y="-6" width="26" height="12" fill="#fff" opacity=".35" />
      <path d="M20 -6 l14 6 l-14 6z" fill={c ?? "#e2483d"} /><rect x="-30" y="-6" width="50" height="3" fill="#fff" opacity=".25" /></>);
    case "eraser": return g(<><path d="M-20 8 h40 l6 -8 v-12 l-6 8 h-40z" fill="#d9d4cc" /><rect x="-20" y="-4" width="20" height="12" fill="#f3a6b4" /><rect x="0" y="-4" width="20" height="12" fill="#5b8bd6" />
      <path d="M-20 -4 l6 -8 h40 l-6 8z" fill="#f9c8d1" /></>);
    case "case": return g(<><rect x="-44" y="-16" width="88" height="32" rx="14" fill={c ?? "#8a4fd0"} /><rect x="-44" y="-16" width="88" height="12" rx="10" fill="#fff" opacity=".18" />
      <path d="M-38 -2 h76" stroke="#3d1f66" strokeWidth="3" strokeDasharray="3 2" /><circle cx="40" cy="-2" r="5" fill="#d7dbe2" /></>);
    case "ball": return g(<><defs><radialGradient id="e1ball" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".2" stopColor={c ?? "#3d6fd1"} /><stop offset="1" stopColor="#0b1530" /></radialGradient></defs>
      <circle r="24" fill="url(#e1ball)" /><path d="M-24 0 q24 10 48 0" stroke="#fff" strokeWidth="3" fill="none" opacity=".7" /></>);
    case "teddy": return <Teddy x={x} y={y + 30 * s} s={0.55 * s} />;
    case "bag": return g(<><path d="M-42 34 q-4 -60 10 -70 q32 -14 64 0 q14 10 10 70z" fill={c ?? "#2c8a74"} /><path d="M-30 -30 q30 -40 60 0" stroke="#1d5d4e" strokeWidth="6" fill="none" />
      <rect x="-28" y="2" width="56" height="28" rx="8" fill="#1d6f5d" /><path d="M-28 10 h56" stroke="#e9c46a" strokeWidth="2.5" /><path d="M-38 -20 q38 -12 76 0" stroke="#fff" strokeWidth="3" opacity=".2" fill="none" /></>);
    default: return null;
  }
}

/* ------------------------------------------------------------------ bag */
const BAG_ALL: { k: string; school: boolean; home: [number, number] }[] = [
  { k: "pen", school: true, home: [90, 300] }, { k: "pencil", school: true, home: [210, 300] }, { k: "ruler", school: true, home: [330, 300] },
  { k: "book", school: true, home: [90, 380] }, { k: "crayon", school: true, home: [205, 380] }, { k: "eraser", school: true, home: [300, 386] },
  { k: "case", school: true, home: [150, 220] }, { k: "ball", school: false, home: [290, 222] }, { k: "teddy", school: false, home: [380, 380] },
];
const BAG = { x: 530, y: 260 };
function BagLab(a: SApi) {
  const want = BAG_ALL.filter((b) => a.has(b.k) || !b.school);
  const home = Object.fromEntries(want.map((b) => [b.k, b.home])) as Record<string, [number, number]>;
  const [pos, setPos] = useState(home), [inBag, setIn] = useState<string[]>([]), [t, setT] = useState(0), [jig, setJig] = useState<string | null>(null);
  useLoop(true, (_dt, time) => setT(time));
  const grip = useSvgDrags((k, dx, dy) => setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] })), (k) => {
    const [x, y] = pos[k], it = BAG_ALL.find((b) => b.k === k)!;
    const into = Math.abs(x - BAG.x) < 90 && y > BAG.y - 130 && y < BAG.y + 90;
    setPos((p) => ({ ...p, [k]: home[k] }));
    if (!into) return;
    if (!it.school) { setJig(k); setTimeout(() => setJig(null), 600); a.say(`no-${k}`); chime(false); return; }
    setIn((l) => [...l, k]); a.mark(k); a.say(k); chime(true);
  });
  const full = want.filter((b) => b.school).every((b) => inBag.includes(b.k));
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e1wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf3df" /><stop offset="1" stopColor="#f1dfbd" /></linearGradient>
        <linearGradient id="e1wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98f55" /><stop offset="1" stopColor="#9c6633" /></linearGradient></defs>
      <rect width="640" height="430" fill="url(#e1wall)" />
      <rect x="30" y="40" width="150" height="110" rx="6" fill="#bfe3fb" stroke="#fff" strokeWidth="8" /><path d="M105 40 v110 M30 95 h150" stroke="#fff" strokeWidth="5" />
      <rect x="0" y="180" width="440" height="250" fill="url(#e1wood)" /><rect x="0" y="180" width="440" height="12" fill="#e0aa70" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${230 + i * 55} h440`} stroke="#8a5a2c" strokeOpacity=".25" />)}
      {/* the open school bag */}
      <g transform={`translate(${BAG.x} ${BAG.y}) scale(${full ? 1 + Math.sin(t * 6) * 0.02 : 1})`}>
        <ellipse cx="0" cy="126" rx="96" ry="12" fill="#000" opacity=".15" />
        <path d="M-90 120 q-10 -150 20 -170 h140 q30 20 20 170z" fill="#2c8a74" /><path d="M-90 120 q-10 -150 20 -170 h30 q-26 30 -22 170z" fill="#fff" opacity=".1" />
        <path d="M-70 -50 q70 -26 140 0 l-12 -60 q-58 -20 -116 0z" fill="#1d6f5d" />
        <path d="M-62 -48 q62 -16 124 0 v14 q-62 -14 -124 0z" fill="#123f35" />
        {inBag.map((k, i) => <g key={k} transform={`translate(${-48 + (i % 4) * 32} ${-56 - Math.floor(i / 4) * 10}) rotate(${-70 + i * 9})`}><Thing k={k} x={0} y={0} s={0.55} /></g>)}
        <path d="M-82 -40 q82 -18 164 0 v6 q-82 -16 -164 0z" fill="#2c8a74" />
        <rect x="-56" y="20" width="112" height="70" rx="14" fill="#257a66" /><path d="M-56 36 h112" stroke="#e9c46a" strokeWidth="3" />
        <Tx x={0} y={64} s={15} c="#e8fff8">{`${inBag.length} / ${want.filter((b) => b.school).length}`}</Tx>
      </g>
      {want.filter((b) => !inBag.includes(b.k)).map((b) => { const [x, y] = pos[b.k]; return (
        <g key={b.k} {...grip(b.k)} transform={jig === b.k ? `translate(${Math.sin(t * 60) * 5} 0)` : undefined}>
          <circle cx={x} cy={y} r="46" fill="transparent" /><Thing k={b.k} x={x} y={y} /></g>); })}
      <Pill x={220} y={26}>{full ? "My school bag is ready!" : "Put the school things in the bag 👆"}</Pill>
    </svg>
  );
}

/* ------------------------------------------------------------------ classroom */
const SURF: Record<string, { x: number; y: number; w: number; h: number; drop: [number, number] }> = {
  chair: { x: 120, y: 268, w: 110, h: 60, drop: [176, 290] }, desk: { x: 300, y: 228, w: 210, h: 56, drop: [400, 250] }, floor: { x: 20, y: 360, w: 600, h: 70, drop: [520, 398] },
};
const PUT: Record<string, { on: string; home: [number, number] }> = {
  book: { on: "chair", home: [406, 98] }, pens: { on: "floor", home: [452, 98] }, ruler: { on: "desk", home: [498, 98] }, teddy: { on: "chair", home: [406, 164] },
  crayon: { on: "desk", home: [452, 164] }, bag: { on: "floor", home: [498, 164] },
};
function ClassroomLab(a: SApi) {
  const order = Object.keys(PUT).filter((k) => a.has(k));
  const [pos, setPos] = useState<Record<string, [number, number]>>(Object.fromEntries(order.map((k) => [k, PUT[k].home]))), [placed, setPlaced] = useState<string[]>([]);
  const [t, setT] = useState(0), [glow, setGlow] = useState<string | null>(null);
  useLoop(true, (_dt, time) => setT(time));
  const next = order.find((k) => !placed.includes(k));
  const where = (x: number, y: number) => Object.keys(SURF).find((s) => { const r = SURF[s]; return x > r.x - 20 && x < r.x + r.w + 20 && y > r.y - 40 && y < r.y + r.h + 10; });
  const grip = useSvgDrags((k, dx, dy) => setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] })), (k) => {
    const [x, y] = pos[k], on = where(x, y);
    if (k !== next || !on || on !== PUT[k].on) {
      setPos((p) => ({ ...p, [k]: PUT[k].home }));
      if (on) { a.say(k !== next ? `go-${next}` : "no"); chime(false); }
      return;
    }
    const n = placed.filter((p) => PUT[p].on === on).length, d = SURF[on].drop;
    setPos((p) => ({ ...p, [k]: [d[0] - n * 46, d[1]] }));
    const after = [...placed, k]; setPlaced(after); a.mark(k); chime(true);
    const nx = order.find((o) => !after.includes(o));
    a.say(k); if (nx) setTimeout(() => a.say(`go-${nx}`), 2600);
  });
  const tap = (k: string) => { if (!a.has(`t-${k}`)) return; setGlow(k); setTimeout(() => setGlow(null), 900); a.say(`t-${k}`); a.mark(`t-${k}`); chime(true); };
  const hl = (k: string) => (glow === k ? { filter: "drop-shadow(0 0 10px #ffd34d)" } : undefined);
  const L = (k: string) => a.has(`t-${k}`) ? { onClick: () => tap(k), style: { cursor: "pointer", ...hl(k) } } : {};
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e1cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf0d4" /><stop offset="1" stopColor="#f3dfb0" /></linearGradient>
        <linearGradient id="e1fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9c3cc" /><stop offset="1" stopColor="#8f9aa5" /></linearGradient>
        <linearGradient id="e1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4f2" /><stop offset="1" stopColor="#d4eefc" /></linearGradient>
        <linearGradient id="e1dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a466" /><stop offset="1" stopColor="#b47a3d" /></linearGradient></defs>
      <g {...L("wall")}><rect width="640" height="350" fill="url(#e1cw)" /><rect y="300" width="640" height="50" fill="#e7cf9a" /></g>
      <g {...L("floor")}><rect y="340" width="640" height="90" fill="url(#e1fl)" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${i * 90 - 40} 430 L${i * 80 + 20} 340`} stroke="#7d8893" strokeOpacity=".35" />)}</g>
      <g {...L("window")}><rect x="20" y="40" width="130" height="150" rx="4" fill="url(#e1sky)" stroke="#fff" strokeWidth="9" /><path d="M85 40 v150 M20 115 h130" stroke="#fff" strokeWidth="6" />
        <circle cx="120" cy="70" r="14" fill="#ffd34d" opacity=".9" /><path d="M24 182 q30 -30 60 -8 q30 -24 62 6 v10 h-122z" fill="#5aa35c" /></g>
      <g {...L("whiteboard")}><rect x="172" y="40" width="196" height="140" rx="6" fill="#fdfefe" stroke="#9aa3ad" strokeWidth="7" /><rect x="172" y="180" width="196" height="8" fill="#9aa3ad" />
        <Tx x={270} y={92} s={28} c="#2c6fbf" w={800}>Aa Bb Cc</Tx><Tx x={270} y={136} s={22} c="#c0392b">1 2 3</Tx><path d="M318 160 l30 -14" stroke="#2c9e57" strokeWidth="4" strokeLinecap="round" /></g>
      <g {...L("door")}><rect x="530" y="80" width="92" height="262" rx="4" fill="#8a5630" stroke="#5d3518" strokeWidth="6" /><rect x="544" y="100" width="64" height="96" rx="3" fill="#a06a3f" /><rect x="544" y="214" width="64" height="110" rx="3" fill="#a06a3f" /><circle cx="610" cy="214" r="6" fill="#e9c46a" /></g>
      {/* the wall shelf the things start on */}
      {order.length > 0 && <g><rect x="380" y="118" width="142" height="9" rx="2" fill="#a06a3f" /><rect x="380" y="184" width="142" height="9" rx="2" fill="#a06a3f" /><rect x="380" y="123" width="142" height="4" fill="#000" opacity=".12" /><rect x="380" y="189" width="142" height="4" fill="#000" opacity=".12" /></g>}
      <g {...L("teacher")}><g transform="translate(62 214)"><ellipse cx="0" cy="128" rx="26" ry="5" fill="#000" opacity=".15" /><path d="M-22 126 v-70 q22 -14 44 0 v70z" fill="#5b4b8a" />
        <circle cy="20" r="22" fill="#f0c7a0" /><path d="M-26 22 q0 -36 26 -38 q26 2 26 38 q-6 -24 -26 -26 q-20 2 -26 26z" fill="#c2468a" /><path d="M-26 24 q2 40 0 50 h10 q-6 -30 -2 -50z M26 24 q-2 40 0 50 h-10 q6 -30 2 -50z" fill="#c2468a" />
        <circle cx="-7" cy="20" r="2.4" fill="#222" /><circle cx="7" cy="20" r="2.4" fill="#222" /><path d="M-6 30 q6 5 12 0" stroke="#7a3b2a" strokeWidth="2" fill="none" /></g></g>
      {/* the desk and the chair */}
      <g {...L("desk")}><rect x="300" y="228" width="210" height="16" rx="3" fill="url(#e1dk)" /><rect x="300" y="228" width="210" height="4" fill="#f0c48d" />
        <rect x="312" y="244" width="12" height="108" fill="#7a4f26" /><rect x="486" y="244" width="12" height="108" fill="#7a4f26" /><rect x="324" y="244" width="162" height="34" fill="#a06a3f" /></g>
      <g {...L("chair")}><rect x="128" y="190" width="94" height="10" rx="4" fill="#d34f3f" /><rect x="136" y="200" width="8" height="84" fill="#8f2f24" /><rect x="206" y="200" width="8" height="84" fill="#8f2f24" />
        <rect x="120" y="282" width="110" height="14" rx="4" fill="#e2604f" /><rect x="128" y="296" width="8" height="58" fill="#8f2f24" /><rect x="214" y="296" width="8" height="58" fill="#8f2f24" /></g>
      {order.map((k) => { const [x, y] = pos[k], done = placed.includes(k); return (
        <g key={k} {...(done ? {} : grip(k))} style={done ? undefined : { cursor: "grab", touchAction: "none", filter: k === next ? `drop-shadow(0 0 ${6 + Math.sin(t * 5) * 4}px #ffd34d)` : undefined }}>
          <circle cx={x} cy={y} r="34" fill="transparent" />{x === PUT[k].home[0] && y === PUT[k].home[1]
            ? <g transform={`translate(${x} ${y}) rotate(${["pens", "ruler", "crayon"].includes(k) ? -90 : 0})`}><Thing k={k} x={0} y={k === "bag" ? -2 : k === "teddy" ? 4 : 2} s={k === "bag" ? 0.42 : k === "teddy" ? 0.75 : 0.6} /></g>
            : <Thing k={k} x={x} y={y - (k === "bag" ? 22 : k === "book" ? 6 : 0)} s={k === "bag" ? 0.7 : 0.8} />}</g>); })}
      <Pill x={300} y={22}>{next ? `Put the ${next === "pens" ? "pens" : next} on the ${PUT[next].on}.` : order.length ? "Our classroom is tidy!" : "Touch and say: What's this?"}</Pill>
    </svg>
  );
}

/* ------------------------------------------------------------------ toys */
const PAINTS: Record<string, string> = { red: "#d7263d", blue: "#2f6fd6", yellow: "#f4c20d", green: "#2a9d4b", orange: "#f2811d", pink: "#ec6fa8" };
const TOY_AT: Record<string, [number, number]> = { car: [120, 160], ball: [270, 150], plane: [430, 140], robot: [560, 170], train: [190, 270], doll: [400, 270], yoyo: [540, 280] };
function Toy({ k, c, x, y, t }: { k: string; c: string; x: number; y: number; t: number }) {
  const d = "#00000033";
  return (<g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="44" rx="48" ry="7" fill="#000" opacity=".14" />
    {k === "car" && <><path d="M-52 30 v-22 q2 -8 12 -10 l14 -22 q4 -6 12 -6 h30 q8 0 12 6 l14 22 q12 2 12 12 v20z" fill={c} /><path d="M-24 -4 l10 -18 h12 v18z M6 -4 v-18 h14 l12 18z" fill="#cfe9fb" />
      <path d="M-52 18 h104 v12 h-104z" fill={d} /><circle cx="-28" cy="32" r="12" fill="#222" /><circle cx="28" cy="32" r="12" fill="#222" /><circle cx="-28" cy="32" r="5" fill="#ccc" /><circle cx="28" cy="32" r="5" fill="#ccc" /></>}
    {k === "ball" && <><circle cy="8" r="34" fill={c} /><path d="M-34 8 q34 18 68 0" stroke="#fff" strokeWidth="5" fill="none" /><circle cx="-12" cy="-8" r="10" fill="#fff" opacity=".35" /></>}
    {k === "plane" && <g transform={`translate(0 ${Math.sin(t * 2) * 3})`}><path d="M-58 4 q0 -14 16 -14 h70 q22 0 30 14 q-8 10 -30 10 h-70 q-16 0 -16 -10z" fill={c} />
      <path d="M-10 -8 l-26 -34 h14 l34 34z M-10 12 l-20 26 h12 l28 -26z" fill={c} /><path d="M-54 -4 l-8 -24 h10 l14 22z" fill={c} /><path d="M-54 4 h110" stroke={d} strokeWidth="5" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={-20 + i * 14} cy="0" r="3.5" fill="#cfe9fb" />)}</g>}
    {k === "robot" && <><rect x="-26" y="-48" width="52" height="40" rx="8" fill={c} /><rect x="-18" y="-40" width="36" height="20" rx="6" fill="#1b2430" /><circle cx="-8" cy="-30" r="4" fill="#6ff" /><circle cx="8" cy="-30" r="4" fill="#6ff" />
      <path d="M0 -48 v-10" stroke="#555" strokeWidth="3" /><circle cy="-60" r="5" fill="#ff4d3d" /><rect x="-32" y="-4" width="64" height="44" rx="8" fill={c} /><rect x="-32" y="22" width="64" height="18" rx="6" fill={d} />
      <rect x="-44" y="0" width="10" height="34" rx="5" fill={c} /><rect x="34" y="0" width="10" height="34" rx="5" fill={c} /><circle cx="0" cy="12" r="6" fill="#ffd34d" /></>}
    {k === "train" && <><rect x="-60" y="-10" width="70" height="40" rx="6" fill={c} /><rect x="4" y="-34" width="42" height="64" rx="6" fill={c} /><rect x="12" y="-26" width="26" height="20" rx="3" fill="#cfe9fb" />
      <rect x="-48" y="-30" width="14" height="22" fill="#333" /><path d="M-60 16 h106 v14 h-106z" fill={d} />{[-44, -14, 26].map((cx) => <circle key={cx} cx={cx} cy="34" r="11" fill="#222" />)}</>}
    {k === "doll" && <><path d="M-26 40 q4 -44 26 -50 q22 6 26 50z" fill={c} /><circle cy="-26" r="18" fill="#f2cba3" /><path d="M-20 -24 q0 -26 20 -26 q20 0 20 26 q-6 -14 -20 -14 q-14 0 -20 14z" fill="#6b3d1f" />
      <circle cx="-6" cy="-26" r="2.2" fill="#222" /><circle cx="6" cy="-26" r="2.2" fill="#222" /><path d="M-5 -18 q5 4 10 0" stroke="#b5544a" strokeWidth="2" fill="none" /><path d="M-26 40 h52" stroke={d} strokeWidth="6" /></>}
    {k === "yoyo" && <g transform={`translate(0 ${Math.abs(Math.sin(t * 2)) * 10})`}><path d="M0 -60 v40" stroke="#555" strokeWidth="2" /><circle cy="0" r="24" fill={c} /><circle cy="0" r="24" fill="none" stroke={d} strokeWidth="6" /><circle r="6" fill="#fff" opacity=".7" /></g>}
  </g>);
}
function ToysLab(a: SApi) {
  // a task id is "<toy>-<colour>", e.g. "car-red"; done in order
  const tasks = Object.keys(TOY_AT).flatMap((k) => Object.keys(PAINTS).filter((c) => a.has(`${k}-${c}`)).map((c) => [k, c] as const));
  const colours = [...new Set(tasks.map(([, c]) => c))];
  const home = Object.fromEntries(colours.map((c, i) => [c, [80 + i * (480 / Math.max(1, colours.length - 1)), 384] as [number, number]]));
  const [pos, setPos] = useState(home), [painted, setPainted] = useState<Record<string, string>>({}), [t, setT] = useState(0), [splash, setSplash] = useState<[number, number, string, number] | null>(null);
  useLoop(true, (_dt, time) => setT(time));
  const next = tasks.find(([k]) => !painted[k]);
  const grip = useSvgDrags((c, dx, dy) => setPos((p) => ({ ...p, [c]: [p[c][0] + dx, p[c][1] + dy] })), (c) => {
    const [x, y] = pos[c];
    setPos((p) => ({ ...p, [c]: home[c] }));
    const toy = Object.keys(TOY_AT).find((k) => tasks.some(([tk]) => tk === k) && Math.hypot(x - TOY_AT[k][0], y - TOY_AT[k][1]) < 62);
    if (!toy || !next) return;
    if (toy !== next[0]) { a.say(`go-${next[0]}-${next[1]}`); chime(false); return; }
    if (c !== next[1]) { a.say(`no-${c}`); chime(false); return; }
    setPainted((p) => ({ ...p, [toy]: c })); setSplash([TOY_AT[toy][0], TOY_AT[toy][1], PAINTS[c], t]);
    a.mark(`${toy}-${c}`); a.say(`${toy}-${c}`); chime(true);
    const after = tasks.find(([k]) => k !== toy && !painted[k]);
    if (after) setTimeout(() => a.say(`go-${after[0]}-${after[1]}`), 2400);
  });
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e1room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9f4ff" /><stop offset="1" stopColor="#cfe2f5" /></linearGradient>
        <linearGradient id="e1shelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a466" /><stop offset="1" stopColor="#a8703a" /></linearGradient></defs>
      <rect width="640" height="430" fill="url(#e1room)" />
      <rect x="20" y="204" width="600" height="14" rx="4" fill="url(#e1shelf)" /><rect x="20" y="320" width="600" height="110" fill="#e9d2a8" /><rect x="20" y="320" width="600" height="10" fill="#d4b47e" />
      {tasks.map(([k]) => <Toy key={k} k={k} c={painted[k] ? PAINTS[painted[k]] : "#c4c9cf"} x={TOY_AT[k][0]} y={TOY_AT[k][1] + (painted[k] && !next ? -Math.abs(Math.sin(t * 5 + TOY_AT[k][0])) * 10 : 0)} t={t} />)}
      {next && <circle cx={TOY_AT[next[0]][0]} cy={TOY_AT[next[0]][1]} r={60 + Math.sin(t * 5) * 4} fill="none" stroke="#ffd34d" strokeWidth="4" strokeDasharray="10 8" opacity=".9" />}
      {splash && t - splash[3] < 0.8 && Array.from({ length: 10 }, (_, i) => { const r = (t - splash[3]) * 120, an = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={splash[0] + Math.cos(an) * r} cy={splash[1] + Math.sin(an) * r} r={7 * (1 - (t - splash[3]) / 0.8)} fill={splash[2]} />; })}
      {colours.map((c) => { const [x, y] = pos[c]; return (
        <g key={c} {...grip(c)}><circle cx={x} cy={y} r="38" fill="transparent" />
          <ellipse cx={x} cy={y + 24} rx="28" ry="6" fill="#000" opacity=".14" /><path d={`M${x - 26} ${y - 12} h52 l-5 34 q-21 7 -42 0z`} fill="#e3e8ee" stroke="#9aa6b2" strokeWidth="2" />
          <ellipse cx={x} cy={y - 12} rx="26" ry="8" fill={PAINTS[c]} stroke="#6b7480" strokeWidth="2" /><ellipse cx={x - 8} cy={y - 14} rx="7" ry="2.5" fill="#fff" opacity=".35" />
          <Tx x={x} y={y + 2} s={13} c="#334">{c}</Tx></g>); })}
      <Pill x={320} y={26}>{next ? `Make the ${next[0]} ${next[1]}.` : "Look at my toys!"}</Pill>
    </svg>
  );
}

export const G1T1_ENGLISH: Record<string, (a: SApi) => ReactNode> = {
  bag: (a) => <BagLab {...a} />, classroom: (a) => <ClassroomLab {...a} />, toys: (a) => <ToysLab {...a} />,
};
