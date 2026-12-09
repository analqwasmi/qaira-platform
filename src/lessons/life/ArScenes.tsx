"use client";
/* Arabic lesson films: the story pictures («tale»). A painted scene fills the frame (an old city at dusk, a temple, a
 * great fire, the sea and a storm, a night sky, a child's room by moonlight, a valley floor, Jordan's spring hills, a
 * grandmother's kitchen, a honeycomb, a garden, a school yard with the flag, wheat fields, Aqaba's shore, space, the
 * desert, rain, snow, a hillside town, a library, a stage, a museum, a forest, a pond, under the sea, an old market and
 * a palace hall), the camera drifting over it, and the story's things (emoji) come in and move: pop, float, walk, fly,
 * swim, sway, fall, glow, shake, spin, grow, bounce. Prophets and companions are never drawn: the story is told by the
 * narrator over the places and things. Drawn in SVG on the 1600 × 900 frame. */
import type { ReactNode } from "react";
import { clamp, ease } from "./MulInsert";
import { Emo } from "./SciArt";
import { at, lerp } from "./SciInsert2";

export type Mv = "pop" | "float" | "walk" | "fly" | "swim" | "sway" | "fall" | "glow" | "shake" | "spin" | "grow" | "bounce";
export type TaleItem = { e: string; x: number; y: number; s?: number; a?: number; b?: number; m?: Mv; to?: [number, number]; n?: string; f?: boolean };
export type TaleProp = { kind: "tale"; bg: string; items?: TaleItem[]; cap?: string; zoom?: "in" | "out" | "left" | "right"; fx?: "cool" | "flood" | "dawn" | "dusk" | "eve" };   // "eve": the scene in the evening (dimmed behind the items)

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mixc = (a: string, b: string, f: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp(f))).join(",")})`;
};
const Grad = ({ id, c, h = false }: { id: string; c: string[]; h?: boolean }) =>
  <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((x, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={x} />)}</linearGradient>;
const Bg = ({ id, c }: { id: string; c: string[] }) => <><defs><Grad id={id} c={c} /></defs><rect x={-200} y={-200} width={2000} height={1300} fill={`url(#${id})`} /></>;
const Fill = ({ c, y = 0, h = 1100, o = 1 }: { c: string; y?: number; h?: number; o?: number }) => <rect x={-200} y={y} width={2000} height={h} fill={c} opacity={o} />;
const Stars = ({ n = 90, t, h = 560 }: { n?: number; t: number; h?: number }) => <>{Array.from({ length: n }, (_, i) =>
  <circle key={i} cx={rnd(i) * 1700 - 50} cy={rnd(i + 99) * h} r={rnd(i + 7) * 1.9 + 0.6} fill="#fff" opacity={0.35 + 0.55 * Math.abs(Math.sin(t * 1.3 + i))} />)}</>;
const Cloud = ({ x, y, s = 1, c = "#fff", o = 0.92 }: { x: number; y: number; s?: number; c?: string; o?: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill={c}><ellipse cx={0} cy={6} rx={100} ry={34} /><circle cx={-46} cy={-12} r={40} /><circle cx={16} cy={-30} r={52} /><circle cx={66} cy={-6} r={34} /></g>;
const Clouds = ({ t, c = "#fff", o = 0.9, y = 150, n = 4, sp = 8 }: { t: number; c?: string; o?: number; y?: number; n?: number; sp?: number }) => <>{Array.from({ length: n }, (_, i) =>
  <Cloud key={i} x={((rnd(i + 3) * 1900 + t * sp * (0.6 + rnd(i) * 0.8)) % 2100) - 250} y={y + rnd(i + 11) * 120} s={0.7 + rnd(i + 5) * 0.8} c={c} o={o} />)}</>;
const Sun = ({ x, y, r = 70, c = "#ffd45c" }: { x: number; y: number; r?: number; c?: string }) => <g>
  <circle cx={x} cy={y} r={r * 2.6} fill="url(#ar-sunglow)" /><circle cx={x} cy={y} r={r} fill={c} /></g>;
const Moon = ({ x, y, r = 70 }: { x: number; y: number; r?: number }) => <g>
  <circle cx={x} cy={y} r={r * 2.8} fill="url(#ar-moonglow)" /><circle cx={x} cy={y} r={r} fill="#f6f1dc" />
  <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#e3dcbf" /><circle cx={x + r * 0.28} cy={y + r * 0.3} r={r * 0.13} fill="#e3dcbf" /><circle cx={x + r * 0.15} cy={y - r * 0.42} r={r * 0.09} fill="#e3dcbf" /></g>;
/** a band of water or land whose top edge waves */
const wave = (y: number, t: number, amp: number, len: number, sp: number, ph = 0) => {
  let d = `M-200 ${y}`;
  for (let x = -200; x <= 1800; x += 40) d += ` L${x} ${(y + Math.sin(((x + t * sp) / len) * Math.PI * 2 + ph) * amp).toFixed(1)}`;
  return d + " L1800 1200 L-200 1200Z";
};
const Wave = ({ y, c, t, amp = 12, len = 260, sp = 40, o = 1, ph = 0 }: { y: number; c: string; t: number; amp?: number; len?: number; sp?: number; o?: number; ph?: number }) =>
  <path d={wave(y, t, amp, len, sp, ph)} fill={c} opacity={o} />;
const Hill = ({ d, c, o = 1 }: { d: string; c: string; o?: number }) => <path d={d} fill={c} opacity={o} />;
const Rain = ({ t, n = 140, c = "#d6e6ff", o = 0.55 }: { t: number; n?: number; c?: string; o?: number }) => <g stroke={c} strokeWidth="2.4" opacity={o} strokeLinecap="round">{Array.from({ length: n }, (_, i) => {
  const y = ((rnd(i) * 1100 + t * 1100 * (0.8 + rnd(i + 3) * 0.5)) % 1150) - 100, x = rnd(i + 5) * 1900 - 150 - y * 0.18;
  return <line key={i} x1={x} y1={y} x2={x - 9} y2={y + 44} />;
})}</g>;
const Snow = ({ t, n = 110 }: { t: number; n?: number }) => <g fill="#fff">{Array.from({ length: n }, (_, i) => {
  const y = ((rnd(i) * 1000 + t * 70 * (0.6 + rnd(i + 3) * 0.8)) % 1050) - 60, x = rnd(i + 5) * 1700 - 50 + Math.sin(t + i) * 22;
  return <circle key={i} cx={x} cy={y} r={2 + rnd(i + 9) * 4} opacity={0.65 + rnd(i) * 0.35} />;
})}</g>;
const Palm = ({ x, y, s = 1, c = "#2f5d2a", tr = "#7a5230", t = 0 }: { x: number; y: number; s?: number; c?: string; tr?: string; t?: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-8 0 Q-2 -120 18 -230 L30 -228 Q12 -120 10 0Z" fill={tr} />
    {[-150, -110, -60, -20, 25].map((a, i) => <path key={i} d="M24 -230 Q90 -270 150 -215 Q90 -248 24 -226Z" fill={c} transform={`rotate(${a + 60 + Math.sin(t * 1.5 + i) * 3} 24 -230)`} />)}
  </g>;
const Tree = ({ x, y, s = 1, c = "#3f7d3a", c2 = "#5c9e4c", t = 0 }: { x: number; y: number; s?: number; c?: string; c2?: string; t?: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 0.9 + x) * 1.2})`}>
    <path d="M-12 0 L-8 -110 L8 -110 L12 0Z" fill="#6b4a2e" />
    <circle cx={0} cy={-150} r={70} fill={c} /><circle cx={-50} cy={-118} r={48} fill={c} /><circle cx={52} cy={-120} r={50} fill={c} />
    <circle cx={-18} cy={-170} r={34} fill={c2} opacity=".8" /><circle cx={30} cy={-140} r={26} fill={c2} opacity=".7" />
  </g>;
const Pine = ({ x, y, s = 1, c = "#1f5135", snow = false }: { x: number; y: number; s?: number; c?: string; snow?: boolean }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-8} y={-30} width={16} height={30} fill="#5b3b22" />
    {[0, 1, 2].map((k) => <g key={k}><path d={`M0 ${-200 + k * 52} L${70 + k * 18} ${-90 + k * 52} L${-70 - k * 18} ${-90 + k * 52}Z`} fill={c} />
      {snow && <path d={`M0 ${-200 + k * 52} L${28 + k * 8} ${-156 + k * 52} L${-28 - k * 8} ${-156 + k * 52}Z`} fill="#fff" />}</g>)}</g>;
const Flower = ({ x, y, c, s = 1, t = 0 }: { x: number; y: number; c: string; s?: number; t?: number }) =>
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.6 + x) * 4})`}>
    <path d="M0 0 Q-4 -40 0 -70" stroke="#3b7a2a" strokeWidth="4" fill="none" />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-84} rx={9} ry={15} fill={c} transform={`rotate(${a} 0 -70)`} />)}
    <circle cx={0} cy={-70} r={7} fill="#fbbf24" /></g>;
const Grass = ({ y, n = 90, c = "#3f8a2f", h = 60, t = 0, x0 = -100, x1 = 1700 }: { y: number; n?: number; c?: string; h?: number; t?: number; x0?: number; x1?: number }) =>
  <g fill={c}>{Array.from({ length: n }, (_, i) => {
    const x = x0 + (i / n) * (x1 - x0) + rnd(i) * 14, hh = h * (0.6 + rnd(i + 2) * 0.8), sw = Math.sin(t * 1.8 + i * 0.7) * 6;
    return <path key={i} d={`M${x - 5} ${y} Q${x + sw * 0.5} ${y - hh * 0.6} ${x + sw} ${y - hh} Q${x + 3} ${y - hh * 0.5} ${x + 5} ${y}Z`} />;
  })}</g>;
const Bird = ({ x, y, s = 1, t }: { x: number; y: number; s?: number; t: number }) => {
  const f = Math.sin(t * 9 + x) * 10;
  return <path d={`M${x - 22 * s} ${y + f * 0.3 * s} Q${x - 10 * s} ${y - 10 * s + f * 0.4} ${x} ${y} Q${x + 10 * s} ${y - 10 * s + f * 0.4} ${x + 22 * s} ${y + f * 0.3 * s}`} stroke="#1f2937" strokeWidth={3 * s} fill="none" strokeLinecap="round" />;
};
const Rays = ({ x, y, n = 6, c = "#fff7d6", o = 0.14, t, spread = 600 }: { x: number; y: number; n?: number; c?: string; o?: number; t: number; spread?: number }) => <g opacity={o}>
  {Array.from({ length: n }, (_, i) => { const dx = (i - (n - 1) / 2) * (spread / n) + Math.sin(t * 0.4 + i) * 20;
    return <path key={i} d={`M${x + dx * 0.15 - 18} ${y} L${x + dx * 0.15 + 18} ${y} L${x + dx + 70} 1000 L${x + dx - 70} 1000Z`} fill={c} />; })}</g>;
const Dust = ({ t, n = 40, c = "#ffe9b0", area = [0, 0, 1600, 900] }: { t: number; n?: number; c?: string; area?: number[] }) => <g fill={c}>{Array.from({ length: n }, (_, i) =>
  <circle key={i} cx={area[0] + ((rnd(i) * area[2] + Math.sin(t * 0.5 + i) * 30) % area[2])} cy={area[1] + ((rnd(i + 4) * area[3] - t * 8 * rnd(i + 1)) % area[3] + area[3]) % area[3]} r={1.5 + rnd(i + 2) * 2.5} opacity={0.25 + 0.3 * Math.sin(t + i)} />)}</g>;
/** a flat-roofed house of the old towns */
const House = ({ x, y, w, h, c, lit, t, i }: { x: number; y: number; w: number; h: number; c: string; lit?: boolean; t: number; i: number }) => <g>
  <rect x={x} y={y - h} width={w} height={h} fill={c} /><rect x={x - 4} y={y - h - 8} width={w + 8} height={10} fill={c} opacity=".85" />
  {lit && <rect x={x + w * 0.3} y={y - h * 0.65} width={w * 0.18} height={h * 0.22} rx="3" fill="#ffcf6b" opacity={0.7 + 0.3 * Math.sin(t * 2 + i)} />}
  {w > 90 && <path d={`M${x + w * 0.62} ${y} v${-h * 0.34} a${w * 0.1} ${w * 0.1} 0 0 1 ${w * 0.2} 0 v${h * 0.34}Z`} fill="#000" opacity=".35" />}
</g>;
const Flag = ({ x, y, s = 1, t }: { x: number; y: number; s?: number; t: number }) => {
  const w = (k: number) => Math.sin(t * 4 - k * 2.4) * 8 * k;
  const pt = (fx: number, fy: number) => `${x + fx * 220 * s} ${y + fy * 140 * s + w(fx)}`;
  const band = (y0: number, y1: number) => `M${pt(0, y0)} L${pt(0.5, y0)} L${pt(1, y0)} L${pt(1, y1)} L${pt(0.5, y1)} L${pt(0, y1)}Z`;
  return <g>
    <rect x={x - 8 * s} y={y - 10 * s} width={9 * s} height={440 * s} fill="#9ca3af" /><circle cx={x - 3.5 * s} cy={y - 14 * s} r={9 * s} fill="#d4a017" />
    <path d={band(0, 1 / 3)} fill="#111" /><path d={band(1 / 3, 2 / 3)} fill="#fff" /><path d={band(2 / 3, 1)} fill="#007a3d" />
    <path d={`M${pt(0, 0)} L${pt(0.42, 0.5)} L${pt(0, 1)}Z`} fill="#ce1126" />
    <circle cx={x + 0.15 * 220 * s} cy={y + 0.5 * 140 * s + w(0.15)} r={9 * s} fill="#fff" />
  </g>;
};
const Books = ({ x, y, w, h, i0 = 0 }: { x: number; y: number; w: number; h: number; i0?: number }) => {
  const C = ["#b91c1c", "#1d4ed8", "#047857", "#b45309", "#7c3aed", "#be185d", "#0f766e", "#a16207"];
  let cx = x; const out: ReactNode[] = [];
  for (let k = 0; cx < x + w - 20; k++) { const bw = 18 + rnd(i0 + k) * 22, bh = h * (0.7 + rnd(i0 + k + 50) * 0.3);
    out.push(<rect key={k} x={cx} y={y - bh} width={bw} height={bh} rx="3" fill={C[(i0 + k) % C.length]} />, <rect key={`g${k}`} x={cx + 3} y={y - bh + 12} width={bw - 6} height={4} fill="#fde68a" opacity=".6" />); cx += bw + 3; }
  return <g>{out}</g>;
};
const Lantern = ({ x, y, t, s = 1 }: { x: number; y: number; t: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.2 + x) * 3})`}>
  <line x1={0} y1={-60} x2={0} y2={0} stroke="#3f2d1d" strokeWidth="3" /><circle cx={0} cy={26} r={60} fill="url(#ar-glow)" opacity=".5" />
  <path d="M-16 0 h32 l8 18 v20 l-8 18 h-32 l-8 -18 v-20Z" fill="#f59e0b" stroke="#7c4a12" strokeWidth="3" /><rect x={-6} y={8} width={12} height={36} fill="#fff7d6" opacity=".8" /></g>;

/* ================================================================ scenes */
function Scene({ name, t, u, fx }: { name: string; t: number; u: number; fx?: TaleProp["fx"] }) {
  switch (name) {
    case "city": {   // an old city of mud-brick houses at dusk
      const far = Array.from({ length: 16 }, (_, i) => ({ x: -60 + i * 112 + rnd(i) * 30, w: 80 + rnd(i + 1) * 60, h: 90 + rnd(i + 2) * 110 }));
      const near = Array.from({ length: 9 }, (_, i) => ({ x: -80 + i * 205 + rnd(i + 20) * 40, w: 140 + rnd(i + 21) * 70, h: 170 + rnd(i + 22) * 150 }));
      return <g><Bg id="ar-city" c={["#2a1b4d", "#8e3b5a", "#e0774a", "#f7b267"]} /><Sun x={1180} y={560} r={92} c="#ffcf7a" />
        <Hill d="M-200 640 Q200 560 600 610 T1800 590 V1200 H-200Z" c="#7a4152" o={0.8} />
        {far.map((h, i) => <House key={i} x={h.x} y={660} w={h.w} h={h.h} c="#8b4a3f" lit={i % 3 === 0} t={t} i={i} />)}
        <Palm x={260} y={720} s={1.1} c="#3a2430" tr="#2e1c22" t={t} /><Palm x={1420} y={730} s={1.25} c="#3a2430" tr="#2e1c22" t={t} />
        {near.map((h, i) => <House key={i} x={h.x} y={780} w={h.w} h={h.h} c="#5b2d2a" lit={i % 2 === 1} t={t} i={i + 30} />)}
        <Fill c="#3b211f" y={770} /></g>;
    }
    case "temple": {   // a dim hall of stone columns, light falling from high windows
      return <g><Bg id="ar-tmp" c={["#140f0b", "#2c2016", "#3d2c1c"]} />
        {Array.from({ length: 9 }, (_, r) => <line key={r} x1={-200} y1={120 + r * 62} x2={1800} y2={120 + r * 62} stroke="#000" strokeOpacity=".25" strokeWidth="3" />)}
        {[240, 600, 1000, 1360].map((x, i) => <rect key={i} x={x - 50} y={70} width={100} height={70} rx="8" fill="#ffe7a8" opacity={0.55 + 0.1 * Math.sin(t + i)} />)}
        <Rays x={420} y={110} n={4} t={t} o={0.1} spread={300} /><Rays x={1180} y={110} n={4} t={t} o={0.1} spread={300} />
        {[120, 420, 800, 1180, 1480].map((x, i) => <g key={i}><defs><Grad id={`ar-col${i}`} h c={["#4a3723", "#9c7d57", "#5a4330"]} /></defs>
          <rect x={x - 58} y={150} width={116} height={600} fill={`url(#ar-col${i})`} /><rect x={x - 78} y={130} width={156} height={34} rx="6" fill="#8c6d49" /><rect x={x - 78} y={740} width={156} height={30} rx="6" fill="#6e5437" />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={x - 36 + k * 24} y1={170} x2={x - 36 + k * 24} y2={735} stroke="#3a2a1a" strokeOpacity=".4" strokeWidth="3" />)}</g>)}
        <path d="M-200 770 H1800 V1200 H-200Z" fill="#2a1d13" />
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={800 + (i - 6) * 60} y1={770} x2={800 + (i - 6) * 300} y2={1000} stroke="#000" strokeOpacity=".35" strokeWidth="3" />)}
        <Dust t={t} n={50} /></g>;
    }
    case "fire": {   // a great fire at night; with fx "cool" it turns calm and cool, and a garden glow grows round it
      const cool = fx === "cool" ? at(u, 0.45, 0.25) : 0, fl = (k: number) => 1 + Math.sin(t * 9 + k * 1.7) * 0.06 + Math.sin(t * 5.3 + k) * 0.04;
      const flame = (x: number, h: number, w: number, c: string, k: number) => { const s = fl(k) * (1 - cool * 0.45), sway = Math.sin(t * 4 + k) * 14;
        return <path key={k} d={`M${x - w} 700 Q${x - w * 1.1} ${700 - h * 0.5 * s} ${x + sway} ${700 - h * s} Q${x + w * 1.1} ${700 - h * 0.5 * s} ${x + w} 700Z`} fill={c} opacity={0.9} />; };
      return <g><Bg id="ar-fire" c={["#08060d", "#1d0b09", "#3a1206"]} /><Stars t={t} n={50} h={300} />
        <rect x={-200} y={-200} width={2000} height={1300} fill="#7dd3fc" opacity={cool * 0.18} />
        <circle cx={800} cy={600} r={520} fill="url(#ar-fireglow)" opacity={0.9 * (1 - cool)} />
        <circle cx={800} cy={600} r={520} fill="url(#ar-coolglow)" opacity={cool} />
        <Fill c="#1a0d08" y={690} />
        {[[620, 380, 120], [980, 420, 130], [800, 560, 170], [700, 470, 110], [900, 500, 120]].map(([x, h, w], k) => flame(x, h, w, mixc("#ff3d00", "#38bdf8", cool), k))}
        {[[640, 300, 80], [960, 330, 85], [800, 440, 115], [720, 360, 70], [880, 390, 80]].map(([x, h, w], k) => flame(x, h, w, mixc("#ff9100", "#7dd3fc", cool), k + 5))}
        {[[800, 300, 70], [740, 220, 45], [860, 240, 50]].map(([x, h, w], k) => flame(x, h, w, mixc("#ffd54f", "#e0f2fe", cool), k + 10))}
        {Array.from({ length: 40 }, (_, i) => { const y = 700 - ((t * 120 * (0.5 + rnd(i)) + rnd(i + 3) * 600) % 650);
          return <circle key={i} cx={560 + rnd(i + 1) * 480 + Math.sin(t * 2 + i) * 20} cy={y} r={2 + rnd(i + 2) * 3} fill={cool > 0.5 ? "#e0f2fe" : "#ffb74d"} opacity={(1 - (700 - y) / 650) * 0.9} />; })}
        {cool > 0 && <g opacity={cool}>{[[470, 700, "#f472b6"], [560, 715, "#fde047"], [1040, 712, "#c084fc"], [1130, 700, "#fb7185"], [640, 720, "#fff"], [960, 722, "#fde047"]].map(([x, y, c], i) =>
          <Flower key={i} x={x as number} y={y as number} c={c as string} s={1.2} t={t} />)}<Grass y={730} n={60} x0={380} x1={1220} c="#3f9a3a" h={50} t={t} /></g>}
      </g>;
    }
    case "sea": {
      return <g><Bg id="ar-sea" c={["#69b8f0", "#bfe4ff", "#eaf6ff"]} /><Sun x={1250} y={200} r={64} /><Clouds t={t} y={130} />
        <Hill d="M-200 520 Q150 440 420 500 T900 480 T1800 500 V1200 H-200Z" c="#7ea6c4" o={0.7} />
        <defs><Grad id="ar-seaw" c={["#2b8fd0", "#145f97", "#0b3f69"]} /></defs>
        <Wave y={520} c="url(#ar-seaw)" t={t} amp={6} len={300} sp={30} />
        <Wave y={600} c="#1c74b3" t={t} amp={10} len={240} sp={50} o={0.6} ph={1} />
        <Wave y={700} c="#145f97" t={t} amp={14} len={200} sp={70} o={0.7} ph={2} />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${(rnd(i) * 1800 + t * 30) % 1800 - 100} ${560 + rnd(i + 2) * 260} q20 -10 40 0`} stroke="#e0f2fe" strokeWidth="3" fill="none" opacity=".7" />)}
        <Bird x={400 + Math.sin(t * 0.3) * 60} y={250} t={t} /><Bird x={470 + Math.sin(t * 0.3) * 60} y={280} s={0.8} t={t} /></g>;
    }
    case "storm": {   // dark sky, lightning, rain and big waves; fx "flood" raises the water
      const flash = (Math.sin(t * 1.7) > 0.97 || Math.sin(t * 2.3 + 1) > 0.985) ? 1 : 0, lvl = fx === "flood" ? ease(clamp(u / 0.8)) * 220 : 0;
      return <g><Bg id="ar-storm" c={["#121826", "#2b3647", "#4b5a6e"]} />
        <rect x={-200} y={-200} width={2000} height={1300} fill="#e0e7ff" opacity={flash * 0.35} />
        {flash > 0 && <path d="M1050 60 L1000 220 L1050 210 L980 400" stroke="#fff" strokeWidth="6" fill="none" />}
        <Clouds t={t} c="#1f2733" o={0.95} y={90} n={7} sp={30} /><Clouds t={t + 40} c="#3a4658" o={0.85} y={170} n={6} sp={45} />
        <Hill d="M-200 560 Q300 480 700 540 T1800 520 V1200 H-200Z" c="#26303d" o={0.8} />
        <Wave y={600 - lvl} c="#1e3a52" t={t} amp={26} len={260} sp={110} />
        <Wave y={660 - lvl} c="#173049" t={t} amp={32} len={220} sp={150} ph={1.3} />
        <Wave y={740 - lvl} c="#10253a" t={t} amp={36} len={190} sp={190} ph={2.1} />
        {Array.from({ length: 18 }, (_, i) => { const x = (rnd(i) * 1900 - t * 160 * (0.6 + rnd(i + 1))) % 1900; const xx = x < -150 ? x + 1900 : x;
          return <path key={i} d={`M${xx - 150} ${640 + rnd(i + 4) * 180 - lvl} q30 -22 60 0 q-20 -6 -36 4`} stroke="#dbeafe" strokeWidth="4" fill="none" opacity=".75" />; })}
        <Rain t={t} n={170} /></g>;
    }
    case "night": {
      return <g><Bg id="ar-night" c={["#040818", "#0f1d47", "#263c79"]} /><Stars t={t} n={130} h={620} /><Moon x={1200} y={230} r={78} />
        <Hill d="M-200 680 Q250 560 620 650 T1200 620 T1800 650 V1200 H-200Z" c="#0b1530" />
        <Hill d="M-200 760 Q400 680 900 740 T1800 720 V1200 H-200Z" c="#070e22" /></g>;
    }
    case "room": {   // a child's room at night, the moon in the open window
      const cur = Math.sin(t * 0.8) * 6;
      return <g><Bg id="ar-room" c={["#3b2f4f", "#4e3f63", "#5c4a6d"]} />
        <rect x={720} y={110} width={560} height={480} rx="12" fill="#0b1636" /><g clipPath="url(#ar-win)"><rect x={720} y={110} width={560} height={480} fill="url(#ar-roomsky)" /><Stars t={t} n={40} h={480} /><Moon x={1080} y={250} r={70} /></g>
        <defs><clipPath id="ar-win"><rect x={720} y={110} width={560} height={480} rx="12" /></clipPath><Grad id="ar-roomsky" c={["#06102b", "#1c3270"]} /></defs>
        <rect x={720} y={110} width={560} height={480} rx="12" fill="none" stroke="#e8dcc4" strokeWidth="18" /><line x1={1000} y1={110} x2={1000} y2={590} stroke="#e8dcc4" strokeWidth="12" /><line x1={720} y1={350} x2={1280} y2={350} stroke="#e8dcc4" strokeWidth="12" />
        <path d={`M690 90 Q${740 + cur} 350 700 620 L640 620 Q${660 + cur} 340 630 90Z`} fill="#c084fc" opacity=".85" /><path d={`M1310 90 Q${1260 - cur} 350 1300 620 L1360 620 Q${1340 - cur} 340 1370 90Z`} fill="#c084fc" opacity=".85" />
        <rect x={600} y={84} width={800} height={14} rx="7" fill="#a78bfa" />
        <path d="M720 590 L1280 590 L1500 900 L500 900Z" fill="#fef3c7" opacity=".07" />
        <rect x={-200} y={640} width={2000} height={600} fill="#3a2d47" />
        <rect x={60} y={560} width={460} height={140} rx="18" fill="#f9a8d4" /><rect x={60} y={520} width={150} height={70} rx="26" fill="#fdf2f8" /><rect x={40} y={480} width={30} height={250} rx="8" fill="#8b5e3c" />
        <circle cx={1460} cy={470} r={120} fill="url(#ar-glow)" opacity={0.55} /><path d="M1430 520 h60 l-12 -50 h-36Z" fill="#fde68a" /><rect x={1452} y={520} width={16} height={90} fill="#7c5a3a" /><rect x={1390} y={610} width={140} height={30} rx="6" fill="#7c5a3a" /></g>;
    }
    case "valley": {   // the valley floor close up: soil, pebbles, tall grass and an anthill
      return <g><Bg id="ar-val" c={["#a5d8ff", "#e6f4ff", "#f5e9c9"]} /><Sun x={1300} y={150} r={50} />
        <Hill d="M-200 420 Q300 340 700 400 T1800 380 V1200 H-200Z" c="#9cc77a" o={0.8} />
        <defs><Grad id="ar-soil" c={["#c79a62", "#a67944", "#7c5631"]} /></defs><Hill d="M-200 520 Q400 490 800 520 T1800 505 V1200 H-200Z" c="url(#ar-soil)" />
        {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1700 - 50} cy={560 + rnd(i + 1) * 300} rx={10 + rnd(i + 2) * 26} ry={7 + rnd(i + 3) * 14} fill={["#9ca3af", "#b6a48a", "#8b7d6b"][i % 3]} />)}
        <path d="M640 640 Q800 520 960 640Z" fill="#8a5d34" /><ellipse cx={800} cy={600} rx={22} ry={12} fill="#3b2412" />
        <Grass y={560} n={40} x0={-100} x1={500} h={140} t={t} c="#4d8f35" /><Grass y={560} n={40} x0={1100} x1={1700} h={150} t={t} c="#4d8f35" />
        <Grass y={900} n={60} h={190} t={t} c="#2f6b25" /></g>;
    }
    case "mountain": {   // Jordan's hills in spring
      return <g><Bg id="ar-mtn" c={["#7cc4f2", "#cfeaff", "#f1f8ff"]} /><Sun x={1240} y={170} r={58} /><Clouds t={t} y={140} n={3} />
        <Hill d="M-200 470 Q100 330 420 430 T980 380 T1800 420 V1200 H-200Z" c="#9ab87d" />
        <Hill d="M-200 560 Q250 450 650 530 T1300 500 T1800 540 V1200 H-200Z" c="#6f9f4b" />
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={rnd(i + 30) * 1700 - 50} cy={600 + rnd(i + 31) * 120} rx={30 + rnd(i) * 30} ry={16 + rnd(i + 2) * 10} fill="#c9c2b0" />)}
        <Hill d="M-200 690 Q350 620 800 680 T1800 670 V1200 H-200Z" c="#4d7f33" />
        {Array.from({ length: 22 }, (_, i) => { const x = rnd(i + 60) * 1700 - 50, y = 700 + rnd(i + 61) * 160;
          return <g key={i}><ellipse cx={x} cy={y} rx={34} ry={18} fill="#557a3a" />{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x - 22 + k * 11} cy={y - 10 - (k % 2) * 6} r={4} fill="#c4b5fd" />)}</g>; })}
        <Bird x={500} y={240} t={t} s={0.9} /><Bird x={560} y={265} t={t} s={0.7} /></g>;
    }
    case "kitchen": {   // a grandmother's kitchen: tiles, shelves of jars, the glowing oven
      return <g><Bg id="ar-kit" c={["#f6e7c8", "#efd9ad"]} />
        {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i % 12) * 140 - 40} y={420 + Math.floor(i / 12) * 70} width={136} height={66} fill={i % 2 ? "#d9ecf2" : "#c6e2ea"} />)}
        <rect x={980} y={110} width={320} height={240} rx="10" fill="#bfe8ff" stroke="#8b5e3c" strokeWidth="14" /><Sun x={1200} y={180} r={34} />
        {[200, 330].map((y, k) => <g key={k}><rect x={60} y={y} width={560} height={14} fill="#8b5e3c" />
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={90 + i * 104} y={y - 70} width={64} height={70} rx="12" fill={["#fca5a5", "#fde68a", "#a7f3d0", "#c4b5fd", "#fdba74"][(i + k) % 5]} opacity=".9" /><rect x={96 + i * 104} y={y - 84} width={52} height={16} rx="4" fill="#8b5e3c" /></g>)}</g>)}
        <path d="M700 560 Q700 360 860 330 Q1020 360 1020 560Z" fill="#b5653a" /><path d="M780 560 Q780 450 860 430 Q940 450 940 560Z" fill="#2a0f05" />
        <circle cx={860} cy={520} r={110} fill="url(#ar-fireglow)" opacity={0.85 + 0.1 * Math.sin(t * 6)} /><ellipse cx={860} cy={540} rx={50} ry={16} fill="#ff9100" opacity={0.7 + 0.2 * Math.sin(t * 7)} />
        <rect x={-200} y={560} width={2000} height={600} fill="#a5753f" /><rect x={-200} y={560} width={2000} height={18} fill="#7c5631" />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${820 + i * 20} 330 q${Math.sin(t * 2 + i) * 20} -60 0 -120`} stroke="#fff" strokeWidth="6" fill="none" opacity={0.2} />)}</g>;
    }
    case "hive": {   // a honeycomb wall
      const hx = (x: number, y: number, r: number) => Array.from({ length: 6 }, (_, k) => `${x + r * Math.cos((Math.PI / 3) * k + Math.PI / 6)},${y + r * Math.sin((Math.PI / 3) * k + Math.PI / 6)}`).join(" ");
      return <g><Bg id="ar-hive" c={["#7a3e06", "#c2700f", "#7a3e06"]} />
        {Array.from({ length: 12 * 22 }, (_, i) => { const r = Math.floor(i / 22), c = i % 22, x = c * 78 + (r % 2) * 39 - 40, y = r * 68 - 20, full = rnd(i) > 0.35;
          return <g key={i}><polygon points={hx(x, y, 42)} fill={full ? "#f6b93b" : "#9a5a12"} stroke="#e58e26" strokeWidth="5" />
            {full && <ellipse cx={x - 10} cy={y - 12} rx={10} ry={6} fill="#fff7d6" opacity={0.35 + 0.2 * Math.sin(t * 2 + i)} />}</g>; })}
        <circle cx={800} cy={420} r={600} fill="url(#ar-glow)" opacity=".35" /></g>;
    }
    case "garden": {
      return <g><Bg id="ar-gdn" c={["#86cdf6", "#d7f0ff", "#f0fbff"]} /><Sun x={1280} y={160} r={56} /><Clouds t={t} y={150} n={3} />
        <Hill d="M-200 520 Q300 450 800 500 T1800 490 V1200 H-200Z" c="#8ccf6a" />
        <Tree x={180} y={560} s={1.2} t={t} /><Tree x={1430} y={570} s={1.35} t={t} c="#357a35" />
        <Hill d="M-200 620 Q400 580 800 610 T1800 600 V1200 H-200Z" c="#5fb04a" />
        {Array.from({ length: 26 }, (_, i) => <Flower key={i} x={rnd(i + 40) * 1700 - 50} y={660 + rnd(i + 41) * 220} c={["#f472b6", "#fde047", "#fb7185", "#c084fc", "#fff", "#fb923c"][i % 6]} s={0.9 + rnd(i) * 0.5} t={t} />)}
        <Grass y={900} n={80} h={70} t={t} c="#3f8a2f" /></g>;
    }
    case "school": {   // the school yard on a clear morning, the flag on its pole
      return <g><Bg id="ar-sch" c={["#6db8ef", "#c9e8ff", "#eef8ff"]} /><Sun x={260} y={170} r={54} /><Clouds t={t} y={120} n={3} />
        <rect x={520} y={250} width={1100} height={420} fill="#efe6d2" /><rect x={500} y={230} width={1140} height={30} fill="#c2410c" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={570 + (i % 6) * 170} y={300 + Math.floor(i / 6) * 150} width={110} height={90} rx="6" fill="#93c5fd" stroke="#fff" strokeWidth="6" />)}
        <rect x={1000} y={560} width={130} height={110} fill="#7c2d12" />
        <Flag x={330} y={250} s={1.05} t={t} />
        <rect x={-200} y={660} width={2000} height={600} fill="#cbb68f" /><rect x={-200} y={660} width={2000} height={12} fill="#a8916a" />
        {Array.from({ length: 10 }, (_, i) => <line key={i} x1={-100 + i * 200} y1={672} x2={-300 + i * 260} y2={1000} stroke="#b8a47c" strokeWidth="4" />)}</g>;
    }
    case "field": {   // golden wheat plains
      return <g><Bg id="ar-fld" c={["#7fc3ef", "#d6eeff", "#fff6db"]} /><Sun x={1180} y={210} r={62} /><Clouds t={t} y={140} n={3} />
        <Hill d="M-200 520 Q400 470 900 505 T1800 495 V1200 H-200Z" c="#e9c46a" /><Tree x={1360} y={540} s={0.8} t={t} />
        <Hill d="M-200 600 Q500 560 1000 590 T1800 585 V1200 H-200Z" c="#e3b04b" />
        {Array.from({ length: 70 }, (_, i) => { const x = (i / 70) * 1800 - 100, y = 700 + rnd(i) * 200, sw = Math.sin(t * 1.6 + i * 0.3) * 10;
          return <g key={i}><path d={`M${x} ${y} Q${x + sw * 0.5} ${y - 90} ${x + sw} ${y - 150}`} stroke="#c58f2a" strokeWidth="4" fill="none" /><ellipse cx={x + sw} cy={y - 165} rx={9} ry={24} fill="#d9a23b" transform={`rotate(${sw} ${x + sw} ${y - 165})`} /></g>; })}</g>;
    }
    case "beach": {   // Aqaba: the red mountains across the gulf, the turquoise sea, the sand and palms
      return <g><Bg id="ar-bch" c={["#5fb1ea", "#bfe3fb", "#f1f9ff"]} /><Sun x={300} y={170} r={56} /><Clouds t={t} y={120} n={2} />
        <Hill d="M-200 470 L120 330 L300 400 L520 300 L760 420 L980 330 L1240 410 L1480 320 L1800 420 V1200 H-200Z" c="#b5654a" />
        <Hill d="M-200 470 L200 400 L420 450 L700 380 L1000 460 L1300 400 L1800 470 V1200 H-200Z" c="#8f4a38" o={0.8} />
        <defs><Grad id="ar-bchw" c={["#2bb3c0", "#0e8fa8", "#0b6f8f"]} /></defs><Wave y={480} c="url(#ar-bchw)" t={t} amp={5} len={300} sp={30} />
        <Wave y={630} c="#43c6c9" t={t} amp={10} len={200} sp={50} o={0.6} />
        <path d={wave(690, t, 16, 340, 30)} fill="#f3dcae" /><path d={wave(690, t, 16, 340, 30)} fill="none" stroke="#fff" strokeWidth="6" opacity=".8" />
        <Palm x={1380} y={860} s={1.3} t={t} /><Palm x={1250} y={880} s={1.05} t={t} /></g>;
    }
    case "space": {
      return <g><Bg id="ar-spc" c={["#02030a", "#07122b"]} /><Stars t={t} n={180} h={900} />
        <circle cx={1250} cy={980} r={560} fill="url(#ar-earthglow)" /><circle cx={1250} cy={980} r={480} fill="#1d64b4" />
        <path d="M900 700 Q1000 600 1120 640 Q1200 700 1150 760 Q1060 800 980 760Z M1300 560 Q1420 520 1500 600 Q1480 680 1380 660Z" fill="#3f9a4a" />
        <path d={`M${780 + (t * 6) % 600} 640 q60 -20 120 0`} stroke="#fff" strokeWidth="18" strokeLinecap="round" opacity=".6" />
        <Moon x={360} y={260} r={90} /></g>;
    }
    case "desert": {
      return <g><Bg id="ar-dst" c={["#f6b26b", "#ffd9a0", "#fff0d1"]} /><Sun x={1150} y={260} r={90} c="#fff2b3" />
        <Hill d="M-200 560 Q300 440 700 540 T1500 500 T1800 520 V1200 H-200Z" c="#e8a060" />
        <Hill d="M-200 650 Q400 560 900 640 T1800 610 V1200 H-200Z" c="#d98a48" />
        <Hill d="M-200 760 Q500 680 1000 750 T1800 740 V1200 H-200Z" c="#c4733a" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-100 + i * 320} ${600 + i * 30} q80 -12 160 0`} stroke="#fff" strokeWidth="3" fill="none" opacity={0.15 + 0.1 * Math.sin(t * 3 + i)} />)}</g>;
    }
    case "rum": {   // Wadi Rum at night: red sandstone mountains under a sky full of stars
      return <g><Bg id="ar-rum" c={["#050a1e", "#1a2350", "#4a3a5e"]} /><Stars t={t} n={190} h={520} /><Moon x={1260} y={170} r={56} />
        <path d="M-200 600 L-60 330 Q-20 300 30 320 L120 250 Q170 230 210 270 L300 380 L380 300 Q430 270 470 310 L560 600Z" fill="#7a3b2e" />
        <path d="M-60 330 Q-20 300 30 320 L120 250 Q170 230 210 270 L300 380 L250 600 L-60 600Z" fill="#8f4a36" opacity=".6" />
        <path d="M1000 600 L1080 360 Q1120 320 1170 350 L1250 290 Q1300 270 1340 310 L1450 420 L1520 380 Q1580 360 1620 420 L1800 600Z" fill="#6e3528" />
        <path d="M1250 290 Q1300 270 1340 310 L1450 420 L1380 600 L1200 600Z" fill="#84422f" opacity=".6" />
        <Hill d="M-200 620 Q300 560 800 600 T1800 590 V1200 H-200Z" c="#8a4b2f" />
        <Hill d="M-200 700 Q500 640 1000 690 T1800 680 V1200 H-200Z" c="#6d3a25" />
        <Hill d="M-200 800 Q600 740 1100 790 T1800 780 V1200 H-200Z" c="#552c1c" /></g>;
    }
    case "rain": {
      return <g><Bg id="ar-rain" c={["#59677a", "#8a97a8", "#b9c3cf"]} /><Clouds t={t} c="#6b7686" y={100} n={7} sp={20} />
        <Hill d="M-200 560 Q300 480 800 540 T1800 520 V1200 H-200Z" c="#5e8f4a" /><Hill d="M-200 680 Q500 620 1000 670 T1800 660 V1200 H-200Z" c="#4b7a39" />
        {[[400, 760], [1100, 800], [760, 840]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={120} ry={22} fill="#8fb3cf" opacity=".8" />
          {[0, 1].map((k) => { const r = ((t * 40 + k * 30 + i * 13) % 60); return <ellipse key={k} cx={x - 30 + k * 50} cy={y} rx={r} ry={r * 0.25} stroke="#e0f2fe" strokeWidth="2" fill="none" opacity={1 - r / 60} />; })}</g>)}
        <Rain t={t} n={190} c="#e5edf7" o={0.6} /></g>;
    }
    case "snow": {
      return <g><Bg id="ar-snw" c={["#9fb7cf", "#d5e2ee", "#eef3f8"]} />
        <Hill d="M-200 540 Q300 440 800 520 T1800 500 V1200 H-200Z" c="#e9f0f7" /><Pine x={240} y={640} s={1.2} snow /><Pine x={1380} y={650} s={1.4} snow /><Pine x={1240} y={660} s={1} snow />
        <Hill d="M-200 680 Q500 620 1000 670 T1800 660 V1200 H-200Z" c="#fbfdff" /><Snow t={t} /></g>;
    }
    case "town": {   // a hillside town of white stone houses
      return <g><Bg id="ar-twn" c={["#7cc0ef", "#d3ecff", "#f4faff"]} /><Sun x={1290} y={170} r={52} /><Clouds t={t} y={130} n={3} />
        <Hill d="M-200 460 Q300 330 800 420 T1800 380 V1200 H-200Z" c="#c9bfa7" />
        {Array.from({ length: 60 }, (_, i) => { const x = (i % 15) * 116 - 60 + rnd(i) * 30, row = Math.floor(i / 15), y = 470 + row * 95 + rnd(i + 3) * 20, w = 80 + rnd(i + 1) * 30, h = 60 + rnd(i + 2) * 40;
          return <g key={i}><rect x={x} y={y - h} width={w} height={h} fill={["#f4efe3", "#ebe3d1", "#fbf8f0", "#e2d8c2"][i % 4]} stroke="#cfc4ac" strokeWidth="2" />
            <rect x={x + 12} y={y - h + 14} width={14} height={16} fill="#7aa5c9" /><rect x={x + w - 28} y={y - h + 14} width={14} height={16} fill="#7aa5c9" />
            {i % 7 === 0 && <rect x={x + w / 2 - 10} y={y - h - 22} width={20} height={22} fill="#9ca3af" />}</g>; })}
        <Flag x={1420} y={260} s={0.55} t={t} /></g>;
    }
    case "library": {
      return <g><Bg id="ar-lib" c={["#5b3a24", "#7a4f31"]} />
        {[150, 330, 510].map((y, k) => <g key={k}><Books x={-60} y={y} w={1720} h={150} i0={k * 37} /><rect x={-200} y={y} width={2000} height={20} fill="#3b2416" /></g>)}
        <rect x={-200} y={530} width={2000} height={600} fill="#4a2f1d" /><circle cx={800} cy={380} r={600} fill="url(#ar-glow)" opacity=".28" />
        <rect x={420} y={620} width={760} height={30} rx="8" fill="#8b5e3c" /><rect x={470} y={650} width={24} height={200} fill="#6b4a2e" /><rect x={1106} y={650} width={24} height={200} fill="#6b4a2e" /></g>;
    }
    case "stage": {   // a stage: red curtains, a spotlight, the audience's heads
      return <g><Bg id="ar-stg" c={["#120a16", "#2a1330"]} />
        <path d="M-200 640 H1800 V1200 H-200Z" fill="#6b3f1f" />{Array.from({ length: 16 }, (_, i) => <line key={i} x1={-200 + i * 130} y1={640} x2={-200 + i * 130} y2={760} stroke="#53301a" strokeWidth="4" />)}
        <path d={`M560 0 L1040 0 L${1200 + Math.sin(t) * 10} 700 L${400 + Math.sin(t) * 10} 700Z`} fill="#fff7d6" opacity=".16" /><ellipse cx={800} cy={690} rx={400} ry={46} fill="#fff7d6" opacity=".25" />
        {[0, 1].map((k) => <path key={k} d={k ? "M1800 0 H1340 Q1300 300 1390 640 Q1290 700 1260 760 H1800Z" : "M-200 0 H260 Q300 300 210 640 Q310 700 340 760 H-200Z"} fill="#b91c1c" />)}
        {[0, 1].map((k) => Array.from({ length: 6 }, (_, i) => <path key={`${k}${i}`} d={`M${k ? 1360 + i * 70 : 240 - i * 70} 0 q${k ? 10 : -10} 380 0 760`} stroke="#7f1d1d" strokeWidth="6" fill="none" />))}
        <path d="M-200 0 H1800 V90 Q800 140 -200 90Z" fill="#991b1b" />
        {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={i * 110 - 30} cy={870 + (i % 2) * 14} rx={46} ry={56} fill="#0a0610" />)}</g>;
    }
    case "museum": {
      return <g><Bg id="ar-mus" c={["#e8e0d0", "#d6cbb5"]} />
        {[[200, 180, "#b45309"], [620, 160, "#1d4ed8"], [1040, 180, "#047857"]].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width={300} height={220} fill="#7c5a3a" /><rect x={(x as number) + 16} y={(y as number) + 16} width={268} height={188} fill={["#fde68a", "#bfdbfe", "#bbf7d0"][i]} />
          <circle cx={(x as number) + 210} cy={(y as number) + 64} r={24} fill={["#f97316", "#fbbf24", "#facc15"][i]} />
          <path d={`M${(x as number) + 16} ${(y as number) + 204} L${(x as number) + 110} ${(y as number) + 100} L${(x as number) + 170} ${(y as number) + 160} L${(x as number) + 220} ${(y as number) + 120} L${(x as number) + 284} ${(y as number) + 204}Z`} fill={c as string} opacity=".8" />
          <path d={`M${(x as number) + 150} ${(y as number) - 60} L${(x as number) + 60} 900 L${(x as number) + 240} 900Z`} fill="#fff7d6" opacity=".1" /></g>)}
        <rect x={-200} y={560} width={2000} height={600} fill="#b9a789" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 150 - 100} y1={560} x2={i * 220 - 400} y2={1000} stroke="#a39072" strokeWidth="3" />)}
        <rect x={1360} y={420} width={150} height={240} fill="#f5f0e6" stroke="#cfc4ac" strokeWidth="4" /></g>;
    }
    case "forest": {
      return <g><Bg id="ar-for" c={["#8fd0e8", "#d7f0e0"]} />
        {Array.from({ length: 9 }, (_, i) => <Tree key={i} x={i * 200 - 40} y={520} s={1.1 + rnd(i) * 0.4} c="#4f8f5a" c2="#6aab70" t={t} />)}
        <Rays x={900} y={0} n={7} t={t} o={0.16} spread={900} />
        <Hill d="M-200 560 Q400 520 800 550 T1800 540 V1200 H-200Z" c="#4b7d3a" />
        {Array.from({ length: 6 }, (_, i) => <Tree key={i} x={i * 330 - 60} y={760} s={1.6 + rnd(i + 9) * 0.4} c="#2f6b35" c2="#3f8a45" t={t} />)}
        <Grass y={900} n={80} h={80} t={t} c="#2f6b25" /></g>;
    }
    case "pond": {
      return <g><Bg id="ar-pnd" c={["#8cd0f5", "#dff3ff"]} /><Sun x={1260} y={150} r={50} /><Clouds t={t} y={130} n={3} />
        <Hill d="M-200 470 Q400 410 800 450 T1800 440 V1200 H-200Z" c="#7fbf5f" /><Tree x={200} y={500} s={1} t={t} /><Tree x={1420} y={495} s={1.1} t={t} />
        <ellipse cx={800} cy={680} rx={720} ry={170} fill="#3b8fc4" /><ellipse cx={800} cy={680} rx={660} ry={140} fill="#56a7d8" />
        {[[560, 650], [980, 700], [760, 740], [1160, 640]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t + i) * 6} ${y})`}><ellipse rx={50} ry={18} fill="#3f9a3a" /><path d="M0 0 L46 -8 L44 6Z" fill="#56a7d8" /></g>)}
        {Array.from({ length: 4 }, (_, i) => { const r = (t * 25 + i * 30) % 120; return <ellipse key={i} cx={680 + i * 90} cy={700} rx={r} ry={r * 0.25} fill="none" stroke="#e0f2fe" strokeWidth="2" opacity={1 - r / 120} />; })}
        <Grass y={560} n={30} x0={-100} x1={300} h={120} t={t} c="#3f7d2f" /><Grass y={900} n={70} h={110} t={t} c="#356e28" /></g>;
    }
    case "under": {   // under the sea
      return <g><Bg id="ar-und" c={["#0e7490", "#075985", "#082f49"]} /><Rays x={800} y={-50} n={7} t={t} o={0.12} spread={1100} c="#cffafe" />
        <Hill d="M-200 760 Q400 700 800 740 T1800 730 V1200 H-200Z" c="#c2a878" />
        {Array.from({ length: 14 }, (_, i) => { const x = rnd(i) * 1700 - 50, h = 120 + rnd(i + 1) * 170;
          return <path key={i} d={`M${x} 780 Q${x + Math.sin(t * 1.4 + i) * 30} ${780 - h / 2} ${x + Math.sin(t * 1.4 + i + 1) * 40} ${780 - h}`} stroke={i % 2 ? "#16a34a" : "#15803d"} strokeWidth="12" fill="none" strokeLinecap="round" />; })}
        {[[300, 770, "#fb7185"], [1250, 780, "#f97316"], [900, 790, "#e879f9"]].map(([x, y, c], i) => <g key={i}>{[-1, 0, 1].map((k) => <path key={k} d={`M${x} ${y} q${k * 30} -60 ${k * 50} -100`} stroke={c as string} strokeWidth="14" fill="none" strokeLinecap="round" />)}</g>)}
        {Array.from({ length: 30 }, (_, i) => { const y = 800 - ((t * 60 * (0.5 + rnd(i)) + rnd(i + 2) * 800) % 820); return <circle key={i} cx={rnd(i + 5) * 1600 + Math.sin(t * 2 + i) * 10} cy={y} r={3 + rnd(i + 3) * 6} fill="none" stroke="#e0f2fe" strokeWidth="2" opacity=".6" />; })}</g>;
    }
    case "market": {   // an old covered market: arches, striped awnings, lanterns, crates of fruit
      return <g><Bg id="ar-mkt" c={["#3b2414", "#6b4428"]} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 360 - 160} 620 V250 Q${i * 360 + 20} 60 ${i * 360 + 200} 250 V620`} fill="#f3d9a4" stroke="#c49a5a" strokeWidth="16" />)}
        {[0, 1, 2, 3, 4].map((i) => <g key={i}>{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${i * 360 - 140 + k * 54} 330 h54 l-6 70 h-42Z`} fill={k % 2 ? "#fff" : ["#dc2626", "#2563eb", "#059669", "#d97706", "#7c3aed"][i]} />)}</g>)}
        {[160, 520, 880, 1240].map((x, i) => <Lantern key={i} x={x} y={150} t={t} />)}
        <rect x={-200} y={620} width={2000} height={600} fill="#8c6a48" />
        {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={i * 210 - 60} y={560} width={170} height={90} rx="6" fill="#a0703f" stroke="#6b4a2e" strokeWidth="4" />
          {Array.from({ length: 7 }, (_, k) => <circle key={k} cx={i * 210 - 40 + k * 22} cy={556 - (k % 2) * 10} r={13} fill={["#ef4444", "#f59e0b", "#84cc16", "#f97316"][(i + k) % 4]} />)}</g>)}</g>;
    }
    case "hall": {   // a palace hall: arches, a carpet, cushions and lanterns
      return <g><Bg id="ar-hall" c={["#2b1a3d", "#4b2e5c"]} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 340 - 70} 700 V300 Q${i * 340 + 80} 110 ${i * 340 + 230} 300 V700`} fill="#5b3a6e" stroke="#d4a017" strokeWidth="10" />)}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 340 + 10} y={330} width={140} height={260} rx="70" fill="#1e3a8a" opacity=".5" />)}
        {[250, 590, 930, 1270].map((x, i) => <Lantern key={i} x={x} y={130} t={t} s={1.2} />)}
        <rect x={-200} y={680} width={2000} height={600} fill="#3a2333" /><path d="M300 690 H1300 L1500 900 H100Z" fill="#9f1239" /><path d="M360 700 H1240 L1400 880 H200Z" fill="none" stroke="#d4a017" strokeWidth="6" />
        {[260, 1340].map((x, i) => <rect key={i} x={x - 120} y={640} width={240} height={70} rx="26" fill="#b45309" />)}</g>;
    }
    case "corner": {   // a cosy corner of a living room: a big red armchair, a small glass table, a warm lamp, a patterned rug
      return <g><Bg id="ar-cor" c={["#f6e2c4", "#efd3ab"]} />
        {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 100 - 60} y={-100} width={46} height={720} fill="#e9cfa6" opacity=".5" />)}
        <rect x={110} y={130} width={330} height={260} rx="10" fill="#bfe8ff" stroke="#fff" strokeWidth="14" /><Sun x={360} y={200} r={30} /><line x1={275} y1={130} x2={275} y2={390} stroke="#fff" strokeWidth="10" />
        <rect x={1180} y={150} width={330} height={20} fill="#8b5e3c" /><Books x={1190} y={150} w={310} h={110} i0={5} /><rect x={1180} y={300} width={330} height={20} fill="#8b5e3c" /><Books x={1190} y={300} w={310} h={110} i0={21} />
        <rect x={-200} y={620} width={2000} height={600} fill="#b07a4c" />
        <ellipse cx={800} cy={720} rx={520} ry={110} fill="#9f1239" /><ellipse cx={800} cy={720} rx={470} ry={88} fill="none" stroke="#fbbf24" strokeWidth="8" strokeDasharray="22 14" />
        <ellipse cx={800} cy={720} rx={330} ry={56} fill="none" stroke="#fde68a" strokeWidth="6" strokeDasharray="6 10" />
        <circle cx={1060} cy={300} r={230} fill="url(#ar-glow)" opacity={0.7 + 0.05 * Math.sin(t * 2)} /><rect x={1052} y={330} width={14} height={330} fill="#3f2d1d" /><path d="M1000 330 h120 l-26 -90 h-68Z" fill="#fcd34d" stroke="#b45309" strokeWidth="4" />
        <path d="M580 660 V420 Q580 330 680 330 H920 Q1020 330 1020 420 V660Z" fill="#b91c1c" /><rect x={540} y={480} width={90} height={190} rx="40" fill="#991b1b" /><rect x={970} y={480} width={90} height={190} rx="40" fill="#991b1b" />
        <rect x={620} y={540} width={360} height={110} rx="30" fill="#dc2626" />
        <rect x={700} y={690} width={200} height={14} rx="7" fill="#bae6fd" opacity=".8" stroke="#7dd3fc" strokeWidth="3" /><rect x={716} y={704} width={8} height={60} fill="#94a3b8" /><rect x={876} y={704} width={8} height={60} fill="#94a3b8" /></g>;
    }
    default: return <Bg id="ar-plain" c={["#f7f4ec", "#efe6d2"]} />;
  }
}

/* ================================================================ drawn things (e = "@name") */
function Drawn({ name, s }: { name: string; s: number }) {
  const k = s / 100;
  switch (name) {
    case "@ark": return <g transform={`scale(${k})`}>   {/* a wooden ark: planked hull, a house with a pitched roof */}
      <path d="M-150 -14 Q-140 52 -92 64 H92 Q140 52 150 -14Z" fill="#8b5a2b" stroke="#4a2e14" strokeWidth="5" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-146 + i * 8} ${4 + i * 18} H${146 - i * 8}`} stroke="#4a2e14" strokeWidth="3" opacity=".55" />)}
      <rect x={-84} y={-66} width={168} height={54} fill="#a0703f" stroke="#4a2e14" strokeWidth="4" />
      <path d="M-100 -64 L0 -112 L100 -64Z" fill="#6b4423" stroke="#4a2e14" strokeWidth="4" />
      {[-48, 0, 48].map((x) => <rect key={x} x={x - 11} y={-52} width={22} height={20} rx={4} fill="#3b2412" />)}
      <path d="M-150 -14 L-168 -30 M150 -14 L168 -30" stroke="#4a2e14" strokeWidth="6" strokeLinecap="round" />
    </g>;
    case "@scroll": return <g transform={`scale(${k})`}><rect x={-70} y={-50} width={140} height={100} rx={6} fill="#fbf1d8" stroke="#c08a3e" strokeWidth="4" />
      <rect x={-82} y={-60} width={24} height={120} rx={12} fill="#c08a3e" /><rect x={58} y={-60} width={24} height={120} rx={12} fill="#c08a3e" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-44} y1={-28 + i * 18} x2={44} y2={-28 + i * 18} stroke="#9a6b2f" strokeWidth="4" opacity=".5" />)}</g>;
    default: return <Emo x={0} y={0} s={s}>❔</Emo>;
  }
}

/* ================================================================ the things of the story */
function Thing({ it, u, t, i }: { it: TaleItem; u: number; t: number; i: number }) {
  const a = it.a ?? 0.05 + i * 0.07, f = clamp((u - a) / 0.06), gone = it.b != null ? clamp((u - it.b) / 0.05) : 0;
  if (f <= 0 || gone >= 1) return null;
  const m = it.m ?? "pop", s = it.s ?? 96, life = clamp((u - a) / Math.max(0.08, (it.b ?? 0.92) - a));
  let x = it.x, y = it.y, sc = 1, rot = 0, halo = 0;
  const tx = it.to?.[0] ?? x, ty = it.to?.[1] ?? y;
  switch (m) {
    case "pop": sc = 0.3 + 0.7 * ease(f) + Math.sin(f * Math.PI) * 0.18; break;
    case "float": y += Math.sin(t * 2 + i) * 12; sc = 0.5 + 0.5 * ease(f); break;
    case "walk": x = lerp(x, tx, life); y = lerp(y, ty, life) - Math.abs(Math.sin(t * 7 + i)) * 10; break;
    case "fly": x = lerp(x, tx, ease(life)); y = lerp(y, ty, ease(life)) - Math.sin(life * Math.PI) * 90 + Math.sin(t * 6 + i) * 8; sc = 1 + Math.sin(t * 16) * 0.05; break;
    case "swim": x = lerp(x, tx, life); y = lerp(y, ty, life) + Math.sin(t * 3 + i) * 14; rot = Math.sin(t * 3 + i) * 7; break;
    case "sway": rot = Math.sin(t * 2 + i) * 9; sc = 0.5 + 0.5 * ease(f); break;
    case "fall": y = lerp(it.y - 520, it.y, ease(clamp((u - a) / 0.12))); break;
    case "glow": halo = 0.55 + 0.3 * Math.sin(t * 3 + i); sc = 0.6 + 0.4 * ease(f); break;
    case "shake": { const k = clamp((u - a) / 0.25); x += Math.sin(t * 38) * 7 * (1 - k); rot = Math.sin(t * 31) * 6 * (1 - k); break; }
    case "spin": rot = t * 120; sc = 0.4 + 0.6 * ease(f); break;
    case "grow": sc = 0.15 + 0.85 * ease(clamp((u - a) / 0.3)); break;
    case "bounce": y -= Math.abs(Math.sin(t * 4 + i)) * 26; break;
  }
  if (it.to && m !== "walk" && m !== "fly" && m !== "swim") { const k = ease(life); x += (tx - it.x) * k; y += (ty - it.y) * k; }
  const flip = it.f ? -1 : 1;
  return <g opacity={f * (1 - gone)}>
    {halo > 0 && <circle cx={x} cy={y} r={s * 1.05} fill="url(#ar-glow)" opacity={halo} />}
    <ellipse cx={x} cy={y + s * 0.5} rx={s * 0.38} ry={s * 0.08} fill="#000" opacity={m === "fly" || m === "fall" || m === "float" ? 0.06 : 0.18} />
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip * sc} ${sc})`}>{it.e.startsWith("@") ? <Drawn name={it.e} s={s} /> : <Emo x={0} y={0} s={s}>{it.e}</Emo>}</g>
    {it.n && <g opacity={at(u, a + 0.03, 0.05)}><rect x={x - it.n.length * 7.6 - 20} y={y - s * 0.62 - 44} width={it.n.length * 15.2 + 40} height={40} rx={20} fill="#0f172a" opacity=".82" />
      <text x={x} y={y - s * 0.62 - 23} fontSize={22} fontWeight={800} fill="#fff" textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{it.n}</text></g>}
  </g>;
}

/** the storybook ribbon with the story's name */
function Ribbon({ text, o }: { text: string; o: number }) {
  const w = Math.max(360, text.replace(/[ً-ٰٟ]/g, "").length * 19 + 120);
  return <g opacity={o} transform={`translate(0 ${(1 - o) * -30})`}>
    <path d={`M${800 - w / 2 - 40} 112 L${800 - w / 2} 92 L${800 - w / 2} 172 L${800 - w / 2 - 40} 152 L${800 - w / 2 - 14} 132Z`} fill="#9a6b2f" />
    <path d={`M${800 + w / 2 + 40} 112 L${800 + w / 2} 92 L${800 + w / 2} 172 L${800 + w / 2 + 40} 152 L${800 + w / 2 + 14} 132Z`} fill="#9a6b2f" />
    <rect x={800 - w / 2} y={86} width={w} height={80} rx="10" fill="#fbf1d8" stroke="#c08a3e" strokeWidth="4" />
    <text x={800} y={128} fontSize={38} fontWeight={800} fill="#5b3712" textAnchor="middle" dominantBaseline="central" direction="rtl" style={{ fontFamily: "inherit" }}>{text}</text>
  </g>;
}

export function Tale({ p, u, t }: { p: TaleProp; u: number; t: number }) {
  const z = p.zoom ?? "in", k = ease(u);
  const sc = z === "in" ? 1 + 0.08 * k : z === "out" ? 1.09 - 0.08 * k : 1.07;
  const dx = z === "left" ? 50 - 100 * k : z === "right" ? -50 + 100 * k : 0;
  const dusk = p.fx === "dusk" ? at(u, 0.3, 0.5) * 0.55 : p.fx === "dawn" ? (1 - at(u, 0.2, 0.6)) * 0.55 : 0;
  return <g>
    <defs>
      <radialGradient id="ar-glow"><stop offset="0" stopColor="#fff7d6" stopOpacity=".95" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient>
      <radialGradient id="ar-sunglow"><stop offset="0" stopColor="#fff3c4" stopOpacity=".9" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></radialGradient>
      <radialGradient id="ar-moonglow"><stop offset="0" stopColor="#e0e7ff" stopOpacity=".55" /><stop offset="1" stopColor="#e0e7ff" stopOpacity="0" /></radialGradient>
      <radialGradient id="ar-fireglow"><stop offset="0" stopColor="#ffb347" stopOpacity=".9" /><stop offset=".5" stopColor="#ff5a1f" stopOpacity=".35" /><stop offset="1" stopColor="#ff5a1f" stopOpacity="0" /></radialGradient>
      <radialGradient id="ar-coolglow"><stop offset="0" stopColor="#bbf7d0" stopOpacity=".8" /><stop offset=".6" stopColor="#7dd3fc" stopOpacity=".3" /><stop offset="1" stopColor="#7dd3fc" stopOpacity="0" /></radialGradient>
      <radialGradient id="ar-earthglow"><stop offset=".8" stopColor="#60a5fa" stopOpacity=".6" /><stop offset="1" stopColor="#60a5fa" stopOpacity="0" /></radialGradient>
    </defs>
    <g transform={`translate(${800 + dx} 450) scale(${sc}) translate(-800 -450)`}>
      <Scene name={p.bg} t={t} u={u} fx={p.fx} />
      {p.fx === "eve" && <rect x={-200} y={-200} width={2000} height={1300} fill="#1e1b4b" opacity={0.42} />}
      {(p.items ?? []).map((it, i) => <Thing key={i} it={it} u={u} t={t} i={i} />)}
    </g>
    {dusk > 0 && <rect x={-200} y={-200} width={2000} height={1300} fill="#0b1240" opacity={dusk} />}
    {p.cap && <Ribbon text={p.cap} o={at(u, 0.01, 0.05)} />}
  </g>;
}
