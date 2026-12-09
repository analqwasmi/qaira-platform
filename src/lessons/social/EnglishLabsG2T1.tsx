"use client";
/* Grade 2 English term 1 activities (shown through the "lab" step like the ones in SocialLabs.tsx), all by hand:
 *   mystery  the secret workshop: pull the cloth off each box to find the toy ("It's a robot!")
 *   prepos   where's my pen? follow the teacher: drag each thing in / on / under the cupboard, shelf, table, chair, bag
 *   gymbot   build Gymbot: drag his head, face, arms, hands, legs and feet onto him, then he moves (bend, stretch, clap)
 *   faces    make a face: put on the eyes, ears, nose and mouth, then the right hair ("She's got red hair.")
 *   kitefly  kite festival: pull each kite up into the sky; let go too low and it falls
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";
import { Teddy } from "../science/props";
import { Child } from "../science/props2";

type P2 = [number, number];
const Tx = ({ x, y, s = 18, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }} direction="ltr">{children}</text>
);
const Pill = ({ x, y, children, c = "#0b1226" }: { x: number; y: number; children: string; c?: string }) => {
  const w = Math.max(120, children.length * 8.4 + 40);
  return <g><rect x={x - w / 2} y={y - 17} width={w} height="34" rx="17" fill={c} fillOpacity=".82" /><Tx x={x} y={y + 1} s={16} c="#fff">{children}</Tx></g>;
};
/** drag positions kept in a ref too, so the drop handler reads the latest place */
function usePos(init: Record<string, P2>) {
  const [pos, setPos] = useState(init); const cur = useRef(pos); cur.current = pos;
  const move = (k: string, dx: number, dy: number) => setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] }));
  const put = (k: string, v: P2) => setPos((p) => ({ ...p, [k]: v }));
  return { pos, cur, move, put };
}

/* ------------------------------------------------------------------ toys, drawn once */
function Toy({ k, x, y, s = 1, t = 0 }: { k: string; x: number; y: number; s?: number; t?: number }) {
  const g = (b: ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{b}</g>;
  switch (k) {
    case "robot": return g(<><rect x="-22" y="-10" width="44" height="40" rx="6" fill="#9fb3c8" /><rect x="-22" y="-10" width="44" height="12" rx="6" fill="#fff" opacity=".25" />
      <rect x="-18" y="-46" width="36" height="32" rx="8" fill="#b9c9d9" /><rect x="-12" y="-38" width="24" height="14" rx="4" fill="#163041" />
      <circle cx="-6" cy="-31" r="3" fill="#5ef2ff" opacity={0.6 + Math.sin(t * 5) * 0.4} /><circle cx="6" cy="-31" r="3" fill="#5ef2ff" opacity={0.6 + Math.sin(t * 5) * 0.4} />
      <line x1="0" y1="-46" x2="0" y2="-56" stroke="#6b7c8f" strokeWidth="3" /><circle cx="0" cy="-58" r="4" fill="#ef4444" />
      <rect x="-32" y="-6" width="10" height="28" rx="5" fill="#7f93a8" /><rect x="22" y="-6" width="10" height="28" rx="5" fill="#7f93a8" />
      <rect x="-16" y="30" width="12" height="14" rx="3" fill="#6b7c8f" /><rect x="4" y="30" width="12" height="14" rx="3" fill="#6b7c8f" />
      <circle cx="0" cy="8" r="6" fill="#f6c33b" /></>);
    case "plane": return g(<><path d="M-46 0 q0 -10 12 -10 h58 q20 0 26 10 q-6 10 -26 10 h-58 q-12 0 -12 -10z" fill="#f4f6f9" stroke="#b8c2cc" />
      <path d="M-6 -6 l-14 -32 h12 l24 32z" fill="#2f7fc1" /><path d="M-6 6 l-14 30 h12 l24 -30z" fill="#2563a8" /><path d="M-44 -6 l-8 -20 h10 l12 18z" fill="#e2483d" />
      {[-20, -8, 4, 16].map((wx) => <circle key={wx} cx={wx} cy="-2" r="3" fill="#7cc4f0" />)}<path d="M34 -6 q8 2 10 6 h-12z" fill="#7cc4f0" /></>);
    case "dinosaur": return g(<><path d="M-44 10 q10 -6 22 -10 q6 -26 30 -26 q14 0 18 -14 q4 -10 14 -10 q12 0 12 10 q0 8 -8 10 q-6 2 -6 12 q2 20 -8 30 l2 20 h-10 l-4 -14 h-18 l-2 14 h-10 l0 -16 q-18 -4 -32 -6z" fill="#4caf50" />
      <path d="M-14 -26 l4 -8 l4 8 M0 -28 l4 -8 l4 8 M12 -30 l4 -8 l3 8" fill="#2e7d32" stroke="#2e7d32" strokeWidth="2" /><circle cx="50" cy="-46" r="2.6" fill="#111" />
      <path d="M48 -38 q6 2 10 0" stroke="#1b5e20" strokeWidth="2" fill="none" /><path d="M-30 6 q20 6 50 2" stroke="#fff" strokeOpacity=".25" strokeWidth="5" fill="none" /></>);
    case "yoyo": return g(<><line x1="0" y1="-54" x2="0" y2={-10 + Math.sin(t * 4) * 10} stroke="#555" strokeWidth="1.5" /><g transform={`translate(0 ${Math.sin(t * 4) * 10})`}>
      <circle r="20" fill="#e2483d" /><circle r="20" fill="none" stroke="#9b2c22" strokeWidth="3" /><circle r="7" fill="#f6c33b" /><path d="M-14 -10 q6 -6 14 -6" stroke="#fff" strokeWidth="3" opacity=".5" fill="none" /></g></>);
    case "car": return g(<><path d="M-46 8 q0 -14 10 -16 l12 -2 l12 -14 q4 -4 12 -4 h18 q8 0 12 5 l9 12 q12 2 15 8 q2 4 2 11z" fill="#e2483d" />
      <path d="M-20 -10 l10 -12 h10 v12z M6 -22 h10 q6 0 9 4 l6 8 h-25z" fill="#bfe1f5" />
      {[-26, 24].map((wx) => <g key={wx}><circle cx={wx} cy="10" r="10" fill="#1f2328" /><circle cx={wx} cy="10" r="5" fill="#c9d1da" /></g>)}</>);
    case "doll": return g(<><path d="M-20 40 l8 -40 h24 l8 40z" fill="#e86fa5" /><path d="M-12 0 h24 l-2 8 h-20z" fill="#c04f84" />
      <circle cx="0" cy="-16" r="16" fill="#f2c9a0" /><path d="M-18 -12 q0 -24 18 -24 q18 0 18 24 q-4 -14 -18 -14 q-14 0 -18 14z M-18 -12 q-4 18 4 26 M18 -12 q4 18 -4 26" fill="#8b4a1f" stroke="#8b4a1f" strokeWidth="4" />
      <circle cx="-6" cy="-16" r="2" fill="#222" /><circle cx="6" cy="-16" r="2" fill="#222" /><path d="M-5 -8 q5 4 10 0" stroke="#b0413e" strokeWidth="2" fill="none" /></>);
    case "teddy": return <Teddy x={x} y={y + 30 * s} s={0.55 * s} />;
    case "puzzle": return g(<>{[[-1, -1, "#3d8be0"], [0, -1, "#f6c33b"], [-1, 0, "#4caf50"], [0, 0, "#e2483d"]].map(([i, j, c]) =>
      <path key={`${i}${j}`} transform={`translate(${(i as number) * 26} ${(j as number) * 26})`} d="M0 0 h10 q3 -6 6 0 h10 v10 q6 3 0 6 v10 h-26z" fill={c as string} stroke="#fff" strokeWidth="1.5" />)}</>);
    default: return null;
  }
}

/* ------------------------------------------------------------------ mystery: the secret workshop */
const BOXES: P2[] = [[110, 300], [250, 300], [390, 300], [530, 300]];
const MYSTERY = ["robot", "plane", "dinosaur", "yoyo", "car", "doll", "teddy", "puzzle"];
function MysteryLab(a: SApi) {
  const toys = MYSTERY.filter((k) => a.has(k)).slice(0, 4);
  const home = Object.fromEntries(toys.map((k, i) => [k, [BOXES[i][0], BOXES[i][1] - 50] as P2]));
  const { pos, cur, move, put } = usePos(home);
  const [t, setT] = useState(0);
  useLoop(true, (_dt, time) => setT(time));
  const grip = useSvgDrags((k, dx, dy) => { if (!a.done.has(k)) move(k, dx, dy); }, (k) => {
    if (a.done.has(k)) return;
    const [x, y] = cur.current[k], [hx, hy] = home[k];
    if (Math.hypot(x - hx, y - hy) > 80) { a.mark(k); a.say(k); chime(true); put(k, [hx + (hx < 320 ? -70 : 70), 92]); }
    else put(k, home[k]);
  });
  const all = toys.every((k) => a.done.has(k));
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e2ws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a1e" /><stop offset="1" stopColor="#6b4a2e" /></linearGradient>
        <radialGradient id="e2lamp" cx=".5" cy="0" r="1"><stop offset="0" stopColor="#ffe6a0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe6a0" stopOpacity="0" /></radialGradient>
        <linearGradient id="e2bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98f55" /><stop offset="1" stopColor="#8a5a2c" /></linearGradient></defs>
      <rect width="640" height="430" fill="url(#e2ws)" />
      {[60, 180, 300, 420, 540].map((px) => <rect key={px} x={px} y="0" width="2" height="330" fill="#000" opacity=".2" />)}
      {/* tools on the wall */}
      <g opacity=".75"><path d="M40 60 l30 30 m-6 -6 l10 -10 l6 6 l-10 10z" stroke="#9aa6b2" strokeWidth="5" /><rect x="560" y="50" width="12" height="50" rx="3" fill="#c0392b" /><rect x="562" y="98" width="8" height="26" fill="#9aa6b2" /></g>
      <path d="M320 0 l-180 330 h360z" fill="url(#e2lamp)" opacity={0.85 + Math.sin(t * 3) * 0.05} />
      <path d="M300 0 h40 l10 20 h-60z" fill="#2b2b2b" /><ellipse cx="320" cy="22" rx="18" ry="5" fill="#fff6d0" />
      <rect x="0" y="330" width="640" height="100" fill="url(#e2bench)" /><rect x="0" y="330" width="640" height="10" fill="#e0aa70" />
      {toys.map((k, i) => { const [bx, by] = BOXES[i], open = a.done.has(k); return (
        <g key={k}>
          <ellipse cx={bx} cy={by + 34} rx="58" ry="8" fill="#000" opacity=".3" />
          {open && <Toy k={k} x={bx} y={by - 6 - Math.abs(Math.sin(t * 4 + i)) * (all ? 12 : 4)} t={t} s={0.95} />}
          {open && Array.from({ length: 6 }, (_, j) => { const an = j * 1.05 + t; return <circle key={j} cx={bx + Math.cos(an) * 52} cy={by - 10 + Math.sin(an) * 30} r="2.5" fill="#ffe27a" opacity={0.5 + Math.sin(t * 6 + j) * 0.5} />; })}
          {!open && <g opacity=".55"><Toy k={k} x={bx} y={by - 6} s={0.95} /></g>}
          <path d={`M${bx - 54} ${by + 32} h108 v-26 h-108z`} fill="#b9733a" /><path d={`M${bx - 54} ${by + 6} h108`} stroke="#8a4f22" strokeWidth="3" />
          <Tx x={bx} y={by + 20} s={13} c="#fff3dc">{open ? `It's a ${k}!` : "?"}</Tx>
        </g>); })}
      {/* the cloths: drag them off */}
      {toys.filter((k) => !a.done.has(k)).map((k) => { const [x, y] = pos[k], open = false, wob = Math.sin(t * 2 + x) * 3; return (
        <g key={k} {...grip(k)}>
          <path d={`M${x - 60} ${y + 82} q-6 -60 10 -92 q16 -26 50 -26 q34 0 50 26 q16 32 10 92 q-14 ${-8 + wob} -30 0 q-14 -8 -30 0 q-16 -8 -30 0 q-14 -8 -30 0z`} fill="#7a3fb0" />
          <path d={`M${x - 30} ${y - 26} q-10 40 -6 100`} stroke="#fff" strokeOpacity=".18" strokeWidth="10" fill="none" />
          <path d={`M${x - 60} ${y + 82} q-6 -60 10 -92 q16 -26 50 -26 q34 0 50 26 q16 32 10 92`} fill="none" stroke="#e9c46a" strokeWidth="3" strokeDasharray="2 6" />
          {!open && <Tx x={x} y={y + 30} s={30} c="#ffe27a">?</Tx>}
        </g>); })}
      <Pill x={320} y={400}>{all ? "Look at my toys!" : "What's this? Pull off the cloth 👆"}</Pill>
    </svg>
  );
}

/* ------------------------------------------------------------------ prepos: in / on / under */
type Zone = { id: string; x1: number; y1: number; x2: number; y2: number; at: P2; s?: number; rot?: number };
const ZONES: Zone[] = [
  { id: "in-case", x1: 396, y1: 226, x2: 474, y2: 268, at: [440, 236], s: 0.7, rot: -60 }, { id: "in-bag", x1: 56, y1: 316, x2: 156, y2: 400, at: [110, 322], s: 0.8, rot: -70 },
  { id: "in-cupboard", x1: 222, y1: 70, x2: 328, y2: 262, at: [275, 230], s: 0.8 }, { id: "on-shelf", x1: 30, y1: 80, x2: 200, y2: 148, at: [115, 128], s: 0.85 },
  { id: "on-table", x1: 352, y1: 200, x2: 530, y2: 272, at: [380, 250], s: 0.85 }, { id: "under-table", x1: 362, y1: 286, x2: 520, y2: 400, at: [440, 374], s: 0.85 },
  { id: "on-chair", x1: 540, y1: 226, x2: 630, y2: 302, at: [585, 280], s: 0.75 }, { id: "under-chair", x1: 540, y1: 314, x2: 630, y2: 400, at: [585, 380], s: 0.7 },
];
function Obj({ k, x, y, s = 1, t = 0 }: { k: string; x: number; y: number; s?: number; t?: number }) {
  const g = (b: ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}>{b}</g>;
  switch (k) {
    case "book": return g(<><path d="M-26 16 h52 v-34 h-52z" fill="#2f7fc1" /><path d="M-22 12 h44 v-4 h-44z" fill="#f4efe2" /><rect x="-12" y="-10" width="30" height="10" rx="2" fill="#fff" opacity=".85" /></>);
    case "pencil": return g(<><rect x="-30" y="-5" width="48" height="10" fill="#f6c33b" /><rect x="-36" y="-5" width="7" height="10" rx="2" fill="#ef8aa0" /><path d="M18 -5 l14 5 l-14 5z" fill="#f2d3a6" /><path d="M28 -1.5 l4 1.5 l-4 1.5z" fill="#333" /></>);
    case "pen": return g(<><rect x="-30" y="-5" width="52" height="10" rx="4" fill="#1f5fbf" /><path d="M22 -5 l12 5 l-12 5z" fill="#e8e2d6" /><rect x="-26" y="-8" width="18" height="3" rx="1.5" fill="#c9ced6" /></>);
    case "ruler": return g(<><rect x="-42" y="-8" width="84" height="16" rx="2" fill="#f1e2a8" stroke="#c6b16a" />{Array.from({ length: 16 }, (_, i) => <line key={i} x1={-38 + i * 5} x2={-38 + i * 5} y1="-8" y2={i % 2 ? -3 : 1} stroke="#6b5d2e" />)}</>);
    case "crayon": return g(<><rect x="-26" y="-6" width="42" height="12" rx="2" fill="#4caf50" /><path d="M16 -6 l12 6 l-12 6z" fill="#4caf50" /><rect x="-18" y="-6" width="20" height="12" fill="#fff" opacity=".35" /></>);
    case "eraser": return g(<><rect x="-18" y="-8" width="36" height="16" rx="3" fill="#f3a6b4" /><rect x="0" y="-8" width="18" height="16" rx="3" fill="#5b8bd6" /></>);
    case "scissors": return g(<><path d="M-4 -2 l34 -10 M-4 2 l34 10" stroke="#9aa6b2" strokeWidth="5" strokeLinecap="round" /><circle cx="-14" cy="-8" r="9" fill="none" stroke="#e2483d" strokeWidth="5" /><circle cx="-14" cy="8" r="9" fill="none" stroke="#e2483d" strokeWidth="5" /></>);
    case "ball": return g(<><circle r="18" fill="#3d6fd1" /><path d="M-18 0 q18 8 36 0" stroke="#fff" strokeWidth="3" fill="none" opacity=".7" /><circle cx="-6" cy="-7" r="5" fill="#fff" opacity=".35" /></>);
    case "teddy": return <Teddy x={x} y={y + 22 * s} s={0.4 * s} />;
    case "sharpener": return g(<><rect x="-14" y="-10" width="28" height="20" rx="3" fill="#8a4fd0" /><circle cx="6" cy="0" r="5" fill="#3d1f66" /><rect x="-14" y="-10" width="28" height="6" rx="3" fill="#fff" opacity=".2" /></>);
    default: return <Tx x={x} y={y} s={14 + 8 * s}>{`${t ? "" : ""}${k}`}</Tx>;
  }
}
const PUTS: Record<string, { to: string; home: P2 }> = {
  book: { to: "on-shelf", home: [60, 438] }, ball: { to: "under-table", home: [140, 438] }, pencil: { to: "in-case", home: [220, 438] },
  ruler: { to: "in-cupboard", home: [310, 438] }, teddy: { to: "on-chair", home: [400, 438] }, crayon: { to: "in-bag", home: [480, 438] },
  pen: { to: "on-table", home: [560, 438] }, scissors: { to: "in-case", home: [220, 438] }, eraser: { to: "under-chair", home: [560, 438] },
  sharpener: { to: "in-bag", home: [480, 438] },
};
const ZTXT = (z: string) => { const [p, w] = z.split("-"); return `${p} the ${w === "case" ? "pencil case" : w}`; };
function PreposLab(a: SApi) {
  const order = Object.keys(PUTS).filter((k) => a.has(k));
  const { pos, cur, move, put } = usePos(Object.fromEntries(order.map((k) => [k, PUTS[k].home])));
  const [t, setT] = useState(0), [placed, setPlaced] = useState<Record<string, Zone>>({});
  const doneRef = useRef(placed); doneRef.current = placed;
  useLoop(true, (_dt, time) => setT(time));
  const next = order.find((k) => !placed[k]);
  const grip = useSvgDrags((k, dx, dy) => { if (!doneRef.current[k]) move(k, dx, dy); }, (k) => {
    if (doneRef.current[k]) return;
    const [x, y] = cur.current[k], z = ZONES.find((q) => x > q.x1 && x < q.x2 && y > q.y1 && y < q.y2);
    const nx = order.find((q) => !doneRef.current[q]);
    if (!z) { put(k, PUTS[k].home); return; }
    if (k !== nx) { put(k, PUTS[k].home); a.say(`go-${nx}`); chime(false); return; }
    if (z.id !== PUTS[k].to) { put(k, PUTS[k].home); a.say(`no-${z.id}`); chime(false); return; }
    put(k, z.at); setPlaced((p) => ({ ...p, [k]: z })); a.mark(k); a.say(k); chime(true);
    const after = order.find((q) => q !== k && !doneRef.current[q]);
    if (after) setTimeout(() => a.say(`go-${after}`), 2300);
  });
  const behind = (k: string) => placed[k] && (placed[k].id === "in-cupboard" || placed[k].id === "in-bag" || placed[k].id === "in-case");
  const item = (k: string) => { const [x, y] = pos[k], z = placed[k]; return (
    <g key={k} {...grip(k)}><circle cx={x} cy={y} r="30" fill="transparent" /><g transform={z?.rot ? `rotate(${z.rot} ${x} ${y})` : undefined}><Obj k={k} x={x} y={y} s={z?.s ?? 1} t={t} /></g></g>); };
  return (
    <svg viewBox="0 0 640 470" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e2cls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f1e6" /><stop offset="1" stopColor="#e6dcc3" /></linearGradient>
        <linearGradient id="e2wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d49a5c" /><stop offset="1" stopColor="#9c6633" /></linearGradient>
        <linearGradient id="e2fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cdb38a" /><stop offset="1" stopColor="#a98c62" /></linearGradient></defs>
      <rect width="640" height="470" fill="url(#e2cls)" />
      <rect x="0" y="300" width="640" height="110" fill="url(#e2fl)" />{[330, 360, 390].map((fy) => <path key={fy} d={`M0 ${fy} h640`} stroke="#8a6d45" strokeOpacity=".25" />)}
      <rect x="0" y="410" width="640" height="60" fill="#2b2f3a" /><Tx x={34} y={418} s={10} c="#9aa6b2">my things</Tx>
      {/* window */}
      <rect x="360" y="50" width="160" height="100" rx="4" fill="#bfe3fb" stroke="#fff" strokeWidth="7" /><path d="M440 50 v100 M360 100 h160" stroke="#fff" strokeWidth="4" />
      <circle cx={490 + Math.sin(t / 3) * 8} cy="76" r="12" fill="#ffd54f" opacity=".8" />
      {/* shelf */}
      <rect x="30" y="148" width="170" height="12" rx="3" fill="url(#e2wd)" /><path d="M50 160 l10 16 M180 160 l-10 16" stroke="#8a5a2c" strokeWidth="4" />
      <rect x="40" y="118" width="12" height="30" fill="#e2483d" /><rect x="54" y="122" width="10" height="26" fill="#3d8be0" /><rect x="66" y="114" width="12" height="34" fill="#4caf50" />
      {/* cupboard, doors open */}
      <rect x="220" y="64" width="110" height="234" rx="4" fill="#8a5a2c" /><rect x="228" y="72" width="94" height="218" fill="#5b3a1c" />
      <path d="M228 170 h94" stroke="#8a5a2c" strokeWidth="5" />
      <path d="M220 64 l-34 14 v206 l34 14z" fill="#b97a3e" /><path d="M330 64 l34 14 v206 l-34 14z" fill="#b97a3e" /><circle cx="196" cy="182" r="4" fill="#e9c46a" /><circle cx="354" cy="182" r="4" fill="#e9c46a" />
      <rect x="236" y="140" width="30" height="28" rx="3" fill="#f6c33b" opacity=".8" /><rect x="272" y="146" width="40" height="22" rx="3" fill="#e9d2a8" opacity=".8" />
      {order.filter(behind).filter((k) => placed[k].id === "in-cupboard").map(item)}
      {/* table with pencil case */}
      <rect x="352" y="262" width="176" height="14" rx="3" fill="url(#e2wd)" /><rect x="362" y="276" width="10" height="124" fill="#8a5a2c" /><rect x="508" y="276" width="10" height="124" fill="#8a5a2c" />
      {order.filter(behind).filter((k) => placed[k].id === "in-case").map(item)}
      <path d="M398 262 q0 -24 38 -24 q38 0 38 24z" fill="#8a4fd0" /><path d="M402 250 h68" stroke="#3d1f66" strokeWidth="2" strokeDasharray="3 2" /><Tx x={436} y={256} s={9} c="#efe4ff">pencil case</Tx>
      {/* chair */}
      <rect x="546" y="214" width="10" height="90" rx="3" fill="#3d6fd1" /><rect x="546" y="214" width="80" height="16" rx="4" fill="#3d6fd1" />
      <rect x="544" y="294" width="86" height="12" rx="3" fill="#2e5bb8" /><rect x="548" y="306" width="8" height="94" fill="#2e5bb8" /><rect x="618" y="306" width="8" height="94" fill="#2e5bb8" />
      {/* school bag on the floor */}
      {order.filter(behind).filter((k) => placed[k].id === "in-bag").map(item)}
      <path d="M62 400 q-6 -64 12 -72 h64 q18 8 12 72z" fill="#2c8a74" /><path d="M70 340 q36 -12 72 0" stroke="#123f35" strokeWidth="6" fill="none" /><rect x="78" y="360" width="56" height="30" rx="8" fill="#257a66" />
      {order.filter((k) => !behind(k)).map(item)}
      {next && (() => { const z = ZONES.find((q) => q.id === PUTS[next].to)!; return <rect x={z.x1} y={z.y1} width={z.x2 - z.x1} height={z.y2 - z.y1} rx="10" fill="none" stroke="#ffd34d" strokeWidth="3" strokeDasharray="8 7" opacity={0.25 + Math.abs(Math.sin(t * 3)) * 0.5} />; })()}
      <Pill x={320} y={24}>{next ? `Put the ${next} ${ZTXT(PUTS[next].to)}.` : "Everything is in its place!"}</Pill>
    </svg>
  );
}

/* ------------------------------------------------------------------ gymbot */
const PARTS: { k: string; slot: P2; home: P2 }[] = [
  { k: "head", slot: [320, 112], home: [70, 120] }, { k: "face", slot: [320, 112], home: [70, 230] }, { k: "arms", slot: [320, 196], home: [70, 340] },
  { k: "hands", slot: [320, 252], home: [570, 120] }, { k: "legs", slot: [320, 318], home: [570, 230] }, { k: "feet", slot: [320, 370], home: [570, 340] },
];
function BotPart({ k, x, y, t = 0, go = false }: { k: string; x: number; y: number; t?: number; go?: boolean }) {
  const up = go ? Math.sin(t * 4) : 0, bend = go ? Math.max(0, Math.sin(t * 2)) : 0;
  switch (k) {
    case "head": return <g transform={`translate(${x} ${y})`}><rect x="-38" y="-34" width="76" height="62" rx="16" fill="#cfd8e3" stroke="#8796a8" strokeWidth="3" />
      <rect x="-38" y="-34" width="76" height="18" rx="14" fill="#fff" opacity=".35" /><line x1="0" y1="-34" x2="0" y2="-52" stroke="#8796a8" strokeWidth="4" />
      <circle cx="0" cy="-54" r="6" fill="#ef4444" opacity={0.6 + Math.sin(t * 8) * 0.4} /><rect x="-46" y="-10" width="8" height="20" rx="3" fill="#8796a8" /><rect x="38" y="-10" width="8" height="20" rx="3" fill="#8796a8" /></g>;
    case "face": return <g transform={`translate(${x} ${y})`}><rect x="-28" y="-24" width="56" height="40" rx="9" fill="#10263a" />
      <circle cx="-12" cy="-8" r="6" fill="#5ef2ff" /><circle cx="12" cy="-8" r="6" fill="#5ef2ff" /><path d="M-12 6 q12 8 24 0" stroke="#5ef2ff" strokeWidth="3" fill="none" strokeLinecap="round" /></g>;
    case "arms": return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => <g key={d} transform={`rotate(${d * (-20 - up * 70)} ${d * 50} -10)`}>
      <rect x={d > 0 ? 44 : -56} y="-14" width="12" height="62" rx="6" fill="#9fb3c8" stroke="#6b7c8f" strokeWidth="2" /><circle cx={d * 50} cy="-10" r="9" fill="#6b7c8f" /><circle cx={d * 50} cy="18" r="6" fill="#6b7c8f" /></g>)}</g>;
    case "hands": return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => { const hx = d * (50 + Math.sin(-20 - up * 70) * 0) ; return (
      <g key={d} transform={`rotate(${d * (-20 - up * 70)} ${d * 50} -66) translate(${hx} 0)`}><circle r="13" fill="#f6c33b" stroke="#b58a1a" strokeWidth="2" />
        {[-8, -4, 0, 4, 8].map((fx) => <rect key={fx} x={fx - 1.6} y="8" width="3.2" height="10" rx="1.6" fill="#b58a1a" />)}</g>); })}</g>;
    case "legs": return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => <g key={d}>
      <rect x={d * 20 - 8} y="-44" width="16" height="40" rx="7" fill="#9fb3c8" stroke="#6b7c8f" strokeWidth="2" transform={`rotate(${d * bend * 18} ${d * 20} -44)`} />
      <circle cx={d * 20 + d * bend * 10} cy="-2" r="8" fill="#6b7c8f" /><rect x={d * 20 - 8 + d * bend * 10} y="0" width="16" height="40" rx="7" fill="#9fb3c8" stroke="#6b7c8f" strokeWidth="2" /></g>)}</g>;
    case "feet": return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => <path key={d} d={`M${d * 20 - 18} 6 q0 -16 18 -16 q22 0 24 16z`} transform={`translate(${d * 6} ${go && d > 0 ? -Math.max(0, Math.sin(t * 6)) * 8 : 0})`} fill="#3d6fd1" stroke="#2e4f9a" strokeWidth="2" />)}</g>;
    default: return null;
  }
}
function GymbotLab(a: SApi) {
  const parts = PARTS.filter((p) => a.has(p.k));
  const { pos, cur, move, put } = usePos(Object.fromEntries(parts.map((p) => [p.k, p.home])));
  const [t, setT] = useState(0), [on, setOn] = useState<string[]>([]);
  const onRef = useRef(on); onRef.current = on;
  useLoop(true, (_dt, time) => setT(time));
  const next = parts.find((p) => !on.includes(p.k));
  const grip = useSvgDrags((k, dx, dy) => { if (!onRef.current.includes(k)) move(k, dx, dy); }, (k) => {
    if (onRef.current.includes(k)) return;
    const [x, y] = cur.current[k], p = parts.find((q) => q.k === k)!;
    const near = parts.find((q) => Math.hypot(x - q.slot[0], y - q.slot[1]) < 46), mine = Math.hypot(x - p.slot[0], y - p.slot[1]) < 46;
    if (mine && (k !== "face" || onRef.current.includes("head")) && (k !== "hands" || onRef.current.includes("arms"))) {
      put(k, p.slot); const nowOn = [...onRef.current, k]; setOn(nowOn); a.mark(k); a.say(k); chime(true);
      if (parts.every((q) => nowOn.includes(q.k)) && a.has("move")) setTimeout(() => a.say("move"), 2400);
      return;
    }
    put(k, p.home); if (near) { a.say(k === "face" || k === "hands" ? `first-${k}` : "no"); chime(false); }
  });
  const go = !next;
  const sorted = ["legs", "feet", "arms", "hands", "head", "face"].map((k) => parts.find((p) => p.k === k)).filter(Boolean) as typeof parts;
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e2gym" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a44" /><stop offset="1" stopColor="#33476b" /></linearGradient>
        <radialGradient id="e2spot" cx=".5" cy=".4" r=".6"><stop offset="0" stopColor="#ffffff" stopOpacity=".18" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></radialGradient></defs>
      <rect width="640" height="430" fill="url(#e2gym)" /><ellipse cx="320" cy="230" rx="220" ry="200" fill="url(#e2spot)" />
      <rect x="0" y="392" width="640" height="38" fill="#c98f55" /><rect x="180" y="396" width="280" height="12" rx="6" fill="#4caf50" opacity=".85" />
      {/* the robot's body, always there */}
      <g transform={`translate(0 ${go ? -Math.max(0, Math.sin(t * 2)) * 14 : 0})`}>
        <rect x="282" y="146" width="76" height="22" rx="6" fill="#8796a8" />
        <rect x="270" y="166" width="100" height="112" rx="18" fill="#b9c9d9" stroke="#8796a8" strokeWidth="3" /><rect x="270" y="166" width="100" height="30" rx="16" fill="#fff" opacity=".3" />
        <rect x="294" y="196" width="52" height="40" rx="8" fill="#163041" /><circle cx="308" cy="216" r="6" fill="#f6c33b" /><circle cx="332" cy="216" r="6" fill={go ? "#4ade80" : "#ef4444"} opacity={0.6 + Math.sin(t * 6) * 0.4} />
        <Tx x={320} y={258} s={14} c="#334155">GYMBOT</Tx>
      </g>
      {/* empty slots */}
      {parts.filter((p) => !on.includes(p.k)).map((p) => p.k === next?.k && <g key={p.k}><circle cx={p.slot[0]} cy={p.slot[1]} r={30 + Math.sin(t * 5) * 3} fill="none" stroke="#ffd34d" strokeWidth="3" strokeDasharray="8 6" /></g>)}
      {sorted.map((p) => { const [x, y] = pos[p.k], placed = on.includes(p.k); return (
        <g key={p.k} {...grip(p.k)} transform={placed && go ? `translate(0 ${p.k === "feet" ? 0 : -Math.max(0, Math.sin(t * 2)) * 14})` : undefined}>
          {!placed && <><circle cx={x} cy={y} r="50" fill="#0b1226" opacity=".35" /><Tx x={x} y={y + 58} s={13} c="#cbd5e1">{p.k}</Tx></>}
          <circle cx={x} cy={y} r="48" fill="transparent" /><BotPart k={p.k} x={x} y={y} t={t} go={placed && go} /></g>); })}
      <Pill x={320} y={26}>{go ? "Bend! Stretch! Clap your hands!" : `Give Gymbot his ${next!.k} 👆`}</Pill>
    </svg>
  );
}

/* ------------------------------------------------------------------ faces */
const HAIR: Record<string, string> = { fair: "#f1d27a", brown: "#7a4a24", red: "#c8452c", black: "#1d1a18" };
const FPART: { k: string; at: P2; home: P2 }[] = [
  { k: "eyes", at: [320, 196], home: [80, 130] }, { k: "ears", at: [320, 214], home: [80, 250] }, { k: "nose", at: [320, 226], home: [560, 130] }, { k: "mouth", at: [320, 262], home: [560, 250] },
];
function FPartArt({ k, x, y, t = 0 }: { k: string; x: number; y: number; t?: number }) {
  const blink = Math.sin(t * 1.3) > 0.97 ? 0.15 : 1;
  switch (k) {
    case "eyes": return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 30} 0) scale(1 ${blink})`}>
      <ellipse rx="16" ry="11" fill="#fff" stroke="#3b2a1a" strokeWidth="2" /><circle r="7.5" fill="#4a7a3a" /><circle r="3.6" fill="#111" /><circle cx="-2.5" cy="-3" r="2" fill="#fff" /></g>)}</g>;
    case "ears": return <g transform={`translate(${x} ${y})`}>{[-1, 1].map((d) => <g key={d}><ellipse cx={d * 82} cy="0" rx="14" ry="22" fill="#eab48c" /><path d={`M${d * 84} -12 q${d * 6} 12 0 22`} stroke="#c98a62" strokeWidth="3" fill="none" /></g>)}</g>;
    case "nose": return <g transform={`translate(${x} ${y})`}><path d="M0 -18 q-4 16 -12 22 q12 6 24 0 q-8 -6 -12 -22z" fill="#e3a47c" /><circle cx="-5" cy="4" r="2.4" fill="#a0624a" /><circle cx="5" cy="4" r="2.4" fill="#a0624a" /></g>;
    case "mouth": return <g transform={`translate(${x} ${y})`}><path d="M-26 -4 q26 26 52 0 q-26 10 -52 0z" fill="#b8453b" /><path d="M-22 -2 q22 8 44 0 v3 q-22 6 -44 0z" fill="#fff" /></g>;
    default: return null;
  }
}
function FacesLab(a: SApi) {
  const parts = FPART.filter((p) => a.has(p.k));
  const want = Object.keys(HAIR).find((c) => a.has(`hair-${c}`)) ?? "red";
  const hairHome: Record<string, P2> = { fair: [110, 380], brown: [240, 380], red: [400, 380], black: [530, 380] };
  const { pos, cur, move, put } = usePos({ ...Object.fromEntries(parts.map((p) => [p.k, p.home])), ...Object.fromEntries(Object.keys(HAIR).map((c) => [c, hairHome[c]])) });
  const [t, setT] = useState(0), [on, setOn] = useState<string[]>([]);
  const onRef = useRef(on); onRef.current = on;
  useLoop(true, (_dt, time) => setT(time));
  const facesDone = parts.every((p) => on.includes(p.k)), hairOn = on.includes("hair");
  const grip = useSvgDrags((k, dx, dy) => { if (!onRef.current.includes(k)) move(k, dx, dy); }, (k) => {
    const [x, y] = cur.current[k];
    if (HAIR[k]) {
      const onHead = Math.hypot(x - 320, y - 140) < 90;
      put(k, hairHome[k]); if (!onHead || onRef.current.includes("hair")) return;
      if (!parts.every((p) => onRef.current.includes(p.k))) { a.say("first-face"); chime(false); return; }
      if (k !== want) { a.say(`no-${k}`); chime(false); return; }
      setOn((o) => [...o, "hair"]); a.mark(`hair-${want}`); a.say(`hair-${want}`); chime(true); return;
    }
    const p = parts.find((q) => q.k === k)!;
    if (Math.hypot(x - p.at[0], y - p.at[1]) < 50) { put(k, p.at); setOn((o) => [...o, k]); a.mark(k); a.say(k); chime(true); }
    else { put(k, p.home); if (Math.hypot(x - 320, y - 220) < 110) { a.say("no"); chime(false); } }
  });
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e2fc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9f1" /><stop offset="1" stopColor="#ffd3c2" /></linearGradient>
        <radialGradient id="e2skin" cx=".45" cy=".4" r=".7"><stop offset="0" stopColor="#f8d2b0" /><stop offset="1" stopColor="#e7b089" /></radialGradient></defs>
      <rect width="640" height="430" fill="url(#e2fc)" />
      {/* a mirror frame */}
      <ellipse cx="320" cy="216" rx="150" ry="170" fill="#fff8ef" stroke="#d4a04c" strokeWidth="12" /><ellipse cx="320" cy="216" rx="138" ry="158" fill="none" stroke="#f3d08a" strokeWidth="3" />
      <rect x="296" y="330" width="48" height="40" fill="#f8d2b0" />
      {hairOn && <path d="M224 214 q-20 110 20 150 h152 q40 -40 20 -150z" fill={HAIR[want]} />}
      {on.includes("ears") && <FPartArt k="ears" x={320} y={214} />}
      <ellipse cx="320" cy="214" rx="86" ry="104" fill="url(#e2skin)" />
      {hairOn && <path d="M232 200 q-4 -96 88 -96 q92 0 88 96 q-20 -50 -60 -56 q-40 30 -100 18 q-10 16 -16 38z" fill={HAIR[want]} />}
      {!hairOn && <path d="M240 160 q20 -54 80 -54 q60 0 80 54" fill="none" stroke="#c9a084" strokeWidth="2" strokeDasharray="6 6" />}
      {on.includes("eyes") && <FPartArt k="eyes" x={320} y={196} t={t} />}{on.includes("nose") && <FPartArt k="nose" x={320} y={226} />}{on.includes("mouth") && <FPartArt k="mouth" x={320} y={262} />}
      {(on.includes("mouth") || on.includes("eyes")) && <><circle cx="268" cy="246" r="12" fill="#f08a8a" opacity=".3" /><circle cx="372" cy="246" r="12" fill="#f08a8a" opacity=".3" /></>}
      <rect x="250" y="370" width="140" height="60" rx="10" fill="#7a3fb0" />
      {parts.filter((p) => !on.includes(p.k)).map((p) => { const [x, y] = pos[p.k]; return (
        <g key={p.k} {...grip(p.k)}><circle cx={x} cy={y} r="56" fill="#fff" opacity=".55" /><circle cx={x} cy={y} r="56" fill="transparent" />
          {p.k === "ears" ? <g transform={`translate(${x} ${y}) scale(.55) translate(${-x} ${-y})`}><FPartArt k="ears" x={x} y={y} /></g> : <g transform={`translate(${x} ${y}) scale(.8) translate(${-x} ${-y})`}><FPartArt k={p.k} x={x} y={y} t={t} /></g>}
          <Tx x={x} y={y + 44} s={13} c="#7a3fb0">{p.k}</Tx></g>); })}
      {facesDone && !hairOn && Object.keys(HAIR).map((c) => { const [x, y] = pos[c]; return (
        <g key={c} {...grip(c)}><circle cx={x} cy={y} r="38" fill="transparent" />
          <path d={`M${x - 34} ${y + 14} q-4 -46 34 -46 q38 0 34 46 q-10 -22 -34 -22 q-24 0 -34 22z`} fill={HAIR[c]} stroke="#0002" />
          <Tx x={x} y={y + 26} s={13} c="#3b2a1a">{c}</Tx></g>); })}
      <Pill x={320} y={24}>{hairOn ? `She's got ${want} hair!` : facesDone ? `She's got ${want} hair. Put it on 👆` : "Make her face 👆"}</Pill>
    </svg>
  );
}

/* ------------------------------------------------------------------ kitefly */
const KITES: { k: string; c: string; kid: P2; shirt: string }[] = [
  { k: "bird", c: "#3d8be0", kid: [120, 400], shirt: "#e2483d" }, { k: "fish", c: "#f08a24", kid: [320, 400], shirt: "#4caf50" },
  { k: "horse", c: "#8a4fd0", kid: [520, 400], shirt: "#f6c33b" }, { k: "teddy", c: "#b5651d", kid: [420, 400], shirt: "#3d6fd1" },
];
function KiteArt({ k, c, t }: { k: string; c: string; t: number }) {
  const flap = Math.sin(t * 6) * 6;
  const body = k === "bird" ? <><path d={`M0 -6 q-30 ${-18 - flap} -46 ${-4 + flap} q24 4 40 16z M0 -6 q30 ${-18 - flap} 46 ${-4 + flap} q-24 4 -40 16z`} fill={c} />
      <ellipse cx="0" cy="0" rx="9" ry="20" fill="#1d4f8a" /><path d="M0 -20 l-4 -6 h8z" fill="#f6c33b" /></>
    : k === "fish" ? <><path d="M-30 0 q30 -28 52 0 q-22 28 -52 0z" fill={c} /><path d="M22 0 l18 -14 v28z" fill="#e2483d" /><circle cx="-16" cy="-4" r="4" fill="#fff" /><circle cx="-16" cy="-4" r="2" fill="#111" />
      {[-4, 6].map((sx) => <path key={sx} d={`M${sx} -10 q6 10 0 20`} stroke="#fff" strokeOpacity=".5" strokeWidth="2" fill="none" />)}</>
    : k === "horse" ? <><path d="M-14 22 q-6 -24 2 -40 l-4 -12 l9 7 q4 -4 10 -4 q14 2 26 20 q4 6 -2 10 q-6 3 -12 -2 l-8 -6 q-2 14 4 27z" fill={c} />
      <path d="M-10 -40 q-14 10 -14 30 q2 14 6 28" stroke="#f6c33b" strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx="8" cy="-24" r="2.6" fill="#fff" /><circle cx="8" cy="-24" r="1.3" fill="#111" />
      <circle cx="26" cy="-4" r="1.8" fill="#3d1f66" /></>
    : <><circle cx="0" cy="0" r="20" fill={c} /><circle cx="-14" cy="-16" r="7" fill={c} /><circle cx="14" cy="-16" r="7" fill={c} /><circle cx="0" cy="4" r="8" fill="#e8c39a" /><circle cx="-6" cy="-4" r="2" fill="#111" /><circle cx="6" cy="-4" r="2" fill="#111" /></>;
  return <g>{body}{[1, 2, 3, 4].map((i) => <path key={i} d={`M${-3 + Math.sin(t * 4 + i) * 6} ${18 + i * 12} l6 4 l-6 4 l-6 -4z`} fill={["#e2483d", "#f6c33b", "#4caf50", "#3d8be0"][i - 1]} />)}
    <path d={`M0 20 ${[1, 2, 3, 4, 5].map((i) => `L${Math.sin(t * 4 + i) * 6} ${20 + i * 12}`).join(" ")}`} stroke="#555" strokeWidth="1.2" fill="none" /></g>;
}
function KiteLab(a: SApi) {
  const kites = KITES.filter((q) => a.has(q.k)).slice(0, 3);
  const xs = kites.length === 2 ? [190, 450] : [120, 320, 520];
  const ks = kites.map((q, i) => ({ ...q, kid: [xs[i], 400] as P2 }));
  const ground = Object.fromEntries(ks.map((q) => [q.k, [q.kid[0] + 34, 330] as P2]));
  const { pos, cur, move, put } = usePos(ground);
  const [t, setT] = useState(0), [up, setUp] = useState<string[]>([]), [fall, setFall] = useState<Record<string, number>>({});
  const upRef = useRef(up); upRef.current = up;
  const fallRef = useRef(fall); fallRef.current = fall;
  useLoop(true, (dt, time) => {
    setT(time);
    const ks2 = Object.keys(fallRef.current); if (!ks2.length) return;
    const left: Record<string, number> = {};
    for (const k of ks2) { const [x, y] = cur.current[k], g = ground[k]; if (y < g[1] - 2) { put(k, [x + (g[0] - x) * Math.min(1, dt * 2), Math.min(g[1], y + dt * 260)]); left[k] = 1; } else put(k, g); }
    if (Object.keys(left).length !== ks2.length) setFall(left);
  });
  const grip = useSvgDrags((k, dx, dy) => { if (!upRef.current.includes(k)) move(k, dx, dy); }, (k) => {
    if (upRef.current.includes(k)) return;
    const [, y] = cur.current[k];
    if (y < 150) { setUp((u) => [...u, k]); a.mark(k); a.say(k); chime(true); return; }
    if (y < ground[k][1] - 30) { a.say("low"); chime(false); }
    setFall((f) => ({ ...f, [k]: t }));
  });
  const all = ks.every((q) => up.includes(q.k));
  return (
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs><linearGradient id="e2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fa8e8" /><stop offset=".7" stopColor="#bfe6fb" /><stop offset="1" stopColor="#e9f7ff" /></linearGradient>
        <linearGradient id="e2hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc35a" /><stop offset="1" stopColor="#3f8a33" /></linearGradient></defs>
      <rect width="640" height="430" fill="url(#e2sky)" /><circle cx="580" cy="60" r="34" fill="#ffe27a" /><circle cx="580" cy="60" r="48" fill="#ffe27a" opacity=".25" />
      {[[80, 70, 1], [300, 50, 0.8], [460, 110, 1.1]].map(([cx, cy, s], i) => { const dx = ((t * 12 * s + cx) % 760) - 60; return (
        <g key={i} opacity=".9"><ellipse cx={dx} cy={cy} rx={40 * s} ry={14 * s} fill="#fff" /><ellipse cx={dx + 20 * s} cy={cy - 10 * s} rx={26 * s} ry={14 * s} fill="#fff" /></g>); })}
      <rect x="0" y="150" width="640" height="2" fill="#fff" opacity=".35" /><Tx x={600} y={162} s={11} c="#ffffffcc">high!</Tx>
      <path d="M0 330 q160 -50 320 -20 q160 30 320 -10 v130 h-640z" fill="url(#e2hill)" />
      {[60, 210, 470, 600].map((tx) => <g key={tx}><rect x={tx - 3} y="300" width="6" height="30" fill="#7a4a24" /><circle cx={tx} cy="292" r="16" fill="#2f7d2a" /></g>)}
      {ks.map((q) => { const [x, y] = pos[q.k], flying = up.includes(q.k), sway = flying ? Math.sin(t * 1.6 + q.kid[0]) * 14 : 0;
        const kx = x + sway, ky = y + (flying ? Math.cos(t * 1.3 + q.kid[0]) * 6 : 0), hx = q.kid[0] + 20, hy = q.kid[1] - 64;
        return (<g key={q.k}>
          <path d={`M${hx} ${hy} Q${(hx + kx) / 2 + 30} ${(hy + ky) / 2 + 40} ${kx} ${ky + 20}`} stroke="#f8f8f8" strokeWidth="1.5" fill="none" />
          <Child x={q.kid[0]} y={q.kid[1]} s={0.6} t={t} shirt={q.shirt} arm={flying || y < 300 ? 120 : 0} mood="happy" />
          <g {...grip(q.k)} transform={`translate(${kx} ${ky}) rotate(${flying ? Math.sin(t * 2 + q.kid[0]) * 10 : 0})`}><circle r="44" fill="transparent" /><KiteArt k={q.k} c={q.c} t={t} /></g>
          <Tx x={q.kid[0]} y={418} s={13} c="#fff">{`${q.k} kite`}</Tx></g>); })}
      <Pill x={300} y={26}>{all ? "Look! The kites are in the sky!" : "Pull each kite up into the sky 👆"}</Pill>
    </svg>
  );
}

export const G2T1_ENGLISH: Record<string, (a: SApi) => ReactNode> = {
  mystery: (a) => <MysteryLab {...a} />, prepos: (a) => <PreposLab {...a} />, gymbot: (a) => <GymbotLab {...a} />,
  faces: (a) => <FacesLab {...a} />, kitefly: (a) => <KiteLab {...a} />,
};
