"use client";
/* Living things for the Grade 1–4 labs (term 1): animals, plants and hands, drawn side-on in the same soft light as
 * props.tsx and props2.tsx. Every piece stands with its feet (or roots) on (x, y) and faces right; `s` scales it and
 * `dir={-1}` turns it to face left. Each takes an `id` so its gradients stay unique on a page. */
import type { ReactNode } from "react";

const Shade = ({ id, light = 0.28, dark = 0.3 }: { id: string; light?: number; dark?: number }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={light} /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={dark} /></linearGradient>
);
const G = ({ x, y, s, dir = 1, children }: { x: number; y: number; s: number; dir?: 1 | -1; children: ReactNode }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>{children}</g>
);
const Ground = ({ rx = 40 }: { rx?: number }) => <ellipse cx="0" cy="0" rx={rx} ry={rx * 0.12} fill="#000" opacity=".16" />;
const Eye = ({ x, y, r = 2.4 }: { x: number; y: number; r?: number }) => (<><circle cx={x} cy={y} r={r} fill="#1a1410" /><circle cx={x + r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" /></>);

type A = { x: number; y: number; s?: number; dir?: 1 | -1; id: string; t?: number };

/** A dromedary camel (about 150 wide, 130 tall). */
export function Camel({ x, y, s = 1, dir = 1, id, t = 0 }: A) {
  const c = "#c99a5b", d = "#a87a40", step = Math.sin(t * 4) * 5;
  return (<G x={x} y={y} s={s} dir={dir}><defs><Shade id={`${id}-sh`} /></defs><Ground rx={62} />
    {[[-44, step], [-30, -step], [30, -step], [44, step]].map(([lx, a], i) => <path key={i} d={`M${lx} -66 l${a / 3} 34 l${-a / 4} 30`} stroke={i % 2 ? d : c} strokeWidth="9" strokeLinecap="round" fill="none" />)}
    <path d="M-62 -70 q-6 -30 18 -38 q16 -34 38 -6 q16 -26 36 -2 q14 16 14 34 q18 -24 22 -56 q2 -16 14 -20 q20 -4 24 6 q2 8 -10 10 q-6 34 -32 82 q-30 14 -70 10 q-40 4 -54 -20z" fill={c} />
    <path d="M-62 -70 q-6 -30 18 -38 q16 -34 38 -6 q16 -26 36 -2 q14 16 14 34 q18 -24 22 -56 q2 -16 14 -20 q20 -4 24 6 q2 8 -10 10 q-6 34 -32 82 q-30 14 -70 10 q-40 4 -54 -20z" fill={`url(#${id}-sh)`} />
    <path d="M-62 -66 q-10 10 -6 30" stroke={d} strokeWidth="4" fill="none" strokeLinecap="round" />
    <Eye x={84} y={-114} r={2.2} /><path d="M98 -110 q3 2 0 4" stroke="#5a3d1c" strokeWidth="1.6" fill="none" /><path d="M76 -124 q3 -6 7 -2" stroke={d} strokeWidth="3" fill="none" />
  </G>);
}

/** A dairy cow (about 150 wide). */
export function Cow({ x, y, s = 1, dir = 1, id, t = 0 }: A) {
  const chew = Math.sin(t * 6) * 1.5;
  return (<G x={x} y={y} s={s} dir={dir}><defs><Shade id={`${id}-sh`} /></defs><Ground rx={60} />
    {[-46, -32, 30, 44].map((lx, i) => <g key={i}><rect x={lx - 5} y="-52" width="10" height="48" rx="4" fill={i % 2 ? "#e9e4dc" : "#f6f2ea"} /><rect x={lx - 5.5} y="-8" width="11" height="8" rx="2" fill="#3a2a22" /></g>)}
    <path d="M-64 -50 q-6 -40 30 -44 h66 q30 0 34 26 q2 22 -10 26 q-40 8 -86 6 q-30 0 -34 -14z" fill="#f6f2ea" />
    <path d="M-40 -88 q14 4 18 18 q-4 14 -22 12 q-10 -14 4 -30z M14 -92 q20 8 12 26 q-14 4 -20 -8 q-2 -12 8 -18z M-60 -60 q8 2 10 12 q-6 6 -12 0z" fill="#2b2421" />
    <path d="M-64 -50 q-6 -40 30 -44 h66 q30 0 34 26 q2 22 -10 26 q-40 8 -86 6 q-30 0 -34 -14z" fill={`url(#${id}-sh)`} />
    <ellipse cx="-14" cy="-40" rx="12" ry="7" fill="#f2b8b8" />
    <g transform={`translate(70 -76) rotate(${chew * 2})`}>
      <path d="M-10 -10 q20 -10 34 6 q8 18 -4 30 q-20 6 -30 -6z" fill="#f6f2ea" /><path d="M6 -6 q14 -6 20 6 q-6 14 -20 6z" fill="#2b2421" />
      <ellipse cx="20" cy="22" rx="12" ry="9" fill="#e9a9a0" /><circle cx="16" cy="22" r="1.6" fill="#7a3d36" /><circle cx="24" cy="22" r="1.6" fill="#7a3d36" />
      <Eye x={14} y={2} r={2.2} /><path d="M-6 -10 q-6 -10 -2 -16 M10 -14 q4 -10 10 -12" stroke="#d9cbb0" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="-12" cy="0" rx="9" ry="4" fill="#e8dccb" transform="rotate(-20 -12 0)" />
    </g>
    <path d="M-64 -46 q-12 10 -10 30" stroke="#d9cbb0" strokeWidth="3" fill="none" /><circle cx="-74" cy="-14" r="4" fill="#2b2421" />
  </G>);
}

/** A lion (about 140 wide). */
export function Lion({ x, y, s = 1, dir = 1, id }: A) {
  return (<G x={x} y={y} s={s} dir={dir}><defs><Shade id={`${id}-sh`} /><radialGradient id={`${id}-mn`} cx=".45" cy=".45" r=".6"><stop offset="0" stopColor="#b8682a" /><stop offset="1" stopColor="#6e3a14" /></radialGradient></defs><Ground rx={56} />
    {[-44, -30, 26, 40].map((lx, i) => <rect key={i} x={lx - 6} y="-50" width="12" height="50" rx="6" fill={i % 2 ? "#c98e45" : "#d9a056"} />)}
    <path d="M-60 -46 q-4 -30 26 -36 h56 q24 2 26 24 q0 18 -10 22 q-50 8 -88 4 q-10 -4 -10 -14z" fill="#d9a056" /><path d="M-60 -46 q-4 -30 26 -36 h56 q24 2 26 24 q0 18 -10 22 q-50 8 -88 4 q-10 -4 -10 -14z" fill={`url(#${id}-sh)`} />
    <path d="M-60 -50 q-24 -6 -30 16" stroke="#c98e45" strokeWidth="5" fill="none" strokeLinecap="round" /><ellipse cx="-92" cy="-32" rx="6" ry="8" fill="#6e3a14" />
    <circle cx="52" cy="-76" r="34" fill={`url(#${id}-mn)`} />
    {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <ellipse key={i} cx={52 + Math.cos(a) * 30} cy={-76 + Math.sin(a) * 30} rx="9" ry="6" fill="#7b4219" transform={`rotate(${(a * 180) / Math.PI} ${52 + Math.cos(a) * 30} ${-76 + Math.sin(a) * 30})`} />; })}
    <ellipse cx="60" cy="-74" rx="20" ry="22" fill="#e2ad62" /><ellipse cx="70" cy="-64" rx="11" ry="9" fill="#f1cf94" /><path d="M66 -70 l8 0 l-4 5z" fill="#4a2a18" />
    <Eye x={58} y={-82} r={2.4} /><Eye x={72} y={-82} r={2.4} /><path d="M64 -58 q6 4 12 0" stroke="#4a2a18" strokeWidth="1.6" fill="none" />
  </G>);
}

/** A rabbit sitting (about 70 wide); `hl` highlights a part: "head" | "torso" | "limbs". */
export function Rabbit({ x, y, s = 1, dir = 1, id, hl }: A & { hl?: string | null }) {
  const ring = (k: string) => (hl === k ? { stroke: "#2f80ed", strokeWidth: 3.5 } : {});
  return (<G x={x} y={y} s={s} dir={dir}><defs><Shade id={`${id}-sh`} /><radialGradient id={`${id}-fur`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#f3dcc0" /><stop offset="1" stopColor="#c08f5c" /></radialGradient></defs><Ground rx={36} />
    <g {...ring("limbs")}><ellipse cx="-18" cy="-8" rx="22" ry="9" fill="#d9b48a" /><ellipse cx="22" cy="-6" rx="7" ry="6" fill="#e5c49c" /><ellipse cx="10" cy="-6" rx="7" ry="6" fill="#e5c49c" /></g>
    <g {...ring("torso")}><ellipse cx="-4" cy="-34" rx="32" ry="30" fill={`url(#${id}-fur)`} /></g><circle cx="-36" cy="-30" r="9" fill="#fbf5ec" />
    <g {...ring("head")}>
      <path d="M14 -76 q-6 -40 4 -46 q8 2 6 46z" fill="#e3c39b" /><path d="M16 -80 q-2 -30 3 -36 q3 4 2 36z" fill="#f2b8b8" />
      <path d="M26 -74 q4 -40 16 -42 q6 6 -6 44z" fill="#e3c39b" /><path d="M29 -78 q4 -28 10 -32 q2 4 -6 32z" fill="#f2b8b8" />
      <ellipse cx="28" cy="-60" rx="20" ry="18" fill={`url(#${id}-fur)`} />
    </g>
    <Eye x={34} y={-64} r={2.6} /><ellipse cx="46" cy="-56" rx="3" ry="2.4" fill="#d98080" /><path d="M46 -54 q-2 4 -6 4 M46 -54 q2 4 6 3" stroke="#8a5a3a" strokeWidth="1.2" fill="none" />
    <path d="M48 -56 h14 M48 -54 l13 4" stroke="#8a6a50" strokeWidth=".8" />
  </G>);
}

/** A goat (about 120 wide). */
export function Goat({ x, y, s = 1, dir = 1, id, t = 0 }: A) {
  const nod = Math.sin(t * 2) * 6;
  return (<G x={x} y={y} s={s} dir={dir}><defs><Shade id={`${id}-sh`} /></defs><Ground rx={48} />
    {[-34, -22, 22, 34].map((lx, i) => <g key={i}><rect x={lx - 4} y="-46" width="8" height="44" rx="3" fill={i % 2 ? "#8c5a32" : "#a46c3e"} /><rect x={lx - 4.5} y="-6" width="9" height="6" rx="2" fill="#2b1d12" /></g>)}
    <path d="M-48 -44 q-4 -28 22 -32 h48 q22 2 24 22 q0 14 -10 16 q-44 6 -74 2 q-8 -2 -10 -8z" fill="#b07444" /><path d="M-48 -44 q-4 -28 22 -32 h48 q22 2 24 22 q0 14 -10 16 q-44 6 -74 2 q-8 -2 -10 -8z" fill={`url(#${id}-sh)`} />
    <path d="M-48 -60 q-10 -8 -8 -18" stroke="#8c5a32" strokeWidth="5" fill="none" strokeLinecap="round" />
    <g transform={`rotate(${nod} 40 -66)`}><path d="M34 -70 q6 -20 22 -22 q14 2 16 16 q4 14 -6 20 q-14 2 -22 -4z" fill="#b07444" /><path d="M48 -90 q-4 -14 -16 -16 q10 6 10 18z" fill="#6e6458" />
      <path d="M40 -84 q-14 -4 -18 4 q10 2 18 0z" fill="#9a6036" /><Eye x={56} y={-80} r={2.2} /><path d="M66 -54 q2 10 -4 14 q-2 -8 0 -14z" fill="#e6d8c0" /></g>
  </G>);
}

/** A polar bear (about 150 wide). */
export function PolarBear({ x, y, s = 1, dir = 1, id }: A) {
  return (<G x={x} y={y} s={s} dir={dir}><defs><radialGradient id={`${id}-f`} cx=".4" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#eef1f4" /><stop offset="1" stopColor="#c9d2dc" /></radialGradient></defs><Ground rx={60} />
    {[-44, -28, 26, 42].map((lx, i) => <rect key={i} x={lx - 9} y="-46" width="18" height="46" rx="8" fill={i % 2 ? "#dfe5eb" : "#f2f5f8"} />)}
    <path d="M-62 -40 q-8 -40 34 -46 h52 q36 4 46 26 q4 22 -14 26 q-50 10 -100 6 q-16 -2 -18 -12z" fill={`url(#${id}-f)`} />
    <path d="M60 -64 q16 -10 34 -2 q16 8 14 18 q-2 8 -18 8 q-24 0 -32 -10z" fill={`url(#${id}-f)`} /><circle cx="66" cy="-70" r="6" fill="#e8edf2" />
    <ellipse cx="106" cy="-50" rx="5" ry="4" fill="#1b1b1b" /><Eye x={86} y={-62} r={2.2} />
  </G>);
}

/** A capuchin-like monkey sitting on a branch end (about 60 wide). */
export function Monkey({ x, y, s = 1, dir = 1, id }: A) {
  return (<G x={x} y={y} s={s} dir={dir}><defs><radialGradient id={`${id}-f`} cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#7a5236" /><stop offset="1" stopColor="#3a2416" /></radialGradient></defs>
    <path d="M-16 -20 q-30 10 -20 40 q6 10 12 2" stroke="#3a2416" strokeWidth="5" fill="none" strokeLinecap="round" />
    <ellipse cx="0" cy="-28" rx="20" ry="26" fill={`url(#${id}-f)`} /><ellipse cx="2" cy="-22" rx="11" ry="14" fill="#e8d2b0" />
    <path d="M-14 -4 q-6 8 -2 14 M14 -4 q6 8 2 14" stroke="#3a2416" strokeWidth="7" strokeLinecap="round" fill="none" />
    <circle cx="2" cy="-64" r="17" fill="#3a2416" /><ellipse cx="4" cy="-60" rx="12" ry="12" fill="#efd7b6" /><circle cx="-14" cy="-64" r="5" fill="#efd7b6" /><circle cx="18" cy="-64" r="5" fill="#efd7b6" />
    <Eye x={0} y={-63} r={2} /><Eye x={9} y={-63} r={2} /><path d="M2 -54 q3 2 6 0" stroke="#7a4a2a" strokeWidth="1.3" fill="none" />
  </G>);
}

/** A fish (about 80 long) facing right; `c` its colour. */
export function Fish({ x, y, s = 1, dir = 1, id, t = 0, c = "#ff9f1c" }: A & { c?: string }) {
  const w = Math.sin(t * 8) * 6;
  return (<G x={x} y={y} s={s} dir={dir}><defs><linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".5" stopColor={c} stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".25" /></linearGradient></defs>
    <path d={`M-30 0 l-16 ${-14 + w} v${28 - w * 2}z`} fill={c} /><ellipse cx="0" cy="0" rx="34" ry="18" fill={c} /><ellipse cx="0" cy="0" rx="34" ry="18" fill={`url(#${id}-b)`} />
    <path d="M-6 -16 q8 -14 20 -2" fill={c} opacity=".85" /><path d="M10 -16 q-4 16 0 32" stroke="#fff" strokeOpacity=".5" strokeWidth="2" fill="none" />
    <Eye x={20} y={-4} r={3} />
  </G>);
}

/** A grasshopper (about 70 long). */
export function Grasshopper({ x, y, s = 1, dir = 1, id }: A) {
  return (<G x={x} y={y} s={s} dir={dir}><defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a6d14a" /><stop offset="1" stopColor="#4d7f1e" /></linearGradient></defs>
    <path d="M-10 -14 l-14 -20 l-16 34" stroke="#5f8f24" strokeWidth="4" fill="none" strokeLinejoin="round" />
    <path d="M6 -10 l2 10 M16 -10 l4 10" stroke="#5f8f24" strokeWidth="2.5" />
    <path d="M-36 -10 q20 -14 52 -8 q12 2 12 8 q-30 10 -64 0z" fill={`url(#${id}-g)`} />
    <ellipse cx="30" cy="-12" rx="9" ry="8" fill="#8cbf38" /><Eye x={33} y={-14} r={2.4} />
    <path d="M34 -20 q14 -18 30 -16 M30 -20 q8 -22 24 -26" stroke="#4d7f1e" strokeWidth="1.5" fill="none" />
  </G>);
}

/** A frog (about 60 wide), sitting. */
export function Frog({ x, y, s = 1, dir = 1, id }: A) {
  return (<G x={x} y={y} s={s} dir={dir}><defs><radialGradient id={`${id}-f`} cx=".45" cy=".3" r=".8"><stop offset="0" stopColor="#8fdc5a" /><stop offset="1" stopColor="#2f7a2a" /></radialGradient></defs><Ground rx={30} />
    <ellipse cx="-14" cy="-8" rx="16" ry="9" fill="#3f8f34" /><ellipse cx="0" cy="-20" rx="26" ry="18" fill={`url(#${id}-f)`} /><ellipse cx="6" cy="-14" rx="16" ry="8" fill="#e9f3c8" />
    <path d="M14 -6 q8 4 12 6 M8 -4 q2 4 4 4" stroke="#2f7a2a" strokeWidth="4" strokeLinecap="round" />
    <circle cx="8" cy="-36" r="8" fill="#6cc244" /><circle cx="20" cy="-34" r="8" fill="#6cc244" /><Eye x={9} y={-37} r={3.4} /><Eye x={21} y={-35} r={3.4} />
    <path d="M10 -24 q10 4 18 -2" stroke="#1f4f1a" strokeWidth="1.6" fill="none" />
  </G>);
}

/** A snake coiled on the ground, head raised (about 90 wide). */
export function Snake({ x, y, s = 1, dir = 1, id, t = 0 }: A) {
  const f = Math.sin(t * 6) * 3;
  return (<G x={x} y={y} s={s} dir={dir}><defs><linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c7a24a" /><stop offset="1" stopColor="#6e5420" /></linearGradient></defs><Ground rx={44} />
    <path d="M-42 -6 q0 -18 34 -18 q36 0 36 12 q0 10 -30 10 q-26 0 -26 -8 q0 -6 18 -6 q18 0 26 -12 q8 -14 4 -28" stroke={`url(#${id}-s)`} strokeWidth="11" fill="none" strokeLinecap="round" />
    <path d="M-42 -6 q0 -18 34 -18 q36 0 36 12" stroke="#4a3812" strokeWidth="11" strokeDasharray="3 9" fill="none" opacity=".35" />
    <ellipse cx="20" cy="-58" rx="11" ry="7" fill="#b48f3c" transform="rotate(-20 20 -58)" /><Eye x={23} y={-61} r={1.8} />
    <path d={`M30 -62 l8 ${-2 + f} m-8 ${2 - f} l8 ${2 + f}`} stroke="#d23c3c" strokeWidth="1.4" fill="none" />
  </G>);
}

/** An eagle (about 120 wide), perched or flying (wings up and down with t). */
export function Eagle({ x, y, s = 1, dir = 1, id, t = 0, fly = false }: A & { fly?: boolean }) {
  const f = fly ? Math.sin(t * 5) * 18 : 0;
  return (<G x={x} y={y} s={s} dir={dir}><defs><linearGradient id={`${id}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4e2a" /><stop offset="1" stopColor="#3b2414" /></linearGradient></defs>
    {!fly && <path d="M-8 0 l2 -12 M6 0 l-2 -12" stroke="#e0a420" strokeWidth="4" strokeLinecap="round" />}
    <path d={fly ? `M-10 -30 q-30 ${-30 + f} -64 ${-10 + f * 1.4} q30 ${16 - f * 0.4} 60 22z` : "M-26 -14 q-6 -30 18 -40 q14 26 -6 44z"} fill={`url(#${id}-w)`} />
    <ellipse cx="0" cy="-28" rx="22" ry="16" fill="#5a3820" /><path d="M-22 -24 l-20 10 l22 -2z" fill="#4a2e1a" />
    {fly && <path d={`M10 -30 q30 ${-30 - f} 64 ${-10 - f * 1.4} q-30 ${16 + f * 0.4} -60 22z`} fill={`url(#${id}-w)`} />}
    <circle cx="20" cy="-44" r="12" fill="#f4f1ea" /><path d="M28 -46 q12 0 10 10 q-6 -4 -10 -2z" fill="#e8b020" /><Eye x={22} y={-47} r={2} />
  </G>);
}

/** A clump of grass (about 60 wide). */
export function Grass({ x, y, s = 1, t = 0, id }: { x: number; y: number; s?: number; t?: number; id: string }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}><defs><linearGradient id={`${id}-g`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2f6b1f" /><stop offset="1" stopColor="#8fd14f" /></linearGradient></defs>
    {Array.from({ length: 11 }, (_, i) => { const bx = -26 + i * 5.2, h = 26 + ((i * 37) % 17), sw = Math.sin(t * 2 + i) * 3; return <path key={i} d={`M${bx - 2} 0 q${sw} ${-h / 2} ${bx % 2 ? 6 : -6} ${-h} q${-sw} ${h / 2} 6 ${h}z`} fill={`url(#${id}-g)`} transform={`translate(${0} 0)`} />; })}
  </g>);
}

/** A whole plant growing from soil: roots, stem, leaves, a flower and a fruit. `show` lists which parts are drawn; `hl`
 *  rings one part; `wilt` 0..1 droops and yellows it; `h` 0..1 is how far it has grown. */
export function Plant({ x, y, s = 1, id, show = ["roots", "stem", "leaves", "flower", "fruit"], hl, wilt = 0, h = 1 }: {
  x: number; y: number; s?: number; id: string; show?: string[]; hl?: string | null; wilt?: number; h?: number;
}) {
  const on = (k: string) => show.includes(k), ring = (k: string) => (hl === k ? { filter: `url(#${id}-glow)` } : {});
  const leaf = wilt > 0.5 ? "#b9a43a" : wilt > 0.2 ? "#7ea83a" : "#3f9a3a", lean = wilt * 26, H = 150 * h;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feMorphology operator="dilate" radius="2" in="SourceAlpha" result="d" /><feFlood floodColor="#2f80ed" /><feComposite in2="d" operator="in" result="o" /><feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <linearGradient id={`${id}-lf`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset="1" stopColor="#000" stopOpacity=".2" /></linearGradient></defs>
    {on("roots") && <g {...ring("roots")} stroke="#c9a77a" strokeLinecap="round" fill="none">
      <path d="M0 0 q-2 20 -14 34 M0 0 q4 22 16 36 M0 4 q-1 26 2 46 M-6 18 q-12 4 -20 14 M8 20 q12 6 18 16" strokeWidth="3" /><path d="M-14 34 q-6 6 -6 12 M16 36 q4 6 2 12" strokeWidth="1.6" /></g>}
    <g transform={`rotate(${lean} 0 0)`}>
      {on("stem") && <g {...ring("stem")}><path d={`M0 0 q-6 ${-H / 2} 0 ${-H}`} stroke="#4f8a2a" strokeWidth="6" fill="none" strokeLinecap="round" /></g>}
      {on("leaves") && h > 0.25 && <g {...ring("leaves")}>{[0.35, 0.55, 0.75].map((f, i) => { const yy = -H * f, side = i % 2 ? 1 : -1, droop = wilt * 30;
        return <g key={i} transform={`translate(0 ${yy}) rotate(${side * (40 + droop)})`}><path d="M0 0 q18 -16 44 -2 q-20 16 -44 2z" fill={leaf} /><path d="M0 0 q18 -16 44 -2 q-20 16 -44 2z" fill={`url(#${id}-lf)`} /><path d="M2 0 q20 -4 40 -2" stroke="#2f6b1f" strokeWidth="1" fill="none" /></g>; })}</g>}
      {on("flower") && h > 0.7 && <g {...ring("flower")} transform={`translate(0 ${-H}) rotate(${wilt * 40})`}>
        {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="0" cy="-11" rx="7" ry="12" fill={wilt > 0.5 ? "#d9a0b8" : "#ff6fa5"} transform={`rotate(${i * 60})`} />)}<circle r="7" fill="#ffd23f" /></g>}
      {on("fruit") && h > 0.85 && <g {...ring("fruit")} transform={`translate(${12} ${-H * 0.6})`}><path d="M0 -4 v8" stroke="#4f8a2a" strokeWidth="2" /><circle cx="6" cy="12" r="10" fill="#e23d3d" /><circle cx="3" cy="8" r="3" fill="#fff" opacity=".5" /></g>}
    </g>
  </g>);
}

/** Two hands seen from above, palms up (about 260 wide). Children (germs, bubbles) are clipped to the hands. */
export function Hands({ x, y, s = 1, id, children }: { x: number; y: number; s?: number; id: string; children?: ReactNode }) {
  const hand = "M0 0 q-4 -40 4 -70 q2 -10 9 -6 q5 4 3 20 l2 -38 q1 -10 9 -9 q7 2 6 12 l0 34 l3 -40 q1 -10 9 -9 q7 1 6 12 l-1 40 l5 -32 q2 -9 9 -7 q6 3 4 12 l-6 44 l12 -18 q6 -8 12 -3 q5 5 -1 14 q-20 30 -30 46 q-10 20 -36 20 q-20 0 -30 -18z";
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={`${id}-sk`} cx=".5" cy=".6" r=".7"><stop offset="0" stopColor="#f8d2b2" /><stop offset="1" stopColor="#dca37f" /></radialGradient>
      <clipPath id={`${id}-clip`}><path d={hand} transform="translate(-120 40)" /><path d={hand} transform="translate(120 40) scale(-1 1)" /></clipPath></defs>
    <path d={hand} transform="translate(-120 40)" fill={`url(#${id}-sk)`} stroke="#c58d68" strokeWidth="1.5" />
    <path d={hand} transform="translate(120 40) scale(-1 1)" fill={`url(#${id}-sk)`} stroke="#c58d68" strokeWidth="1.5" />
    <g clipPath={`url(#${id}-clip)`}>{children}</g>
  </g>);
}
