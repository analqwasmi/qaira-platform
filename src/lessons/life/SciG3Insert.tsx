"use client";
/* Grade 3 science filmed as big inserts of a lesson film (same frame and clock as SciInsert.tsx):
 *   fchain:  a food chain from the sun, laid out right to left: each thing is tagged (source of energy, producer,
 *            consumer), energy dots run along the arrows; dec = a decomposer under the chain;
 *   fweb:    a food web: nodes at given places, arrows one by one (energy goes from the eaten to the eater), then one
 *            chain of it lights up (path);
 *   eco:     an ecosystem painted in the panel (desert, forest, sea, pond): its living things pop in with green name
 *            tags, its non-living parts get slate tags; night = the desert turns cold at night;
 *   matter:  "three" the particles of a solid, a liquid and a gas in three glass boxes; "pour" the same 100 mL of
 *            water takes the shape of three vessels; "gas" a balloon fills, a closed syringe squeezes a gas;
 *   pans:    a two-pan balance: a thing on the right pan, known masses added on the left until the beam is level, then
 *            the sum; or two things compared (the heavier pan goes down);
 *   nspring: spring scales: each thing hangs on its spring, the heavier stretches it more, the reading in newtons;
 *   sep:     separating a mixture: "hand", "sieve", "magnet", "filter", or "homo" (tea against a fruit salad);
 *   mach:    simple machines: "ramp", "lever", "pulley", "wheel", "screw".
 * Drawn in SVG on the 1600 × 900 set, inside the panel (y 100–640). */
import type React from "react";
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl, lerp, YEL } from "./SciInsert2";
import { iso } from "./SciInsert";

type ET = { e: string; t: string };
type Role = "sun" | "p" | "c" | "d";
type CNode = ET & { r?: Role };
type Biome = "desert" | "forest" | "sea" | "pond";
type NonLiving = "sun" | "water" | "soil" | "air" | "sand" | "rock";
export type SciG3Prop =
  | { kind: "fchain"; items: CNode[]; dec?: ET; title?: string }
  | { kind: "fweb"; nodes: (CNode & { x: number; y: number })[]; edges: [number, number][]; path?: number[]; title?: string }
  | { kind: "eco"; biome: Biome; life: ET[]; non?: NonLiving[]; title?: string; night?: boolean }
  | { kind: "matter"; phase: "three" | "pour" | "gas"; show?: ("s" | "l" | "g")[]; ex?: [string, string, string] }
  | { kind: "pans"; obj: ET; w?: number[]; unit?: string; b?: ET; m?: [number, number] }
  | { kind: "nspring"; items: (ET & { n: number })[] }
  | { kind: "sep"; method: "hand" | "sieve" | "magnet" | "filter" | "homo"; title?: string }
  | { kind: "mach"; m: "ramp" | "lever" | "pulley" | "wheel" | "screw" };
export const SCIG3_KINDS = ["fchain", "fweb", "eco", "matter", "pans", "nspring", "sep", "mach"];

const ROLE: Record<Role, [string, string]> = { sun: ["مصدرُ الطاقة", "#ca8a04"], p: ["منتِج", GREEN], c: ["مستهلِك", ORANGE], d: ["محلِّل", PURPLE] };
const SLATE = "#334155";
const tri = (f: number) => 1 - Math.abs((((f % 2) + 2) % 2) - 1);
const rnd = (i: number, k = 1) => { const v = Math.sin(i * 12.9898 * k + 78.233) * 43758.5453; return v - Math.floor(v); };
const Note = ({ text, y = 612, fill = GREEN, o = 1 }: { text: string; y?: number; fill?: string; o?: number }) =>
  <Pill x={800} y={y} w={Math.max(420, text.length * 13.5 + 70)} h={44} fill={fill} fs={23} o={o}>{text}</Pill>;
const Tag = ({ x, y, text, fill = GREEN, o = 1, fs = 22 }: { x: number; y: number; text: string; fill?: string; o?: number; fs?: number }) =>
  <Lbl x={x} y={y} text={text} fill={fill} fs={fs} o={o} />;

/* ---------------------------------------------------------------- fchain */
function Node({ x, y, it, o, r = 72, glow = 0 }: { x: number; y: number; it: CNode; o: number; r?: number; glow?: number }) {
  const c = ROLE[it.r ?? "c"][1];
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${0.75 + 0.25 * o})`}>
    {glow > 0 && <circle r={r + 16} fill={YEL} opacity={0.5 * glow} />}
    <circle r={r} fill={it.r === "sun" ? "#fef9c3" : "#fff"} stroke={c} strokeWidth="6" />
    <Emo x={0} y={2} s={r * 1.02}>{it.e}</Emo>
  </g>;
}
function FChain({ items, dec, title, u, t }: { items: CNode[]; dec?: ET; title?: string; u: number; t: number }) {
  const n = items.length, X0 = 1290, X1 = 310, xs = items.map((_, i) => (n === 1 ? 800 : X0 - (i * (X0 - X1)) / (n - 1)));
  const Y = dec ? 286 : 336, span = 0.62 / n, show = (i: number) => ease((u - 0.04 - i * span) / (span * 0.45)), arr = (i: number) => ease((u - 0.04 - (i + 1) * span + span * 0.12) / (span * 0.3));
  const flow = at(u, 0.7, 0.08), R = n > 4 ? 62 : 72;
  return <g>
    {title && <T x={800} y={136} s={30} c={INK} ltr={false} o={ease(u / 0.05)}>{title}</T>}
    {items.slice(0, -1).map((_, i) => <g key={i}>
      <Arrow x1={xs[i] - R - 12} y1={Y} x2={xs[i + 1] + R + 12} y2={Y} c="#f59e0b" w={11} o={arr(i)} />
      {flow > 0 && [0, 1, 2].map((k) => { const f = (t * 0.45 + k / 3) % 1; return <circle key={k} cx={lerp(xs[i] - R - 10, xs[i + 1] + R + 30, f)} cy={Y} r={9} fill={YEL} stroke="#ca8a04" strokeWidth="2" opacity={flow} />; })}
    </g>)}
    {items.map((it, i) => { const o = show(i), [role, c] = ROLE[it.r ?? "c"]; return <g key={i}>
      <Node x={xs[i]} y={Y} it={it} o={o} r={R} glow={it.r === "sun" ? 0.5 + 0.5 * Math.sin(t * 3) : 0} />
      <Pill x={xs[i]} y={Y - R - 40} w={Math.max(130, role.length * 15 + 40)} h={40} fill={c} fs={21} o={o}>{role}</Pill>
      <T x={xs[i]} y={Y + R + 34} s={28} c={INK} ltr={false} o={o}>{it.t}</T>
    </g>; })}
    {dec && (() => { const o = at(u, 0.72, 0.08), dy = 530; return <g>
      {items.map((it, i) => it.r === "sun" ? null : <Arrow key={i} x1={xs[i]} y1={Y + R + 58} x2={lerp(xs[i], 800, 0.82)} y2={dy - 50} c={PURPLE} w={6} o={o * 0.8} />)}
      <Node x={800} y={dy} it={{ ...dec, r: "d" }} o={o} r={50} />
      <Pill x={800 + 150} y={dy} w={140} h={40} fill={PURPLE} fs={21} o={o}>{ROLE.d[0]}</Pill>
      <T x={800 - 150} y={dy} s={26} c={INK} ltr={false} o={o}>{dec.t}</T>
      <T x={800} y={dy + 78} s={21} c={PURPLE} ltr={false} o={at(u, 0.82)}>{"تُحلِّلُ أجسامَ الكائناتِ بعدَ موتِها، فتعودُ إلى التربة"}</T>
    </g>; })()}
    {!dec && <Note text="السهمُ يُشيرُ إلى اتّجاهِ انتقالِ الطاقة" fill="#b45309" o={at(u, 0.76)} />}
  </g>;
}

/* ---------------------------------------------------------------- fweb */
function FWeb({ nodes, edges, path, title, u, t }: { nodes: (CNode & { x: number; y: number })[]; edges: [number, number][]; path?: number[]; title?: string; u: number; t: number }) {
  const m = edges.length, es = 0.4 / m, R = 52, lit = at(u, 0.76, 0.08);
  const onPath = (a: number, b: number) => !!path && path.some((p, i) => i < path.length - 1 && p === a && path[i + 1] === b);
  return <g>
    {title && <T x={800} y={134} s={28} c={INK} ltr={false} o={ease(u / 0.05)}>{title}</T>}
    {edges.map(([a, b], k) => {
      const A = nodes[a], B = nodes[b], L = Math.hypot(B.x - A.x, B.y - A.y), ux = (B.x - A.x) / L, uy = (B.y - A.y) / L, hot = onPath(a, b) ? lit : 0;
      return <g key={k}>
        {hot > 0 && <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={YEL} strokeWidth="22" strokeLinecap="round" opacity={hot * 0.8} />}
        <Arrow x1={A.x + ux * (R + 8)} y1={A.y + uy * (R + 8)} x2={B.x - ux * (R + 8)} y2={B.y - uy * (R + 8)} c={hot > 0.5 ? "#b45309" : "#f59e0b"} w={7} o={ease((u - 0.3 - k * es) / (es * 0.8)) * (path ? 1 - 0.55 * lit * (onPath(a, b) ? 0 : 1) : 1)} />
      </g>;
    })}
    {nodes.map((it, i) => { const o = ease((u - 0.03 - i * (0.24 / nodes.length)) / 0.05), on = path?.includes(i) ? lit : 0; return <g key={i}>
      <Node x={it.x} y={it.y} it={it} o={o} r={R} glow={on || (it.r === "sun" ? 0.4 + 0.3 * Math.sin(t * 3) : 0)} />
      <T x={it.x} y={it.y + R + 22} s={22} c={INK} ltr={false} o={o}>{it.t}</T>
    </g>; })}
  </g>;
}

/* ---------------------------------------------------------------- eco */
const ECO: Record<Biome, { slots: [number, number][]; non: Partial<Record<NonLiving, [number, number]>> }> = {
  desert: { slots: [[1060, 470], [700, 540], [880, 410], [420, 560], [1230, 560], [560, 430]], non: { sun: [1250, 286], sand: [920, 612], air: [640, 196], rock: [300, 486], water: [300, 600] } },
  forest: { slots: [[820, 470], [1080, 400], [560, 500], [700, 330], [1240, 520], [380, 420]], non: { sun: [1280, 270], soil: [520, 612], air: [640, 190], water: [1110, 600], rock: [300, 600] } },
  sea: { slots: [[1050, 300], [640, 260], [860, 450], [420, 400], [1250, 470], [560, 530]], non: { water: [820, 200], sand: [1080, 612], sun: [1200, 140], rock: [330, 600] } },
  pond: { slots: [[700, 446], [930, 500], [1080, 420], [480, 290], [1290, 420], [330, 470]], non: { water: [610, 588], sun: [1280, 270], soil: [300, 612], air: [640, 190] } },
};
const NON: Record<NonLiving, string> = { sun: "☀️ ضوءُ الشمس", water: "💧 الماء", soil: "🟫 التربة", air: "💨 الهواء", sand: "🏜️ الرمال", rock: "🪨 الصخور" };
const Tree = ({ x, y, h = 200, c = "#15803d" }: { x: number; y: number; h?: number; c?: string }) => <g>
  <rect x={x - 12} y={y - h * 0.5} width={24} height={h * 0.5} rx="6" fill="#7c4a1e" />
  <circle cx={x} cy={y - h * 0.62} r={h * 0.26} fill={c} /><circle cx={x - h * 0.17} cy={y - h * 0.5} r={h * 0.2} fill={c} opacity=".92" /><circle cx={x + h * 0.17} cy={y - h * 0.5} r={h * 0.2} fill={c} opacity=".92" />
  <circle cx={x - h * 0.08} cy={y - h * 0.72} r={h * 0.08} fill="#fff" opacity=".12" />
</g>;
function Scenery({ biome, t, night }: { biome: Biome; t: number; night: number }) {
  if (biome === "desert") return <g>
    <defs><linearGradient id="eco-ds" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbbf24" /><stop offset="1" stopColor="#fef3c7" /></linearGradient></defs>
    <rect x={150} y={100} width={1300} height={540} fill="url(#eco-ds)" />
    <circle cx={1250} cy={190 + night * 260} r={58} fill="#fde047" /><circle cx={1250} cy={190 + night * 260} r={92} fill="#fde047" opacity=".25" />
    <path d="M150 430 Q450 356 760 430 T1450 412 V640 H150z" fill="#f4c27a" />
    <path d="M150 506 Q520 450 900 512 T1450 496 V640 H150z" fill="#e9a956" />
    <g transform="translate(560 452)"><rect x={-16} y={-130} width={32} height={130} rx="16" fill="#3f7d3a" /><path d="M-16 -70 h-30 v-40 a12 12 0 0 1 24 0 v22 h6z M16 -86 h28 v-34 a12 12 0 0 0 -24 0 v18 h-4z" fill="#3f7d3a" /></g>
    <ellipse cx={300} cy={540} rx={70} ry={30} fill="#a8a29e" /><ellipse cx={360} cy={552} rx={40} ry={20} fill="#78716c" />
    {night > 0 && <g opacity={night}><rect x={150} y={100} width={1300} height={540} fill="#0b1a3a" opacity=".62" />
      <circle cx={560} cy={190} r={44} fill="#f8fafc" /><circle cx={580} cy={178} r={40} fill="#2a2f3f" opacity=".92" />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={180 + rnd(i) * 1240} cy={120 + rnd(i, 2) * 220} r={2 + rnd(i, 3) * 2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}</g>}
  </g>;
  if (biome === "forest") return <g>
    <defs><linearGradient id="eco-fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#e0f2fe" /></linearGradient></defs>
    <rect x={150} y={100} width={1300} height={540} fill="url(#eco-fs)" />
    <circle cx={1280} cy={180} r={50} fill="#fde047" /><circle cx={1280} cy={180} r={80} fill="#fde047" opacity=".25" />
    <path d="M150 420 Q400 330 700 400 T1450 380 V640 H150z" fill="#86efac" />
    {[[220, 470, 240, "#166534"], [420, 430, 200, "#15803d"], [980, 440, 230, "#166534"], [1180, 420, 190, "#15803d"], [1380, 470, 250, "#166534"]].map(([x, y, h, c], i) => <Tree key={i} x={x as number} y={y as number} h={h as number} c={c as string} />)}
    <path d="M150 560 Q800 530 1450 560 V640 H150z" fill="#8b5a2b" />
    <path d="M980 640 Q1060 590 1180 586 T1450 590 V640z" fill="#38bdf8" opacity=".85" />
  </g>;
  if (biome === "sea") return <g>
    <defs><linearGradient id="eco-sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#0c4a6e" /></linearGradient></defs>
    <rect x={150} y={100} width={1300} height={540} fill="url(#eco-sw)" />
    <rect x={150} y={100} width={1300} height={46} fill="#bae6fd" /><circle cx={1360} cy={124} r={22} fill="#fde047" />
    <path d={`M150 146 ${Array.from({ length: 14 }, (_, i) => `q50 ${i % 2 ? 10 : -10} 100 0`).join(" ")}`} transform={`translate(${Math.sin(t) * 12} 0)`} stroke="#e0f2fe" strokeWidth="5" fill="none" />
    {[300, 640, 980, 1260].map((x, i) => <path key={i} d={`M${x} 146 L${x + 70} 146 L${x - 40 + 30 * Math.sin(t + i)} 560 L${x - 120 + 30 * Math.sin(t + i)} 560z`} fill="#fff" opacity=".07" />)}
    <path d="M150 570 Q500 540 800 572 T1450 560 V640 H150z" fill="#e9d5a1" />
    {[260, 330, 1360, 1400].map((x, i) => <path key={i} d={`M${x} 600 q${18 + 10 * Math.sin(t * 2 + i)} -60 0 -120 q${-18 + 10 * Math.sin(t * 2 + i)} -50 0 -100`} stroke="#15803d" strokeWidth="9" fill="none" strokeLinecap="round" />)}
    <Emo x={760} y={588} s={70}>🪸</Emo><Emo x={1180} y={596} s={56}>🪸</Emo>
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={400 + i * 130 + Math.sin(t + i) * 8} cy={560 - ((t * 60 + i * 70) % 420)} r={5 + (i % 3) * 2} fill="none" stroke="#e0f2fe" strokeWidth="2" opacity=".7" />)}
  </g>;
  return <g>
    <defs><linearGradient id="eco-ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#e0f2fe" /></linearGradient></defs>
    <rect x={150} y={100} width={1300} height={540} fill="url(#eco-ps)" />
    <circle cx={1280} cy={180} r={50} fill="#fde047" /><circle cx={1280} cy={180} r={80} fill="#fde047" opacity=".25" />
    <path d="M150 360 Q600 320 1000 360 T1450 350 V640 H150z" fill="#4ade80" />
    <ellipse cx={820} cy={488} rx={470} ry={118} fill="#1d78b5" /><ellipse cx={820} cy={478} rx={440} ry={100} fill="#38a3d9" />
    {[[640, 520], [980, 450], [760, 430]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={44} ry={14} fill="#16a34a" />)}
    {[360, 380, 400, 1250, 1270, 1290].map((x, i) => <path key={i} d={`M${x} ${480 - (i % 3) * 10} q${6 * Math.sin(t * 2 + i)} -90 ${10} -170`} stroke="#3f6212" strokeWidth="6" fill="none" />)}
    <path d="M150 590 Q800 570 1450 590 V640 H150z" fill="#8b5a2b" />
  </g>;
}
function Eco({ biome, life, non = [], title, night, u, t }: { biome: Biome; life: ET[]; non?: NonLiving[]; title?: string; night?: boolean; u: number; t: number }) {
  const sp = ECO[biome], n = life.length, span = 0.46 / Math.max(1, n), nf = night ? ease((u - 0.72) / 0.1) : 0;
  return <g>
    <defs><clipPath id="eco-clip"><rect x={150} y={100} width={1300} height={540} rx="36" /></clipPath></defs>
    <g clipPath="url(#eco-clip)">
      <Scenery biome={biome} t={t} night={nf} />
      {life.map((it, i) => { const [x, y] = sp.slots[i % sp.slots.length], o = ease((u - 0.06 - i * span) / (span * 0.5)), bob = Math.sin(t * 2 + i) * (biome === "sea" ? 8 : 3);
        return <g key={i} opacity={o} transform={`translate(${x + (biome === "sea" ? Math.sin(t * 0.7 + i) * 16 : 0)} ${y + bob}) scale(${0.6 + 0.4 * o})`}>
          <Emo x={0} y={0} s={72}>{it.e}</Emo>
          <Lbl x={0} y={58} text={it.t} fill={GREEN} fs={21} />
        </g>; })}
      {non.map((k, i) => { const p = sp.non[k]; if (!p) return null; return <Tag key={k} x={p[0]} y={p[1]} text={NON[k]} fill={SLATE} o={at(u, 0.56 + i * 0.04)} />; })}
      {night && <g opacity={at(u, 0.6)}>
        <rect x={1374} y={330 - 0} width={34} height={190} rx="17" fill="#fff" stroke={SLATE} strokeWidth="4" />
        <circle cx={1391} cy={532} r={28} fill={RED} stroke={SLATE} strokeWidth="4" />
        <rect x={1383} y={lerp(350, 470, nf)} width={16} height={532 - lerp(350, 470, nf)} fill={RED} />
        <Tag x={1250} y={lerp(360, 470, nf)} text={nf > 0.5 ? "ليلاً: باردة" : "نهاراً: حارّة"} fill={nf > 0.5 ? BLUE : RED} />
      </g>}
    </g>
    {title && <Pill x={800} y={136} w={Math.max(320, title.length * 16 + 60)} h={50} fill="#fff" c={INK} fs={27}>{title}</Pill>}
    <g opacity={at(u, 0.84)}>
      <Pill x={330} y={136} w={200} h={40} fill={GREEN} fs={20}>{"كائناتٌ حيّة"}</Pill>
      <Pill x={330} y={186} w={250} h={40} fill={SLATE} fs={20}>{"مكوّناتٌ غيرُ حيّة"}</Pill>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- matter */
const SC = [ORANGE, BLUE, TEAL];
const STATE = [
  { name: "صلبة", shape: "شكلٌ محدّد", vol: "حجمٌ ثابت", pt: "متقاربةٌ ومتراصّة", fixedS: true, fixedV: true },
  { name: "سائلة", shape: "شكلٌ غيرُ محدّد", vol: "حجمٌ ثابت", pt: "متقاربةٌ وغيرُ متراصّة", fixedS: false, fixedV: true },
  { name: "غازيّة", shape: "شكلٌ غيرُ محدّد", vol: "حجمٌ غيرُ ثابت", pt: "متباعدةٌ جدّاً", fixedS: false, fixedV: false },
];
function Particles({ k, cx, top, bot, w, t }: { k: number; cx: number; top: number; bot: number; w: number; t: number }) {
  const c = SC[k], r = 17;
  if (k === 0) {
    const cols = 5, rows = 4, s = 37;
    return <g>
      <rect x={cx - (cols * s) / 2 - 6} y={bot - rows * s - 12} width={cols * s + 12} height={rows * s + 8} rx="10" fill={c} opacity=".1" stroke={c} strokeDasharray="6 6" strokeWidth="2" />
      {Array.from({ length: cols * rows }, (_, i) => { const cl = i % cols, rw = Math.floor(i / cols); return <circle key={i} cx={cx + (cl - (cols - 1) / 2) * s + Math.sin(t * 22 + i) * 1.8} cy={bot - 4 - r - rw * s + Math.cos(t * 19 + i * 2) * 1.8} r={r} fill={c} stroke="#fff" strokeWidth="2" />; })}
    </g>;
  }
  if (k === 1) {
    const n = 22, per = 6, s = (w - 40) / per;
    return <g>
      <rect x={cx - w / 2 + 4} y={bot - 4 * 34 - 22} width={w - 8} height={4 * 34 + 18} fill={c} opacity=".14" />
      {Array.from({ length: n }, (_, i) => { const rw = Math.floor(i / per), cl = i % per; const x = cx - w / 2 + 26 + cl * s + (rw % 2) * (s / 2) + Math.sin(t * 1.6 + i * 1.7) * 13; const y = bot - 4 - r - rw * 34 + Math.cos(t * 1.3 + i) * 5;
        return <circle key={i} cx={Math.max(cx - w / 2 + r + 4, Math.min(cx + w / 2 - r - 4, x))} cy={y} r={r} fill={c} stroke="#fff" strokeWidth="2" />; })}
    </g>;
  }
  return <g>{Array.from({ length: 9 }, (_, i) => {
    const x = cx - w / 2 + r + 6 + tri(t * (0.35 + rnd(i) * 0.4) + rnd(i, 2) * 2) * (w - 2 * r - 12), y = top + r + 6 + tri(t * (0.3 + rnd(i, 3) * 0.4) + rnd(i, 4) * 2) * (bot - top - 2 * r - 12);
    return <circle key={i} cx={x} cy={y} r={r} fill={c} stroke="#fff" strokeWidth="2" />;
  })}</g>;
}
const Glass = ({ cx, top, bot, w, lid = false }: { cx: number; top: number; bot: number; w: number; lid?: boolean }) => <g>
  <rect x={cx - w / 2} y={top} width={w} height={bot - top} rx="10" fill="#f0f9ff" opacity=".7" />
  <path d={`M${cx - w / 2} ${top} V${bot - 10} q0 10 10 10 H${cx + w / 2 - 10} q10 0 10 -10 V${top}`} fill="none" stroke="#94a3b8" strokeWidth="5" />
  {lid && <rect x={cx - w / 2 - 8} y={top - 12} width={w + 16} height={14} rx="6" fill="#64748b" />}
</g>;
function Three({ show = ["s", "l", "g"], ex, u, t }: { show?: ("s" | "l" | "g")[]; ex?: [string, string, string]; u: number; t: number }) {
  const ks = (["s", "l", "g"] as const).map((s, i) => (show.includes(s) ? i : -1)).filter((i) => i >= 0), n = ks.length;
  const xs = n === 3 ? [1130, 800, 470] : n === 2 ? [1010, 590] : [800], span = 0.8 / n, W = 250, TOP = 196, BOT = 446;
  return <g>
    {ks.map((k, j) => { const s0 = 0.04 + j * span, o = ease((u - s0) / 0.06), a = (f: number) => ease((u - s0 - span * f) / 0.06), st = STATE[k], cx = xs[j];
      return <g key={k} opacity={o}>
        <Pill x={cx} y={150} w={210} h={48} fill={SC[k]} fs={26}>{`${ex ? ex[k] + " " : ""}${st.name}`}</Pill>
        <Glass cx={cx} top={TOP} bot={BOT} w={W} lid={k === 2} />
        <Particles k={k} cx={cx} top={TOP} bot={BOT} w={W} t={t} />
        <T x={cx} y={482} s={23} c={INK} ltr={false} o={a(0.25)}>{st.pt}</T>
        <Pill x={cx} y={530} w={230} h={40} fill={st.fixedS ? GREEN : "#b45309"} fs={21} o={a(0.45)}>{st.shape}</Pill>
        <Pill x={cx} y={580} w={230} h={40} fill={st.fixedV ? GREEN : "#b45309"} fs={21} o={a(0.6)}>{st.vol}</Pill>
      </g>; })}
  </g>;
}
function Pour({ u, t }: { u: number; t: number }) {
  // the same 100 mL in a cylinder, then a wide bowl, then a flask
  const f1 = clamp((u - 0.26) / 0.14), f2 = clamp((u - 0.56) / 0.14), BOT = 560;
  const lvl = [1 - f1, f1 * (1 - f2), f2];
  const shapes = [
    { cx: 1180, path: "M1130 220 V560 H1230 V220", clip: "M1132 220 V558 H1228 V220z", top: 560 - 170 },
    { cx: 800, path: "M600 400 Q600 560 800 560 Q1000 560 1000 400", clip: "M602 400 Q602 558 800 558 Q998 558 998 400z", top: 486 },
    { cx: 430, path: "M395 260 V350 L300 560 H560 L465 350 V260", clip: "M397 260 V350 L302 558 H558 L463 350 V260z", top: 470 },
  ];
  const stream = (x1: number, x2: number, f: number) => f > 0 && f < 1 ? <path d={`M${x1} 210 Q${(x1 + x2) / 2} 120 ${x2} 300`} stroke="#38bdf8" strokeWidth="10" fill="none" strokeDasharray="18 12" strokeDashoffset={-t * 120} strokeLinecap="round" /> : null;
  return <g>
    {shapes.map((s, i) => <g key={i}>
      <defs><clipPath id={`pour-${i}`}><path d={s.clip} /></clipPath></defs>
      <g clipPath={`url(#pour-${i})`}><rect x={s.cx - 260} y={lerp(BOT, s.top, lvl[i])} width={520} height={BOT} fill="#38bdf8" opacity=".85" />
        <rect x={s.cx - 260} y={lerp(BOT, s.top, lvl[i])} width={520} height={6} fill="#e0f2fe" opacity={lvl[i]} /></g>
      <path d={s.path} fill="none" stroke="#64748b" strokeWidth="6" strokeLinejoin="round" />
      {i === 0 && [0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={1130} y1={560 - k * 60} x2={1156} y2={560 - k * 60} stroke="#64748b" strokeWidth="3" />)}
      <Pill x={s.cx} y={190 + (i === 1 ? 150 : 0)} w={150} h={44} fill={BLUE} fs={24} ltr o={lvl[i] > 0.6 ? 1 : 0.25}>{"100 mL"}</Pill>
    </g>)}
    {stream(1150, 840, f1)}{stream(760, 440, f2)}
    <Note text="السائلُ يأخذُ شكلَ الإناء، وحجمُه ثابت" fill={BLUE} o={at(u, 0.8)} />
  </g>;
}
function GasBox({ u, t }: { u: number; t: number }) {
  const inf = ease(clamp((u - 0.06) / 0.22)), R = lerp(36, 98, inf), bx = 1240, by = 300;
  const push = ease(clamp((u - 0.48) / 0.16)), px = lerp(1000, 720, push), L = 300, top = 430, bot = 530;
  return <g>
    <path d={`M${bx} ${by + R} q-8 40 6 80`} stroke="#64748b" strokeWidth="3" fill="none" />
    <ellipse cx={bx} cy={by} rx={R * 0.88} ry={R} fill="#f472b6" opacity=".85" /><ellipse cx={bx - R * 0.3} cy={by - R * 0.35} rx={R * 0.18} ry={R * 0.28} fill="#fff" opacity=".45" />
    {Array.from({ length: 7 }, (_, i) => { const a = rnd(i) * 6.28 + t * (0.6 + rnd(i, 2)), rr = (R - 22) * tri(t * 0.5 + rnd(i, 3) * 2); return <circle key={i} cx={bx + Math.cos(a) * rr * 0.85} cy={by + Math.sin(a) * rr} r={11} fill={TEAL} stroke="#fff" strokeWidth="2" opacity={inf} />; })}
    <Tag x={bx} y={by - R - 34} text="الغازُ يأخذُ شكلَ البالون" fill={TEAL} o={at(u, 0.22)} />
    {/* syringe */}
    <g opacity={at(u, 0.34)}>
      <rect x={L} y={top} width={760} height={bot - top} rx="14" fill="#f0f9ff" stroke="#94a3b8" strokeWidth="5" />
      <rect x={L - 48} y={top + 30} width={52} height={40} rx="8" fill={RED} />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={L + 22 + tri(t * (0.4 + rnd(i) * 0.5) + rnd(i, 2) * 2) * (px - L - 44)} cy={top + 20 + tri(t * (0.35 + rnd(i, 3) * 0.4) + rnd(i, 4) * 2) * (bot - top - 40)} r={13} fill={TEAL} stroke="#fff" strokeWidth="2" />)}
      <rect x={px} y={top + 6} width={24} height={bot - top - 12} rx="6" fill="#475569" />
      <rect x={px + 24} y={top + 40} width={1160 - px} height={20} fill="#94a3b8" />
      <rect x={1160} y={top - 10} width={22} height={bot - top + 20} rx="8" fill="#475569" />
      <Arrow x1={1250} y1={480} x2={1196} y2={480} c={ORANGE} w={10} o={push > 0 && push < 1 ? 1 : at(u, 0.48) * 0.6} />
    </g>
    <Note text="أضغطُ الغاز: يصغرُ حجمُه، فحجمُ الغازِ غيرُ ثابت" fill={TEAL} o={at(u, 0.7)} />
  </g>;
}

/* ---------------------------------------------------------------- pans */
const Mass = ({ x, y, v, unit }: { x: number; y: number; v: number; unit: string }) => {
  const h = 30 + Math.min(40, Math.sqrt(v) * 1.3), w = 52 + Math.min(26, Math.sqrt(v) * 0.9);
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx="8" fill="#d4a017" stroke="#92400e" strokeWidth="3" />
    <rect x={-10} y={-h - 14} width={20} height={16} rx="5" fill="#b45309" />
    <T x={0} y={-h / 2} s={17} c="#451a03" ltr>{`${v} ${unit}`}</T>
  </g>;
};
function Pans({ obj, w = [], unit = "g", b, m, u }: { obj: ET; w?: number[]; unit?: string; b?: ET; m?: [number, number]; u: number }) {
  const PX = 800, PY = 262, L = 320, n = w.length, sum = w.reduce((a, c) => a + c, 0);
  const objIn = ease((u - 0.04) / 0.08), span = 0.5 / Math.max(1, n), wIn = w.map((_, i) => ease((u - 0.22 - i * span) / (span * 0.5)));
  let ang: number;
  if (b && m) { const d = m[0] - m[1], inB = ease((u - 0.2) / 0.1); ang = 15 * Math.sign(d) * Math.min(1, Math.abs(d) / Math.max(m[0], m[1]) * 3) * inB + 16 * objIn * (1 - inB); }
  else { const got = w.reduce((a, c, i) => a + c * wIn[i], 0); ang = 16 * objIn * clamp((sum - got) / Math.max(1, sum) * 2.2); }
  const rad = (ang * Math.PI) / 180, R = [PX + L * Math.cos(rad), PY + L * Math.sin(rad)], Lf = [PX - L * Math.cos(rad), PY - L * Math.sin(rad)], DROP = 190;
  const plate = (x: number, y: number) => <g>
    <path d={`M${x} ${y - DROP + 6} L${x - 100} ${y} M${x} ${y - DROP + 6} L${x + 100} ${y}`} stroke="#64748b" strokeWidth="3" />
    <path d={`M${x - 120} ${y} Q${x} ${y + 44} ${x + 120} ${y}z`} fill="#cbd5e1" stroke="#64748b" strokeWidth="4" />
  </g>;
  const level = Math.abs(ang) < 0.6 && u > 0.3;
  return <g>
    <path d="M700 612 L900 612 L860 580 L740 580z" fill="#64748b" /><rect x={788} y={PY} width={24} height={322} fill="#94a3b8" />
    <g transform={`rotate(${ang} ${PX} ${PY})`}><rect x={PX - L - 10} y={PY - 9} width={2 * L + 20} height={18} rx="9" fill="#475569" />
      <path d={`M${PX} ${PY} L${PX} ${PY - 74}`} stroke={level ? GREEN : RED} strokeWidth="6" strokeLinecap="round" /></g>
    <path d={`M${PX - 40} ${PY - 70} A80 80 0 0 1 ${PX + 40} ${PY - 70}`} stroke="#94a3b8" strokeWidth="3" fill="none" />
    <circle cx={PX} cy={PY} r={14} fill="#1e293b" />
    {plate(R[0], R[1] + DROP)}{plate(Lf[0], Lf[1] + DROP)}
    <g opacity={objIn}><Emo x={R[0]} y={R[1] + DROP - 46 - (1 - objIn) * 120} s={82}>{obj.e}</Emo></g>
    <T x={R[0]} y={R[1] + DROP + 60} s={24} c={INK} ltr={false} o={objIn}>{obj.t}</T>
    {b ? <g opacity={ease((u - 0.2) / 0.08)}><Emo x={Lf[0]} y={Lf[1] + DROP - 46} s={82}>{b.e}</Emo><T x={Lf[0]} y={Lf[1] + DROP + 60} s={24} c={INK} ltr={false}>{b.t}</T></g>
      : w.map((v, i) => { const o = wIn[i], x = Lf[0] + (i - (n - 1) / 2) * 78; return <g key={i} opacity={o}><Mass x={x} y={Lf[1] + DROP + 6 - (1 - o) * 140} v={v} unit={unit} /></g>; })}
    {!b && n > 0 && <g opacity={at(u, 0.78)}>
      <rect x={430} y={112} width={740} height={64} rx="20" fill="#ecfdf5" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={144} s={28} c="#166534" ltr={false}>{`كتلةُ ${obj.t} = ${iso(`${w.join(" + ")} = ${sum} ${unit}`)}`}</T>
    </g>}
    {!b && <Tag x={Lf[0]} y={Lf[1] + DROP + 64} text="العيارات" fill={SLATE} o={at(u, 0.2)} />}
    {b && m && <Note text="الكفّةُ التي تنخفضُ تحملُ الكتلةَ الأكبر" y={140} fill={GREEN} o={at(u, 0.6)} />}
    {level && !b && <Tag x={PX + 220} y={PY - 64} text="الكفّتانِ متوازنتان" fill={GREEN} o={at(u, 0.7)} />}
  </g>;
}

/* ---------------------------------------------------------------- nspring */
function NSpring({ items, u }: { items: (ET & { n: number })[]; u: number }) {
  const k = items.length, xs = k === 3 ? [1140, 800, 460] : k === 2 ? [1000, 600] : [800], mx = Math.max(...items.map((i) => i.n)), top = Math.ceil((mx * 1.2) / 5) * 5;
  const span = 0.6 / k, hi = items.findIndex((i) => i.n === mx);
  return <g>
    <rect x={300} y={150} width={1000} height={16} rx="8" fill="#78716c" />
    {items.map((it, i) => {
      const x = xs[i], o = ease((u - 0.05 - i * span) / (span * 0.5)), s = (it.n / top) * 120 * o, TT = 176, TB = 330;
      const coils = 9, sp0 = TT + 10, sp1 = TT + 40 + s * 0.9;
      return <g key={i}>
        <path d={`M${x} 166 V${TT}`} stroke="#57534e" strokeWidth="5" />
        <rect x={x - 34} y={TT} width={68} height={TB - TT} rx="12" fill="#fef3c7" stroke="#a16207" strokeWidth="4" />
        {Array.from({ length: Math.floor(top / 5) + 1 }, (_, j) => <g key={j}><line x1={x + 12} y1={TT + 40 + (j * 5 / top) * 120 * 0.9} x2={x + 30} y2={TT + 40 + (j * 5 / top) * 120 * 0.9} stroke="#92400e" strokeWidth="2" /></g>)}
        <path d={`M${x - 8} ${sp0} ${Array.from({ length: coils }, (_, j) => `L${x + (j % 2 ? -14 : 14) - 8} ${sp0 + ((j + 1) * (sp1 - sp0)) / (coils + 1)}`).join(" ")} L${x - 8} ${sp1}`} stroke="#475569" strokeWidth="3" fill="none" />
        <rect x={x - 30} y={sp1 - 3} width={46} height={6} fill={RED} />
        <path d={`M${x - 8} ${sp1} V${TB + 30 + s}`} stroke="#475569" strokeWidth="4" />
        <path d={`M${x - 8} ${TB + 30 + s} q0 22 -16 22 q-12 0 -12 -12`} stroke="#475569" strokeWidth="4" fill="none" />
        <g opacity={o}><Emo x={x - 10} y={TB + 100 + s} s={76}>{it.e}</Emo>
          <Pill x={x + 110} y={TB + 100 + s} w={100} h={42} fill={BLUE} fs={23} ltr>{`${it.n} N`}</Pill>
          <T x={x} y={TB + 156 + s} s={22} c={INK} ltr={false}>{it.t}</T></g>
        {i === hi && <Arrow x1={x - 120} y1={TB + 60 + s} x2={x - 120} y2={TB + 160 + s} c={RED} w={9} o={at(u, 0.74)} label="الوزن" ly={0} fs={19} />}
      </g>;
    })}
    <Note text="الأثقلُ يمدُّ النابضَ أكثر · الوزنُ يُقاسُ بالنيوتن" y={124} fill={BLUE} o={at(u, 0.8)} />
  </g>;
}

/* ---------------------------------------------------------------- sep */
const Bean = ({ x, y, c, r = 0 }: { x: number; y: number; c: string; r?: number }) => <ellipse cx={x} cy={y} rx={17} ry={10} fill={c} stroke={c === "#fafaf9" ? "#d6d3d1" : "#7f1d1d"} strokeWidth="2" transform={`rotate(${r} ${x} ${y})`} />;
const Bowl = ({ x, y, w = 230, fill = 0, c = "#38bdf8" }: { x: number; y: number; w?: number; fill?: number; c?: string }) => <g>
  <defs><clipPath id={`bowl-${x}-${y}`}><path d={`M${x - w / 2} ${y} Q${x - w / 2} ${y + 90} ${x} ${y + 90} Q${x + w / 2} ${y + 90} ${x + w / 2} ${y}z`} /></clipPath></defs>
  {fill > 0 && <rect x={x - w / 2} y={y + 90 - 72 * fill} width={w} height={100} fill={c} opacity=".9" clipPath={`url(#bowl-${x}-${y})`} />}
  <path d={`M${x - w / 2} ${y} Q${x - w / 2} ${y + 90} ${x} ${y + 90} Q${x + w / 2} ${y + 90} ${x + w / 2} ${y}`} fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
</g>;
function Sep({ method, title, u, t }: { method: string; title?: string; u: number; t: number }) {
  const head = title ? <T x={800} y={134} s={28} c={INK} ltr={false} o={ease(u / 0.05)}>{title}</T> : null;
  if (method === "hand") {
    const beans = Array.from({ length: 22 }, (_, i) => ({ x: 1000 + (rnd(i) - 0.5) * 380, y: 420 + (rnd(i, 2) - 0.5) * 90, red: i % 2 === 0, r: rnd(i, 3) * 180 }));
    const reds = beans.map((b, i) => (b.red ? i : -1)).filter((i) => i >= 0), span = 0.56 / reds.length;
    let hand: [number, number] | null = null;
    return <g>{head}
      <ellipse cx={1000} cy={436} rx={280} ry={86} fill="#a8a29e" stroke="#78716c" strokeWidth="4" /><ellipse cx={1000} cy={430} rx={250} ry={70} fill="#c7c2bd" />
      <Bowl x={440} y={380} w={260} />
      {beans.map((b, i) => {
        const j = reds.indexOf(i), f = j < 0 ? 0 : ease((u - 0.14 - j * span) / (span * 0.8));
        const bx = lerp(b.x, 440 + ((j % 5) - 2) * 34, f), by = lerp(b.y, 440 + Math.floor(j / 5) * -18, f) - Math.sin(f * Math.PI) * 120;
        if (f > 0 && f < 1) hand = [bx, by];
        return <Bean key={i} x={bx} y={by} c={b.red ? "#b91c1c" : "#fafaf9"} r={b.r} />;
      })}
      {hand && <Emo x={(hand as [number, number])[0] + 10} y={(hand as [number, number])[1] - 40} s={64}>🤏</Emo>}
      <Tag x={1000} y={560} text="فاصولياءُ حمراءُ وبيضاءُ مخلوطة" fill={SLATE} o={at(u, 0.04)} />
      <Tag x={440} y={512} text="الفاصولياءُ الحمراء" fill={RED} o={at(u, 0.5)} />
      <Note text="الفصلُ باليد: المكوّناتُ كبيرةٌ ومختلفةٌ في اللون" fill={GREEN} o={at(u, 0.8)} />
    </g>;
  }
  if (method === "sieve") {
    const shake = u > 0.14 && u < 0.72 ? Math.sin(t * 18) * 14 : 0, gone = clamp((u - 0.16) / 0.52), SX = 800 + shake, SY = 290;
    return <g>{head}
      <Bowl x={800} y={470} w={330} fill={gone * 0.8} c="#ead9b0" />
      {u > 0.16 && u < 0.72 && Array.from({ length: 26 }, (_, i) => { const f = (t * 1.2 + rnd(i)) % 1; return <circle key={i} cx={SX - 120 + rnd(i, 2) * 240} cy={SY + 40 + f * 170} r={3 + rnd(i, 3) * 2} fill="#ead9b0" stroke="#c9b27a" />; })}
      <g transform={`translate(${SX} ${SY})`}>
        <ellipse cx={0} cy={0} rx={190} ry={44} fill="#78716c" stroke="#92400e" strokeWidth="10" />
        <path d="M-180 0 Q0 90 180 0" fill="#fde68a" opacity=".35" stroke="#92400e" strokeWidth="3" />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-160 + i * 40} y1={-30} x2={-160 + i * 40} y2={40} stroke="#a16207" strokeWidth="1.5" opacity=".6" />)}
        <ellipse cx={0} cy={6} rx={160 * (1 - gone * 0.7)} ry={26 * (1 - gone * 0.6)} fill="#ead9b0" opacity={1 - gone * 0.85} />
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={-140 + rnd(i) * 280} cy={-8 + rnd(i, 2) * 30} rx={10} ry={4} fill="#fff" stroke="#d6d3d1" strokeWidth="1.5" transform={`rotate(${rnd(i, 3) * 180} ${-140 + rnd(i) * 280} ${-8 + rnd(i, 2) * 30})`} />)}
      </g>
      <Tag x={1200} y={240} text="🍚 الأرزُّ يبقى في الغربال" fill={ORANGE} o={at(u, 0.4)} />
      <Tag x={1140} y={520} text="الطحينُ ينزلُ من الثقوب" fill={SLATE} o={at(u, 0.5)} />
      <Note text="الغربال: الحبيباتُ الصغيرةُ تنزل، والكبيرةُ تبقى" fill={GREEN} o={at(u, 0.8)} />
    </g>;
  }
  if (method === "magnet") {
    const down = ease((u - 0.12) / 0.16), jump = ease((u - 0.32) / 0.12), away = ease((u - 0.58) / 0.16), MX = lerp(800, 470, away), MY = lerp(lerp(180, 350, down), 230, away);
    return <g>{head}
      <rect x={480} y={470} width={640} height={70} rx="14" fill="#f5f5f4" stroke="#78716c" strokeWidth="4" />
      {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={510 + rnd(i) * 580} cy={486 + rnd(i, 2) * 40} r={6} fill="#d4a65a" />)}
      {Array.from({ length: 24 }, (_, i) => { const x0 = 520 + rnd(i, 5) * 560, y0 = 490 + rnd(i, 6) * 36, x1 = MX - 46 + (i % 2 ? 92 : 0) + (rnd(i, 7) - 0.5) * 36, y1 = MY + 70 + rnd(i, 8) * 14;
        return <line key={i} x1={lerp(x0, x1, jump)} y1={lerp(y0, y1, jump)} x2={lerp(x0, x1, jump) + 16} y2={lerp(y0, y1, jump) + 5} stroke="#1f2937" strokeWidth="6" strokeLinecap="round" transform={`rotate(${rnd(i, 9) * 180} ${lerp(x0, x1, jump)} ${lerp(y0, y1, jump)})`} />; })}
      <g transform={`translate(${MX} ${MY})`}>
        <path d="M-66 60 V-10 A66 66 0 0 1 66 -10 V60 H30 V-10 A30 30 0 0 0 -30 -10 V60z" fill={RED} stroke="#7f1d1d" strokeWidth="3" />
        <rect x={-66} y={44} width={36} height={22} fill="#e5e7eb" /><rect x={30} y={44} width={36} height={22} fill="#e5e7eb" />
      </g>
      <Tag x={1250} y={480} text="رمل" fill="#a16207" o={at(u, 0.04)} />
      <Tag x={1250} y={540} text="برادةُ حديد" fill={SLATE} o={at(u, 0.06)} />
      <Note text="المغناطيسُ يجذبُ الحديد، ولا يجذبُ الرمل" fill={GREEN} o={at(u, 0.78)} />
    </g>;
  }
  if (method === "filter") {
    const tilt = ease((u - 0.1) / 0.1) * (1 - ease((u - 0.66) / 0.08)), pour = u > 0.18 && u < 0.66, got = clamp((u - 0.2) / 0.44);
    return <g>{head}
      <Bowl x={760} y={480} w={300} fill={got} />
      <g>
        <path d="M600 330 Q600 420 760 420 Q920 420 920 330z" fill="#cbd5e1" stroke="#64748b" strokeWidth="5" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={640 + (i % 7) * 40} cy={360 + Math.floor(i / 7) * 26} r={5} fill="#475569" />)}
        {Array.from({ length: Math.round(16 * got) }, (_, i) => <rect key={i} x={640 + rnd(i) * 230} y={318 + rnd(i, 2) * 30} width={34} height={12} rx="6" fill="#facc15" stroke="#ca8a04" transform={`rotate(${rnd(i, 3) * 160} ${657 + rnd(i) * 230} ${324 + rnd(i, 2) * 30})`} />)}
      </g>
      {pour && Array.from({ length: 14 }, (_, i) => { const f = (t * 1.4 + rnd(i)) % 1; return <circle key={i} cx={700 + rnd(i, 4) * 120} cy={420 + f * 120} r={6} fill="#38bdf8" />; })}
      {pour && Array.from({ length: 10 }, (_, i) => { const f = (t * 1.1 + rnd(i, 5)) % 1; return <rect key={i} x={lerp(1010, 780, f)} y={lerp(240, 330, f) - Math.sin(f * Math.PI) * 40} width={30} height={11} rx="5" fill="#facc15" />; })}
      <g transform={`rotate(${-38 * tilt} 1080 250)`}>
        <rect x={1020} y={200} width={190} height={130} rx="18" fill="#94a3b8" stroke="#475569" strokeWidth="5" />
        <rect x={1200} y={236} width={70} height={16} rx="8" fill="#475569" />
      </g>
      <Tag x={430} y={340} text="المعكرونةُ تبقى في المصفاة" fill={ORANGE} o={at(u, 0.4)} />
      <Tag x={430} y={540} text="الماءُ يمرُّ إلى الوعاء" fill={BLUE} o={at(u, 0.5)} />
      <Note text="الترشيح: المصفاةُ تحجزُ الصلبَ ويمرُّ السائل" fill={GREEN} o={at(u, 0.8)} />
    </g>;
  }
  // homo: tea (sugar disappears) against a fruit salad (every piece shows)
  const drop = ease((u - 0.1) / 0.1), melt = clamp((u - 0.22) / 0.2), salad = ease((u - 0.44) / 0.12);
  return <g>{head}
    <g>
      <path d="M1000 250 L1030 520 H1240 L1270 250z" fill="#fff7ed" stroke="#94a3b8" strokeWidth="5" />
      <path d="M1006 300 L1030 518 H1240 L1264 300z" fill="#b45309" opacity=".75" />
      {[0, 1].map((i) => <rect key={i} x={1100 + i * 50} y={lerp(170, 320 + i * 40, drop)} width={36} height={36} rx="5" fill="#fff" stroke="#d6d3d1" strokeWidth="2" opacity={1 - melt} />)}
      <line x1={1180 + Math.sin(t * 6) * 30} y1={200} x2={1150 + Math.sin(t * 6) * 20} y2={470} stroke="#94a3b8" strokeWidth="9" strokeLinecap="round" opacity={melt > 0 && melt < 1 ? 1 : 0.35} />
      <Tag x={1135} y={580} text="شايٌ بالسكّر" fill="#b45309" o={at(u, 0.1)} />
      <Tag x={1135} y={190} text="متجانس: لا أميّزُ مكوّناتِه" fill={TEAL} o={at(u, 0.36)} />
    </g>
    <g opacity={salad}>
      <path d="M330 330 Q330 520 500 520 Q670 520 670 330z" fill="#f0f9ff" stroke="#94a3b8" strokeWidth="5" />
      {["🍎", "🍌", "🍓", "🥝", "🍇", "🍊", "🍓", "🍌"].map((e, i) => <Emo key={i} x={390 + (i % 4) * 74 + (Math.floor(i / 4) % 2) * 30} y={370 + Math.floor(i / 4) * 58 + Math.sin(t * 2 + i) * 3} s={50}>{e}</Emo>)}
      <Tag x={500} y={580} text="سلطةُ فواكه" fill={ORANGE} />
      <Tag x={500} y={262} text="غيرُ متجانس: أميّزُ مكوّناتِه" fill={PURPLE} o={at(u, 0.56)} />
    </g>
  </g>;
}

/* ---------------------------------------------------------------- mach */
const Crate = ({ x, y, w = 96, h = 84 }: { x: number; y: number; w?: number; h?: number }) => <g>
  <rect x={x - w / 2} y={y - h} width={w} height={h} rx="6" fill="#c08a52" stroke="#7c5a3a" strokeWidth="4" />
  <path d={`M${x - w / 2} ${y - h} L${x + w / 2} ${y} M${x + w / 2} ${y - h} L${x - w / 2} ${y}`} stroke="#7c5a3a" strokeWidth="3" opacity=".6" />
</g>;
const Rim = ({ x, y, r, a, c = "#1f2937" }: { x: number; y: number; r: number; a: number; c?: string }) => <g transform={`translate(${x} ${y}) rotate(${a})`}>
  <circle r={r} fill={c} /><circle r={r * 0.62} fill="#94a3b8" /><circle r={r * 0.16} fill="#334155" />
  {[0, 60, 120].map((d) => <rect key={`s${d}`} x={-r * 0.6} y={-3} width={r * 1.2} height={6} fill="#475569" transform={`rotate(${d})`} />)}
</g>;
function Mach({ m, u, t }: { m: string; u: number; t: number }) {
  const G = 566, ground = <><rect x={150} y={G} width={1300} height={74} fill="#d6c7ae" /><rect x={150} y={G} width={1300} height={6} fill="#a8a29e" /></>;
  if (m === "ramp") {
    const lift = ease(clamp((u - 0.08) / 0.24)), push = ease(clamp((u - 0.42) / 0.3)), BED = 366, RX0 = 430, RX1 = 1010;
    const bx = lerp(RX0 + 30, RX1 - 40, push), by = lerp(G, BED, (bx - RX0) / (RX1 - RX0)), ang = (Math.atan2(G - BED, RX1 - RX0) * 180) / Math.PI;
    return <g>
      <rect x={170} y={118} width={1260} height={448} rx="26" fill="#e0f2fe" />
      {ground}
      <rect x={1010} y={BED} width={330} height={36} rx="6" fill="#64748b" /><rect x={1340} y={250} width={90} height={260} rx="16" fill="#2563eb" /><rect x={1352} y={270} width={60} height={70} rx="8" fill="#bfdbfe" />
      <rect x={1010} y={BED + 36} width={420} height={110} fill="#475569" />
      <Rim x={1090} y={G - 16} r={40} a={0} /><Rim x={1330} y={G - 16} r={40} a={0} />
      <path d={`M${RX0} ${G} L${RX1} ${BED} L${RX1} ${BED + 16} L${RX0 + 40} ${G}z`} fill="#a16207" />
      {/* straight lift */}
      <g opacity={1 - ease((u - 0.36) / 0.06)}><Crate x={1180} y={lerp(G - 2, BED, lift)} />
        <Arrow x1={1180} y1={lerp(G - 2, BED, lift) - 100} x2={1180} y2={lerp(G - 2, BED, lift) - 230} c={RED} w={22} o={at(u, 0.06)} />
        <Tag x={1180} y={150} text="رفعٌ مباشر: قوّةٌ كبيرة" fill={RED} o={at(u, 0.08)} /></g>
      <g opacity={at(u, 0.4)}><g transform={`rotate(${-ang} ${bx} ${by})`}><Crate x={bx} y={by} /></g>
        <Arrow x1={bx - 150} y1={by - 30 + 90 * Math.tan((ang * Math.PI) / 180) * 0} x2={bx - 70} y2={by - 30 - 80 * Math.tan((ang * Math.PI) / 180)} c={GREEN} w={9} />
        <Tag x={560} y={300} text="مستوى مائل: قوّةٌ أقلّ" fill={GREEN} /></g>
      <Note text="المستوى المائل: سطحٌ أحدُ طرفيه أعلى من الآخر" fill={BLUE} y={170} o={at(u, 0.8)} />
    </g>;
  }
  if (m === "lever") {
    const PX = 1000, PY = 436, th = lerp(20, -12, ease(clamp((u - 0.3) / 0.3))), r = (th * Math.PI) / 180;
    const end = (d: number) => [PX + d * Math.cos(r), PY + d * Math.sin(r)];
    const [rx, ry] = end(190), [lx, ly] = end(-560);
    return <g>
      <rect x={170} y={118} width={1260} height={448} rx="26" fill="#ecfccb" />
      {ground}
      <path d={`M${PX} ${PY} L${PX - 70} ${G} H${PX + 70}z`} fill="#475569" />
      <g transform={`rotate(${th} ${PX} ${PY})`}><rect x={PX - 580} y={PY - 22} width={800} height={20} rx="8" fill="#92400e" /></g>
      <g transform={`translate(${rx + 60 * Math.sin(r)} ${ry - 60 * Math.cos(r)}) rotate(${th})`}>
        <path d="M-80 40 Q-96 -30 -30 -52 Q30 -70 78 -24 Q100 20 80 40z" fill="#78716c" stroke="#44403c" strokeWidth="4" /><path d="M-40 -30 q20 -10 40 0" stroke="#a8a29e" strokeWidth="5" fill="none" />
      </g>
      <Emo x={lx + 20} y={ly - 70} s={70}>👇</Emo>
      <Arrow x1={lx - 70} y1={ly - 110} x2={lx - 70} y2={ly - 20} c={BLUE} w={9} o={at(u, 0.24)} label="قوّةٌ صغيرة" ly={-20} fs={19} />
      <Tag x={PX} y={G + 34} text="نقطةُ الارتكاز" fill={RED} o={at(u, 0.12)} />
      <Tag x={rx + 40} y={ry - 160} text="ثقلٌ كبير" fill={SLATE} o={at(u, 0.16)} />
      <Note text="الرافعة: ساقٌ تتحرّكُ حولَ نقطةِ الارتكاز" fill={GREEN} y={160} o={at(u, 0.74)} />
    </g>;
  }
  if (m === "pulley") {
    const pull = ease(clamp((u - 0.18) / 0.5)), d = 240 * pull, PX = 800, WY = 168, fy = 470 - d, hy = 280 + d;
    return <g>
      <rect x={170} y={118} width={1260} height={448} rx="26" fill="#dbeafe" />
      {ground}
      <rect x={PX - 8} y={WY} width={16} height={G - WY} fill="#94a3b8" />
      <line x1={PX - 26} y1={WY} x2={PX - 26} y2={fy} stroke="#78350f" strokeWidth="4" /><line x1={PX - 26} y1={fy + 100} x2={PX - 26} y2={G - 40} stroke="#78350f" strokeWidth="4" />
      <line x1={PX + 26} y1={WY} x2={PX + 26} y2={hy + 10} stroke="#78350f" strokeWidth="4" />
      <g transform={`translate(${PX} ${WY}) rotate(${-d * 2})`}><circle r={28} fill="#e2e8f0" stroke="#475569" strokeWidth="6" /><path d="M-20 0 H20 M0 -20 V20" stroke="#475569" strokeWidth="4" /><circle r={6} fill="#475569" /></g>
      <g transform={`translate(${PX - 26 - 180} ${fy})`}>
        <rect width={180} height={34} fill="#111" /><rect y={34} width={180} height={33} fill="#fff" /><rect y={67} width={180} height={33} fill="#007a3d" />
        <path d="M180 0 L80 50 L180 100z" fill="#ce1126" transform="scale(-1 1) translate(-180 0)" />
        <circle cx={34} cy={50} r={9} fill="#fff" />
      </g>
      <Emo x={PX + 26} y={hy + 30} s={62}>✊</Emo>
      <Arrow x1={PX + 110} y1={hy - 80} x2={PX + 110} y2={hy + 30} c={BLUE} w={9} o={pull > 0.02 && pull < 0.98 ? 1 : 0.4} label="أسحبُ إلى الأسفل" ly={0} fs={19} />
      <Arrow x1={PX - 330} y1={fy + 120} x2={PX - 330} y2={fy + 10} c={GREEN} w={9} o={pull > 0.02 && pull < 0.98 ? 1 : 0.4} label="يرتفعُ العلم" ly={0} fs={19} />
      <Tag x={PX + 170} y={WY} text="البكرة" fill={RED} o={at(u, 0.06)} />
      <Note text="البكرة: دولابٌ يلتفُّ حولَه حبل" fill={BLUE} y={600} o={at(u, 0.78)} />
    </g>;
  }
  if (m === "wheel") {
    const roll = ease(clamp((u - 0.36) / 0.4)), cx = lerp(1180, 420, roll), spin = -roll * 760, sp = t * 90;
    return <g>
      <rect x={170} y={118} width={1260} height={448} rx="26" fill="#fef9c3" />
      {ground}
      <g opacity={at(u, 0.02)}>
        <rect x={640} y={232} width={320} height={22} rx="10" fill="#64748b" />
        <g transform="translate(640 243) scale(.38 1)"><Rim x={0} y={0} r={98} a={sp} /></g>
        <g transform="translate(960 243) scale(.38 1)"><Rim x={0} y={0} r={98} a={sp} /></g>
        <Tag x={470} y={243} text="العجلة" fill={ORANGE} o={at(u, 0.08)} />
        <Tag x={800} y={196} text="المحور" fill={BLUE} o={at(u, 0.14)} />
      </g>
      <g opacity={at(u, 0.34)}>
        <rect x={cx - 150} y={G - 120} width={300} height={56} rx="8" fill="#ef4444" stroke="#991b1b" strokeWidth="4" />
        <Crate x={cx} y={G - 120} w={130} h={96} />
        <Rim x={cx - 95} y={G - 40} r={38} a={spin} /><Rim x={cx + 95} y={G - 40} r={38} a={spin} />
        <rect x={cx - 100} y={G - 46} width={200} height={10} fill="#475569" />
      </g>
      <Note text="العجلةُ والمحور: قرصٌ مستديرٌ متّصلٌ بعمودٍ في مركزِه" fill={ORANGE} y={604} o={at(u, 0.76)} />
    </g>;
  }
  // screw: turned by a screwdriver, it goes down into the wood
  const go = ease(clamp((u - 0.14) / 0.56)), SY = lerp(250, 400, go), ph = (go * 10) % 1;
  return <g>
    <rect x={170} y={118} width={1260} height={448} rx="26" fill="#f5f5f4" />
    <rect x={480} y={430} width={640} height={136} fill="#d6a75c" stroke="#92400e" strokeWidth="4" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M480 ${458 + i * 28} Q800 ${448 + i * 28} 1120 ${462 + i * 28}`} stroke="#b07d3a" strokeWidth="3" fill="none" />)}
    <defs><clipPath id="scr-c"><rect x={760} y={SY} width={80} height={200} /></clipPath><clipPath id="scr-w"><rect x={150} y={100} width={1300} height={330} /></clipPath></defs>
    <g clipPath="url(#scr-w)">
      <path d={`M770 ${SY} V${SY + 170} L800 ${SY + 210} L830 ${SY + 170} V${SY}z`} fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
      <g clipPath="url(#scr-c)">{Array.from({ length: 9 }, (_, i) => <line key={i} x1={768} y1={SY + (i + ph) * 22} x2={832} y2={SY + (i + ph) * 22 - 14} stroke="#64748b" strokeWidth="5" />)}</g>
      <path d={`M740 ${SY} H860 L840 ${SY - 30} H760z`} fill="#94a3b8" stroke="#64748b" strokeWidth="3" />
      <rect x={792} y={SY - 150} width={16} height={120} fill="#64748b" />
      <rect x={770} y={SY - 300} width={60} height={160} rx="24" fill="#f97316" stroke="#c2410c" strokeWidth="4" />
    </g>
    <path d={`M700 ${SY - 230} A110 40 0 1 0 900 ${SY - 230}`} stroke={BLUE} strokeWidth="7" fill="none" opacity={go > 0 && go < 1 ? 1 : 0.3} markerEnd="" />
    <path d={`M900 ${SY - 230} l-6 -22 l24 12z`} fill={BLUE} opacity={go > 0 && go < 1 ? 1 : 0.3} />
    <Tag x={1100} y={300} text="أُديرُ البرغيَّ فينزلُ في الخشب" fill={BLUE} o={at(u, 0.2)} />
    <Note text="البرغي: مسمارٌ لولبيٌّ يُلَفُّ فيخترقُ الأشياءَ ويثبّتُها" fill={PURPLE} y={604} o={at(u, 0.76)} />
  </g>;
}

export function SciG3Insert({ p, t, dur }: { p: SciG3Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  let body: React.ReactElement;
  switch (p.kind) {
    case "fchain": body = <FChain items={p.items} dec={p.dec} title={p.title} u={u} t={t} />; break;
    case "fweb": body = <FWeb nodes={p.nodes} edges={p.edges} path={p.path} title={p.title} u={u} t={t} />; break;
    case "eco": body = <Eco biome={p.biome} life={p.life} non={p.non} title={p.title} night={p.night} u={u} t={t} />; break;
    case "matter": body = p.phase === "pour" ? <Pour u={u} t={t} /> : p.phase === "gas" ? <GasBox u={u} t={t} /> : <Three show={p.show} ex={p.ex} u={u} t={t} />; break;
    case "pans": body = <Pans obj={p.obj} w={p.w} unit={p.unit} b={p.b} m={p.m} u={u} />; break;
    case "nspring": body = <NSpring items={p.items} u={u} />; break;
    case "sep": body = <Sep method={p.method} title={p.title} u={u} t={t} />; break;
    default: body = <Mach m={p.m} u={u} t={t} />;
  }
  return <g><Panel />{body}</g>;
}
