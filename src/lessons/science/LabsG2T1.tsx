"use client";
/* Grade 2 science virtual labs (term 1), all played by hand: the child drags, pours, blows and looks.
 *   seeds     plant lentil seeds in an egg-carton tray, water them, drag the Sun across the sky for two weeks, then measure with a ruler
 *   heredity  three grown rabbits and three young ones: drag each young rabbit to the parent it takes after
 *   shelter   take the bird to its nest, the squirrel to the hollow in the tree, the rabbit to its burrow and the earthworm into the soil
 *   camo      slide a magnifying glass over the scene to find the animals that hide by camouflage
 *   magnify   look at a rock and at soil through a magnifying glass, then feel which one is smoother
 *   erosion   blow on the sand through a straw, then pour water on it: watch the wind and the water carry the rock crumbs away
 *   distance  three equal balls: roll two of them 25 m and 50 m away and watch them look smaller, like the far stars
 * Every line they say comes from the lesson JSON (msgs). */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Stage } from "./kit";
import { Plate } from "./props";
import { useSvgDrags } from "../Viewer";
import { chime } from "../speak";

const useT = () => { const [t, setT] = useState(0); useLoop(true, (dt) => setT((x) => x + dt)); return t; };
const Hint = ({ x, y, children, c = "#1f2937" }: { x: number; y: number; children: string; c?: string }) => (
  <text x={x} y={y} fontSize="15" fontWeight="700" fill={c} textAnchor="middle" style={{ paintOrder: "stroke", stroke: "#ffffffcc", strokeWidth: 4 }}>{children}</text>
);
const Lbl = ({ x, y, children, s = 13, c = "#334155" }: { x: number; y: number; children: ReactNode; s?: number; c?: string }) => (
  <text x={x} y={y} fontSize={s} fontWeight="700" fill={c} textAnchor="middle" dominantBaseline="central" style={{ paintOrder: "stroke", stroke: "#ffffffd0", strokeWidth: 3 }}>{children}</text>
);
/** Things the child picks up; drop() says whether the drop counts (otherwise the thing flies home). */
function useCarry(home: Record<string, [number, number]>, drop: (k: string, x: number, y: number) => boolean, move?: (k: string, x: number, y: number) => void) {
  const [pos, setPos] = useState<Record<string, [number, number]>>(home), [held, setHeld] = useState<string | null>(null);
  const cur = useRef(pos); cur.current = pos;
  const grip = useSvgDrags((k, dx, dy) => { setHeld(k); const n: [number, number] = [cur.current[k][0] + dx, cur.current[k][1] + dy]; cur.current = { ...cur.current, [k]: n }; setPos(cur.current); move?.(k, n[0], n[1]); },
    (k) => { setHeld(null); const [x, y] = cur.current[k]; if (!drop(k, x, y)) setPos((p) => ({ ...p, [k]: home[k] })); });
  return { pos, held, grip, setPos };
}
const Sky = ({ id, h = 340, top = "#8fd0f7", bot = "#e4f5ff" }: { id: string; h?: number; top?: string; bot?: string }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs><rect width="600" height={h} fill={`url(#${id})`} /></>
);
function Can({ x, y, tilt = 0 }: { x: number; y: number; tilt?: number }) {
  return (<g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d="M-26 -18 h44 l4 40 h-52z" fill="#2fa36b" /><path d="M-26 -18 h44 l1 8 h-46z" fill="#fff" opacity=".2" />
    <path d="M18 -8 l40 -24 l4 6 l-38 26z" fill="#27895a" /><ellipse cx="60" cy="-30" rx="7" ry="4" fill="#1f6e48" transform="rotate(-30 60 -30)" />
    <path d="M-20 -18 q2 -26 26 -24 q18 2 16 24" stroke="#1f6e48" strokeWidth="5" fill="none" /></g>);
}
function Lens({ x, y, r = 46 }: { x: number; y: number; r?: number }) {
  return (<g pointerEvents="none"><circle cx={x} cy={y} r={r + 6} fill="none" stroke="#3b3f46" strokeWidth="9" /><circle cx={x} cy={y} r={r + 6} fill="none" stroke="#8a929c" strokeWidth="3" />
    <path d={`M${x + (r + 8) * 0.7} ${y + (r + 8) * 0.7} l40 40`} stroke="#5b3a1e" strokeWidth="14" strokeLinecap="round" />
    <path d={`M${x - r * 0.6} ${y - r * 0.35} a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.5} ${-r * 0.4}`} stroke="#fff" strokeWidth="4" fill="none" opacity=".6" /></g>);
}

/* ------------------------------------------------------------------ seeds: lentils grow */
const CELL = [[180, 248], [260, 248], [340, 248], [420, 248]] as const;
function SeedsLab({ say, mark, done }: Api) {
  const t = useT();
  const [sown, setSown] = useState<number[]>([]), [wet, setWet] = useState(0), [day, setDay] = useState(0), [tilt, setTilt] = useState(0), [meas, setMeas] = useState<number | null>(null);
  const said = useRef<Set<string>>(new Set()), wetR = useRef(0);
  const once = (k: string) => { if (said.current.has(k)) return; said.current.add(k); mark(k); say(k); chime(true); };
  const H = (i: number) => (wet >= 1 ? Math.max(0, Math.min(1, (day - 2 - i * 0.4) / 10)) * (70 + i * 6) : 0);   // height in px (10 px = 1 cm)
  const { pos, held, grip, setPos } = useCarry({ seed: [70, 170], can: [450, 150], sun: [70, 40], ruler: [540, 290] }, (k, x, y) => {
    if (k === "seed") { const i = CELL.findIndex(([cx, cy]) => Math.abs(x - cx) < 38 && Math.abs(y - cy) < 34); if (i < 0 || sown.includes(i)) return false;
      const n = [...sown, i]; setSown(n); chime(true); if (n.length === 4) once("plant"); return false; }
    if (k === "ruler") { const i = CELL.findIndex(([cx]) => Math.abs(x - (cx + 26)) < 30); if (i < 0 || H(i) < 20) return false;
      setMeas(i); setPos((p) => ({ ...p, ruler: [CELL[i][0] + 26, 236] })); once("measure"); return true; }
    if (k === "can") setTilt(0);
    return k === "sun";
  }, (k, x, y) => {
    if (k === "can") { const over = sown.length === 4 && x > 150 && x < 470 && y > 120 && y < 220; setTilt(over ? -38 : 0); if (over) { wetR.current = Math.min(1, wetR.current + 0.02); setWet(wetR.current); if (wetR.current >= 1) once("water"); } }
    if (k === "sun" && wet >= 1) { const d = Math.max(0, Math.min(14, Math.round(((x - 70) / 460) * 14))); setDay((o) => Math.max(o, d)); if (d >= 14) once("grow"); }
  });
  const sx = pos.sun[0], sy = 40 + Math.pow((pos.sun[0] - 300) / 230, 2) * 40;
  return (<Stage h={340}>
    <Sky id="sd-sky" />
    <rect y="200" width="600" height="140" fill="#e8d7b6" /><rect y="196" width="600" height="8" fill="#c9a874" />
    {/* the sun, dragged across the sky: each crossing step is a day */}
    <g {...grip("sun")}><circle cx={sx} cy={sy} r="34" fill="transparent" /><circle cx={sx} cy={sy} r={26 + Math.sin(t * 3) * 1.5} fill="#ffd23f" /><circle cx={sx} cy={sy} r="36" fill="#ffd23f" opacity=".25" /></g>
    {wet >= 1 && <Lbl x={300} y={92} s={15}>{`اليومُ ${day.toLocaleString("ar-EG")} من ١٤`}</Lbl>}
    {/* the egg-carton tray */}
    <path d="M140 262 h320 l-10 40 h-300z" fill="#cfc3ad" /><path d="M140 262 h320" stroke="#b5a68a" strokeWidth="3" />
    {CELL.map(([cx, cy], i) => (<g key={i}>
      <ellipse cx={cx} cy={cy + 12} rx="34" ry="14" fill="#d9ccb3" /><ellipse cx={cx} cy={cy + 10} rx="28" ry="10" fill={wet > 0.3 ? "#4a3220" : "#7a5638"} />
      {sown.includes(i) && H(i) < 2 && [-8, 0, 8].map((dx) => <ellipse key={dx} cx={cx + dx} cy={cy + 8} rx="4" ry="3" fill="#a5763f" />)}
      {H(i) >= 2 && (() => { const h = H(i), sw = Math.sin(t * 1.5 + i) * 2; return (<g>
        <path d={`M${cx} ${cy + 8} q${sw} ${-h / 2} ${sw * 1.5} ${-h}`} stroke="#5fa83a" strokeWidth="3.5" fill="none" />
        {h > 18 && <><path d={`M${cx + sw * 1.5} ${cy + 8 - h} q-16 -6 -20 4 q12 6 20 -4z`} fill="#6cc04a" /><path d={`M${cx + sw * 1.5} ${cy + 8 - h} q16 -6 20 4 q-12 6 -20 -4z`} fill="#58ad3a" /></>}
        {h > 45 && <><path d={`M${cx + sw} ${cy + 8 - h * 0.55} q-14 -4 -16 4 q10 4 16 -4z`} fill="#6cc04a" /><path d={`M${cx + sw} ${cy + 8 - h * 0.55} q14 -4 16 4 q-10 4 -16 -4z`} fill="#58ad3a" /></>}
      </g>); })()}
    </g>))}
    {/* the seeds pile, the watering can, the ruler */}
    <g {...grip("seed")}><circle cx={pos.seed[0]} cy={pos.seed[1]} r="30" fill="transparent" />
      {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={pos.seed[0] - 14 + (i % 3) * 13 + (i > 5 ? 4 : 0)} cy={pos.seed[1] - (i / 3 | 0) * 7} rx="6" ry="4.5" fill={i % 2 ? "#a5763f" : "#b98546"} />)}
      {held !== "seed" && <Lbl x={70} y={200}>بذورُ العدس</Lbl>}</g>
    {wet > 0 && wet < 1 && tilt < 0 && Array.from({ length: 7 }, (_, i) => { const ph = (t * 3 + i / 7) % 1; return <circle key={i} cx={pos.can[0] - 60 + i * 3} cy={pos.can[1] - 10 + ph * 60} r="2.5" fill="#57b6f0" />; })}
    <g {...grip("can")}><circle cx={pos.can[0]} cy={pos.can[1]} r="44" fill="transparent" /><g transform={`translate(${pos.can[0]} ${pos.can[1]}) scale(-1 1)`}><Can x={0} y={0} tilt={-tilt} /></g></g>
    <g {...grip("ruler")}><rect x={pos.ruler[0] - 9} y={pos.ruler[1] - 100} width="18" height="104" rx="2" fill="#f4e3a1" stroke="#c6b16a" />
      {Array.from({ length: 11 }, (_, i) => <g key={i}><line x1={pos.ruler[0] - 9} x2={pos.ruler[0] - (i % 5 ? 3 : 0)} y1={pos.ruler[1] - i * 10} y2={pos.ruler[1] - i * 10} stroke="#6b5d2e" />
        {i % 5 === 0 && <text x={pos.ruler[0] + 4} y={pos.ruler[1] - i * 10 + 4} fontSize="8" fill="#6b5d2e">{i}</text>}</g>)}</g>
    {meas !== null && <Plate x={300} y={322}>{`طولُ النبتة نحو ${Math.round(H(meas) / 10).toLocaleString("ar-EG")} سم`}</Plate>}
    {!done.has("plant") && <Hint x={300} y={28}>👆 اسحبْ بذورَ العدسِ إلى كلِّ خانةٍ في الطبق</Hint>}
    {done.has("plant") && !done.has("water") && <Hint x={300} y={28}>👆 اسحبِ المرشّةَ فوقَ الطبقِ لتسقيَ البذور</Hint>}
    {done.has("water") && !done.has("grow") && <Hint x={300} y={28}>👆 اسحبِ الشمسَ عبرَ السماءِ لتمرَّ الأيّام</Hint>}
    {done.has("grow") && !done.has("measure") && <Hint x={300} y={28}>👆 اسحبِ المسطرةَ إلى جانبِ نبتةٍ لتقيسَ طولَها</Hint>}
  </Stage>);
}

/* ------------------------------------------------------------------ heredity: young rabbits look like their parents */
type Fur = { c: string; dk: string; lop?: boolean; patch?: string; eye?: string };
const FURS: Fur[] = [{ c: "#f7f5f0", dk: "#d9d2c6", eye: "#c0394b" }, { c: "#8a6a48", dk: "#5e4630", eye: "#1b1b1b" }, { c: "#e8c79a", dk: "#b98d5c", lop: true, patch: "#fbf3e6", eye: "#1b1b1b" }];
function Bunny({ x, y, s = 1, f, t = 0 }: { x: number; y: number; s?: number; f: Fur; t?: number }) {
  const ear = Math.sin(t * 2) * 3;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="2" rx="40" ry="6" fill="#000" opacity=".15" />
    <ellipse cx="-6" cy="-24" rx="34" ry="24" fill={f.c} /><ellipse cx="-6" cy="-14" rx="30" ry="12" fill={f.dk} opacity=".35" />
    <circle cx="-38" cy="-30" r="9" fill="#fff" /><ellipse cx="18" cy="-6" rx="14" ry="7" fill={f.dk} />
    {f.lop ? <><path d={`M22 -52 q-6 30 -18 40 q-10 -4 -4 -14 q8 -14 10 -28z`} fill={f.dk} /><path d={`M34 -52 q10 30 2 44 q10 0 10 -10 q0 -18 -6 -36z`} fill={f.dk} /></>
      : <><path d={`M18 -56 q-8 -34 2 -44 q10 4 8 44z`} fill={f.c} transform={`rotate(${ear} 22 -56)`} /><path d={`M30 -56 q4 -36 16 -40 q6 8 -6 42z`} fill={f.c} transform={`rotate(${-ear} 34 -56)`} />
        <path d={`M20 -60 q-4 -26 2 -34`} stroke="#f2b8c2" strokeWidth="4" fill="none" transform={`rotate(${ear} 22 -56)`} /></>}
    <ellipse cx="28" cy="-48" rx="22" ry="18" fill={f.c} />{f.patch && <ellipse cx="34" cy="-42" rx="11" ry="9" fill={f.patch} />}
    <circle cx="36" cy="-52" r="3.6" fill={f.eye ?? "#222"} /><circle cx="37" cy="-53" r="1.2" fill="#fff" /><ellipse cx="48" cy="-44" rx="3" ry="2.4" fill="#e58a9a" />
  </g>);
}
const PARENT = [[120, 150], [300, 150], [480, 150]] as const;
const KID_HOME: Record<string, [number, number]> = { k2: [150, 300], k0: [300, 300], k1: [450, 300] };
function HeredityLab({ say, mark, done }: Api) {
  const t = useT();
  const { pos, grip, setPos } = useCarry(KID_HOME, (k, x, y) => {
    const i = Number(k[1]), at = PARENT.findIndex(([px, py]) => Math.abs(x - px) < 80 && Math.abs(y - (py + 30)) < 70);
    if (at < 0) return false;
    if (at !== i) { say("no"); chime(false); return false; }
    setPos((p) => ({ ...p, [k]: [PARENT[i][0] + 44, PARENT[i][1] + 42] })); mark(k); say(k); chime(true); return true;
  });
  return (<Stage h={340}>
    <Sky id="hr-sky" top="#a7dcf5" bot="#eaf7ff" />
    <rect y="170" width="600" height="170" fill="#8cc464" /><rect y="170" width="600" height="14" fill="#7ab455" />
    {PARENT.map(([x, y], i) => (<g key={i}><Bunny x={x} y={y} s={1.25} f={FURS[i]} t={t + i} /><Lbl x={x} y={y + 22}>{["أ", "ب", "جـ"][i]}</Lbl></g>))}
    {Object.keys(KID_HOME).map((k) => { const [x, y] = pos[k], i = Number(k[1]); return (
      <g key={k} {...(done.has(k) ? {} : grip(k))}><circle cx={x + 8} cy={y - 30} r="38" fill="transparent" /><Bunny x={x} y={y} s={0.68} f={FURS[i]} t={t * 1.5 + i} /></g>); })}
    <Hint x={300} y={28}>👆 اسحبْ كلَّ أرنبٍ صغيرٍ إلى الأرنبِ الكبيرِ الذي يُشبهُه</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ shelter: every animal to its home */
function Bird({ x, y, s = 1, t = 0 }: { x: number; y: number; s?: number; t?: number }) {
  const w = Math.sin(t * 8) * 10;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="0" cy="0" rx="18" ry="12" fill="#c8693a" /><ellipse cx="4" cy="4" rx="12" ry="7" fill="#f0c79e" />
    <circle cx="16" cy="-8" r="9" fill="#7a4a2a" /><circle cx="19" cy="-10" r="2" fill="#111" /><path d="M24 -8 l9 2 l-9 3z" fill="#e8a33a" />
    <path d={`M-4 -4 q-10 ${-14 - w} -24 ${-8 - w}`} stroke="#8a4a26" strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M-18 2 l-12 4 l12 2z" fill="#7a4a2a" /></g>);
}
function Squirrel({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-10 0 q-34 -6 -30 -40 q4 -24 22 -18 q-14 10 -4 26 q6 14 12 32z" fill="#b35f2a" />
    <ellipse cx="4" cy="-14" rx="14" ry="16" fill="#c9733a" /><ellipse cx="6" cy="-8" rx="8" ry="10" fill="#f1cfa2" /><circle cx="12" cy="-34" r="10" fill="#c9733a" />
    <path d="M6 -42 l2 -10 l6 8z" fill="#b35f2a" /><circle cx="16" cy="-36" r="2" fill="#111" /><circle cx="22" cy="-32" r="1.6" fill="#333" /></g>);
}
function Worm({ x, y, s = 1, t = 0 }: { x: number; y: number; s?: number; t?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-26 0 q8 ${-8 + Math.sin(t * 4) * 4} 16 0 t16 0 t16 0`} stroke="#d77a8a" strokeWidth="9" fill="none" strokeLinecap="round" />
    <circle cx="22" cy="0" r="1.6" fill="#5a2a33" /></g>);
}
const SH_HOME: Record<string, [number, number]> = { bird: [70, 80], squirrel: [70, 190], rabbit: [530, 190], worm: [530, 90] };
const SH_AT: Record<string, [number, number]> = { bird: [262, 96], squirrel: [316, 182], rabbit: [440, 262], worm: [180, 300] };
function ShelterLab({ say, mark, done }: Api) {
  const t = useT();
  const { pos, grip, setPos } = useCarry(SH_HOME, (k, x, y) => {
    const at = Object.keys(SH_AT).find((s) => Math.hypot(x - SH_AT[s][0], y - SH_AT[s][1]) < 46);
    if (!at) return false;
    if (at !== k) { say(`no-${k}`); chime(false); return false; }
    setPos((p) => ({ ...p, [k]: SH_AT[k] })); mark(k); say(k); chime(true); return true;
  });
  const draw = (k: string, x: number, y: number) => k === "bird" ? <Bird x={x} y={y} s={1.1} t={done.has("bird") ? 0 : t} /> : k === "squirrel" ? <Squirrel x={x} y={y + 18} s={0.9} />
    : k === "rabbit" ? <Bunny x={x - 12} y={y + 20} s={0.62} f={FURS[1]} t={t} /> : <Worm x={x} y={y} s={1} t={t} />;
  return (<Stage h={340}>
    <Sky id="sh-sky" />
    <rect y="230" width="600" height="110" fill="#7a5638" /><rect y="222" width="600" height="14" fill="#6dab45" />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={(i * 47) % 600} cy={260 + (i * 23) % 70} rx="6" ry="3" fill="#5e412a" />)}
    {/* the tree: trunk with a hollow, a nest on the branch */}
    <path d="M300 236 q-8 -80 0 -150 h26 q8 70 0 150z" fill="#6b4a2b" /><path d="M306 236 q-6 -80 0 -150 h6 q-4 70 -2 150z" fill="#8a6440" />
    <path d="M312 110 q-40 -20 -70 -6" stroke="#6b4a2b" strokeWidth="10" fill="none" strokeLinecap="round" />
    <circle cx="300" cy="64" r="60" fill="#4f9a38" /><circle cx="250" cy="70" r="40" fill="#5fae44" /><circle cx="352" cy="74" r="44" fill="#468e31" />
    <ellipse cx="316" cy="180" rx="13" ry="18" fill="#2d1c0f" /><ellipse cx="262" cy="104" rx="26" ry="9" fill="#9a7444" /><path d="M238 102 q24 14 48 0" stroke="#6e5230" strokeWidth="3" fill="none" />
    {/* the burrow */}
    <path d="M410 236 q30 -26 60 0" fill="#5a3d26" /><ellipse cx="440" cy="262" rx="34" ry="20" fill="#2d1c0f" /><path d="M440 236 q-20 30 0 40" stroke="#3a2718" strokeWidth="18" fill="none" />
    {Object.keys(SH_HOME).map((k) => { const [x, y] = pos[k]; return (<g key={k} {...(done.has(k) ? {} : grip(k))}><circle cx={x} cy={y} r="36" fill="transparent" />{draw(k, x, y)}</g>); })}
    <Hint x={300} y={22}>👆 اسحبْ كلَّ حيوانٍ إلى مأواه</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ camo: find who hides */
const HIDE: Record<string, [number, number]> = { viper: [130, 270], moth: [306, 150], chameleon: [470, 96], hopper: [470, 270] };
function CamoScene({ t, show }: { t: number; show: boolean }) {
  return (<g>
    <rect width="600" height="340" fill="#cfe7f7" />
    <rect x="0" y="210" width="260" height="130" fill="#e3c48f" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${222 + i * 15} q65 -8 130 0 t130 0`} stroke="#d1ae73" strokeWidth="3" fill="none" />)}
    <rect x="260" y="40" width="96" height="300" fill="#8b7b68" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${266 + (i % 4) * 22} ${50 + (i / 4 | 0) * 72} q6 20 0 40`} stroke="#6d5f4f" strokeWidth="3" fill="none" />)}
    <rect x="356" y="210" width="244" height="130" fill="#79b54a" />{Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${360 + i * 6} 340 q${(i % 3) * 3 - 3} -40 ${(i % 5) - 2} -${70 + (i * 13) % 40}`} stroke={i % 2 ? "#5d9a34" : "#8ccc58"} strokeWidth="3" fill="none" />)}
    <path d="M356 100 q120 -30 244 10" stroke="#6a4a2a" strokeWidth="10" fill="none" />{[380, 430, 520, 570].map((x, i) => <path key={i} d={`M${x} ${96 + i * 2} q20 -30 40 0 q-20 18 -40 0z`} fill="#4fa13a" />)}
    {/* the hidden animals, coloured like the place they live */}
    <g opacity={show ? 1 : 0.92}><path d={`M86 274 q20 -14 40 0 t40 0 q10 -2 14 4`} stroke="#d8b77d" strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M86 274 q20 -14 40 0 t40 0" stroke="#c9a46a" strokeWidth="4" strokeDasharray="4 6" fill="none" /><circle cx="181" cy="277" r="1.8" fill="#6b4c22" /></g>
    <g><path d="M306 150 l-24 -14 q-6 14 4 24z M306 150 l24 -14 q6 14 -4 24z" fill="#857563" /><ellipse cx="306" cy="152" rx="4" ry="12" fill="#6e604f" />
      <path d="M286 142 l12 6 M326 142 l-12 6" stroke="#6d5f4f" strokeWidth="1.5" /></g>
    <g transform={`translate(470 96) rotate(${Math.sin(t) * 2})`}><path d="M-26 0 q10 -16 30 -10 q14 4 20 -4 q2 10 -8 16 q-20 8 -42 -2z" fill="#56a33f" /><circle cx="18" cy="-6" r="4" fill="#3d7f2c" /><circle cx="18" cy="-6" r="1.6" fill="#173a12" />
      <path d="M-26 0 q-10 6 -6 14 q6 4 8 -4" stroke="#4c9636" strokeWidth="3" fill="none" /></g>
    <g transform="translate(470 270)"><path d="M-20 0 q16 -10 36 -2 l6 6 q-20 4 -42 -4z" fill="#86c656" /><path d="M-8 -2 l-10 -16 l-8 18" stroke="#6faf43" strokeWidth="3" fill="none" /><circle cx="18" cy="0" r="1.8" fill="#2a4a14" /></g>
  </g>);
}
function CamoLab({ say, mark, done }: Api) {
  const t = useT();
  const [lens, setLens] = useState<[number, number]>([300, 300]), stay = useRef<{ k: string; since: number } | null>(null);
  const grip = useSvgDrags((_k, dx, dy) => setLens(([x, y]) => [Math.max(30, Math.min(570, x + dx)), Math.max(30, Math.min(310, y + dy))]), () => { stay.current = null; });
  useLoop(true, () => {
    const k = Object.keys(HIDE).find((h) => !done.has(h) && Math.hypot(lens[0] - HIDE[h][0], lens[1] - HIDE[h][1]) < 30);
    if (!k) { stay.current = null; return; }
    if (stay.current?.k !== k) stay.current = { k, since: performance.now() };
    else if (performance.now() - stay.current.since > 500) { stay.current = null; mark(k); say(k); chime(true); }
  });
  return (<Stage h={340}>
    <defs><clipPath id="cm-lens"><circle cx={lens[0]} cy={lens[1]} r="46" /></clipPath></defs>
    <CamoScene t={t} show={false} />
    <g clipPath="url(#cm-lens)"><g transform={`translate(${lens[0]} ${lens[1]}) scale(1.6) translate(${-lens[0]} ${-lens[1]})`}><CamoScene t={t} show /></g>
      {Object.keys(HIDE).map((k) => <circle key={k} cx={lens[0] + (HIDE[k][0] - lens[0]) * 1.6} cy={lens[1] + (HIDE[k][1] - lens[1]) * 1.6} r="34" fill="none" stroke="#ff3d6e" strokeWidth="3" strokeDasharray="6 5" opacity={Math.hypot(lens[0] - HIDE[k][0], lens[1] - HIDE[k][1]) < 40 ? 1 : 0} />)}</g>
    {Object.keys(HIDE).filter((k) => done.has(k)).map((k) => <circle key={k} cx={HIDE[k][0]} cy={HIDE[k][1]} r="30" fill="none" stroke="#22c55e" strokeWidth="4" />)}
    <g {...grip("lens")}><circle cx={lens[0]} cy={lens[1]} r="52" fill="transparent" /><Lens x={lens[0]} y={lens[1]} /></g>
    <Hint x={300} y={24}>👆 حرّكِ العدسةَ المكبّرةَ وابحثْ عن الحيواناتِ المختبئة</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ magnify: rocks and soil */
function RockSample({ x, y, zoom = false }: { x: number; y: number; zoom?: boolean }) {
  return (<g transform={`translate(${x} ${y})`}>
    <path d="M-56 20 q-10 -40 20 -56 q30 -16 60 -4 q34 12 30 40 q-4 26 -40 30 q-50 6 -70 -10z" fill="#8f8a84" />
    <path d="M-40 -20 q20 -14 50 -8 l-14 22z" fill="#a9a39b" /><path d="M10 0 l26 -18 l10 26z" fill="#7a746d" />
    {zoom && Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-50 + (i * 37) % 100} ${-30 + (i * 23) % 50} l6 -5 l7 4 l-3 7z`} fill={["#c9c2b8", "#5e5a55", "#e8dccb", "#b14d3d"][i % 4]} opacity=".85" />)}
  </g>);
}
function SoilSample({ x, y, zoom = false }: { x: number; y: number; zoom?: boolean }) {
  return (<g transform={`translate(${x} ${y})`}>
    <path d="M-64 24 q20 -50 64 -52 q44 2 64 52z" fill="#6e4b2f" />
    {Array.from({ length: zoom ? 70 : 30 }, (_, i) => <circle key={i} cx={-50 + (i * 41) % 100} cy={18 - (i * 17) % 40} r={zoom ? 2 + (i % 3) : 1.4} fill={["#8a6240", "#4e3320", "#a37a52"][i % 3]} />)}
    {zoom && <><path d="M-20 -4 q8 -6 18 -2" stroke="#5f8a3a" strokeWidth="3" fill="none" /><path d="M10 6 q10 -10 22 -4 q-8 8 -22 4z" fill="#7a6b3a" /><path d="M-36 10 q-4 -10 6 -14" stroke="#e8dcc0" strokeWidth="2" fill="none" />
      <path d="M24 -10 q8 4 16 0" stroke="#d77a8a" strokeWidth="5" fill="none" strokeLinecap="round" /></>}
  </g>);
}
function MagnifyLab({ say, mark, done }: Api) {
  const [lens, setLens] = useState<[number, number]>([300, 280]), stay = useRef<{ k: string; since: number } | null>(null);
  const [rub, setRub] = useState<string | null>(null);
  const AT: Record<string, [number, number]> = { rock: [170, 200], soil: [430, 200] };
  const grip = useSvgDrags((_k, dx, dy) => setLens(([x, y]) => [Math.max(30, Math.min(570, x + dx)), Math.max(30, Math.min(310, y + dy))]));
  useLoop(true, () => {
    const k = Object.keys(AT).find((h) => !done.has(h) && Math.hypot(lens[0] - AT[h][0], lens[1] - AT[h][1]) < 40);
    if (!k) { stay.current = null; return; }
    if (stay.current?.k !== k) stay.current = { k, since: performance.now() };
    else if (performance.now() - stay.current.since > 600) { stay.current = null; mark(k); say(k); chime(true); }
  });
  const feel = (k: string) => { if (!done.has("rock") || !done.has("soil")) return; setRub(k); say(`feel-${k}`); if (k === "soil") { mark("feel"); chime(true); } };
  return (<Stage h={340}>
    <rect width="600" height="340" fill="#f3ead8" /><rect y="250" width="600" height="90" fill="#c9965d" /><rect y="250" width="600" height="8" fill="#e0b27a" />
    <g onClick={() => feel("rock")} style={{ cursor: "pointer" }}><RockSample x={170} y={230} /></g><Lbl x={170} y={280}>عيّنةُ صخور</Lbl>
    <g onClick={() => feel("soil")} style={{ cursor: "pointer" }}><SoilSample x={430} y={232} /></g><Lbl x={430} y={280}>عيّنةُ تربة</Lbl>
    {rub && <Plate x={300} y={318}>{rub === "rock" ? "الصخرُ صُلبٌ وخشن" : "التربةُ ناعمةٌ ومتفتّتة"}</Plate>}
    <defs><clipPath id="mg-lens"><circle cx={lens[0]} cy={lens[1]} r="50" /></clipPath></defs>
    <g clipPath="url(#mg-lens)"><rect width="600" height="340" fill="#f3ead8" /><rect y="250" width="600" height="90" fill="#c9965d" />
      <g transform={`translate(${lens[0]} ${lens[1]}) scale(2.2) translate(${-lens[0]} ${-lens[1]})`}><RockSample x={170} y={230} zoom /><SoilSample x={430} y={232} zoom /></g></g>
    <g {...grip("lens")}><circle cx={lens[0]} cy={lens[1]} r="56" fill="transparent" /><Lens x={lens[0]} y={lens[1]} r={50} /></g>
    <Hint x={300} y={26}>{done.has("rock") && done.has("soil") ? "👆 المسِ الصخرَ ثمّ التربة: أيُّهما أنعم؟" : "👆 حرّكِ العدسةَ المكبّرةَ فوقَ كلِّ عيّنة"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ erosion: wind and water move rock crumbs */
const GR = 46;
function ErosionLab({ say, mark, done }: Api) {
  const t = useT();
  const [wind, setWind] = useState(0), [rain, setRain] = useState(0), [tilt, setTilt] = useState(0), [blow, setBlow] = useState(false);
  const said = useRef<Set<string>>(new Set()), amt = useRef({ w: 0, r: 0 });
  const once = (k: string) => { if (said.current.has(k)) return; said.current.add(k); mark(k); say(k); chime(true); };
  const { pos, grip } = useCarry({ straw: [60, 80], can: [540, 80] }, (k) => { if (k === "can") setTilt(0); if (k === "straw") setBlow(false); return false; }, (k, x, y) => {
    if (k === "straw") { const on = x > 70 && x < 170 && y > 150 && y < 250; setBlow(on); if (on) { amt.current.w = Math.min(1, amt.current.w + 0.012); setWind(amt.current.w); if (amt.current.w >= 1) once("wind"); } }
    if (k === "can") { const on = x > 360 && x < 560 && y > 90 && y < 200; setTilt(on ? -38 : 0); if (on) { amt.current.r = Math.min(1, amt.current.r + 0.012); setRain(amt.current.r); if (amt.current.r >= 1) once("water"); } }
  });
  // the sand surface of each tray, as a list of heights
  const sand = (i: number, kind: "wind" | "water") => {
    const x = i / (GR - 1), base = 40 * Math.exp(-Math.pow((x - 0.35) / 0.22, 2)) + 6;
    if (kind === "wind") { const m = wind, moved = 40 * Math.exp(-Math.pow((x - 0.35 - 0.35 * m) / (0.22 + 0.1 * m), 2)) * (1 - 0.25 * m) + 6;
      return moved + Math.sin(x * 40) * 2.2 * m; }
    const r = rain, ch = Math.exp(-Math.pow((x - 0.4) / 0.06, 2));
    return base * (1 - 0.5 * r * ch) + (x > 0.7 ? 14 * r * (x - 0.7) / 0.3 : 0);
  };
  const tray = (x0: number, kind: "wind" | "water") => {
    const W = 220, pts = Array.from({ length: GR }, (_, i) => `${x0 + (i / (GR - 1)) * W},${260 - sand(i, kind)}`).join(" ");
    return (<g>
      <path d={`M${x0 - 10} 200 v70 h${W + 20} v-70`} fill="#e9f2f8" stroke="#9fb3c2" strokeWidth="4" opacity=".7" />
      <polygon points={`${x0},262 ${pts} ${x0 + W},262`} fill="#e6c88c" /><polyline points={pts} stroke="#cfa964" strokeWidth="2" fill="none" />
      {kind === "water" && rain > 0.2 && <path d={`M${x0 + W * 0.4} ${262 - sand(Math.round(GR * 0.4), kind) + 2} q10 20 ${W * 0.55} 18`} stroke="#5fb3e6" strokeWidth={3 + rain * 4} fill="none" opacity=".75" />}
      <path d={`M${x0 - 10} 270 h${W + 20}`} stroke="#9fb3c2" strokeWidth="5" />
    </g>);
  };
  return (<Stage h={340}>
    <rect width="600" height="340" fill="#f6efe2" /><rect y="270" width="600" height="70" fill="#b7895a" /><rect y="270" width="600" height="8" fill="#d3a571" />
    {tray(40, "wind")}{tray(340, "water")}
    <Lbl x={150} y={300} s={14}>الحوضُ الأوّل</Lbl><Lbl x={450} y={300} s={14}>الحوضُ الثاني</Lbl>
    {blow && Array.from({ length: 14 }, (_, i) => { const ph = (t * 1.6 + i / 14) % 1; return <circle key={i} cx={110 + ph * 180} cy={220 - (i % 4) * 8 + Math.sin(ph * 9) * 4} r="2.2" fill="#d1ae73" opacity={1 - ph} />; })}
    {blow && <path d={`M${pos.straw[0] + 20} ${pos.straw[1]} q40 ${Math.sin(t * 8) * 6} 90 0`} stroke="#9fc6dd" strokeWidth="3" fill="none" strokeDasharray="6 6" opacity=".8" />}
    <g {...grip("straw")}><circle cx={pos.straw[0]} cy={pos.straw[1]} r="34" fill="transparent" /><g transform={`translate(${pos.straw[0]} ${pos.straw[1]}) rotate(8)`}>
      <rect x="-50" y="-5" width="70" height="10" rx="5" fill="#fff" stroke="#e05a6a" strokeWidth="2" />{[-40, -26, -12, 2].map((x) => <path key={x} d={`M${x} -5 l6 10`} stroke="#e05a6a" strokeWidth="3" />)}</g>
      <Lbl x={pos.straw[0]} y={pos.straw[1] + 24}>ماصّة</Lbl></g>
    {tilt < 0 && Array.from({ length: 8 }, (_, i) => { const ph = (t * 3 + i / 8) % 1; return <circle key={i} cx={pos.can[0] - 64 + i * 3} cy={pos.can[1] - 8 + ph * 70} r="2.5" fill="#57b6f0" />; })}
    <g {...grip("can")}><circle cx={pos.can[0]} cy={pos.can[1]} r="44" fill="transparent" /><g transform={`translate(${pos.can[0]} ${pos.can[1]}) scale(-1 1)`}><Can x={0} y={0} tilt={-tilt} /></g></g>
    <Hint x={300} y={22}>{!done.has("wind") ? "👆 اسحبِ الماصّةَ إلى رملِ الحوضِ الأوّلِ وانفخْ برفق" : !done.has("water") ? "👆 اسحبِ المرشّةَ واسكبِ الماءَ على رملِ الحوضِ الثاني" : "الرياحُ والماءُ نقلا الرمالَ من مكانٍ إلى آخر"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ distance: far things look small */
const DM = [1, 25, 50];
function DistanceLab({ say, mark, done }: Api) {
  // the track: distance d (0..60 m) → a point and a size in perspective
  const P = (d: number) => { const k = 1 / (1 + d / 9); return { x: 300 + (1 - k) * 0, y: 120 + 200 * k, s: k }; };
  const [d, setD] = useState<Record<string, number>>({ g: 1.2, b: 1.4 });
  const grip = useSvgDrags((k, _dx, dy) => setD((o) => { const p = P(o[k]); const ny = Math.max(124, Math.min(320, p.y + dy)); const kk = (ny - 120) / 200; return { ...o, [k]: Math.max(1, Math.min(60, 9 * (1 / kk - 1))) }; }),
    (k) => { const want = k === "g" ? 25 : 50, ok = k === "g" ? d[k] > 15 && d[k] < 37 : d[k] > 37; if (ok) { setD((o) => ({ ...o, [k]: want })); mark(k); say(k); chime(true); } });
  const ball = (k: string, c: string, dist: number, off: number) => { const p = P(dist); return (
    <g key={k} {...(k !== "y" && !done.has(k) ? grip(k) : {})}><circle cx={p.x + off * p.s * 80} cy={p.y - 22 * p.s * 2} r={Math.max(20, 26 * p.s * 2)} fill="transparent" />
      <ellipse cx={p.x + off * p.s * 80} cy={p.y} rx={24 * p.s * 2} ry={6 * p.s * 2} fill="#000" opacity=".18" />
      <circle cx={p.x + off * p.s * 80} cy={p.y - 24 * p.s * 2} r={24 * p.s * 2} fill={c} /><circle cx={p.x + off * p.s * 80 - 8 * p.s * 2} cy={p.y - 32 * p.s * 2} r={7 * p.s * 2} fill="#fff" opacity=".5" /></g>); };
  return (<Stage h={340}>
    <Sky id="ds-sky" top="#86c7f0" bot="#e9f6ff" />
    <path d="M0 140 h600 v200 h-600z" fill="#9ccf6a" />
    <path d="M300 120 L80 340 L520 340z" fill="#c9b48d" /><path d="M300 120 L180 340 M300 120 L420 340" stroke="#8a7a5a" strokeWidth="2" />
    {DM.map((m) => { const p = P(m); return <g key={m}><path d={`M${300 - 220 * p.s} ${p.y} h${440 * p.s}`} stroke="#fff" strokeWidth={2 + 2 * p.s} opacity=".85" />
      <Lbl x={300 + 260 * p.s + 20} y={p.y} s={12}>{`${m.toLocaleString("ar-EG")} م`}</Lbl></g>; })}
    {ball("b", "#2f6fd6", d.b, 0.9)}{ball("g", "#2fae5a", d.g, 0)}{ball("y", "#f4c20d", 1, -0.9)}
    <Hint x={300} y={26}>{!done.has("g") ? "👆 اسحبِ الكرةَ الخضراءَ إلى خطِّ ٢٥ م" : !done.has("b") ? "👆 اسحبِ الكرةَ الزرقاءَ إلى خطِّ ٥٠ م" : "الكراتُ متساويةٌ في الحجم، لكنّ البعيدةَ تبدو أصغر"}</Hint>
  </Stage>);
}

export const G2T1_LABS: Record<string, (a: Api) => ReactNode> = {
  seeds: (a) => <SeedsLab {...a} />, heredity: (a) => <HeredityLab {...a} />, shelter: (a) => <ShelterLab {...a} />, camo: (a) => <CamoLab {...a} />,
  magnify: (a) => <MagnifyLab {...a} />, erosion: (a) => <ErosionLab {...a} />, distance: (a) => <DistanceLab {...a} />,
};
