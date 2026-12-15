"use client";
/* Grade 3 science virtual labs (term 1), all played by hand: the child drags, pours, shakes, hangs and pulls.
 *   lifecycle  drag the egg, the hatching chick, the chick and the hen into their places round the life-cycle wheel
 *   web        draw the food web: drag from each living thing to the one that eats it (the energy starts at the Sun)
 *   pour       pour 200 mL of water from a flask into a tall cylinder, drop a wooden cube in a glass, squeeze a balloon
 *   pans       put the apple, then the tennis ball, on a two-pan balance and add gram masses until the pans level
 *   mix3       pull the nails out with a magnet, shake the sieve to part the flour from the lentils, drain pasta in a colander
 *   spring     drop a ball and watch it fall, then hang things on a spring scale and read their weight in newtons
 *   seesaw     slide the pivot under the seesaw until the heavier boy and the lighter girl balance
 *   pulley     pull the rope to raise the flag over the pulley, then lift a box straight up and push it up a ramp
 * Every line they say comes from the lesson JSON (msgs). */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Stage } from "./kit";
import { Plate, Magnet, Floor } from "./props";
import { Apple, TennisBall, Stone, Brass, Balance, Glass, Bowl, Child } from "./props2";
import { Grasshopper, Eagle, Grass } from "./props3";
import { useSvgDrags } from "../Viewer";
import { chime } from "../speak";

type P2 = [number, number];
const useT = () => { const [t, setT] = useState(0); useLoop(true, (dt) => setT((x) => x + dt)); return t; };
const Hint = ({ x = 300, y = 24, children }: { x?: number; y?: number; children: string }) => (
  <text x={x} y={y} fontSize="15" fontWeight="700" fill="#1f2937" textAnchor="middle" style={{ paintOrder: "stroke", stroke: "#ffffffd8", strokeWidth: 4 }}>{children}</text>
);
const Lbl = ({ x, y, children, s = 13, c = "#334155" }: { x: number; y: number; children: ReactNode; s?: number; c?: string }) => (
  <text x={x} y={y} fontSize={s} fontWeight="700" fill={c} textAnchor="middle" dominantBaseline="central" style={{ paintOrder: "stroke", stroke: "#ffffffd0", strokeWidth: 3 }}>{children}</text>
);
const ar = (n: number) => n.toLocaleString("ar-EG");
/** say a line at most once every 2.4 s (for the "not yet" lines) */
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
const Bench = ({ y = 300, h = 60 }: { y?: number; h?: number }) => (<>
  <defs><linearGradient id="g3b-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef3f7" /><stop offset="1" stopColor="#d5dee6" /></linearGradient>
    <linearGradient id="g3b-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a66" /><stop offset="1" stopColor="#8a6238" /></linearGradient></defs>
  <rect width="600" height={y} fill="url(#g3b-wall)" /><rect x="40" y="40" width="120" height="80" rx="6" fill="#bcd7ea" stroke="#fff" strokeWidth="6" opacity=".7" />
  <rect y={y} width="600" height={h} fill="url(#g3b-top)" /><rect y={y} width="600" height="5" fill="#e0b98a" />
</>);

/* ------------------------------------------------------------------ lifecycle: the hen's life cycle wheel */
const LC_C: P2 = [300, 196], LC_R = 112;
const LC_SLOT: P2[] = [[300, 84], [412, 196], [300, 308], [188, 196]];
const LC_KEYS = ["egg", "hatch", "chick", "hen"] as const;
const LC_HOME: Record<string, P2> = { hen: [70, 90], chick: [530, 90], egg: [70, 300], hatch: [530, 300] };
function Stage4({ k, t = 0 }: { k: string; t?: number }) {
  if (k === "egg") return (<g><ellipse cx="0" cy="4" rx="20" ry="26" fill="#f6ead6" stroke="#c9b48e" strokeWidth="2" /><ellipse cx="-7" cy="-6" rx="5" ry="9" fill="#fff" opacity=".7" /></g>);
  if (k === "hatch") return (<g><path d="M-20 4 a20 26 0 0 0 40 0 l-6 -6 l-6 7 l-6 -8 l-6 8 l-6 -7 l-6 7z" fill="#f6ead6" stroke="#c9b48e" strokeWidth="2" />
    <circle cx="0" cy="-12" r="13" fill="#ffd84a" /><circle cx="5" cy="-15" r="2.2" fill="#222" /><path d="M11 -12 l8 3 l-8 3z" fill="#f08c1a" />
    <path d="M-12 -26 l6 6 M-2 -30 l2 7" stroke="#e7c23a" strokeWidth="2" /></g>);
  if (k === "chick") return (<g transform={`translate(0 ${Math.sin(t * 4) * 1.5})`}><ellipse cx="-2" cy="6" rx="20" ry="16" fill="#ffd84a" /><circle cx="10" cy="-14" r="12" fill="#ffe066" />
    <circle cx="14" cy="-17" r="2.2" fill="#222" /><path d="M21 -14 l8 3 l-8 3z" fill="#f08c1a" /><path d="M-14 4 q-8 -6 -2 -12" stroke="#e7c23a" strokeWidth="3" fill="none" />
    <path d="M-6 22 v8 M4 22 v8" stroke="#f08c1a" strokeWidth="3" /></g>);
  return (<g><path d="M-30 -4 q-10 -22 4 -30 q4 14 10 16z" fill="#5b3a1e" /><path d="M-30 -8 q-6 -24 10 -26 q0 14 6 18z" fill="#2f6b4f" />
    <ellipse cx="-2" cy="4" rx="28" ry="20" fill="#a0522d" /><path d="M-20 0 q14 14 32 2" stroke="#7a3d1f" strokeWidth="3" fill="none" />
    <circle cx="18" cy="-18" r="12" fill="#b0603a" /><path d="M12 -30 q4 -8 8 0 q4 -8 8 2 l-4 4z" fill="#d62828" /><path d="M29 -18 l8 3 l-8 3z" fill="#f0a21a" />
    <path d="M26 -10 q2 6 -3 7 q-3 -4 0 -7z" fill="#d62828" /><circle cx="21" cy="-21" r="2" fill="#111" /><path d="M-6 22 v10 M6 22 v10" stroke="#e39a1a" strokeWidth="3.5" /></g>);
}
function LifecycleLab({ say, mark, done }: Api) {
  const t = useT(), warn = useWarn(say);
  const [pos, setPos] = useState<Record<string, P2>>(LC_HOME), cur = useRef(pos); cur.current = pos;
  const [placed, setPlaced] = useState<number>(0), pl = useRef(0);
  const grip = useSvgDrags((k, dx, dy) => { const i = LC_KEYS.indexOf(k as never); if (i < pl.current) return; const n: P2 = [cur.current[k][0] + dx, cur.current[k][1] + dy]; cur.current = { ...cur.current, [k]: n }; setPos(cur.current); },
    (k) => { const i = LC_KEYS.indexOf(k as never); if (i < pl.current) return;
      const [x, y] = cur.current[k], s = LC_SLOT.findIndex(([sx, sy]) => Math.hypot(x - sx, y - sy) < 56);
      if (s === i && i === pl.current) { pl.current = i + 1; setPlaced(i + 1); setPos((p) => ({ ...p, [k]: LC_SLOT[i] })); mark(k); say(k); chime(true); return; }
      if (s >= 0) warn("no");
      setPos((p) => ({ ...p, [k]: LC_HOME[k] })); });
  const full = placed === 4;
  return (<Stage h={360}>
    <defs><radialGradient id="lc-bg" cx=".5" cy=".55" r=".7"><stop offset="0" stopColor="#fff8e1" /><stop offset="1" stopColor="#cfe8c4" /></radialGradient></defs>
    <rect width="600" height="360" fill="url(#lc-bg)" /><path d="M0 330 q150 -20 300 0 t300 0 v30 h-600z" fill="#9cc46a" />
    {[0, 1, 2, 3].map((i) => { const a0 = -90 + i * 90 + 24, a1 = a0 + 42, r = LC_R, R = (a: number) => [LC_C[0] + Math.cos(a * Math.PI / 180) * r, LC_C[1] + Math.sin(a * Math.PI / 180) * r];
      const [x0, y0] = R(a0), [x1, y1] = R(a1); const lit = full || i < placed - 1;
      return <g key={i}><path d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`} stroke={lit ? "#2f855a" : "#94a3b8"} strokeWidth="6" fill="none" strokeDasharray={full ? "14 8" : undefined} strokeDashoffset={full ? -t * 30 : 0} strokeLinecap="round" />
        <circle cx={x1} cy={y1} r="7" fill={lit ? "#2f855a" : "#94a3b8"} /></g>; })}
    <circle cx={LC_C[0]} cy={LC_C[1]} r="46" fill="#fff" opacity=".85" /><Lbl x={LC_C[0]} y={LC_C[1] - 8} s={15} c="#14532d">دورةُ حياةِ</Lbl><Lbl x={LC_C[0]} y={LC_C[1] + 12} s={15} c="#14532d">الدجاجة</Lbl>
    {LC_SLOT.map(([x, y], i) => i >= placed && <g key={i}><circle cx={x} cy={y} r="44" fill="#fff" fillOpacity=".5" stroke="#64748b" strokeWidth="2.5" strokeDasharray="7 6" /><Lbl x={x} y={y} s={20} c="#64748b">{ar(i + 1)}</Lbl></g>)}
    {LC_KEYS.map((k, i) => (<g key={k} {...(i >= placed ? grip(k) : {})}><circle cx={pos[k][0]} cy={pos[k][1]} r="44" fill="#fff" stroke={i < placed ? "#2f855a" : "#cbd5e1"} strokeWidth="3" />
      <g transform={`translate(${pos[k][0]} ${pos[k][1]})`}><Stage4 k={k} t={t} /></g></g>))}
    <Hint>{full ? "دورةٌ كاملة: الدجاجةُ تبيضُ من جديد" : `👆 اسحبِ المرحلةَ ${ar(placed + 1)} إلى مكانِها في الدائرة`}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ web: who eats whom */
const WN: Record<string, P2> = { sun: [70, 70], plant: [120, 270], hopper: [290, 286], spider: [470, 290], mouse: [330, 180], owl: [520, 150], eagle: [250, 70] };
const WN_NAME: Record<string, string> = { sun: "الشمس", plant: "النباتات", hopper: "الجرادة", spider: "العنكبوت", mouse: "الفأر", owl: "البومة", eagle: "النسر" };
const LINKS = ["sun>plant", "plant>hopper", "plant>mouse", "hopper>spider", "hopper>mouse", "spider>mouse", "mouse>owl", "mouse>eagle", "spider>owl"];
const Mouse = () => (<g><path d="M-22 4 q-24 2 -30 -10" stroke="#9a8f86" strokeWidth="2.5" fill="none" /><ellipse cx="0" cy="0" rx="22" ry="13" fill="#9a8f86" /><circle cx="18" cy="-6" r="9" fill="#a89d94" />
  <circle cx="14" cy="-15" r="6" fill="#d8b4b0" stroke="#9a8f86" strokeWidth="2" /><circle cx="21" cy="-8" r="1.8" fill="#111" /><circle cx="27" cy="-4" r="2" fill="#e88" /></g>);
const Spider = ({ t }: { t: number }) => (<g>{[-1, 1].map((s) => [0, 1, 2, 3].map((j) => <path key={`${s}${j}`} d={`M0 0 q${s * 14} ${-10 + j * 6} ${s * 24} ${-2 + j * 8 + Math.sin(t * 6 + j) * 1.5}`} stroke="#3b2f2a" strokeWidth="2.5" fill="none" />))}
  <ellipse cx="0" cy="4" rx="11" ry="13" fill="#5a4636" /><circle cx="0" cy="-10" r="7" fill="#3b2f2a" /><path d="M-5 2 h10 M-4 8 h8" stroke="#c9a46a" strokeWidth="2" /></g>);
const Owl = () => (<g><ellipse cx="0" cy="0" rx="20" ry="26" fill="#8b6a48" /><ellipse cx="0" cy="8" rx="12" ry="16" fill="#d8c3a2" /><path d="M-18 -20 l4 -12 l8 10 M18 -20 l-4 -12 l-8 10" fill="#8b6a48" />
  <circle cx="-8" cy="-10" r="8" fill="#fff4d6" /><circle cx="8" cy="-10" r="8" fill="#fff4d6" /><circle cx="-8" cy="-10" r="4" fill="#1a1410" /><circle cx="8" cy="-10" r="4" fill="#1a1410" /><path d="M-3 -3 l3 6 l3 -6z" fill="#e0a420" /></g>);
function WebLab({ say, mark, done }: Api) {
  const t = useT(), warn = useWarn(say);
  const [links, setLinks] = useState<string[]>([]), lk = useRef<string[]>([]);
  const [pen, setPen] = useState<{ k: string; p: P2 } | null>(null), pr = useRef<{ k: string; p: P2 } | null>(null);
  const grip = useSvgDrags((k, _dx, _dy, x, y) => { pr.current = { k, p: [x, y] }; setPen(pr.current); }, (k) => {
    const end = pr.current?.p; pr.current = null; setPen(null); if (!end) return;
    const j = Object.keys(WN).find((n) => n !== k && Math.hypot(WN[n][0] - end[0], WN[n][1] - end[1]) < 44); if (!j) return;
    const id = `${k}>${j}`; if (lk.current.includes(id)) return;
    if (!LINKS.includes(id)) { warn(LINKS.includes(`${j}>${k}`) ? "back" : "no"); return; }
    if (k !== "sun" && !lk.current.includes("sun>plant")) { warn("first"); return; }
    const n = [...lk.current, id]; lk.current = n; setLinks(n); chime(true);
    if (id === "sun>plant") { mark("sun"); say("sun"); }
    else if ((j === "owl" || j === "eagle") && !done.has("top")) { mark("top"); say("top"); }
    else if (n.length >= 7 && !done.has("web")) { mark("web"); say("web"); }
    else say("ok");
  });
  const node = (k: string) => { const [x, y] = WN[k]; return (<g key={k} {...grip(k)}><circle cx={x} cy={y} r="38" fill="#fff" fillOpacity={pen?.k === k ? 0.9 : 0.55} stroke={pen?.k === k ? "#f59e0b" : "#ffffff"} strokeWidth="3" />
    {k === "sun" ? <g><circle cx={x} cy={y} r={22 + Math.sin(t * 2)} fill="#ffcf33" /><circle cx={x} cy={y} r="32" fill="#ffcf33" opacity=".3" /></g>
      : k === "plant" ? <Grass x={x} y={y + 18} s={1.1} t={t} id="wb-gr" /> : k === "hopper" ? <Grasshopper x={x - 4} y={y + 12} s={0.9} id="wb-gh" />
      : k === "spider" ? <g transform={`translate(${x} ${y + 4})`}><Spider t={t} /></g> : k === "mouse" ? <g transform={`translate(${x - 4} ${y + 6})`}><Mouse /></g>
      : k === "owl" ? <g transform={`translate(${x} ${y + 4})`}><Owl /></g> : <Eagle x={x} y={y + 22} s={0.55} id="wb-eg" />}
    <Lbl x={x} y={y + 46}>{WN_NAME[k]}</Lbl></g>); };
  const arrow = (id: string) => { const [a, b] = id.split(">"), [x0, y0] = WN[a], [x1, y1] = WN[b], d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d;
    const sx = x0 + ux * 40, sy = y0 + uy * 40, ex = x1 - ux * 42, ey = y1 - uy * 42;
    return (<g key={id}><line x1={sx} y1={sy} x2={ex} y2={ey} stroke={a === "sun" ? "#f59e0b" : "#dc2626"} strokeWidth="5" strokeDasharray="12 7" strokeDashoffset={-t * 26} strokeLinecap="round" />
      <path d={`M${ex} ${ey} l${-ux * 14 - uy * 8} ${-uy * 14 + ux * 8} l${uy * 16} ${-ux * 16}z`} fill={a === "sun" ? "#f59e0b" : "#dc2626"} /></g>); };
  return (<Stage h={360}>
    <defs><linearGradient id="wb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f7" /><stop offset="1" stopColor="#e6f6ff" /></linearGradient></defs>
    <rect width="600" height="360" fill="url(#wb-sky)" /><path d="M0 200 q120 -30 260 -6 t340 -10 v176 h-600z" fill="#a7d36f" /><path d="M0 250 q200 -20 600 0 v110 h-600z" fill="#8cc35a" />
    {links.map(arrow)}
    {pen && <line x1={WN[pen.k][0]} y1={WN[pen.k][1]} x2={pen.p[0]} y2={pen.p[1]} stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 6" />}
    {Object.keys(WN).map(node)}
    <Hint>{!done.has("sun") ? "👆 ابدأْ من الشمس: اسحبْ منها سهماً إلى النباتات" : !done.has("web") ? `👆 اسحبْ من كلِّ كائنٍ إلى من يأكلُه (${ar(links.length)} أسهم)` : "شبكةٌ غذائيّة: سلاسلُ متداخلة"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ pour: solid, liquid and gas keep (or lose) their shape */
function PourLab({ say, mark, done }: Api) {
  const t = useT();
  const [fl, setFl] = useState<P2>([110, 300]), flR = useRef(fl);
  const [vol, setVol] = useState(200), volR = useRef(200);
  const [cube, setCube] = useState<P2>([300, 300]), cuR = useRef(cube);
  const [press, setPress] = useState(0), prR = useRef(0);
  const CY: P2 = [250, 300];           // the cylinder, standing at (x, bench)
  const tilt = fl[0] > 150 && fl[0] < 260 && fl[1] < 240 ? -100 : 0, flowing = tilt !== 0 && vol > 0;
  useLoop(flowing, (dt) => { volR.current = Math.max(0, volR.current - dt * 60); setVol(volR.current); if (volR.current === 0 && !done.has("liquid")) { mark("liquid"); say("liquid"); chime(true); } });
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "fl") { const p: P2 = [Math.max(60, Math.min(560, flR.current[0] + dx)), Math.max(80, Math.min(300, flR.current[1] + dy))]; flR.current = p; setFl(p); }
    if (k === "cube") { const p: P2 = [cuR.current[0] + dx, Math.min(300, cuR.current[1] + dy)]; cuR.current = p; setCube(p); }
    if (k === "hand") { prR.current = Math.max(0, Math.min(1, prR.current + dy / 60)); setPress(prR.current); if (prR.current > 0.8 && !done.has("gas")) { mark("gas"); say("gas"); chime(true); } }
  }, (k) => {
    if (k === "fl" && volR.current > 0) { flR.current = [110, 300]; setFl(flR.current); }
    if (k === "fl" && volR.current === 0) { flR.current = [110, 300]; setFl(flR.current); }
    if (k === "cube") { const [x, y] = cuR.current; if (Math.abs(x - 400) < 50 && y < 300 && !done.has("solid")) { cuR.current = [400, 292]; setCube(cuR.current); mark("solid"); say("solid"); chime(true); } else if (!done.has("solid")) { cuR.current = [300, 300]; setCube(cuR.current); } }
    if (k === "hand") { prR.current = 0; setPress(0); }
  });
  const fx = fl[0], fy = fl[1], flaskH = 120;
  const cyl = 200 - vol;              // mL in the cylinder
  return (<Stage h={360}>
    <Bench y={300} />
    {/* the cylinder with mL marks */}
    <Glass x={CY[0]} y={CY[1]} w={44} h={190} id="pr-cy">{cyl > 0 && <rect x={CY[0] - 22} y={CY[1] - 6 - cyl * 0.85} width="44" height={cyl * 0.85 + 6} fill="#3b9be0" opacity=".75" />}</Glass>
    {[50, 100, 150, 200].map((m) => <g key={m}><line x1={CY[0] + 8} x2={CY[0] + 22} y1={CY[1] - 6 - m * 0.85} y2={CY[1] - 6 - m * 0.85} stroke="#1e3a5f" strokeWidth="1.5" /><text x={CY[0] + 26} y={CY[1] - 2 - m * 0.85} fontSize="10" fill="#1e3a5f" direction="ltr">{`${m} mL`}</text></g>)}
    {flowing && Array.from({ length: 8 }, (_, i) => { const ph = (t * 3 + i / 8) % 1; return <circle key={i} cx={CY[0] - 6 + Math.sin(i) * 3} cy={fy - 70 + ph * (CY[1] - fy + 60 - cyl * 0.85)} r="3" fill="#3b9be0" />; })}
    {/* the flask, carried and tipped by hand */}
    <g {...grip("fl")} transform={`rotate(${tilt * 0.9} ${fx} ${fy - 60})`}>
      <defs><clipPath id="pr-fl"><path d={`M${fx - 12} ${fy - flaskH} v40 l-38 ${flaskH - 46} q-4 6 4 6 h92 q8 0 4 -6 l-38 ${-(flaskH - 46)} v-40z`} /></clipPath></defs>
      <rect x={fx - 60} y={fy - flaskH - 10} width="120" height={flaskH + 10} fill="transparent" />
      <g clipPath="url(#pr-fl)"><rect x={fx - 60} y={fy - (vol / 200) * 62} width="120" height="70" fill="#3b9be0" opacity=".75" /></g>
      <path d={`M${fx - 12} ${fy - flaskH} v40 l-38 ${flaskH - 46} q-4 6 4 6 h92 q8 0 4 -6 l-38 ${-(flaskH - 46)} v-40z`} fill="#dff1fb" fillOpacity=".25" stroke="#8fb3c7" strokeWidth="3" />
      <rect x={fx - 15} y={fy - flaskH - 4} width="30" height="6" rx="3" fill="#a9c7d8" /></g>
    <Lbl x={110} y={318}>{`دورقٌ فيه ${ar(Math.round(vol))} مل`}</Lbl><Lbl x={CY[0]} y={318}>{`مخبارٌ فيه ${ar(Math.round(cyl))} مل`}</Lbl>
    {/* the glass and the wooden cube */}
    <Glass x={400} y={300} w={90} h={100} id="pr-gl" />
    <g {...(done.has("solid") ? {} : grip("cube"))}><rect x={cube[0] - 22} y={cube[1] - 44} width="44" height="44" fill="#c8924f" stroke="#7a5324" strokeWidth="2" />
      <path d={`M${cube[0] - 22} ${cube[1] - 44} l10 -9 h44 l-10 9z`} fill="#dcaa6a" stroke="#7a5324" strokeWidth="2" /><path d={`M${cube[0] + 22} ${cube[1]} v-44 l10 -9 v44z`} fill="#a87538" stroke="#7a5324" strokeWidth="2" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${cube[0] - 18} ${cube[1] - 34 + i * 12} q20 -4 36 0`} stroke="#9a6a34" strokeWidth="1.3" fill="none" />)}</g>
    <Lbl x={400} y={318}>كأسٌ ومكعّبٌ خشبيّ</Lbl>
    {/* the balloon and the pressing hand */}
    <g><ellipse cx={520} cy={300 - 34 * (1 - press * 0.45)} rx={36 * (1 + press * 0.35)} ry={34 * (1 - press * 0.45)} fill="#e23d4b" /><ellipse cx={508} cy={300 - 48 * (1 - press * 0.45)} rx="8" ry="5" fill="#fff" opacity=".5" /></g>
    <g {...grip("hand")} transform={`translate(520 ${200 + press * 34})`}><rect x="-36" y="-40" width="72" height="60" fill="transparent" />
      <path d="M-26 0 q-4 -24 6 -28 h40 q10 4 6 28 z" fill="#f1c7a3" stroke="#c9946a" strokeWidth="2" /><path d="M-14 -28 v-22 M-2 -28 v-26 M10 -28 v-22" stroke="#f1c7a3" strokeWidth="10" strokeLinecap="round" /></g>
    <Lbl x={520} y={318}>بالونٌ منفوخ</Lbl>
    <Hint>{!done.has("liquid") ? "👆 اسحبِ الدورقَ فوقَ المخبارِ واسكبْ فيه الماء" : !done.has("solid") ? "👆 اسحبِ المكعّبَ الخشبيَّ إلى داخلِ الكأس" : !done.has("gas") ? "👆 اضغطْ على البالونِ بيدِك: اسحبِ اليدَ إلى الأسفل" : "الصلبُ يحفظُ شكلَه، والسائلُ يأخذُ شكلَ الإناء"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ pans: a two-pan balance with gram masses */
const PW = [100, 50, 20, 10, 10];
const PW_HOME: P2[] = [[430, 352], [470, 352], [505, 352], [535, 352], [562, 352]];
const OBJ = { apple: 180, ball: 60 } as const;
function PansLab({ say, mark, done }: Api) {
  const warn = useWarn(say);
  const [obj, setObj] = useState<"apple" | "ball" | null>(null);
  const [on, setOn] = useState<boolean[]>(PW.map(() => false)), onR = useRef(on);
  const [drag, setDrag] = useState<{ k: string; p: P2 } | null>(null), dR = useRef<{ k: string; p: P2 } | null>(null);
  const [angS, setAngS] = useState(0), angR = useRef(0);
  const R = PW.reduce((s, g, i) => s + (on[i] ? g : 0), 0), M = obj ? OBJ[obj] : 0;
  const target = Math.max(-14, Math.min(14, (R - M) / 6));
  useLoop(true, (dt) => { angR.current += (target - angR.current) * Math.min(1, dt * 5); setAngS(angR.current); });
  const rad = (angS * Math.PI) / 180, lx = 300 - 160 * Math.cos(rad), ly = 140 - 160 * Math.sin(rad) + 82, rx = 300 + 160 * Math.cos(rad), ry = 140 + 160 * Math.sin(rad) + 82;
  const left = (k: string): P2 => k === "apple" ? [90, 352] : [160, 352];
  const grip = useSvgDrags((k, _dx, _dy, x, y) => { dR.current = { k, p: [x, y] }; setDrag(dR.current); }, (k) => {
    const p = dR.current?.p; dR.current = null; setDrag(null); if (!p) return;
    if (k === "apple" || k === "ball") {
      if (Math.hypot(p[0] - lx, p[1] - ly) < 80) { if (obj && done.has(obj) === false) return; setObj(k); onR.current = PW.map(() => false); setOn(onR.current); chime(true); } return; }
    const i = Number(k.slice(1));
    if (onR.current[i]) { if (Math.hypot(p[0] - rx, p[1] - ry) > 80) { const n = [...onR.current]; n[i] = false; onR.current = n; setOn(n); } return; }
    if (Math.hypot(p[0] - rx, p[1] - ry) < 80) {
      if (!obj) { warn("first"); return; }
      const n = [...onR.current]; n[i] = true; onR.current = n; setOn(n); chime(true);
      const sum = PW.reduce((s, g, j) => s + (n[j] ? g : 0), 0);
      if (sum === OBJ[obj] && !done.has(obj)) { mark(obj); say(obj); } else if (sum > OBJ[obj]) warn("less");
    }
  });
  const slots = (n: number) => Array.from({ length: n }, (_, j) => j);
  const onIdx = PW.map((_, i) => i).filter((i) => on[i]);
  return (<Stage h={380}>
    <Bench y={340} h={40} />
    <Balance x={300} y={340} ang={angS} id="pn"
      left={(px, py) => obj && drag?.k !== obj ? (obj === "apple" ? <Apple x={px} y={py - 24} r={24} id="pn-a" /> : <TennisBall x={px} y={py - 18} r={18} id="pn-t" />) : null}
      right={(px, py) => <g>{onIdx.map((i, j) => drag?.k !== `w${i}` && <Brass key={i} x={px - 40 + slots(onIdx.length)[j] * 20} y={py - 2} g={PW[i]} id={`pn-b${i}`} />)}</g>} />
    {(["apple", "ball"] as const).map((k) => { const p = drag?.k === k ? drag.p : obj === k ? null : left(k); if (!p) return null; const fade = done.has(k) && obj !== k;
      return <g key={k} {...grip(k)} opacity={fade ? 0.5 : 1}><circle cx={p[0]} cy={p[1] - 22} r="30" fill="transparent" />{k === "apple" ? <Apple x={p[0]} y={p[1] - 24} r={24} id="pn-a2" /> : <TennisBall x={p[0]} y={p[1] - 18} r={18} id="pn-t2" />}</g>; })}
    {obj && drag?.k !== obj && <g {...grip(obj)}><circle cx={lx} cy={ly - 20} r="34" fill="transparent" /></g>}
    {PW.map((g, i) => { const p = drag?.k === `w${i}` ? drag.p : on[i] ? null : PW_HOME[i]; if (!p) return null;
      return <g key={i} {...grip(`w${i}`)}><rect x={p[0] - 16} y={p[1] - 40} width="32" height="42" fill="transparent" /><Brass x={p[0]} y={p[1]} g={g} id={`pn-h${i}`} /></g>; })}
    {onIdx.length > 0 && <g {...grip(`w${onIdx[onIdx.length - 1]}`)}><circle cx={rx} cy={ry - 16} r="30" fill="transparent" /></g>}
    <Plate x={300} y={56}>{obj ? `مجموعُ العيارات: ${ar(R)} غراماً` : "الميزانُ ذو الكفّتين"}</Plate>
    <Hint>{!done.has("apple") ? (obj ? "👆 أضفِ العياراتِ إلى الكفّةِ اليمنى حتّى تتوازنَ الكفّتان" : "👆 اسحبِ التفّاحةَ إلى الكفّةِ اليسرى") : !done.has("ball") ? "👆 الآنَ اسحبْ كرةَ التنسِ إلى الكفّةِ اليسرى" : "كتلةُ التفّاحةِ أكبرُ من كتلةِ كرةِ التنس"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ mix3: magnet, sieve, colander */
const NAILS: P2[] = [[-30, -8], [-6, -14], [18, -6], [34, -12], [-18, -4]];
function Mix3Lab({ say, mark, done }: Api) {
  const t = useT(), warn = useWarn(say);
  const [mg, setMg] = useState<P2>([110, 110]), mgR = useRef(mg);
  const [sv, setSv] = useState(300), svR = useRef(300), dir = useRef(0), shakes = useRef(0), [flour, setFlour] = useState(0);
  const [pot, setPot] = useState<P2>([530, 150]), potR = useRef(pot), [drain, setDrain] = useState(0), drR = useRef(0);
  const got = done.has("magnet"), sieved = done.has("sieve");
  const tip = Math.abs(pot[0] - 470) < 50 && pot[1] < 250 && got && sieved;
  useLoop(tip && drR.current < 1, (dt) => { drR.current = Math.min(1, drR.current + dt * 0.5); setDrain(drR.current); if (drR.current >= 1 && !done.has("filter")) { mark("filter"); say("filter"); chime(true); } });
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "mg") { const p: P2 = [mgR.current[0] + dx, mgR.current[1] + dy]; mgR.current = p; setMg(p);
      if (!got && Math.abs(p[0] - 140) < 60 && p[1] > 200 && p[1] < 290) { mark("magnet"); say("magnet"); chime(true); } }
    if (k === "sv") { if (!got) { warn("first"); return; } const x = Math.max(250, Math.min(350, svR.current + dx)); const d = Math.sign(x - svR.current);
      if (d && d !== dir.current) { dir.current = d; shakes.current++; const f = Math.min(1, shakes.current / 10); setFlour(f); if (f >= 1 && !sieved) { mark("sieve"); say("sieve"); chime(true); } }
      svR.current = x; setSv(x); }
    if (k === "pot") { if (!sieved) { warn("first"); return; } const p: P2 = [potR.current[0] + dx, potR.current[1] + dy]; potR.current = p; setPot(p); }
  }, (k) => { if (k === "mg" && !got) { mgR.current = [110, 110]; setMg(mgR.current); } if (k === "sv") { svR.current = 300; setSv(300); } if (k === "pot" && drR.current < 1) { potR.current = [530, 150]; setPot(potR.current); } });
  return (<Stage h={360}>
    <Bench y={300} />
    {/* 1. the mixture bowl: flour, lentils and iron nails */}
    <Bowl x={140} y={300} w={150} id="m3-b1">{!sieved && <ellipse cx={140} cy={248} rx="62" ry="12" fill="#f3efe6" />}
      {!sieved && Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={100 + (i * 37) % 80} cy={244 + (i % 3) * 3} rx="4" ry="3" fill="#b9853f" />)}
      {!got && NAILS.map(([x, y], i) => <path key={i} d={`M${140 + x} ${250 + y} l22 ${i % 2 ? 4 : -4}`} stroke="#6b7280" strokeWidth="3.5" strokeLinecap="round" />)}</Bowl>
    <Lbl x={140} y={318}>طحينٌ وعدسٌ ومسامير</Lbl>
    {/* the magnet, with the nails it has caught */}
    <g {...grip("mg")}><circle cx={mg[0]} cy={mg[1]} r="40" fill="transparent" /><g transform={`rotate(-90 ${mg[0]} ${mg[1]})`}><Magnet x={mg[0]} y={mg[1]} s={0.9} /></g>
      {got && NAILS.map((_, i) => <path key={i} d={`M${mg[0] - 20 + i * 9} ${mg[1] + 40} l${i % 2 ? 4 : -4} 20`} stroke="#6b7280" strokeWidth="3.5" strokeLinecap="round" />)}</g>
    {/* 2. the sieve over a bowl */}
    <Bowl x={300} y={300} w={140} id="m3-b2">{flour > 0 && <ellipse cx={300} cy={262 - flour * 6} rx={20 + flour * 40} ry={6 + flour * 5} fill="#f3efe6" />}</Bowl>
    {got && !sieved && Array.from({ length: 6 }, (_, i) => { const ph = (t * 2 + i / 6) % 1; return <circle key={i} cx={sv - 30 + i * 12} cy={200 + ph * 50} r="2" fill="#f3efe6" stroke="#ddd" strokeWidth=".5" opacity={Math.abs(sv - 300) > 10 ? 1 : 0.2} />; })}
    <g {...grip("sv")}><rect x={sv - 70} y={150} width="140" height="60" fill="transparent" />
      <path d={`M${sv - 60} 190 h120`} stroke="#9ca3af" strokeWidth="6" strokeLinecap="round" /><path d={`M${sv - 58} 190 q58 26 116 0`} fill="#d1d5db" fillOpacity=".6" stroke="#6b7280" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={sv - 48 + i * 12} x2={sv - 48 + i * 12} y1={191} y2={196 + Math.sin(i / 8 * Math.PI) * 10} stroke="#6b7280" strokeWidth=".8" />)}
      <path d={`M${sv + 60} 190 h50`} stroke="#374151" strokeWidth="7" strokeLinecap="round" />
      {got && Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={sv - 34 + (i * 23) % 68} cy={192 + (i % 3) * 3} rx="4.5" ry="3" fill="#b9853f" />)}
      {got && flour < 1 && <ellipse cx={sv} cy={196} rx={40 * (1 - flour)} ry={6 * (1 - flour)} fill="#f3efe6" />}</g>
    <Lbl x={300} y={318}>غربالٌ فوقَ وعاء</Lbl>
    {/* 3. the pot of pasta and the colander */}
    <g><path d="M420 270 q50 30 100 0 l-6 -26 h-88z" fill="#e85d75" /><path d="M426 244 h88" stroke="#c43c56" strokeWidth="5" strokeLinecap="round" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={434 + i * 8} cy={258 + (i % 2) * 6} r="1.6" fill="#7a1f33" />)}
      {drain > 0 && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${445 + (i * 17) % 50} ${250 + (i % 3) * 4} q6 4 12 0`} stroke="#f4c542" strokeWidth="5" fill="none" strokeLinecap="round" opacity={Math.min(1, drain * 2)} />)}
      {tip && drain < 1 && Array.from({ length: 6 }, (_, i) => { const ph = (t * 3 + i / 6) % 1; return <circle key={i} cx={460 + i * 5} cy={282 + ph * 16} r="2.4" fill="#6fb8ef" />; })}</g>
    <g {...grip("pot")} transform={`rotate(${tip ? -70 : 0} ${pot[0]} ${pot[1]})`}><rect x={pot[0] - 50} y={pot[1] - 50} width="100" height="70" fill="transparent" />
      <path d={`M${pot[0] - 44} ${pot[1] - 40} h88 v46 q0 14 -14 14 h-60 q-14 0 -14 -14z`} fill="#9aa5b1" stroke="#5c6670" strokeWidth="2" />
      <rect x={pot[0] - 40} y={pot[1] - 36 + drain * 30} width="80" height={Math.max(0, 40 - drain * 30)} fill="#6fb8ef" opacity=".6" />
      {drain < 1 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${pot[0] - 30 + i * 16} ${pot[1] - 10} q6 4 12 0`} stroke="#f4c542" strokeWidth="5" fill="none" strokeLinecap="round" />)}
      <path d={`M${pot[0] - 54} ${pot[1] - 34} h10 M${pot[0] + 44} ${pot[1] - 34} h10`} stroke="#374151" strokeWidth="6" strokeLinecap="round" /></g>
    <Lbl x={470} y={318}>مصفاةٌ ووعاءُ معكرونة</Lbl>
    <Hint>{!got ? "👆 قرّبِ المغناطيسَ من المخلوط" : !sieved ? "👆 هزَّ الغربالَ يميناً ويساراً" : !done.has("filter") ? "👆 اسحبْ وعاءَ المعكرونةِ فوقَ المصفاة" : "لكلِّ مخلوطٍ طريقةٌ تناسبُ مكوّناتِه"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ spring: gravity pulls things down */
const SP_OBJ = { apple: 2, case: 3, stone: 5, iron: 8 } as const;   // newtons
type SK = keyof typeof SP_OBJ;
const SP_HOME: Record<SK, P2> = { apple: [360, 296], case: [430, 296], stone: [500, 296], iron: [565, 296] };
const SP_NAME: Record<SK, string> = { apple: "التفّاحة", case: "المقلمة", stone: "الحجر", iron: "قطعةُ الحديد" };
function SpringLab({ say, mark, done }: Api) {
  const warn = useWarn(say);
  const [ball, setBall] = useState<P2>([120, 150]), bR = useRef(ball), vy = useRef(0), [falling, setFalling] = useState(false);
  useLoop(falling, (dt) => { vy.current += 900 * dt; const y = Math.min(282, bR.current[1] + vy.current * dt); bR.current = [bR.current[0], y]; setBall(bR.current);
    if (y >= 282) { setFalling(false); if (vy.current > 300 && !done.has("fall")) { mark("fall"); say("fall"); chime(true); } vy.current = 0; } });
  const [hung, setHung] = useState<SK | null>(null), [len, setLen] = useState(0), lR = useRef(0), [seen, setSeen] = useState<SK[]>([]);
  const target = hung ? SP_OBJ[hung] * 11 : 0;
  useLoop(true, (dt) => { lR.current += (target - lR.current) * Math.min(1, dt * 6); setLen(lR.current); });
  const [drag, setDrag] = useState<{ k: string; p: P2 } | null>(null), dR = useRef<{ k: string; p: P2 } | null>(null);
  const hook: P2 = [470, 120 + len];
  const grip = useSvgDrags((k, dx, dy, x, y) => {
    if (k === "ball") { if (falling) return; const p: P2 = [Math.max(60, Math.min(200, bR.current[0] + dx)), Math.max(70, Math.min(282, bR.current[1] + dy))]; bR.current = p; setBall(p); return; }
    dR.current = { k, p: [x, y] }; setDrag(dR.current);
  }, (k) => {
    if (k === "ball") { if (bR.current[1] < 260) { vy.current = 0; setFalling(true); } return; }
    const p = dR.current?.p; dR.current = null; setDrag(null); if (!p) return;
    if (Math.hypot(p[0] - hook[0], p[1] - (hook[1] + 30)) < 60) { const kk = k as SK; setHung(kk); chime(true);
      const n = seen.includes(kk) ? seen : [...seen, kk]; setSeen(n); say(kk);
      if (n.length >= 2 && !done.has("hang")) mark("hang");
      if (n.length === 4 && !done.has("order")) { mark("order"); setTimeout(() => say("order"), 2600); } }
    else if (hung === k) setHung(null);
  });
  const draw = (k: SK, x: number, y: number) => k === "apple" ? <Apple x={x} y={y - 22} r={22} id={`sp-${k}${x | 0}`} /> : k === "stone" ? <Stone x={x} y={y} s={0.9} id={`sp-s${x | 0}`} />
    : k === "case" ? <g><rect x={x - 30} y={y - 18} width="60" height="18" rx="9" fill="#5b7bd5" /><path d={`M${x - 26} ${y - 15} h52`} stroke="#c9d6ff" strokeWidth="2" /></g>
    : <g><rect x={x - 20} y={y - 26} width="40" height="26" fill="#6b7280" /><path d={`M${x - 20} ${y - 26} l8 -6 h40 l-8 6z`} fill="#9ca3af" /><path d={`M${x + 20} ${y} v-26 l8 -6 v26z`} fill="#4b5563" /></g>;
  const coils = 12, top = 108, bottom = hook[1] - 8;
  return (<Stage h={340}>
    <Bench y={300} h={40} />
    {/* a chair and the ball that falls */}
    <g><rect x="70" y="170" width="110" height="12" rx="3" fill="#8a5a2b" /><path d="M78 182 v118 M172 182 v118 M172 170 v-110" stroke="#6b4220" strokeWidth="8" /><path d="M168 70 h10 M168 110 h10" stroke="#6b4220" strokeWidth="6" /></g>
    <g {...grip("ball")}><circle cx={ball[0]} cy={ball[1]} r="26" fill="transparent" /><TennisBall x={ball[0]} y={ball[1]} r={18} id="sp-ball" /></g>
    <Floor x={ball[0]} y={300} rx={18 + (ball[1] / 300) * 10} o={0.25} />
    {/* the stand and the spring scale */}
    <path d="M560 300 v-210 h-90 v18" stroke="#374151" strokeWidth="8" fill="none" strokeLinejoin="round" />
    <path d={Array.from({ length: coils + 1 }, (_, i) => `${i ? "L" : "M"}${470 + (i % 2 ? 12 : -12) * (i && i < coils ? 1 : 0)} ${top + (bottom - top) * i / coils}`).join(" ")} stroke="#9ca3af" strokeWidth="3" fill="none" />
    <path d={`M470 ${bottom} v8 q0 10 -8 10 q-8 0 -8 -8`} stroke="#4b5563" strokeWidth="3" fill="none" />
    <rect x="404" y="108" width="40" height="160" rx="6" fill="#fff" stroke="#94a3b8" />
    {[0, 2, 4, 6, 8].map((n) => <g key={n}><line x1="430" x2="444" y1={118 + n * 11} y2={118 + n * 11} stroke="#334155" /><text x="420" y={121 + n * 11} fontSize="9" textAnchor="middle" fill="#334155">{n}</text></g>)}
    <path d={`M444 ${118 + len} h22`} stroke="#dc2626" strokeWidth="2.5" />
    {hung && drag?.k !== hung && <g {...grip(hung)}><circle cx={hook[0]} cy={hook[1] + 40} r="30" fill="transparent" />{draw(hung, hook[0], hook[1] + 56)}</g>}
    {(Object.keys(SP_OBJ) as SK[]).map((k) => { const p = drag?.k === k ? drag.p : hung === k ? null : SP_HOME[k]; if (!p) return null;
      return <g key={k} {...grip(k)}><circle cx={p[0]} cy={p[1] - 18} r="28" fill="transparent" />{draw(k, p[0], p[1])}</g>; })}
    {hung && <Plate x={300} y={60}>{`وزنُ ${SP_NAME[hung]}: ${ar(SP_OBJ[hung])} نيوتن`}</Plate>}
    {done.has("order") && <Plate x={300} y={96}>{"الأثقلُ: الحديد، ثمّ الحجر، ثمّ المقلمة، ثمّ التفّاحة"}</Plate>}
    <Hint>{!done.has("fall") ? "👆 ارفعِ الكرةَ إلى الأعلى ثمّ اتركْها" : !done.has("order") ? "👆 علّقْ كلَّ جسمٍ في خطّافِ الميزانِ النابضيّ" : "كلّما زادتْ كتلةُ الجسمِ زادَ وزنُه"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ seesaw: a lever balances */
function SeesawLab({ say, mark, done }: Api) {
  const t = useT();
  const [xf, setXf] = useState(300), xR = useRef(300), moved = useRef(false);
  const tq = 250 * (xf - 80) - 200 * (520 - xf);          // + = the boy's side (left) goes down
  const target = Math.max(-12, Math.min(12, -tq / 2500)), [ang, setAng] = useState(0), aR = useRef(0);
  useLoop(true, (dt) => { aR.current += (target - aR.current) * Math.min(1, dt * 4); setAng(aR.current); });
  const grip = useSvgDrags((_k, dx) => { xR.current = Math.max(140, Math.min(460, xR.current + dx)); setXf(xR.current);
    if (!moved.current && Math.abs(xR.current - 300) > 12) { moved.current = true; mark("move"); say("move"); } },
    () => { const q = 250 * (xR.current - 80) - 200 * (520 - xR.current); if (Math.abs(q) < 3500 && !done.has("balance")) { xR.current = 275.6; setXf(275.6); mark("balance"); say("balance"); chime(true); } });
  const r = (ang * Math.PI) / 180, PY = 240, end = (x: number): P2 => [xf + (x - xf) * Math.cos(r), PY - (x - xf) * Math.sin(r) * -1];
  const [bx, by] = end(110), [gx, gy] = end(490);
  return (<Stage h={340}>
    <defs><linearGradient id="ss-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f7" /><stop offset="1" stopColor="#eaf7ff" /></linearGradient></defs>
    <rect width="600" height="340" fill="url(#ss-sky)" /><path d="M0 268 h600 v72 h-600z" fill="#8cc35a" /><path d="M0 268 h600" stroke="#6fa544" strokeWidth="4" />
    <g {...grip("piv")}><rect x={xf - 40} y={236} width="80" height="40" fill="transparent" /><path d={`M${xf} ${PY + 4} l-30 32 h60z`} fill="#d33a2c" stroke="#8a1f16" strokeWidth="2" /><circle cx={xf} cy={PY + 4} r="6" fill="#f2c230" /></g>
    <g transform={`rotate(${ang} ${xf} ${PY})`}><rect x={70} y={PY - 10} width="460" height="12" rx="5" fill="#c99a66" stroke="#7a5324" strokeWidth="2" /></g>
    <Child x={bx} y={by - 4} s={0.95} t={t} shirt="#2fae5a" pants="#2f4f7f" />
    <Child x={gx} y={gy - 4} s={0.85} t={t} shirt="#e85d9b" pants="#7c3aed" hair="#a0522d" dir={-1} />
    <Lbl x={bx} y={by - 150}>٢٥٠ نيوتن</Lbl><Lbl x={gx} y={gy - 140}>٢٠٠ نيوتن</Lbl>
    <Lbl x={xf} y={PY + 52} c="#8a1f16">نقطةُ الارتكاز</Lbl>
    <Hint>{!done.has("move") ? "👆 حرّكْ نقطةَ الارتكازِ الحمراءَ تحتَ اللوح" : !done.has("balance") ? "👆 قرّبْها من الولدِ الأثقلِ حتّى يتوازنَ اللوح" : "توازنتِ الرافعة: الأثقلُ أقربُ إلى نقطةِ الارتكاز"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ pulley: raise the flag; ramp: push the box up */
function PulleyLab({ say, mark, done }: Api) {
  const t = useT(), warn = useWarn(say);
  const [pull, setPull] = useState(0), pR = useRef(0);
  const [box, setBox] = useState<P2>([300, 300]), bR = useRef(box), [force, setForce] = useState(0), lifted = useRef(false);
  const onRamp = (p: P2) => { const f = (p[0] - 300) / 200; return (f >= -0.05 && f <= 1 && Math.abs(p[1] - (300 - f * 110)) < 26) || (p[0] >= 495 && Math.abs(p[1] - 190) < 26); };
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "rope") { pR.current = Math.max(0, Math.min(1, pR.current + dy / 160)); setPull(pR.current); if (pR.current >= 1 && !done.has("flag")) { mark("flag"); say("flag"); chime(true); } return; }
    if (!done.has("flag")) { warn("first"); return; }
    const p: P2 = [Math.max(260, Math.min(560, bR.current[0] + dx)), Math.max(150, Math.min(300, bR.current[1] + dy))]; bR.current = p; setBox(p);
    setForce(p[1] > 296 ? 0 : onRamp(p) ? 20 : 50); if (!onRamp(p) && p[1] < 290) lifted.current = true;
  }, (k) => {
    if (k === "rope") return;
    const p = bR.current, top = p[0] > 490 && p[1] < 205;
    if (top) { const how = lifted.current ? "lift" : "ramp"; if (!done.has(how)) { mark(how); say(how); chime(true); } }
    lifted.current = false; bR.current = [300, 300]; setBox(bR.current); setForce(0);
  });
  const fy = 250 - pull * 180;
  return (<Stage h={340}>
    <defs><linearGradient id="pl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7cc4f2" /><stop offset="1" stopColor="#e8f6ff" /></linearGradient></defs>
    <rect width="600" height="340" fill="url(#pl-sky)" /><rect y="300" width="600" height="40" fill="#b9b2a6" />
    {/* the flagpole with its pulley */}
    <rect x="96" y="40" width="8" height="260" fill="#9ca3af" /><circle cx="100" cy="44" r="12" fill="#e5e7eb" stroke="#4b5563" strokeWidth="3" /><circle cx="100" cy="44" r="3" fill="#4b5563" />
    <path d={`M112 44 V${fy} M88 44 V${200 + pull * 60}`} stroke="#f5f5f4" strokeWidth="2" />
    <g transform={`translate(112 ${fy})`}><path d={`M0 0 h96 v60 h-96z`} fill="#fff" /><path d="M0 0 h96 v20 h-96z" fill="#111" /><path d="M0 40 h96 v20 h-96z" fill="#0a7a3c" />
      <path d={`M0 0 l44 30 l-44 30z`} fill="#ce1126" /><circle cx="16" cy="30" r="4" fill="#fff" />
      <path d={`M96 0 q8 ${10 + Math.sin(t * 4) * 4} 0 20 M96 40 q8 ${10 + Math.sin(t * 4 + 1) * 4} 0 20`} stroke="#0000" /></g>
    <g {...grip("rope")}><rect x="70" y={190 + pull * 60} width="40" height="50" fill="transparent" /><circle cx="88" cy={205 + pull * 60} r="9" fill="#f1c7a3" stroke="#c9946a" strokeWidth="2" /></g>
    <Lbl x={100} y={318}>البكرةُ ترفعُ العلم</Lbl>
    {/* the platform, the ramp and the box */}
    <rect x="500" y="190" width="100" height="110" fill="#8a6a48" /><rect x="500" y="186" width="100" height="8" fill="#a3825e" />
    <path d="M300 300 L500 190 L500 200 L310 304z" fill="#c99a66" stroke="#7a5324" strokeWidth="2" />
    <g {...grip("box")}><rect x={box[0] - 28} y={box[1] - 46} width="56" height="46" fill="#d6a45a" stroke="#7a5324" strokeWidth="2" /><path d={`M${box[0] - 28} ${box[1] - 30} h56`} stroke="#a3753a" strokeWidth="3" /></g>
    <g transform="translate(400 60)"><rect x="-54" y="-24" width="108" height="48" rx="10" fill="#0b1226" fillOpacity=".8" />
      <text x="0" y="-6" fontSize="12" fill="#fff" textAnchor="middle">القوّةُ اللازمة</text><text x="0" y="14" fontSize="16" fontWeight="800" fill={force > 30 ? "#fca5a5" : "#86efac"} textAnchor="middle">{`${ar(force)} نيوتن`}</text></g>
    <Lbl x={400} y={318}>المستوى المائل</Lbl>
    <Hint>{!done.has("flag") ? "👆 اسحبِ الحبلَ إلى الأسفلِ ليرتفعَ العلم" : !done.has("lift") ? "👆 ارفعِ الصندوقَ مباشرةً إلى السطحِ العالي" : !done.has("ramp") ? "👆 الآنَ ادفعِ الصندوقَ على المستوى المائل" : "المستوى المائلُ يقلّلُ القوّةَ اللازمة"}</Hint>
  </Stage>);
}

export const G3T1_LABS: Record<string, (a: Api) => ReactNode> = {
  lifecycle: (a) => <LifecycleLab {...a} />, web: (a) => <WebLab {...a} />, pour: (a) => <PourLab {...a} />, pans: (a) => <PansLab {...a} />,
  mix3: (a) => <Mix3Lab {...a} />, spring: (a) => <SpringLab {...a} />, seesaw: (a) => <SeesawLab {...a} />, pulley: (a) => <PulleyLab {...a} />,
};
