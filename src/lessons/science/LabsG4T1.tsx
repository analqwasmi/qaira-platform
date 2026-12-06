"use client";
/* Grade 4 science virtual labs (term 1), all played by hand: the child drags, pollinates, waters, sinks and lights.
 *   ckey     drag the goat, the butterfly, the fish and the earthworm down the yes/no classification key to their names
 *   pollen   fly the bee from an anther to the stigma; the pollen tube grows, the ovary swells into a pod; plant its seed
 *   frog     drag the frog's eggs, tadpole, froglet and frog round the pond's life-cycle wheel, in order
 *   mold     wet a slice of bread in a sealed bag, then drag the calendar through seven days and watch the mould grow
 *   measure  put two dough balls on an electronic scale, then sink a stone and a spoon in a cylinder of 100 mL of water
 *   change   melt an ice cube in a warm pan and freeze the water back; then light a candle and watch it burn away
 * Every line they say comes from the lesson JSON (msgs). */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Stage } from "./kit";
import { Floor } from "./props";
import { Burner } from "./props2";
import { Goat, Fish, Frog } from "./props3";
import { useSvgDrags } from "../Viewer";
import { chime } from "../speak";

type P2 = [number, number];
const useT = () => { const [t, setT] = useState(0); useLoop(true, (dt) => setT((x) => x + dt)); return t; };
const Hint = ({ x = 300, y = 24, children }: { x?: number; y?: number; children: string }) => (
  <text x={x} y={y} fontSize="15" fontWeight="700" fill="#1f2937" textAnchor="middle" style={{ paintOrder: "stroke", stroke: "#ffffffd8", strokeWidth: 4 }}>{children}</text>
);
const Lbl = ({ x, y, children, s = 13, c = "#334155" }: { x: number; y: number; children: ReactNode; s?: number; c?: string }) => (
  <text x={x} y={y} fontSize={s} fontWeight="700" fill={c} textAnchor="middle" dominantBaseline="central" style={{ paintOrder: "stroke", stroke: c === "#fff" ? "#0f172acc" : "#ffffffd0", strokeWidth: 3 }}>{children}</text>
);
const ar = (n: number) => n.toLocaleString("ar-EG");
const near = (a: P2, b: P2, r: number) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r;
/** say a line at most once every 2.4 s (for the "not yet" lines) */
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
/** a draggable point: position state + ref + mover */
function usePts<K extends string>(home: Record<K, P2>) {
  const [pos, setPos] = useState<Record<K, P2>>(home), cur = useRef(pos); cur.current = pos;
  const move = (k: K, dx: number, dy: number) => { cur.current = { ...cur.current, [k]: [cur.current[k][0] + dx, cur.current[k][1] + dy] }; setPos(cur.current); };
  const put = (k: K, p: P2) => { cur.current = { ...cur.current, [k]: p }; setPos(cur.current); };
  return { pos, cur, move, put };
}
const Bench = ({ y = 300, h = 60, id = "g4b" }: { y?: number; h?: number; id?: string }) => (<>
  <defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef3f7" /><stop offset="1" stopColor="#d5dee6" /></linearGradient>
    <linearGradient id={`${id}-t`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a66" /><stop offset="1" stopColor="#8a6238" /></linearGradient></defs>
  <rect width="600" height={y} fill={`url(#${id}-w)`} /><rect x="30" y="40" width="110" height="74" rx="6" fill="#bcd7ea" stroke="#fff" strokeWidth="6" opacity=".7" />
  <rect y={y} width="600" height={h} fill={`url(#${id}-t)`} /><rect y={y} width="600" height="5" fill="#e0b98a" />
</>);

/* ------------------------------------------------------------------ ckey: the yes/no classification key */
const Butterfly = ({ t = 0 }: { t?: number }) => { const f = 0.75 + 0.25 * Math.abs(Math.sin(t * 5));
  return (<g><g transform={`scale(${f} 1)`}>
    <path d="M0 -2 q-26 -30 -34 -8 q-4 16 34 10z" fill="#f08a1c" stroke="#1f1a17" strokeWidth="2.5" /><path d="M0 2 q-24 6 -24 22 q12 6 24 -18z" fill="#e2701a" stroke="#1f1a17" strokeWidth="2.5" />
    <path d="M0 -2 q26 -30 34 -8 q4 16 -34 10z" fill="#f08a1c" stroke="#1f1a17" strokeWidth="2.5" /><path d="M0 2 q24 6 24 22 q-12 6 -24 -18z" fill="#e2701a" stroke="#1f1a17" strokeWidth="2.5" />
    {[[-22, -14], [22, -14], [-16, 14], [16, 14]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="#fff" />)}</g>
    <ellipse cx="0" cy="2" rx="3" ry="15" fill="#1f1a17" /><path d="M-1 -12 q-6 -10 -10 -12 M1 -12 q6 -10 10 -12" stroke="#1f1a17" strokeWidth="1.6" fill="none" /></g>); };
const Worm = ({ t = 0 }: { t?: number }) => (<g><path d={`M-30 6 q10 ${-12 + Math.sin(t * 3) * 4} 20 0 t20 0 t20 ${-4}`} stroke="#c9786b" strokeWidth="10" fill="none" strokeLinecap="round" />
  <path d={`M-30 6 q10 ${-12 + Math.sin(t * 3) * 4} 20 0 t20 0 t20 ${-4}`} stroke="#e8a397" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="2 5" />
  <circle cx="30" cy="2" r="2" fill="#3b2a1a" /></g>);
const CK_Q = [{ x: 300, y: 70, t: "هل للحيوانِ أرجل؟" }, { x: 440, y: 150, t: "هل له أجنحة؟" }, { x: 160, y: 150, t: "هل يعيشُ في التربة؟" }];
const CK_LEAF: Record<string, P2> = { fly: [525, 250], goat: [370, 250], worm: [235, 250], fish: [80, 250] };
const CK_NAME: Record<string, string> = { fly: "فراشة", goat: "ماعز", worm: "دودة الأرض", fish: "سمكة" };
const CK_HOME: Record<string, P2> = { goat: [90, 345], fly: [230, 345], fish: [370, 345], worm: [510, 345] };
const CK_EDGES: { a: P2; b: P2; yes: boolean; who: string[] }[] = [
  { a: [300, 70], b: [440, 150], yes: true, who: ["fly", "goat"] }, { a: [300, 70], b: [160, 150], yes: false, who: ["worm", "fish"] },
  { a: [440, 150], b: CK_LEAF.fly, yes: true, who: ["fly"] }, { a: [440, 150], b: CK_LEAF.goat, yes: false, who: ["goat"] },
  { a: [160, 150], b: CK_LEAF.worm, yes: true, who: ["worm"] }, { a: [160, 150], b: CK_LEAF.fish, yes: false, who: ["fish"] }];
function Critter({ k, t }: { k: string; t: number }) {
  if (k === "goat") return <Goat x={-14} y={22} s={0.4} id="ck-goat" t={t} />;
  if (k === "fish") return <Fish x={0} y={0} s={0.75} id="ck-fish" t={t} c="#f59e0b" />;
  if (k === "fly") return <Butterfly t={t} />;
  return <Worm t={t} />;
}
function CkeyLab({ say, mark }: Api) {
  const t = useT(), warn = useWarn(say);
  const { pos, cur, move, put } = usePts(CK_HOME);
  const [placed, setPlaced] = useState<string[]>([]);
  const grip = useSvgDrags((k, dx, dy) => { if (!placed.includes(k)) move(k, dx, dy); }, (k) => {
    if (placed.includes(k)) return;
    const p = cur.current[k], leaf = Object.keys(CK_LEAF).find((l) => near(p, CK_LEAF[l], 50));
    if (leaf === k) { put(k, CK_LEAF[k]); setPlaced((x) => [...x, k]); mark(k); say(k); chime(true); return; }
    if (leaf) warn("no");
    put(k, CK_HOME[k]);
  });
  const all = placed.length === 4;
  return (<Stage h={400}>
    <defs><linearGradient id="ck-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3fbef" /><stop offset="1" stopColor="#dcefd3" /></linearGradient></defs>
    <rect width="600" height="400" fill="url(#ck-bg)" /><rect y="300" width="600" height="100" fill="#cfe4c4" />
    {CK_EDGES.map((e, i) => { const lit = e.who.some((w) => placed.includes(w)), mx = (e.a[0] + e.b[0]) / 2, my = (e.a[1] + e.b[1]) / 2;
      return <g key={i}><line x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} stroke={lit ? (e.yes ? "#16a34a" : "#dc2626") : "#94a3b8"} strokeWidth={lit ? 6 : 4}
        strokeDasharray={lit ? "12 6" : undefined} strokeDashoffset={-t * 24} strokeLinecap="round" />
        <circle cx={mx} cy={my} r="15" fill={e.yes ? "#dcfce7" : "#fee2e2"} stroke={e.yes ? "#16a34a" : "#dc2626"} strokeWidth="2" /><Lbl x={mx} y={my} s={11} c={e.yes ? "#166534" : "#991b1b"}>{e.yes ? "نعم" : "لا"}</Lbl></g>; })}
    {CK_Q.map((q, i) => <g key={i}><rect x={q.x - 86} y={q.y - 18} width="172" height="36" rx="18" fill="#2f855a" stroke="#fff" strokeWidth="3" /><Lbl x={q.x} y={q.y} c="#fff" s={13}>{q.t}</Lbl></g>)}
    {Object.keys(CK_LEAF).map((l) => <g key={l}><circle cx={CK_LEAF[l][0]} cy={CK_LEAF[l][1]} r="40" fill="#fff" fillOpacity=".6" stroke="#64748b" strokeWidth="2" strokeDasharray={placed.includes(l) ? undefined : "6 5"} />
      <Lbl x={CK_LEAF[l][0]} y={CK_LEAF[l][1] + 52} c="#1e3a2a">{CK_NAME[l]}</Lbl></g>)}
    {Object.keys(CK_HOME).map((k) => <g key={k} {...grip(k)}><circle cx={pos[k][0]} cy={pos[k][1]} r="36" fill="#fff" stroke={placed.includes(k) ? "#16a34a" : "#cbd5e1"} strokeWidth="3" />
      <g transform={`translate(${pos[k][0]} ${pos[k][1]})`}><Critter k={k} t={t} /></g></g>)}
    <Hint>{all ? "مفتاحُ التصنيف: أسئلةٌ إجابتُها نعم أو لا" : "👆 اسحبْ كلَّ حيوانٍ على طريقِ الإجاباتِ إلى اسمِه"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ pollen: from flower to fruit to seedling */
const ANTHERS: P2[] = [[150, 168], [290, 168]], STIGMA: P2 = [220, 128], POT: P2 = [500, 300];
function PollenLab({ say, mark, done }: Api) {
  const t = useT(), warn = useWarn(say);
  const { pos, cur, move, put } = usePts({ bee: [470, 110] as P2, seed: [330, 286] as P2 });
  const [carry, setCarry] = useState(false), car = useRef(false);
  const [tube, setTube] = useState(0), [grow, setGrow] = useState(0), [sprout, setSprout] = useState(0);
  const poll = done.has("pollen"), fruit = done.has("fruit"), planted = sprout > 0;
  useLoop(poll && tube < 1, (dt) => setTube((v) => Math.min(1, v + dt / 2.2)));
  useLoop(poll && tube >= 1 && grow < 1, (dt) => setGrow((v) => { const n = Math.min(1, v + dt / 2.4); if (n === 1 && !done.has("fruit")) { mark("fruit"); say("fruit"); chime(true); } return n; }));
  useLoop(planted && sprout < 1, (dt) => setSprout((v) => { const n = Math.min(1, v + dt / 3); if (n === 1 && !done.has("sprout")) { mark("sprout"); say("sprout"); chime(true); } return n; }));
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "bee" && !poll) { move("bee", dx, dy); if (!car.current && ANTHERS.some((a) => near(cur.current.bee, a, 34))) { car.current = true; setCarry(true); chime(true); } }
    if (k === "seed" && fruit && !planted) move("seed", dx, dy);
  }, (k) => {
    if (k === "bee" && !poll) { if (near(cur.current.bee, STIGMA, 40)) { if (!car.current) { warn("first"); return; } put("bee", [420, 120]); mark("pollen"); say("pollen"); chime(true); } }
    if (k === "seed" && fruit && !planted) { if (near(cur.current.seed, [POT[0], POT[1] - 40], 60)) { put("seed", [POT[0], POT[1] - 34]); setSprout(0.01); } else put("seed", [330, 286]); }
  });
  const pf = 1 - grow;        // petals fade as the pod grows
  const wing = Math.sin(t * 40) * 6;
  return (<Stage h={360}>
    <defs><linearGradient id="pl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3fb" /><stop offset="1" stopColor="#f1f9ff" /></linearGradient>
      <radialGradient id="pl-pet" cx=".5" cy=".9" r=".9"><stop offset="0" stopColor="#7a0f2a" /><stop offset=".5" stopColor="#e23a5b" /><stop offset="1" stopColor="#ff9db0" /></radialGradient>
      <radialGradient id="pl-ov" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#bfe8a0" /><stop offset="1" stopColor="#4c9a32" /></radialGradient></defs>
    <rect width="600" height="360" fill="url(#pl-sky)" /><rect y="300" width="600" height="60" fill="#8a6238" /><rect y="300" width="600" height="5" fill="#b08355" />
    {/* the cut-open flower */}
    <path d="M220 300 V250" stroke="#3f8f2e" strokeWidth="10" />
    <g opacity={pf}>
      <path d="M220 250 C120 250 70 170 92 104 C130 150 180 200 214 232z" fill="url(#pl-pet)" /><path d="M220 250 C320 250 370 170 348 104 C310 150 260 200 226 232z" fill="url(#pl-pet)" />
      {ANTHERS.map(([x, y], i) => <g key={i}><path d={`M${i ? 238 : 202} 248 Q${i ? 270 : 170} 220 ${x} ${y + 10}`} stroke="#e7d9a6" strokeWidth="3.5" fill="none" />
        <ellipse cx={x} cy={y} rx="12" ry="8" fill="#e6a417" stroke="#a86f08" strokeWidth="1.5" />{!carry && [0, 1, 2, 3].map((j) => <circle key={j} cx={x - 6 + j * 4} cy={y - 6 - (j % 2) * 3} r="2" fill="#ffd23f" />)}</g>)}
    </g>
    <path d={`M220 ${232 - grow * 6} v${-100 + grow * 10}`} stroke="#9fcf6d" strokeWidth="5" opacity={pf} />
    <ellipse cx={STIGMA[0]} cy={STIGMA[1]} rx="12" ry="6" fill="#b5d96a" stroke="#6b9b2e" strokeWidth="1.5" opacity={pf} />
    {/* the ovary swelling into a pod */}
    <ellipse cx="220" cy={242 - grow * 10} rx={18 + grow * 40} ry={14 + grow * 6} fill="url(#pl-ov)" stroke="#3a7a26" strokeWidth="2" />
    {[-1, 0, 1].map((i) => <ellipse key={i} cx={220 + i * (10 + grow * 22)} cy={242 - grow * 10} rx={4 + grow * 5} ry={3.5 + grow * 3} fill="#f4ecc9" stroke="#c2a86a" />)}
    {poll && tube < 1.01 && <path d={`M220 ${STIGMA[1] + 4} V${STIGMA[1] + 4 + tube * 108}`} stroke="#f59e0b" strokeWidth="3" strokeDasharray="3 3" opacity={pf} />}
    {poll && pf > 0 && <circle cx="220" cy={STIGMA[1] - 4} r="3" fill="#ffd23f" />}
    <Lbl x={220} y={330} c="#fff">{fruit ? "ثمرةٌ فيها بذور" : "تركيبُ الزهرة"}</Lbl>
    {pf > 0.5 && <><Lbl x={86} y={176}>المئبر</Lbl><Lbl x={300} y={112}>الميسم</Lbl><Lbl x={278} y={262}>المبيض</Lbl></>}
    {/* the pot */}
    <path d={`M${POT[0] - 46} ${POT[1] - 50} h92 l-12 52 h-68z`} fill="#c0622f" /><rect x={POT[0] - 52} y={POT[1] - 58} width="104" height="12" rx="3" fill="#d9733a" />
    <ellipse cx={POT[0]} cy={POT[1] - 50} rx="44" ry="6" fill="#4a3220" />
    {planted && <g><path d={`M${POT[0]} ${POT[1] - 50} v${-sprout * 70}`} stroke="#3f8f2e" strokeWidth="4" />
      <path d={`M${POT[0]} ${POT[1] - 50 - sprout * 60} q${-24 * sprout} ${-10 * sprout} ${-30 * sprout} ${4 * sprout} q${16 * sprout} ${8 * sprout} ${30 * sprout} ${-4 * sprout}z`} fill="#58b33a" />
      <path d={`M${POT[0]} ${POT[1] - 50 - sprout * 70} q${24 * sprout} ${-10 * sprout} ${30 * sprout} ${4 * sprout} q${-16 * sprout} ${8 * sprout} ${-30 * sprout} ${-4 * sprout}z`} fill="#6cc244" /></g>}
    {fruit && !planted && <g {...grip("seed")}><circle cx={pos.seed[0]} cy={pos.seed[1]} r="24" fill="#fff" fillOpacity=".01" /><ellipse cx={pos.seed[0]} cy={pos.seed[1]} rx="12" ry="9" fill="#e6d6a8" stroke="#a98a4a" strokeWidth="2" /></g>}
    {!planted && fruit && <Lbl x={330} y={316} c="#fff">بذرة</Lbl>}
    {/* the bee */}
    <g {...grip("bee")} transform={`translate(${pos.bee[0]} ${pos.bee[1] + Math.sin(t * 6) * 3})`}>
      <circle r="30" fill="#fff" fillOpacity=".01" /><ellipse cx="-4" cy={-12} rx="12" ry={7 + wing / 3} fill="#dbeafe" opacity=".8" /><ellipse cx="6" cy={-12} rx="10" ry={6 - wing / 3} fill="#dbeafe" opacity=".8" />
      <ellipse cx="0" cy="0" rx="18" ry="12" fill="#f5c518" /><path d="M-8 -11 v22 M2 -12 v24 M11 -9 v18" stroke="#1f1a17" strokeWidth="4" /><circle cx="18" cy="-2" r="7" fill="#1f1a17" />
      <path d="M-18 0 l-7 2 l7 2z" fill="#1f1a17" />{carry && !poll && [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={-10 + j * 5} cy={10 + (j % 2) * 3} r="2.4" fill="#ffd23f" stroke="#c99a0a" strokeWidth=".6" />)}</g>
    <Hint>{!poll ? (carry ? "👆 الآنَ طِرْ بالنحلةِ إلى الميسم" : "👆 اسحبِ النحلةَ إلى المئبرِ لتحملَ حبوبَ اللقاح") : !fruit ? "أنبوبُ اللقاحِ ينمو نحوَ البويضات…" : !planted ? "👆 ازرعِ البذرةَ في الأصيص" : "مرحلةُ الإنبات: بادرةٌ جديدة!"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ frog: the frog's life-cycle wheel round a pond */
const FR_C: P2 = [300, 200], FR_SLOT: P2[] = [[300, 86], [418, 200], [300, 314], [182, 200]];
const FR_KEYS = ["eggs", "tadpole", "froglet", "frog"] as const;
const FR_HOME: Record<string, P2> = { frog: [64, 96], froglet: [536, 96], eggs: [64, 306], tadpole: [536, 306] };
function FrogStage({ k, t }: { k: string; t: number }) {
  const sw = Math.sin(t * 9) * 8;
  if (k === "eggs") return (<g>{[[-14, -8], [0, -12], [14, -6], [-8, 6], [8, 8], [-18, 8], [18, 10], [0, 2]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="8" fill="#e8f3f7" fillOpacity=".75" stroke="#a7c7d3" /><circle cx={x} cy={y} r="3" fill="#1f2a2e" /></g>)}</g>);
  if (k === "tadpole") return (<g><path d={`M8 0 q-20 ${sw} -36 ${sw * 0.4}`} stroke="#2a2e25" strokeWidth="5" fill="none" strokeLinecap="round" /><ellipse cx="10" cy="0" rx="14" ry="11" fill="#2f3a2a" /><circle cx="17" cy="-4" r="2.5" fill="#e5e7eb" /></g>);
  if (k === "froglet") return (<g><path d={`M2 0 q-16 ${sw * 0.6} -28 ${sw * 0.2}`} stroke="#3d5a2a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M-4 8 l-10 10 l-8 0 M-2 -8 l-10 -10 l-8 0" stroke="#4c7a2e" strokeWidth="4" fill="none" strokeLinecap="round" /><ellipse cx="8" cy="0" rx="16" ry="12" fill="#5c8a34" />
    <path d="M14 8 l4 10 M14 -8 l4 -10" stroke="#4c7a2e" strokeWidth="3.5" strokeLinecap="round" /><circle cx="18" cy="-5" r="3" fill="#111" /></g>);
  return <Frog x={-8} y={26} s={0.85} id="fr-frog" />;
}
function FrogLab({ say, mark }: Api) {
  const t = useT(), warn = useWarn(say);
  const { pos, cur, move, put } = usePts(FR_HOME);
  const [placed, setPlaced] = useState(0), pl = useRef(0);
  const grip = useSvgDrags((k, dx, dy) => { if (FR_KEYS.indexOf(k as never) >= pl.current) move(k, dx, dy); }, (k) => {
    const i = FR_KEYS.indexOf(k as never); if (i < pl.current) return;
    const s = FR_SLOT.findIndex((p) => near(cur.current[k], p, 56));
    if (s === i && i === pl.current) { pl.current = i + 1; setPlaced(i + 1); put(k, FR_SLOT[i]); mark(k); say(k); chime(true); return; }
    if (s >= 0) warn("no");
    put(k, FR_HOME[k]);
  });
  const full = placed === 4;
  return (<Stage h={370}>
    <defs><radialGradient id="fr-pond" cx=".5" cy=".45" r=".6"><stop offset="0" stopColor="#7cc3c9" /><stop offset="1" stopColor="#2f7f8a" /></radialGradient>
      <linearGradient id="fr-bank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5d27a" /><stop offset="1" stopColor="#5e9a3c" /></linearGradient></defs>
    <rect width="600" height="370" fill="url(#fr-bank)" />
    <ellipse cx={FR_C[0]} cy={FR_C[1]} rx="200" ry="150" fill="url(#fr-pond)" stroke="#6b8a3a" strokeWidth="8" />
    {[[150, 120], [460, 290], [430, 110]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="26" ry="14" fill="#3f9a3a" /><path d={`M${x} ${y} l20 -8`} stroke="#2f7a2a" strokeWidth="2" /></g>)}
    {[0, 1, 2, 3].map((i) => { const a0 = -90 + i * 90 + 26, a1 = a0 + 38, r = 116, R = (a: number) => [FR_C[0] + Math.cos(a * Math.PI / 180) * r, FR_C[1] + Math.sin(a * Math.PI / 180) * r];
      const [x0, y0] = R(a0), [x1, y1] = R(a1), lit = full || i < placed - 1;
      return <g key={i}><path d={`M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`} stroke={lit ? "#fde047" : "#cbd5e1"} strokeWidth="6" fill="none" strokeDasharray={full ? "14 8" : undefined} strokeDashoffset={full ? -t * 30 : 0} strokeLinecap="round" />
        <circle cx={x1} cy={y1} r="6" fill={lit ? "#fde047" : "#cbd5e1"} /></g>; })}
    <circle cx={FR_C[0]} cy={FR_C[1]} r="46" fill="#fff" opacity=".85" /><Lbl x={FR_C[0]} y={FR_C[1] - 9} s={14} c="#134e4a">دورةُ حياةِ</Lbl><Lbl x={FR_C[0]} y={FR_C[1] + 11} s={14} c="#134e4a">الضفدع</Lbl>
    {FR_SLOT.map(([x, y], i) => i >= placed && <g key={i}><circle cx={x} cy={y} r="42" fill="#fff" fillOpacity=".35" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="7 6" /><Lbl x={x} y={y} s={20} c="#475569">{ar(i + 1)}</Lbl></g>)}
    {FR_KEYS.map((k, i) => <g key={k} {...(i >= placed ? grip(k) : {})}><circle cx={pos[k][0]} cy={pos[k][1]} r="42" fill="#effaf7" stroke={i < placed ? "#16a34a" : "#cbd5e1"} strokeWidth="3" />
      <g transform={`translate(${pos[k][0]} ${pos[k][1]})`}><FrogStage k={k} t={t} /></g></g>)}
    <Hint>{full ? "الضفدعُ يضعُ بيوضاً جديدة: دورةٌ كاملة" : `👆 اسحبِ المرحلةَ ${ar(placed + 1)} إلى مكانِها حولَ البركة`}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ mold: decomposers at work on wet bread */
const SPOTS: [number, number, number, number][] = [[250, 170, 1.2, 1], [330, 200, 2, 1.1], [290, 236, 2.6, 0.9], [360, 158, 3.4, 1], [230, 222, 4, 0.8], [318, 160, 4.6, 0.9], [370, 236, 5.2, 0.8], [270, 196, 5.8, 1.2], [340, 230, 6.3, 0.7]];
function MoldLab({ say, mark, done }: Api) {
  const warn = useWarn(say);
  const { pos, cur, move, put } = usePts({ drop: [90, 140] as P2, knob: [130, 330] as P2 });
  const wet = done.has("wet"), day = Math.round(((pos.knob[0] - 130) / 340) * 7 * 10) / 10;
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "drop" && !wet) move("drop", dx, dy);
    if (k === "knob") { if (!wet) { warn("first"); return; } const x = Math.max(130, Math.min(470, cur.current.knob[0] + dx)); put("knob", [x, 330]);
      const d = ((x - 130) / 340) * 7; if (d >= 3 && !done.has("day3")) { mark("day3"); say("day3"); chime(true); } if (d >= 6.95 && !done.has("day7")) { mark("day7"); say("day7"); chime(true); } }
  }, (k) => {
    if (k === "drop" && !wet) { if (near(cur.current.drop, [300, 200], 90)) { mark("wet"); say("wet"); chime(true); } put("drop", [90, 140]); }
  });
  const days = Math.floor(day);
  return (<Stage h={370}>
    <Bench y={290} h={80} id="md" />
    {/* the bag and the slice */}
    <Floor x={300} y={286} rx={170} o={0.2} />
    <path d="M190 118 h220 q8 0 8 8 v148 q0 8 -8 8 h-220 q-8 0 -8 -8 v-148 q0 -8 8 -8z" fill="#e6f1f8" fillOpacity=".35" stroke="#9cb8c9" strokeWidth="2" />
    <path d="M196 132 h208" stroke="#5f8fb0" strokeWidth="4" /><path d="M196 138 h208" stroke="#aac7da" strokeWidth="1.5" />
    <path d="M222 150 q-6 -26 26 -24 h104 q32 -2 26 24 v104 q0 12 -12 12 h-132 q-12 0 -12 -12z" fill={wet ? "#c88a4a" : "#d9a35e"} />
    <path d="M232 156 q-2 -18 20 -18 h96 q22 0 20 18 v92 q0 8 -8 8 h-120 q-8 0 -8 -8z" fill={wet ? "#e9cfa0" : "#f3e0b8"} />
    {wet && [[260, 180], [330, 220], [300, 160], [350, 250]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill="#fff" opacity=".5" />)}
    {SPOTS.map(([x, y, d0, s], i) => { const g = Math.max(0, Math.min(1, (day - d0) / 2.2)); if (!g) return null;
      return <g key={i}><circle cx={x} cy={y} r={14 * s * g} fill="#3f6f5a" opacity=".55" /><circle cx={x} cy={y} r={9 * s * g} fill="#5d8f74" opacity=".8" />
        {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={x + Math.cos(j * 1.3 + i) * 8 * s * g} cy={y + Math.sin(j * 1.3 + i) * 8 * s * g} r={2.4 * g} fill="#d5e8d4" />)}</g>; })}
    <path d="M190 118 h220 q8 0 8 8 v148 q0 8 -8 8 h-220 q-8 0 -8 -8 v-148 q0 -8 8 -8z" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeDasharray="60 260" />
    {/* the dropper */}
    {!wet && <g {...grip("drop")} transform={`translate(${pos.drop[0]} ${pos.drop[1]})`}><circle r="34" fill="#fff" fillOpacity=".01" />
      <rect x="-8" y="-40" width="16" height="22" rx="7" fill="#e14b4b" /><path d="M-6 -18 h12 l-3 40 h-6z" fill="#dff1fb" stroke="#8fb3c7" strokeWidth="2" /><rect x="-4" y="-4" width="8" height="22" fill="#7ec8ec" opacity=".7" /><circle cx="0" cy="30" r="4" fill="#7ec8ec" /></g>}
    {/* the calendar slider */}
    <rect x="130" y="324" width="340" height="12" rx="6" fill="#5a3d22" />
    {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={130 + i * 340 / 7 - 1.5} y="318" width="3" height="24" fill="#f3e0b8" /><Lbl x={130 + i * 340 / 7} y={354} c="#fff" s={11}>{ar(i)}</Lbl></g>)}
    <g {...grip("knob")}><circle cx={pos.knob[0]} cy={330} r="18" fill={wet ? "#f59e0b" : "#94a3b8"} stroke="#fff" strokeWidth="3" /><text x={pos.knob[0]} y={335} fontSize="14" textAnchor="middle">📅</text></g>
    <g transform="translate(520 120)"><rect x="-50" y="-30" width="100" height="64" rx="10" fill="#fff" stroke="#cbd5e1" strokeWidth="2" /><rect x="-50" y="-30" width="100" height="20" rx="10" fill="#dc2626" />
      <Lbl x={0} y={-20} c="#fff" s={12}>اليوم</Lbl><text x="0" y="24" fontSize="26" fontWeight="800" textAnchor="middle" fill="#1f2937">{ar(days)}</text></g>
    <Hint>{!wet ? "👆 اسحبِ القطّارةَ إلى الخبزِ لتبلّلَه" : !done.has("day7") ? "👆 اسحبِ التقويمَ لتمرَّ الأيّام" : "فطرُ عفنِ الخبزِ حلَّلَ الخبز"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ measure: mass on a scale, volume by displacement */
const PAN: P2 = [140, 232], CYL = { x: 440, y: 296, w: 74, h: 230 };
const MASS: Record<string, number> = { big: 120, small: 40 }, VOL: Record<string, number> = { stone: 30, spoon: 15 };
const mlY = (ml: number) => CYL.y - 12 - (ml / 200) * (CYL.h - 30);
function MeasureLab({ say, mark, done }: Api) {
  const HOME: Record<string, P2> = { big: [70, 320], small: [230, 320], stone: [300, 150], spoon: [300, 238] };
  const { pos, cur, move, put } = usePts(HOME);
  const [onPan, setOnPan] = useState<string | null>(null), [inCyl, setInCyl] = useState<string | null>(null);
  const grip = useSvgDrags((k, dx, dy) => move(k, dx, dy), (k) => {
    const p = cur.current[k];
    if (k in MASS) { if (near(p, [PAN[0], PAN[1] - 14], 60)) { if (onPan && onPan !== k) put(onPan, HOME[onPan]); setOnPan(k); put(k, [PAN[0], PAN[1] - (k === "big" ? 26 : 16)]);
        if (!done.has(k)) { mark(k); say(k); chime(true); } } else { if (onPan === k) setOnPan(null); put(k, HOME[k]); } return; }
    if (Math.abs(p[0] - CYL.x) < CYL.w / 2 + 10 && p[1] > CYL.y - CYL.h - 20) { if (inCyl && inCyl !== k) put(inCyl, HOME[inCyl]); setInCyl(k); put(k, [CYL.x, CYL.y - (k === "stone" ? 34 : 46)]);
      if (!done.has(k)) { mark(k); say(k); chime(true); } } else { if (inCyl === k) setInCyl(null); put(k, HOME[k]); }
  });
  const ml = 100 + (inCyl ? VOL[inCyl] : 0), [lvl, setLvl] = useState(100), lv = useRef(100);
  useLoop(Math.abs(lv.current - ml) > 0.2, (dt) => { lv.current += (ml - lv.current) * Math.min(1, dt * 4); setLvl(lv.current); });
  const reading = onPan ? MASS[onPan] : 0, wy = mlY(lvl);
  const ball = (k: string) => { const r = k === "big" ? 26 : 16, [x, y] = pos[k], c = k === "big" ? "#3fae5a" : "#e0524f";
    return <g key={k} {...grip(k)}><circle cx={x} cy={y} r={r} fill={c} /><ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.35} ry={r * 0.22} fill="#fff" opacity=".45" /><circle cx={x} cy={y} r={r} fill="none" stroke="#0002" strokeWidth="2" /></g>; };
  return (<Stage h={370}>
    <Bench y={300} h={70} id="ms" />
    {/* electronic scale */}
    <Floor x={PAN[0]} y={300} rx={86} o={0.25} /><path d={`M${PAN[0] - 80} 300 l10 -48 h140 l10 48z`} fill="#dfe5ea" stroke="#9aa6b2" strokeWidth="2" />
    <rect x={PAN[0] - 40} y="266" width="80" height="26" rx="4" fill="#1f2d24" /><text x={PAN[0]} y="285" fontSize="18" fontWeight="800" fill="#7dff9a" textAnchor="middle" fontFamily="monospace">{`${reading.toFixed(1)} g`}</text>
    <rect x={PAN[0] - 66} y={PAN[1]} width="132" height="8" rx="4" fill="#c7d0d8" stroke="#8d99a5" /><rect x={PAN[0] - 6} y={PAN[1] + 8} width="12" height="14" fill="#8d99a5" />
    <Lbl x={PAN[0]} y={350} c="#fff">ميزانٌ إلكترونيّ</Lbl>
    {/* graduated cylinder */}
    <Floor x={CYL.x} y={CYL.y} rx={56} o={0.22} /><ellipse cx={CYL.x} cy={CYL.y} rx="50" ry="8" fill="#9fb9c9" />
    <defs><clipPath id="ms-cyl"><rect x={CYL.x - CYL.w / 2} y={CYL.y - CYL.h} width={CYL.w} height={CYL.h - 6} /></clipPath></defs>
    <rect x={CYL.x - CYL.w / 2} y={CYL.y - CYL.h} width={CYL.w} height={CYL.h - 6} fill="#eaf6fd" fillOpacity=".5" />
    <g clipPath="url(#ms-cyl)"><rect x={CYL.x - CYL.w / 2} y={wy} width={CYL.w} height={CYL.y - wy} fill="#5fb3e6" opacity=".55" />
      <path d={`M${CYL.x - CYL.w / 2} ${wy} q${CYL.w / 2} ${6} ${CYL.w} 0`} fill="#a8dcf5" stroke="#3b8fc0" strokeWidth="2" /></g>
    {[0, 25, 50, 75, 100, 125, 150, 175, 200].map((m) => <g key={m}><line x1={CYL.x - CYL.w / 2} x2={CYL.x - CYL.w / 2 + (m % 50 ? 10 : 18)} y1={mlY(m)} y2={mlY(m)} stroke="#334155" strokeWidth="1.6" />
      {m % 50 === 0 && <text x={CYL.x - CYL.w / 2 + 22} y={mlY(m) + 4} fontSize="11" fill="#334155">{m}</text>}</g>)}
    <text x={CYL.x + 14} y={CYL.y - CYL.h + 22} fontSize="11" fill="#334155">mL</text>
    <path d={`M${CYL.x - CYL.w / 2} ${CYL.y - CYL.h} v${CYL.h - 6} M${CYL.x + CYL.w / 2} ${CYL.y - CYL.h} v${CYL.h - 6}`} stroke="#8fb3c7" strokeWidth="3" />
    <rect x={CYL.x + CYL.w / 2 - 12} y={CYL.y - CYL.h + 10} width="5" height={CYL.h * 0.7} rx="2.5" fill="#fff" opacity=".7" />
    <g transform={`translate(${CYL.x + 78} ${wy})`}><path d="M-22 0 l10 -8 v16z" fill="#0b1226" /><rect x="-12" y="-16" width="64" height="32" rx="8" fill="#0b1226" fillOpacity=".85" />
      <text x="20" y="5" fontSize="14" fontWeight="800" fill="#86efac" textAnchor="middle">{`${Math.round(lvl)} mL`}</text></g>
    <Lbl x={CYL.x} y={350} c="#fff">مخبارٌ مدرَّج</Lbl>
    {/* the stone and the spoon hang on strings */}
    {(["stone", "spoon"] as const).map((k) => { const [x, y] = pos[k]; return <g key={k} {...grip(k)}><line x1={x} y1={y - 60} x2={x} y2={y - 14} stroke="#6b5a45" strokeWidth="2" /><circle cx={x} cy={y - 62} r="5" fill="#f1c7a3" stroke="#c9946a" />
      {k === "stone" ? <path d={`M${x - 18} ${y + 2} q-2 -16 14 -18 q16 -2 20 12 q4 16 -12 18 q-18 2 -22 -12z`} fill="#8b8680" stroke="#5b5752" strokeWidth="2" />
        : <g><ellipse cx={x} cy={y - 4} rx="9" ry="13" fill="#c7ccd2" stroke="#6b7280" strokeWidth="2" /><rect x={x - 2.5} y={y - 18} width="5" height="6" fill="#9aa1a9" /></g>}
      <rect x={x - 26} y={y - 70} width="52" height="96" fill="transparent" /></g>; })}
    <Lbl x={300} y={272} s={11}>{inCyl ? "" : "اغمرْ في الماء"}</Lbl>
    {[ball("big"), ball("small")]}
    <Hint>{!(done.has("big") && done.has("small")) ? "👆 ضعْ كلَّ كرةٍ من المعجونِ على الميزان" : !(done.has("stone") && done.has("spoon")) ? "👆 اغمرِ الحجرَ ثمّ الملعقةَ في ماءِ المخبار" : "الكتلةُ بالميزان، والحجمُ بالمخبارِ المدرَّج"}</Hint>
  </Stage>);
}

/* ------------------------------------------------------------------ change: melting ice (physical) and a burning candle (chemical) */
const IceCube = ({ s }: { s: number }) => (<g><rect x={-20 * s} y={14 - 34 * s} width={40 * s} height={34 * s} rx="6" fill="#d9f1fb" stroke="#8cc6e0" strokeWidth="2" opacity=".95" />
  <path d={`M${-12 * s} ${14 - 26 * s} l${10 * s} 0`} stroke="#fff" strokeWidth="3" strokeLinecap="round" /><circle cx="0" cy="0" r="30" fill="#fff" fillOpacity=".01" /></g>);
const PAN2: P2 = [110, 262], FREEZER = { x: 220, y: 120 }, CANDLE: P2 = [470, 300];
function ChangeLab({ say, mark, done }: Api) {
  const t = useT(), warn = useWarn(say);
  const { pos, cur, move, put } = usePts({ ice: [150, 330] as P2, match: [560, 180] as P2 });
  const [melt, setMelt] = useState(0), [frz, setFrz] = useState(0), [burn, setBurn] = useState(0), [lit, setLit] = useState(false);
  const inPan = melt > 0, inFreezer = frz > 0;
  useLoop(inPan && melt < 1 && !inFreezer, (dt) => setMelt((v) => { const n = Math.min(1, v + dt / 3); if (n === 1 && !done.has("melt")) { mark("melt"); say("melt"); chime(true); } return n; }));
  useLoop(inFreezer && frz < 1, (dt) => setFrz((v) => { const n = Math.min(1, v + dt / 2.5); if (n === 1 && !done.has("freeze")) { mark("freeze"); say("freeze"); chime(true); } return n; }));
  useLoop(lit && burn < 1, (dt) => setBurn((v) => { const n = Math.min(1, v + dt / 8); if (n === 1 && !done.has("burn")) { mark("burn"); say("burn"); chime(true); } return n; }));
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "ice" && (!inPan || (melt >= 1 && !inFreezer))) move("ice", dx, dy);
    if (k === "match" && !lit) move("match", dx, dy);
  }, (k) => {
    const p = cur.current[k as "ice" | "match"];
    if (k === "ice" && !inPan) { if (near(p, PAN2, 70)) { put("ice", [PAN2[0], PAN2[1] - 14]); setMelt(0.01); } else put("ice", [150, 330]); return; }
    if (k === "ice" && melt >= 1 && !inFreezer) { if (near(p, [FREEZER.x, FREEZER.y + 40], 70)) { put("ice", [FREEZER.x, FREEZER.y + 76]); setFrz(0.01); } else put("ice", [PAN2[0], PAN2[1] - 14]); return; }
    if (k === "match" && !lit) { if (near(p, [CANDLE[0], CANDLE[1] - 130 - 20], 46)) { if (!done.has("freeze")) { warn("first"); put("match", [560, 180]); return; } setLit(true); put("match", [560, 180]); say("light"); chime(true); } else put("match", [560, 180]); }
  });
  const ch = 130 * (1 - burn * 0.45), f = 1 + 0.08 * Math.sin(t * 17), sway = Math.sin(t * 3) * 2;
  const ice = pos.ice;
  return (<Stage h={370}>
    <Bench y={300} h={70} id="ch" />
    {/* freezer */}
    <rect x={FREEZER.x - 60} y={FREEZER.y} width="120" height="110" rx="8" fill="#eef6fb" stroke="#9fb6c6" strokeWidth="3" /><rect x={FREEZER.x - 50} y={FREEZER.y + 10} width="100" height="90" rx="4" fill="#cfe7f5" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${FREEZER.x - 40 + i * 30} ${FREEZER.y + 24} l6 6 m-6 0 l6 -6`} stroke="#fff" strokeWidth="2" />)}
    <Lbl x={FREEZER.x} y={FREEZER.y - 12}>مُجمِّد</Lbl>
    {/* burner and pan */}
    <Burner x={PAN2[0]} y={PAN2[1] + 12} t={t} on={inPan && !inFreezer} w={110} />
    <path d={`M${PAN2[0] - 56} ${PAN2[1] - 14} h112 l-8 26 h-96z`} fill="#3b4048" /><path d={`M${PAN2[0] + 56} ${PAN2[1] - 8} h50`} stroke="#222" strokeWidth="7" strokeLinecap="round" />
    {/* ice / water */}
    {inPan && melt > 0 && melt < 1 && <ellipse cx={PAN2[0]} cy={PAN2[1] - 10} rx={16 + melt * 30} ry={3 + melt * 3} fill="#7ec8ec" opacity=".8" />}
    {!inPan && <g {...grip("ice")} transform={`translate(${ice[0]} ${ice[1]})`}><IceCube s={1} /></g>}
    {inPan && melt < 1 && <g transform={`translate(${ice[0]} ${ice[1]})`}><IceCube s={1 - melt} /></g>}
    {melt >= 1 && <g {...(inFreezer ? {} : grip("ice"))} transform={`translate(${ice[0]} ${ice[1]})`}><rect x="-26" y="-30" width="52" height="56" fill="transparent" />
      <path d="M-16 -22 h32 l-4 36 h-24z" fill="#e8f5fc" fillOpacity=".6" stroke="#8fb3c7" strokeWidth="2" />
      <path d="M-14.6 -6 h29.2 l-2.6 20 h-24z" fill={frz > 0.6 ? "#d9f1fb" : "#7ec8ec"} stroke={frz > 0.6 ? "#8cc6e0" : "none"} />
      {frz > 0.6 && <path d="M-8 -2 l8 8 M2 -2 l6 6" stroke="#fff" strokeWidth="2" />}</g>}
    {melt >= 1 && !inFreezer && <Lbl x={PAN2[0]} y={PAN2[1] - 58} s={11}>اسحبِ الماءَ إلى المجمِّد</Lbl>}
    <Lbl x={PAN2[0]} y={350} c="#fff">انصهار</Lbl>
    {/* candle with a ruler */}
    <rect x={CANDLE[0] + 40} y={CANDLE[1] - 140} width="18" height="140" fill="#f6e7a6" stroke="#b89c3a" />
    {Array.from({ length: 15 }, (_, i) => <line key={i} x1={CANDLE[0] + 40} x2={CANDLE[0] + 40 + (i % 5 ? 6 : 11)} y1={CANDLE[1] - i * 10} y2={CANDLE[1] - i * 10} stroke="#6b5a2a" />)}
    <Floor x={CANDLE[0]} y={CANDLE[1]} rx={30} /><ellipse cx={CANDLE[0]} cy={CANDLE[1] - 2} rx="28" ry="6" fill="#c9a35a" />
    <rect x={CANDLE[0] - 15} y={CANDLE[1] - ch} width="30" height={ch} rx="3" fill="#fbf3e2" stroke="#d9c7a3" />
    {burn > 0.1 && <path d={`M${CANDLE[0] - 15} ${CANDLE[1] - ch + 4} q-4 ${18 * burn} 0 ${30 * burn}`} stroke="#f2e5c8" strokeWidth="5" fill="none" strokeLinecap="round" />}
    <line x1={CANDLE[0]} y1={CANDLE[1] - ch} x2={CANDLE[0]} y2={CANDLE[1] - ch - 9} stroke="#2b1d12" strokeWidth="2" />
    {lit && <g><circle cx={CANDLE[0]} cy={CANDLE[1] - ch - 24} r={34 * f} fill="#ffd56a" opacity=".25" />
      <path d={`M${CANDLE[0]} ${CANDLE[1] - ch - 7} C${CANDLE[0] - 8 * f} ${CANDLE[1] - ch - 14} ${CANDLE[0] - 4 + sway} ${CANDLE[1] - ch - 30 * f} ${CANDLE[0] + sway} ${CANDLE[1] - ch - 40 * f} C${CANDLE[0] + 6 + sway} ${CANDLE[1] - ch - 30 * f} ${CANDLE[0] + 8 * f} ${CANDLE[1] - ch - 14} ${CANDLE[0]} ${CANDLE[1] - ch - 7}Z`} fill="#ffb02e" />
      <ellipse cx={CANDLE[0]} cy={CANDLE[1] - ch - 16} rx="3" ry="6" fill="#fff6c8" />
      {[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <circle key={i} cx={CANDLE[0] + Math.sin(k * 9 + i) * 8} cy={CANDLE[1] - ch - 50 - k * 70} r={4 + k * 8} fill="#9ca3af" opacity={0.35 * (1 - k)} />; })}</g>}
    <Lbl x={CANDLE[0]} y={350} c="#fff">احتراق</Lbl>
    {!lit && <g {...grip("match")} transform={`translate(${pos.match[0]} ${pos.match[1]}) rotate(-30)`}><rect x="-30" y="-14" width="60" height="28" fill="transparent" />
      <rect x="-24" y="-2.5" width="44" height="5" rx="2" fill="#e8c792" /><ellipse cx="22" cy="0" rx="6" ry="5" fill="#b3261e" />
      <path d={`M24 -2 C18 -8 ${30 + sway} -14 ${34 + sway} -20 C36 -12 34 -4 26 2z`} fill="#ff9f1c" opacity=".9" /></g>}
    <Hint>{!done.has("melt") ? "👆 ضعْ مكعّبَ الجليدِ في المقلاةِ الساخنة" : !done.has("freeze") ? "👆 أعدِ الماءَ إلى المجمِّد" : !lit ? "👆 قرّبْ عودَ الثقابِ من فتيلِ الشمعة" : !done.has("burn") ? "راقبْ طولَ الشمعةِ على المسطرة…" : "الشمعةُ لا تعودُ كما كانت: تغيّرٌ كيميائيّ"}</Hint>
  </Stage>);
}

export const G4T1_LABS: Record<string, (a: Api) => ReactNode> = {
  ckey: (a) => <CkeyLab {...a} />, pollen: (a) => <PollenLab {...a} />, frog: (a) => <FrogLab {...a} />, mold: (a) => <MoldLab {...a} />,
  measure: (a) => <MeasureLab {...a} />, change4: (a) => <ChangeLab {...a} />,
};
