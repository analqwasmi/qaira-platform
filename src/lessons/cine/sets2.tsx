"use client";
/* Three more big sets for the filmed shots, each with named places (POIs) the camera can fly to when the narrator names them:
 *  - land: one long country from the sea to the desert: an island and the sea, a beach, a town (homes, a school, a market, a
 *    bank, a factory, recycling bins, a road with traffic), farms and a plain, a river in its valley, snowy mountains with a
 *    forest and a spring, and the desert with dunes, camels, a tent, rose-red rock tombs and old columns;
 *  - lab: a long lab bench with a station for each experiment (magnets, a circuit, light, a balance, heating and cooling,
 *    materials, sound);
 *  - body: a large human figure with its organs, and good habits around it. */
import type { ReactNode } from "react";
import { Tree, Candle, Torch, Beam, Sheet, Bulb, Battery, Wire, Magnet, Clip } from "../science/props";
import { Sheep, Car, Bird, Balance, Glass, Pot, Burner, Thermo, Drum, Apple, BarMagnet, Stone, Child } from "../science/props2";

export type Poi = { k: string; re: RegExp; x: number; y: number; w: number };
type Set = { size: [number, number]; far: (t: number) => ReactNode; near: (t: number) => ReactNode; pois?: Poi[] };

/* ====================================================================== land */
const H = 620; // horizon
const Pine = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-5" y="-20" width="10" height="22" fill="#5a3a1a" />
    <path d="M0 -110 L-34 -40 h16 L-42 0 h84 L18 -40 h16Z" fill="#2f6b3a" /><path d="M0 -110 L-34 -40 h16 L-42 0 h42Z" fill="#000" opacity=".12" /></g>);
const House = ({ x, y, w = 90, h = 70, c = "#e9d6b8", roof = "#b5452f" }: { x: number; y: number; w?: number; h?: number; c?: string; roof?: string }) => (
  <g><rect x={x} y={y - h} width={w} height={h} fill={c} /><rect x={x + w * 0.7} y={y - h} width={w * 0.3} height={h} fill="#000" opacity=".08" />
    <path d={`M${x - 8} ${y - h} L${x + w / 2} ${y - h - w * 0.45} L${x + w + 8} ${y - h}Z`} fill={roof} />
    <rect x={x + w * 0.4} y={y - h * 0.45} width={w * 0.2} height={h * 0.45} fill="#7a4f26" />
    <rect x={x + w * 0.12} y={y - h * 0.75} width={w * 0.18} height={h * 0.22} fill="#bfe1f5" stroke="#fff" strokeWidth="2" /><rect x={x + w * 0.7} y={y - h * 0.75} width={w * 0.18} height={h * 0.22} fill="#bfe1f5" stroke="#fff" strokeWidth="2" /></g>);
const Block = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => (
  <g><rect x={x} y={y - h} width={w} height={h} fill={c} /><rect x={x + w * 0.75} y={y - h} width={w * 0.25} height={h} fill="#000" opacity=".1" />
    {Array.from({ length: Math.floor((h - 20) / 34) }, (_, r) => Array.from({ length: Math.floor((w - 10) / 26) }, (_, c2) =>
      <rect key={`${r}-${c2}`} x={x + 10 + c2 * 26} y={y - h + 14 + r * 34} width="14" height="20" fill={(r * 7 + c2 * 3) % 5 ? "#cfe6f5" : "#ffe9a6"} />))}</g>);
const Camel = ({ x, y, s = 1, t = 0 }: { x: number; y: number; s?: number; t?: number }) => {
  const l = Math.sin(t * 3) * 6;
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill="#b07a3a">
    <ellipse cx="0" cy="0" rx="60" ry="6" fill="#000" opacity=".15" />
    <path d={`M-34 -50 l${-4 + l} 50 h8 l${4 - l} -46 M24 -50 l${4 - l} 50 h8 l${-4 + l} -46`} stroke="#8a5a26" strokeWidth="8" />
    <path d="M-44 -50 q-4 -30 22 -34 q12 -22 30 -2 q14 -10 26 6 q10 8 8 30 z" /><path d="M40 -46 q14 -10 18 -40 q2 -10 14 -10 q12 2 10 10 l-12 4 q-2 26 -18 44z" />
    <circle cx="72" cy="-92" r="2" fill="#222" /><path d="M-44 -50 q-10 4 -12 20" stroke="#8a5a26" strokeWidth="4" fill="none" /></g>);
};
const Cow = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="0" cy="0" rx="44" ry="5" fill="#000" opacity=".15" />
    {[-26, -12, 14, 28].map((lx) => <rect key={lx} x={lx - 3} y="-30" width="7" height="30" fill="#3a3a3a" />)}
    <rect x="-38" y="-62" width="76" height="36" rx="16" fill="#fafafa" /><path d="M-20 -60 q12 10 2 24 q-14 -4 -16 -20z M10 -56 q14 2 14 16 q-12 4 -18 -6z" fill="#2b2b2b" />
    <ellipse cx="46" cy="-58" rx="13" ry="16" fill="#fafafa" /><ellipse cx="50" cy="-48" rx="10" ry="7" fill="#f4b4b4" /><path d="M38 -72 l-6 -10 M54 -72 l6 -10" stroke="#d9c9a6" strokeWidth="4" /><circle cx="42" cy="-62" r="2" fill="#222" /></g>);
const Column = ({ x, y, h = 160 }: { x: number; y: number; h?: number }) => (
  <g><rect x={x - 14} y={y - h} width="28" height={h} fill="#e6d3ad" /><rect x={x + 4} y={y - h} width="10" height={h} fill="#000" opacity=".1" />
    {[-8, 0, 8].map((d) => <line key={d} x1={x + d} y1={y - h + 10} x2={x + d} y2={y - 8} stroke="#c9b58c" />)}
    <rect x={x - 22} y={y - h - 14} width="44" height="16" fill="#d9c49a" /><rect x={x - 20} y={y - 10} width="40" height="10" fill="#d9c49a" /></g>);

const land: Set = {
  size: [4000, 1000],
  far: (t) => (<>
    <defs>
      <linearGradient id="lnsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f8fd6" /><stop offset=".65" stopColor="#bfe0f5" /><stop offset="1" stopColor="#f6ecd6" /></linearGradient>
    </defs>
    <rect width="4000" height="1000" fill="url(#lnsky)" />
    <circle cx="2000" cy="150" r="70" fill="#fff3b0" opacity=".4" /><circle cx="2000" cy="150" r="42" fill="#ffe27a" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const cx = ((i * 640 + t * 12) % 4400) - 200; return <g key={i} fill="#fff" opacity=".9"><ellipse cx={cx} cy={120 + (i % 3) * 60} rx="90" ry="26" /><ellipse cx={cx + 50} cy={104 + (i % 3) * 60} rx="60" ry="30" /><ellipse cx={cx - 50} cy={112 + (i % 3) * 60} rx="50" ry="22" /></g>; })}
    <path d={`M0 ${H} Q400 520 900 580 T1900 560 T2900 470 T4000 560 V${H}Z`} fill="#9bbfa0" opacity=".55" />
  </>),
  near: (t) => (<>
    <defs>
      <linearGradient id="lnsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f86c6" /><stop offset="1" stopColor="#0b3a6b" /></linearGradient>
      <linearGradient id="lngr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc36a" /><stop offset="1" stopColor="#4f8a3a" /></linearGradient>
      <linearGradient id="lnsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2d59a" /><stop offset="1" stopColor="#d9ae66" /></linearGradient>
      <linearGradient id="lnrock" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b5ada2" /><stop offset=".55" stopColor="#8d857a" /><stop offset="1" stopColor="#5f584f" /></linearGradient>
      <linearGradient id="lnriver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9fdcff" /><stop offset="1" stopColor="#2f86c6" /></linearGradient>
      <linearGradient id="lnpetra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e39a76" /><stop offset=".6" stopColor="#c8694a" /><stop offset="1" stopColor="#8f4430" /></linearGradient>
    </defs>
    {/* sea, island and beach */}
    <rect x="0" y={H} width="700" height="380" fill="url(#lnsea)" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${((i * 90 + t * 20) % 760) - 60} ${H + 30 + (i % 5) * 70} q15 -8 30 0 q15 8 30 0`} fill="none" stroke="#9fd0f2" strokeOpacity=".7" strokeWidth="3" />)}
    <path d="M180 700 q120 -50 240 0 q-120 20 -240 0z" fill="url(#lnsand)" /><path d="M300 690 q-8 -60 10 -110" stroke="#7a4f26" strokeWidth="8" fill="none" />
    {[-60, -20, 20, 60, 100].map((r) => <path key={r} d="M310 580 q40 -10 70 16 q-40 -6 -70 -16z" fill="#3f8f3a" transform={`rotate(${r + 5 * Math.sin(t * 1.4)} 310 580)`} />)}
    <g transform={`translate(${470 + 30 * Math.sin(t * 0.3)} ${H + 120 + 4 * Math.sin(t * 1.5)})`}><path d="M-60 0 h120 l-20 26 h-80z" fill="#8a4a26" /><path d="M0 0 v-110 l70 96z" fill="#fff" /><path d="M-4 -100 l-50 90 h54z" fill="#f4efe4" /></g>
    <path d={`M640 ${H} Q700 ${H - 6} 820 ${H} V1000 H600 Q640 820 640 ${H}Z`} fill="url(#lnsand)" />
    {/* the ground from the town to the mountains */}
    <rect x="800" y={H} width="2400" height="380" fill="url(#lngr)" />
    {/* town */}
    <Block x={860} y={H} w={120} h={240} c="#d9cbb5" /><Block x={990} y={H} w={90} h={300} c="#c7d3dc" />
    <House x={1100} y={H} /><House x={1205} y={H} c="#f1e3c9" roof="#8a3a2a" />
    <g>{/* school */}<rect x="1310" y={H - 130} width="200" height="130" fill="#f3e0b5" /><path d={`M1300 ${H - 130} h220 l-20 -24 h-180z`} fill="#c0392b" />
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={1324 + i * 36} y={H - 112} width="22" height="30" fill="#bfe1f5" />)}<rect x="1392" y={H - 60} width="36" height="60" fill="#7a4f26" />
      <line x1="1530" y1={H} x2="1530" y2={H - 200} stroke="#6b7480" strokeWidth="5" />
      <g transform={`translate(1532 ${H - 198})`}><path d={`M0 0 q30 ${6 * Math.sin(t * 3)} 60 0 v40 q-30 ${-6 * Math.sin(t * 3)} -60 0z`} fill="#fff" /><path d={`M0 0 q30 ${6 * Math.sin(t * 3)} 60 0 v13 q-30 ${-2 * Math.sin(t * 3)} -60 0z`} fill="#111" /><path d={`M0 27 q30 ${6 * Math.sin(t * 3)} 60 0 v13 q-30 ${-2 * Math.sin(t * 3)} -60 0z`} fill="#007a3d" /><path d="M0 0 l26 20 l-26 20z" fill="#ce1126" /></g></g>
    <g>{/* market stalls */}{[0, 1, 2].map((i) => <g key={i}><rect x={1610 + i * 80} y={H - 70} width="70" height="70" fill="#c9935a" />
      <path d={`M${1604 + i * 80} ${H - 70} h82 l-8 -28 h-66z`} fill={["#e23d3d", "#f2c230", "#2f8f5b"][i]} />
      {[0, 1, 2, 3].map((j) => <circle key={j} cx={1620 + i * 80 + j * 14} cy={H - 54} r="7" fill={["#e23d3d", "#f28c3a", "#8cc63e", "#f2c230"][(i + j) % 4]} />)}</g>)}</g>
    <g>{/* bank */}<rect x="1860" y={H - 150} width="150" height="150" fill="#e9eef2" /><path d={`M1850 ${H - 150} h170 l-85 -50z`} fill="#c9d3dc" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={1872 + i * 36} y={H - 140} width="14" height="130" fill="#d4dce3" />)}<circle cx="1935" cy={H - 172} r="12" fill="#f2c230" /></g>
    <g>{/* factory */}<rect x="2040" y={H - 110} width="180" height="110" fill="#a7b1bb" /><path d={`M2040 ${H - 110} l45 -30 v30 l45 -30 v30 l45 -30 v30 l45 -30 v30z`} fill="#8a96a3" />
      <rect x="2190" y={H - 230} width="24" height="150" fill="#7d8691" />{[0, 1, 2].map((i) => <circle key={i} cx={2202 + 20 * i + 10 * Math.sin(t + i)} cy={H - 250 - ((t * 30 + i * 40) % 120)} r={16 + i * 6} fill="#d9dee3" opacity={0.7 - i * 0.18} />)}</g>
    <g>{/* recycling bins */}{["#2f8fd6", "#f2c230", "#2f8f5b"].map((c, i) => <g key={c}><rect x={2250 + i * 34} y={H - 50} width="28" height="50" rx="3" fill={c} /><rect x={2248 + i * 34} y={H - 56} width="32" height="8" rx="2" fill={c} /><path d={`M${2256 + i * 34} ${H - 30} l8 -10 l8 10z`} fill="none" stroke="#fff" strokeWidth="2" /></g>)}</g>
    {/* the road with traffic */}
    <rect x="800" y={H + 70} width="1580" height="70" fill="#4b535c" />{Array.from({ length: 20 }, (_, i) => <rect key={i} x={820 + i * 80} y={H + 102} width="40" height="5" fill="#f2d24a" />)}
    <Car x={800 + ((t * 120) % 1580)} y={H + 104} s={1.2} c="#d94b3d" roll={t * 120} id="lncar1" />
    <Car x={2380 - ((t * 90 + 600) % 1580)} y={H + 134} s={1.2} dir={-1} c="#3b6fd1" roll={t * 90} id="lncar2" />
    <g transform={`translate(${2380 - ((t * 70 + 200) % 1580)} ${H + 136})`}><rect x="-90" y="-80" width="180" height="70" rx="12" fill="#f2b21b" /><rect x="-80" y="-70" width="150" height="26" fill="#bfe1f5" />
      {[-60, 40].map((wx) => <circle key={wx} cx={wx} cy="-10" r="14" fill="#1f2328" />)}<rect x="-90" y="-34" width="180" height="6" fill="#1f2328" opacity=".4" /></g>
    {/* farm and plain */}
    <rect x="2400" y={H + 10} width="420" height="150" fill="#d9b44a" />{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${2410 + i * 16} ${H + 160} q4 -40 ${6 + 3 * Math.sin(t * 2 + i)} -80`} stroke="#b08a2a" strokeWidth="3" fill="none" />)}
    {Array.from({ length: 26 }, (_, i) => <ellipse key={`h${i}`} cx={2416 + i * 16 + 3 * Math.sin(t * 2 + i)} cy={H + 76} rx="4" ry="11" fill="#e8c55a" />)}
    <g>{/* barn */}<rect x="2440" y={H - 120} width="140" height="120" fill="#b5452f" /><path d={`M2430 ${H - 120} l80 -60 l80 60z`} fill="#7a2a1f" /><path d={`M2480 ${H} v-70 h60 v70 M2480 ${H - 70} l60 70 M2540 ${H - 70} l-60 70`} stroke="#fff" strokeWidth="5" fill="none" /></g>
    <Cow x={2650} y={H + 6} s={1.1} /><Sheep x={2760} y={H} s={1.6} /><Sheep x={2810} y={H + 14} s={1.2} />
    <Tree x={2860} y={H + 4} s={1.3} />
    {/* river and valley */}
    <path d={`M3060 ${H - 120} C3000 ${H - 40} 2960 ${H + 40} 2900 ${H + 120} S2860 ${H + 300} 2890 1000 L2960 1000 C2940 ${H + 300} 2960 ${H + 140} 3010 ${H + 60} S3090 ${H - 60} 3080 ${H - 120}Z`} fill="url(#lnriver)" />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={2920 + 10 * Math.sin(i)} cy={H + ((t * 60 + i * 60) % 380)} rx="4" ry="10" fill="#fff" opacity=".6" />)}
    <path d={`M2860 ${H + 190} q60 -40 130 0`} stroke="#7a4f26" strokeWidth="12" fill="none" /><path d={`M2860 ${H + 190} q60 -40 130 0`} stroke="#a8743f" strokeWidth="6" fill="none" />
    {/* mountains, forest, spring, rain */}
    <path d={`M3000 ${H} L3200 ${H - 400} L3420 ${H}Z`} fill="url(#lnrock)" /><path d={`M3200 ${H - 400} L3420 ${H} L3290 ${H}Z`} fill="#000" opacity=".2" /><path d={`M3160 ${H - 320} L3200 ${H - 400} L3242 ${H - 318} L3222 ${H - 330} L3200 ${H - 300} L3180 ${H - 330}Z`} fill="#fff" />
    <path d={`M3300 ${H} L3480 ${H - 300} L3640 ${H}Z`} fill="url(#lnrock)" /><path d={`M3448 ${H - 248} L3480 ${H - 300} L3512 ${H - 248} L3480 ${H - 236}Z`} fill="#fff" />
    {Array.from({ length: 7 }, (_, i) => <Pine key={i} x={3050 + i * 50} y={H + 20 + (i % 2) * 10} s={1 + (i % 3) * 0.15} />)}
    <g fill="#9aa5b1"><ellipse cx="3340" cy="200" rx="110" ry="40" /><ellipse cx="3400" cy="180" rx="80" ry="44" /><ellipse cx="3280" cy="186" rx="70" ry="34" /></g>
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={3250 + i * 14} y1={240 + ((t * 300 + i * 37) % 160)} x2={3246 + i * 14} y2={256 + ((t * 300 + i * 37) % 160)} stroke="#cfe6f5" strokeWidth="2.5" />)}
    <ellipse cx="3150" cy={H + 40} rx="34" ry="10" fill="#9fdcff" stroke="#2f86c6" strokeWidth="3" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx="3150" cy={H + 40} rx={8 + ((t * 14 + i * 9) % 26)} ry={3 + ((t * 4 + i * 3) % 8)} fill="none" stroke="#fff" opacity={1 - ((t * 14 + i * 9) % 26) / 26} />)}
    {/* desert */}
    <rect x="3200" y={H} width="800" height="380" fill="url(#lnsand)" />
    <path d={`M3420 ${H + 40} q120 -90 240 0 q100 -70 200 0 q80 -60 140 -10 V${H + 60} H3420Z`} fill="#e7bd77" />
    <g>{/* rose-red rock tomb */}<path d={`M3700 ${H} V${H - 330} q60 -40 150 -20 q60 10 90 40 V${H}Z`} fill="url(#lnpetra)" />
      <rect x="3740" y={H - 250} width="120" height="250" fill="#d17f5e" /><path d={`M3732 ${H - 250} h136 l-68 -40z`} fill="#c06a4a" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={3750 + i * 30} y={H - 200} width="10" height="200" fill="#b55c3e" />)}<rect x="3785" y={H - 90} width="30" height="90" fill="#5a2a1a" /></g>
    {[0, 1, 2].map((i) => <Column key={i} x={3920 + i * 26} y={H + 40} h={150 - i * 30} />)}
    <g>{/* Bedouin tent */}<path d={`M3460 ${H + 10} l40 -70 l50 30 l50 -30 l40 70z`} fill="#2b2420" /><path d={`M3500 ${H + 10} v-40 h50 v40`} fill="#7a3a2a" /></g>
    <Camel x={3600 - 40 * Math.sin(t * 0.25)} y={H + 80} s={1.2} t={t} /><Camel x={3330} y={H + 100} s={0.9} t={t + 1} />
    {[0, 1, 2, 3].map((i) => <Bird key={i} x={((t * 50 + i * 120) % 4000)} y={200 + i * 20} s={2} t={t + i} />)}
    <Child x={1460} y={H + 170} s={1.1} t={t} shirt="#2f8f6a" />
  </>),
  pois: [
    { k: "sea", re: /بحر|البحر|محيط|سمك|أسماك|سفينة|مركب|sea|ocean|ship|boat/i, x: 380, y: 760, w: 760 },
    { k: "island", re: /جزيرة|island/i, x: 300, y: 640, w: 520 },
    { k: "beach", re: /شاطئ|رمل الشاطئ|beach/i, x: 700, y: 660, w: 600 },
    { k: "town", re: /مدينة|المدن|حيّ|عمارة|سكن|مساكن|بيت|بيوت|منزل|منازل|town|city|home|house/i, x: 1050, y: 540, w: 700 },
    { k: "school", re: /مدرسة|المدرسة|صفّ|معلّم|علم|school|flag/i, x: 1430, y: 520, w: 560 },
    { k: "market", re: /سوق|السوق|بائع|شراء|نشتري|تجارة|تاجر|سلع|بضائع|مستهلك|market|shop|goods|buy|sell|trade/i, x: 1720, y: 560, w: 520 },
    { k: "bank", re: /بنك|البنك|مصرف|نقود|ادّخار|ادخار|حصّالة|مال|bank|money|save/i, x: 1935, y: 520, w: 480 },
    { k: "factory", re: /مصنع|مصانع|إنتاج|صناعة|تلوّث|دخان|factory|production|smoke|pollution/i, x: 2130, y: 480, w: 560 },
    { k: "recycle", re: /تدوير|نفايات|بيئة|نظافة|recycl|waste|environment/i, x: 2300, y: 580, w: 420 },
    { k: "road", re: /مواصلات|نقل|سيّارة|سيارة|حافلة|شارع|طريق|مرور|transport|car|bus|road|street|traffic/i, x: 1500, y: 700, w: 900 },
    { k: "farm", re: /مزرعة|زراعة|مزارع|قمح|حقل|محصول|بقرة|أبقار|خراف|أغنام|حليب|غذاء|farm|wheat|crop|cow|sheep|milk|food/i, x: 2620, y: 620, w: 620 },
    { k: "plain", re: /سهل|سهول|plain/i, x: 2610, y: 680, w: 560 },
    { k: "river", re: /نهر|أنهار|وادٍ|وادي|أودية|ماء|المياه|river|valley|water/i, x: 2960, y: 720, w: 600 },
    { k: "mountain", re: /جبل|جبال|مرتفع|هضبة|ثلج|ثلوج|mountain|snow|hill|plateau/i, x: 3300, y: 420, w: 760 },
    { k: "forest", re: /غابة|غابات|شجر|أشجار|نبات|نباتات|forest|tree|plant/i, x: 3200, y: 580, w: 560 },
    { k: "rain", re: /مطر|أمطار|غيوم|سحاب|طقس|rain|cloud|weather/i, x: 3340, y: 260, w: 560 },
    { k: "spring", re: /نبع|ينابيع|spring/i, x: 3150, y: 640, w: 360 },
    { k: "desert", re: /صحراء|صحراو|رمال|كثبان|بادية|إبل|جمل|ناقة|خيمة|بدو|desert|dune|camel|tent/i, x: 3480, y: 640, w: 700 },
    { k: "antique", re: /آثار|أثريّ|أثري|البتراء|الأنباط|جرش|تاريخ|الماضي|قديم|حضارة|antiqu|petra|ancient|past|history/i, x: 3830, y: 470, w: 520 },
    { k: "sun", re: /الشمس|شمس|حرارة|حارّ|sun|hot/i, x: 2000, y: 200, w: 700 },
  ],
};

/* ====================================================================== lab */
const LB = 700; // bench top
const lab: Set = {
  size: [3200, 1000],
  far: () => (<>
    <defs><radialGradient id="lbwall" cx=".3" cy=".1" r="1.2"><stop offset="0" stopColor="#f7fbff" /><stop offset="1" stopColor="#c6d4e2" /></radialGradient></defs>
    <rect width="3200" height="1000" fill="url(#lbwall)" />
    {Array.from({ length: 40 }, (_, i) => <line key={i} x1={i * 80} y1={LB - 160} x2={i * 80} y2={LB} stroke="#b9c8d6" strokeOpacity=".5" />)}
    {[300, 1300, 2300].map((x) => <g key={x}><rect x={x} y="120" width="420" height="260" fill="#dfeef8" stroke="#9fb3c0" strokeWidth="10" /><path d={`M${x + 210} 120 v260 M${x} 250 h420`} stroke="#9fb3c0" strokeWidth="6" /></g>)}
  </>),
  near: (t) => (<>
    <defs><linearGradient id="lbtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8955c" /><stop offset=".1" stopColor="#a8743f" /><stop offset="1" stopColor="#5a3818" /></linearGradient></defs>
    {/* shelves */}
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={820 + i * 600} y="200" width="300" height="10" fill="#8a5a2a" />
      {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={836 + i * 600 + j * 56} y={150 + (j % 2) * 10} width="30" height={50 - (j % 2) * 10} rx="5" fill={["#e57373", "#64b5f6", "#81c784", "#ffd54f", "#ba68c8"][(i + j) % 5]} opacity=".85" />)}</g>)}
    <rect y={LB} width="3200" height="300" fill="url(#lbtop)" /><rect y={LB} width="3200" height="5" fill="#e2b47a" />
    {/* magnets */}
    <BarMagnet x={120} y={LB - 60} flip={false} w={200} />
    <Magnet x={470} y={LB - 60} s={1.6} />{[0, 1, 2].map((i) => <Clip key={i} x={380 - i * 30} y={LB - 60 + (i - 1) * 30} rot={i * 30} />)}
    {/* circuit */}
    <Battery x={720} y={LB - 20} w={140} /><Bulb x={980} y={LB - 120} on={Math.sin(t * 0.8) > -0.6} s={1.6} />
    <Wire d={`M720 ${LB - 40} Q740 ${LB - 160} 950 ${LB - 140}`} /><Wire d={`M860 ${LB - 40} Q900 ${LB - 70} 980 ${LB - 70}`} c="#222" />
    {/* light */}
    <Torch x={1240} y={LB - 120} dir={1} s={1.6} /><Beam x1={1252} y1={LB - 120} x2={1540} yTop={LB - 260} yBot={LB} id="lbbm" />
    <Sheet x={1560} y={LB} h={300} kind="screen" w={20} />
    {/* balance */}
    <Balance x={1820} y={LB} ang={6 * Math.sin(t * 0.6)} id="lbbal" left={(x, y) => <Apple x={x} y={y - 26} r={28} id="lbap" />} right={(x, y) => <Stone x={x} y={y} s={1.2} id="lbst" />} />
    {/* heating and cooling */}
    <Burner x={2200} y={LB - 20} t={t} w={160} /><Pot x={2200} y={LB - 20} w={200} h={90} id="lbpot" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${2150 + i * 50} ${LB - 140 - ((t * 30 + i * 20) % 60)} q12 -12 0 -24 q-12 -12 0 -24`} fill="none" stroke="#fff" strokeWidth="6" opacity=".7" />)}
    <Thermo x={2360} y={LB} h={220} v={0.6 + 0.2 * Math.sin(t * 0.5)} />
    <Glass x={2470} y={LB} w={90} h={120} id="lbice"><rect x="2440" y={LB - 70} width="50" height="50" rx="6" fill="#bfe6fb" stroke="#6fb6dd" /><rect x="2420" y={LB - 30} width="100" height="40" fill="#7cc8f0" opacity=".5" /></Glass>
    <Candle x={2580} y={LB} t={t} s={1.4} />
    {/* materials */}
    <g transform={`translate(2700 ${LB})`}><rect x="0" y="-40" width="80" height="40" rx="6" fill="#f6d34a" /><rect x="100" y="-30" width="90" height="30" fill="#b37a3e" /><rect x="210" y="-14" width="80" height="14" rx="2" fill="#9aa3ad" /></g>
    {/* sound */}
    <Drum x={3050} y={LB} w={200} h={100} t={t} shake={Math.max(0, Math.sin(t * 1.3))} />
    <Child x={1050} y={LB + 230} s={1.4} t={t} shirt="#2f8f6a" arm={60} />
  </>),
  pois: [
    { k: "magnet", re: /مغناطيس|مغانط|يجذب|تجذب|جذب|تنافر|قطب|magnet|attract|repel|pole/i, x: 300, y: 600, w: 700 },
    { k: "circuit", re: /دارة|كهرب|بطّاريّة|بطارية|مصباح|سلك|أسلاك|موصل|عازل|circuit|electric|battery|bulb|wire|conduct/i, x: 860, y: 560, w: 640 },
    { k: "light", re: /ضوء|الضوء|ضوئ|ظلّ|ظل|شفّاف|معتم|انعكاس|مرآة|كشّاف|light|shadow|transparent|opaque|reflect|torch/i, x: 1390, y: 560, w: 640 },
    { k: "balance", re: /كتلة|ميزان|كفّة|كفة|غرام|أثقل|أخفّ|mass|balance|weigh|heavy|light/i, x: 1820, y: 560, w: 620 },
    { k: "heat", re: /حرارة|تسخين|يسخن|غليان|تبخّر|تبخر|بخار|انصهار|ذوبان|يذوب|تجمّد|تجمد|تكاثف|ثلج|جليد|heat|boil|melt|freeze|steam|ice/i, x: 2300, y: 560, w: 640 },
    { k: "states", re: /صلب|صلبة|سائل|سائلة|غاز|غازية|حالة|حالات|جسيمات|solid|liquid|gas|state|particle/i, x: 2420, y: 600, w: 520 },
    { k: "energy", re: /طاقة|شمعة|energy|candle|fuel/i, x: 2560, y: 580, w: 420 },
    { k: "matter", re: /مادّة|مادة|موادّ|مواد|خشب|فلز|بلاستيك|زجاج|إسفنج|material|matter|wood|metal|plastic|glass/i, x: 2840, y: 620, w: 460 },
    { k: "sound", re: /صوت|أصوات|طبل|اهتزاز|يهتزّ|sound|drum|vibrat|loud/i, x: 3050, y: 580, w: 460 },
    { k: "force", re: /قوّة|قوة|دفع|سحب|حركة|يتحرّك|force|push|pull|motion|move/i, x: 1050, y: 700, w: 900 },
  ],
};

/* ====================================================================== body */
const body: Set = {
  size: [1800, 1000],
  far: () => (<>
    <defs><radialGradient id="bdy-bg" cx=".5" cy=".45" r=".8"><stop offset="0" stopColor="#f5f9fc" /><stop offset="1" stopColor="#b9cbdb" /></radialGradient></defs>
    <rect width="1800" height="1000" fill="url(#bdy-bg)" />
  </>),
  near: (t) => {
    const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 7)), br = 1 + 0.05 * Math.sin(t * 2.4);
    return (<>
      <defs>
        <linearGradient id="bdy-sk" x1="0" x2="1"><stop offset="0" stopColor="#d9a27a" /><stop offset=".35" stopColor="#f6d2b4" /><stop offset=".7" stopColor="#f0c39e" /><stop offset="1" stopColor="#c98e66" /></linearGradient>
        <radialGradient id="bdy-br" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffd3e0" /><stop offset="1" stopColor="#d77a98" /></radialGradient>
        <radialGradient id="bdy-lu" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#ffb3bf" /><stop offset=".7" stopColor="#e0697f" /><stop offset="1" stopColor="#a8364d" /></radialGradient>
        <radialGradient id="bdy-he" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#ff6b6b" /><stop offset=".6" stopColor="#c81d25" /><stop offset="1" stopColor="#6e0b10" /></radialGradient>
        <radialGradient id="bdy-st" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#ffc9a8" /><stop offset=".7" stopColor="#e8875a" /><stop offset="1" stopColor="#a8532c" /></radialGradient>
      </defs>
      <g transform="translate(900 0)">
        <g fill="url(#bdy-sk)">
          <ellipse cx="0" cy="130" rx="92" ry="104" /><ellipse cx="-92" cy="140" rx="14" ry="26" /><ellipse cx="92" cy="140" rx="14" ry="26" />
          <rect x="-34" y="222" width="68" height="50" />
          <path d="M-130 330 q0 -60 64 -64 h132 q64 4 64 64 l-12 250 q-4 26 -30 26 h-176 q-26 0 -30 -26z" />
          <rect x="-210" y="290" width="70" height="300" rx="35" transform="rotate(8 -175 290)" /><rect x="140" y="290" width="70" height="300" rx="35" transform="rotate(-8 175 290)" />
          <rect x="-102" y="596" width="88" height="400" rx="40" /><rect x="14" y="596" width="88" height="400" rx="40" />
        </g>
        <g><circle cx="-34" cy="132" r="13" fill="#fff" /><circle cx="34" cy="132" r="13" fill="#fff" /><circle cx="-32" cy="134" r="7" fill="#3b2a1a" /><circle cx="36" cy="134" r="7" fill="#3b2a1a" />
          <path d="M-6 150 q6 18 12 0" fill="#e0a07a" /><path d="M-26 184 q26 20 52 0" fill="#c0392b" /><path d="M-14 190 q14 10 28 0" fill="#ff8a8a" /></g>
        <path d="M-60 70 q-4 -60 60 -62 q64 2 60 62 q4 32 -24 36 h-72 q-28 -4 -24 -36z" fill="url(#bdy-br)" stroke="#a84f6e" strokeWidth="3" opacity=".9" />
        <path d="M0 12 v86 M-46 46 q14 -14 26 0 q12 14 22 0 M6 40 q14 -14 26 0 q12 14 22 -4 M-48 78 q16 -10 28 4 M22 74 q14 -10 28 4" fill="none" stroke="#a84f6e" strokeWidth="3" />
        <g transform={`translate(0 400) scale(${br}) translate(0 -400)`}>
          <path d="M-6 272 v50 l-36 22 M6 272 v50 l36 22" stroke="#e8e3dc" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M-16 316 q-60 -16 -80 60 q-16 70 12 88 q40 16 68 -12z" fill="url(#bdy-lu)" stroke="#8a2a3c" strokeWidth="3" />
          <path d="M16 316 q60 -16 80 60 q16 70 -12 88 q-40 16 -68 -12z" fill="url(#bdy-lu)" stroke="#8a2a3c" strokeWidth="3" />
        </g>
        <g transform={`translate(16 392) scale(${beat}) translate(-16 -392)`}>
          <path d="M8 342 q4 -28 24 -32 M28 342 q8 -24 24 -24" stroke="#c81d25" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M16 444 C-32 412 -28 352 8 360 C24 336 64 352 52 392 C44 416 32 428 16 444 Z" fill="url(#bdy-he)" stroke="#5a0a0e" strokeWidth="3" />
        </g>
        <path d="M-8 460 q8 28 44 28 q44 -4 48 36 q0 40 -52 36 q-60 -8 -68 -44 q-4 -24 12 -32 q8 -12 4 -24z" fill="url(#bdy-st)" stroke="#8a4220" strokeWidth="3" />
      </g>
      {/* habits around the body */}
      <g transform="translate(330 660)"><ellipse cx="0" cy="40" rx="110" ry="24" fill="#fff" stroke="#d9dee3" strokeWidth="4" /><Apple x={-40} y={10} r={30} id="bdyap" />
        <path d="M10 30 q20 -50 60 -30 q-10 30 -60 30z" fill="#8cc63e" /><circle cx="40" cy="20" r="14" fill="#f28c3a" /></g>
      <Glass x={330} y={480} w={80} h={120} id="bdyw"><rect x="280" y="380" width="100" height="100" fill="#7cc8f0" opacity=".55" /></Glass>
      <g transform="translate(1480 640) rotate(-30)"><rect x="-90" y="-8" width="160" height="16" rx="8" fill="#2f8fd6" /><rect x="70" y="-14" width="40" height="28" rx="4" fill="#fff" stroke="#ccc" />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={76 + i * 8} y1="-14" x2={76 + i * 8} y2="-30" stroke="#9fd0f2" strokeWidth="4" />)}</g>
      <g transform={`translate(1460 ${430 + Math.abs(Math.sin(t * 3)) * -40})`}><circle r="48" fill="#e23d3d" /><path d="M-48 0 q48 -24 96 0 M-48 0 q48 24 96 0" stroke="#fff" strokeWidth="4" fill="none" /></g>
    </>);
  },
  pois: [
    { k: "brain", re: /دماغ|الدماغ|المخّ|brain/i, x: 900, y: 120, w: 520 },
    { k: "eyes", re: /عين|عيون|أبصر|البصر|ترى|نرى|eye|see/i, x: 900, y: 150, w: 360 },
    { k: "ears", re: /أذن|آذان|أسمع|السمع|ear|hear/i, x: 980, y: 150, w: 360 },
    { k: "nose", re: /أنف|أشمّ|الشمّ|nose|smell/i, x: 900, y: 160, w: 320 },
    { k: "tongue", re: /لسان|أتذوّق|التذوّق|طعم|فم|tongue|taste|mouth/i, x: 900, y: 190, w: 320 },
    { k: "lungs", re: /رئة|رئتان|الرئتين|الرئتان|تنفّس|تنفس|هواء|تدخين|lung|breath/i, x: 900, y: 390, w: 520 },
    { k: "heart", re: /قلب|القلب|نبض|دم|الدم|heart|blood|pulse/i, x: 916, y: 390, w: 400 },
    { k: "stomach", re: /معدة|المعدة|هضم|الهضم|stomach|digest/i, x: 940, y: 520, w: 420 },
    { k: "skin", re: /جلد|الجلد|ألمس|اللمس|يد|يدي|skin|touch|hand/i, x: 730, y: 560, w: 520 },
    { k: "food", re: /طعام|غذاء|فواكه|خضار|صحّي|صحي|food|fruit|healthy/i, x: 330, y: 660, w: 480 },
    { k: "water", re: /ماء|الماء|شرب|أشرب|كوب|water|drink/i, x: 330, y: 440, w: 420 },
    { k: "teeth", re: /أسنان|أسناني|فرشاة|تنظيف|نظافة|teeth|brush|clean/i, x: 1480, y: 640, w: 420 },
    { k: "sport", re: /رياضة|الرياضة|نشاط|لعب|نوم|sport|exercise|play|sleep/i, x: 1460, y: 440, w: 420 },
    { k: "body", re: /جسم|الجسم|أعضاء|عضو|body|organ/i, x: 900, y: 500, w: 1100 },
  ],
};

export const SETS2: Record<string, Set> = { land, lab, body };
export const ALL_POIS: Record<string, Poi[]> = { land: land.pois!, lab: lab.pois!, body: body.pois! };
