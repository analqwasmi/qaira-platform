"use client";
/* Drawn science pictures for the lesson films (SciInsert.tsx) and the science exercises (science/SciQ.tsx): stage
 * glyphs of life cycles, microscope views, a flower in section, a growing bean plant, cones, tubers and bulbs, a
 * child's head with its sense organs and brain, and a graduated cylinder. All in the 1600 × 900 film frame unless a
 * piece says it is drawn round (0, 0). */
import type { ReactNode } from "react";
import { clamp, ease, T } from "./MulInsert";

export const INK2 = "#14213d";
export const Emo = ({ x, y, s, children, o = 1 }: { x: number; y: number; s: number; children: string; o?: number }) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" dominantBaseline="central" opacity={o} style={{ fontFamily: "inherit" }}>{children}</text>
);
const W = (t: number, f = 3, a = 1) => Math.sin(t * f) * a;

/* ---------------------------------------------------------------- stage glyphs (drawn round 0, 0 in a ~110 box) */
export function Glyph({ d, s = 1, t = 0 }: { d: string; s?: number; t?: number }) {
  const g = (c: ReactNode) => <g transform={`scale(${s})`}>{c}</g>;
  switch (d) {
    case "spawn": return g(<>{[[-24, -16], [0, -24], [24, -14], [-12, 4], [13, 6], [-30, 14], [32, 14], [0, 26], [-14, 30], [16, 30]].map(([x, y], i) => <g key={i}>
      <circle cx={x} cy={y} r="13" fill="#dff3fb" stroke="#8cc3de" strokeWidth="2" opacity=".92" /><circle cx={x + 1} cy={y + 1} r="5.5" fill="#1f2937" /><circle cx={x - 4} cy={y - 5} r="3" fill="#fff" opacity=".8" /></g>)}</>);
    case "tadpole": return g(<g transform={`rotate(${W(t, 4, 4)})`}>
      <path d={`M2 0 q14 ${-10 + W(t, 9, 6)} 26 ${-2 + W(t, 9, 4)} q12 ${4 + W(t, 9, 5)} 24 ${W(t, 9, 7)} q-12 ${6 + W(t, 9, 4)} -24 ${6} q-12 2 -26 -4z`} fill="#4b5d3a" opacity=".85" />
      <ellipse cx="-14" cy="0" rx="22" ry="16" fill="#3f4f2f" /><ellipse cx="-18" cy="-5" rx="9" ry="5" fill="#6b7f52" opacity=".7" />
      <circle cx="-26" cy="-5" r="4" fill="#111" /><circle cx="-27" cy="-6" r="1.5" fill="#fff" /></g>);
    case "froglet": return g(<>
      <path d="M18 8 q18 2 26 -6 q-6 12 -24 12z" fill="#5c8a3a" />
      <path d="M-18 14 q-16 4 -22 18 h14 q2 -10 12 -12z M14 16 q12 6 14 18 h-12 q-2 -8 -8 -10z" fill="#4f8a34" />
      <ellipse cx="0" cy="2" rx="28" ry="20" fill="#6aa84f" /><ellipse cx="-4" cy="10" rx="18" ry="10" fill="#c5e1a5" opacity=".8" />
      <circle cx="-14" cy="-16" r="8" fill="#6aa84f" /><circle cx="10" cy="-16" r="8" fill="#6aa84f" />
      <circle cx="-14" cy="-17" r="4.5" fill="#111" /><circle cx="10" cy="-17" r="4.5" fill="#111" /><path d="M-10 4 q8 5 16 0" stroke="#2e5d1f" strokeWidth="2" fill="none" /></>);
    case "pupa": return g(<>
      <path d="M-40 -46 h80" stroke="#7a5230" strokeWidth="6" strokeLinecap="round" /><path d="M0 -46 v10" stroke="#a3b18a" strokeWidth="3" />
      <path d="M0 -36 q22 10 18 40 q-4 26 -18 40 q-14 -14 -18 -40 q-4 -30 18 -40z" fill="#9bbf6a" /><path d="M0 -36 q22 10 18 40 q-4 26 -18 40" fill="#6f9a45" opacity=".55" />
      {[-14, -2, 10, 22].map((y) => <path key={y} d={`M-14 ${y} q14 6 28 0`} stroke="#4f7a2f" strokeWidth="1.6" fill="none" opacity=".7" />)}
      <circle cx="-6" cy="-14" r="2.2" fill="#d4af37" /><circle cx="6" cy="-6" r="2.2" fill="#d4af37" /></>);
    case "seed": return g(<>
      <ellipse cx="0" cy="0" rx="34" ry="24" fill="#a0703c" transform="rotate(-18)" /><ellipse cx="-8" cy="-8" rx="16" ry="8" fill="#fff" opacity=".18" transform="rotate(-18)" />
      <path d="M-4 10 q8 4 16 -2" stroke="#3b2414" strokeWidth="4" strokeLinecap="round" fill="none" /></>);
    case "germ": return g(<>
      <path d="M2 14 q-6 18 2 40 M2 30 q-12 6 -18 16 M4 36 q10 4 14 14" stroke="#e9dcc0" strokeWidth="4" strokeLinecap="round" fill="none" />
      <ellipse cx="0" cy="0" rx="32" ry="22" fill="#a0703c" transform="rotate(-18)" />
      <path d="M6 -16 q4 -22 -10 -30" stroke="#8bc34a" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M-4 -46 q-14 -6 -18 6 q12 4 18 -6z" fill="#9ccc65" /></>);
    case "seedling": return g(<>
      <rect x="-46" y="26" width="92" height="20" rx="8" fill="#7a5230" />
      <path d="M0 28 q-3 14 -10 22 M0 28 q4 14 10 20" stroke="#e9dcc0" strokeWidth="3" fill="none" />
      <path d="M0 28 q-4 -30 0 -56" stroke="#689f38" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M0 -24 q-30 -22 -40 2 q22 10 40 -2z" fill="#7cb342" /><path d="M0 -28 q28 -24 40 0 q-22 10 -40 0z" fill="#8bc34a" /></>);
    case "flowering": return g(<>
      <path d="M0 50 q-4 -40 0 -80" stroke="#558b2f" strokeWidth="6" fill="none" />
      <path d="M0 20 q-30 -10 -36 8 q20 6 36 -8z M0 0 q30 -12 36 6 q-20 8 -36 -6z" fill="#7cb342" />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="0" cy="-44" rx="9" ry="16" fill="#f8bbd0" transform={`rotate(${i * 60} 0 -30)`} />)}<circle cx="0" cy="-30" r="8" fill="#fdd835" /></>);
    case "pod": return g(<>
      <path d="M-46 -6 q10 -26 48 -20 q36 6 44 26 q-40 22 -92 -6z" fill="#7cb342" /><path d="M-46 -6 q46 10 92 0" stroke="#33691e" strokeWidth="2" fill="none" />
      {[-26, -6, 14].map((x) => <ellipse key={x} cx={x} cy="-8" rx="9" ry="7" fill="#c5e1a5" />)}</>);
    case "embryo": return g(<>
      <ellipse cx="0" cy="0" rx="36" ry="46" fill="#fdf6ec" stroke="#d7c3a3" strokeWidth="3" />
      <circle cx="4" cy="6" r="22" fill="#fde68a" opacity=".8" /><path d="M-6 -2 q14 -18 22 4 q-2 16 -16 14 q-10 -4 -6 -18z" fill="#f4a3a3" /><circle cx="10" cy="-4" r="3" fill="#7f1d1d" /></>);
    case "nest": return g(<>
      <path d="M-50 4 q50 44 100 0 q-4 22 -50 26 q-46 -4 -50 -26z" fill="#8d6e43" />
      {[-30, -10, 10, 30].map((x, i) => <path key={i} d={`M${x - 20} ${8 + i % 2 * 4} q20 ${10 + i * 2} 40 0`} stroke="#6d4c2b" strokeWidth="3" fill="none" />)}
      <ellipse cx="-14" cy="0" rx="13" ry="16" fill="#e8f1f8" /><ellipse cx="10" cy="-2" rx="13" ry="16" fill="#dbe9f5" /></>);
  }
  return null;
}

/* ---------------------------------------------------------------- microscope views (drawn round 0, 0, radius r) */
export type Look = "bact" | "onion" | "para" | "alga" | "yeast" | "cheek" | "leaf";
export function Scope({ look, r, t, id }: { look: Look; r: number; t: number; id: string }) {
  const k = r / 200;
  let inner: ReactNode = null;
  if (look === "onion" || look === "leaf") {
    const rows: ReactNode[] = [];
    for (let row = -5; row <= 5; row++) for (let c = -4; c <= 4; c++) {
      const x = c * 92 + (row % 2 ? 46 : 0), y = row * 40;
      rows.push(<g key={`${row}${c}`}>
        <rect x={x - 44} y={y - 18} width="88" height="36" rx="9" fill={look === "leaf" ? "#e6f4d7" : "#f6e6f1"} stroke={look === "leaf" ? "#7aa95c" : "#b98ab4"} strokeWidth="3" />
        {look === "onion" ? <ellipse cx={x + ((c * 7 + row * 5) % 20) - 10} cy={y + ((row * 3) % 8) - 4} rx="9" ry="7" fill="#8a4f8c" />
          : [-26, -8, 10, 26].map((dx, i) => <ellipse key={i} cx={x + dx} cy={y + (i % 2 ? 6 : -6)} rx="7" ry="5" fill="#3f8f2f" />)}
      </g>);
    }
    inner = <g transform={`scale(${k}) rotate(-8)`}>{rows}</g>;
  } else if (look === "cheek") {
    const cells = [[-90, -80], [20, -110], [110, -40], [-120, 30], [-10, 0], [90, 70], [-60, 110], [40, 130], [150, -130], [-150, -140]];
    inner = <g transform={`scale(${k})`}>{cells.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}>
      <path d="M-52 -10 l20 -36 l50 -6 l40 30 l-8 44 l-46 22 l-46 -14z" fill="#fde2e4" stroke="#e0a6b4" strokeWidth="3" /><circle cx="2" cy="2" r="11" fill="#7e3f8f" /></g>)}</g>;
  } else if (look === "bact") {
    const at = [[-110, -70, 20], [-20, -120, -40], [90, -80, 70], [130, 30, 10], [40, 20, -20], [-80, 40, 60], [-130, 120, -10], [20, 120, 35], [110, 130, -60], [-40, -20, 100]];
    inner = <g transform={`scale(${k})`}>{at.map(([x, y, a], i) => <g key={i} transform={`translate(${x + W(t + i, 1.3, 6)} ${y + W(t + i * 2, 1.1, 5)}) rotate(${a + W(t + i, 2, 6)})`}>
      {i === 4 && <path d={`M34 0 q12 ${-8 + W(t, 8, 4)} 22 0 t22 0`} stroke="#6d4fb3" strokeWidth="2.5" fill="none" />}
      <rect x="-34" y="-12" width="68" height="24" rx="12" fill="#8b6bd6" /><rect x="-28" y="-8" width="40" height="7" rx="3.5" fill="#fff" opacity=".35" /><ellipse cx="2" cy="2" rx="12" ry="5" fill="#5b3fa8" opacity=".6" /></g>)}</g>;
  } else if (look === "para") {
    inner = <g transform={`scale(${k}) rotate(${-20 + W(t, 0.8, 8)})`}>
      {Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2, x = Math.cos(a) * 150, y = Math.sin(a) * 70, wv = W(t + i * 0.4, 9, 5);
        return <line key={i} x1={x} y1={y} x2={x * 1.1 + wv} y2={y * 1.18 + wv} stroke="#5f8fa8" strokeWidth="2.4" />; })}
      <path d="M-150 0 q0 -70 140 -70 q160 0 160 60 q-10 30 -60 34 q-40 4 -60 30 q-30 18 -100 6 q-80 -14 -80 -60z" fill="#cfe8f3" stroke="#5f8fa8" strokeWidth="4" />
      <ellipse cx="10" cy="-4" rx="46" ry="26" fill="#8a6bb8" opacity=".85" /><circle cx="44" cy="0" r="9" fill="#5b3f8a" />
      {[[-90, -20], [-70, 18], [90, -30], [110, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="11" fill="#f4c27a" opacity=".85" />)}
      <path d="M60 22 q-20 14 -46 10" stroke="#5f8fa8" strokeWidth="5" fill="none" /></g>;
  } else if (look === "alga") {
    inner = <g transform={`scale(${k}) rotate(-12)`}>{[-1, 0, 1].map((rw) => <g key={rw} transform={`translate(0 ${rw * 120})`}>
      {Array.from({ length: 5 }, (_, i) => { const x = -220 + i * 92;
        return <g key={i}><rect x={x} y="-30" width="90" height="60" rx="10" fill="#e9f7e1" stroke="#5c9a40" strokeWidth="3" />
          <path d={`M${x + 4} 0 q11 -24 22 0 t22 0 t22 0 t20 0`} stroke="#2e7d32" strokeWidth="7" fill="none" strokeLinecap="round" /></g>; })}</g>)}</g>;
  } else if (look === "yeast") {
    const at = [[-90, -60], [10, -100], [100, -40], [-120, 50], [0, 10], [110, 80], [-30, 120], [70, -130]];
    inner = <g transform={`scale(${k})`}>{at.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}>
      <ellipse cx="0" cy="0" rx="34" ry="26" fill="#f3e2b3" stroke="#b9975b" strokeWidth="3" /><circle cx="-4" cy="2" r="8" fill="#c79a4c" opacity=".7" />
      {i % 2 === 0 && <ellipse cx="38" cy="-6" rx="13" ry="10" fill="#f3e2b3" stroke="#b9975b" strokeWidth="3" />}</g>)}</g>;
  }
  return <g>
    <defs>
      <clipPath id={`${id}-c`}><circle r={r} /></clipPath>
      <radialGradient id={`${id}-bg`}><stop offset="0" stopColor="#fdfdf6" /><stop offset=".75" stopColor="#eef2df" /><stop offset="1" stopColor="#c9cfb6" /></radialGradient>
      <radialGradient id={`${id}-v`}><stop offset=".72" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient>
    </defs>
    <circle r={r + 20} fill="#1f2933" /><circle r={r + 12} fill="#3b4652" />
    <circle r={r} fill={`url(#${id}-bg)`} />
    <g clipPath={`url(#${id}-c)`}>{inner}</g>
    <circle r={r} fill={`url(#${id}-v)`} />
    <path d={`M${-r * 0.6} ${-r * 0.62} a${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.8} ${-r * 0.2}`} stroke="#fff" strokeWidth="6" opacity=".35" fill="none" strokeLinecap="round" />
  </g>;
}

/* ---------------------------------------------------------------- the flower in section */
export const FLOWER_AT: Record<string, [number, number]> = {
  petal: [612, 262], anther: [690, 312], filament: [733, 402], stigma: [800, 262], style: [800, 330], ovary: [800, 438], ovule: [812, 446],
};
/** a flower cut in half. glow = parts to ring; wither 0..1 drops the petals and stamens; swell 0..1 grows the ovary into
 *  a fruit (pod) with seeds; tube 0..1 grows the pollen tube from the stigma to an ovule; pollen = grains on the stigma */
export function Flower({ glow = [], wither = 0, swell = 0, tube = 0, pollen = 0, id = "fl" }: { glow?: string[]; wither?: number; swell?: number; tube?: number; pollen?: number; id?: string }) {
  const g = (k: string) => (glow.includes(k) ? `url(#${id}-glow)` : undefined), fall = ease(wither), sw = ease(swell);
  const petal = (side: 1 | -1) => <g transform={`translate(${side * fall * 120} ${fall * 170}) rotate(${side * fall * 50} ${800 + side * 24} 470)`} opacity={1 - fall * 0.9}>
    <path d={`M${800 - side * 24} 470 C${800 - side * 100} 440 ${800 - side * 240} 330 ${800 - side * 220} 228 C${800 - side * 160} 248 ${800 - side * 60} 360 ${800 - side * 10} 455 Z`} fill={`url(#${id}-pt)`} stroke="#d94f86" strokeWidth="2" filter={g("petal")} />
    <path d={`M${800 - side * 40} 452 C${800 - side * 110} 400 ${800 - side * 190} 320 ${800 - side * 205} 250`} stroke="#fff" strokeOpacity=".45" strokeWidth="3" fill="none" /></g>;
  const stamen = (x0: number, cx: number, x1: number, y1: number, i: number) => <g key={i} opacity={1 - fall} transform={`translate(0 ${fall * 120})`}>
    <path d={`M${x0} 470 Q${cx} 400 ${x1} ${y1 + 22}`} stroke="#e8d27a" strokeWidth="6" fill="none" strokeLinecap="round" filter={g("filament")} />
    <ellipse cx={x1} cy={y1} rx="15" ry="25" fill="#f6c343" stroke="#b7791f" strokeWidth="2.5" transform={`rotate(${(x1 - 800) / 6} ${x1} ${y1})`} filter={g("anther")} />
    {[0, 1, 2, 3].map((j) => <circle key={j} cx={x1 + ((j * 7) % 13) - 6} cy={y1 - 14 + j * 9} r="2.6" fill="#a16207" opacity=".7" />)}
  </g>;
  const orx = 44 + sw * 150, ory = 40 + sw * 18, ocy = 438 - sw * 10;
  return <g>
    <defs>
      <linearGradient id={`${id}-pt`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f472b6" /><stop offset="1" stopColor="#fbcfe8" /></linearGradient>
      <linearGradient id={`${id}-ov`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sw > 0.4 ? "#9ccc65" : "#b7e07d"} /><stop offset="1" stopColor={sw > 0.4 ? "#558b2f" : "#7cb342"} /></linearGradient>
      <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feMorphology operator="dilate" radius="4" in="SourceAlpha" result="d" /><feFlood floodColor="#facc15" /><feComposite in2="d" operator="in" result="o" /><feGaussianBlur in="o" stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    <path d="M800 640 V490" stroke="#4e8a2a" strokeWidth="18" strokeLinecap="round" /><path d="M796 640 V492" stroke="#7cb342" strokeWidth="5" opacity=".6" />
    <path d="M800 600 q-70 -40 -130 -10 q60 34 130 10z" fill="#689f38" />
    <g opacity={1 - fall * 0.6}><path d="M800 470 C760 380 742 236 800 196 C858 236 840 380 800 470 Z" fill="#f9a8d4" opacity=".5" /></g>
    {petal(1)}{petal(-1)}
    {stamen(786, 720, 690, 300, 0)}{stamen(792, 762, 742, 340, 1)}{stamen(814, 880, 910, 300, 2)}{stamen(808, 838, 858, 340, 3)}
    <g opacity={1 - sw * 0.9}>
      <path d="M800 398 V272" stroke="#b5d98a" strokeWidth="16" strokeLinecap="round" filter={g("style")} />
      <path d="M776 274 q24 -40 48 0 q-24 12 -48 0z" fill="#f9a825" stroke="#c77c02" strokeWidth="2" filter={g("stigma")} />
      {Array.from({ length: Math.round(pollen * 6) }, (_, i) => <circle key={i} cx={786 + i * 6} cy={262 - (i % 2) * 5} r="4" fill="#facc15" stroke="#a16207" strokeWidth="1" />)}
    </g>
    {tube > 0 && <path d={`M806 266 V${266 + tube * 160} q0 10 6 ${tube > 0.95 ? 14 : 0}`} stroke="#f97316" strokeWidth="5" strokeDasharray="10 6" fill="none" />}
    <path d="M800 470 q-70 4 -96 34 q46 6 96 -16 q50 22 96 16 q-26 -30 -96 -34z" fill="#7cb342" opacity={1 - fall} />
    <ellipse cx="800" cy="486" rx={50 + sw * 40} ry="16" fill="#689f38" />
    <ellipse cx="800" cy={ocy} rx={orx} ry={ory} fill={`url(#${id}-ov)`} stroke="#33691e" strokeWidth="3" filter={g("ovary")} />
    {(sw > 0.3 ? [-0.66, -0.22, 0.22, 0.66] : [-0.3, 0.3, 0]).map((f, i) => {
      const big = sw > 0.3, x = 800 + f * (big ? orx * 1.05 : 28), y = big ? ocy : 428 + (i === 2 ? 18 : 0);
      return <ellipse key={i} cx={x} cy={y} rx={big ? 10 + sw * 14 : 7} ry={big ? 9 + sw * 10 : 9} fill={big ? "#d8c08a" : "#fff8e1"} stroke={big ? "#8d6e3f" : "#c5a352"} strokeWidth="2" filter={g("ovule")} />;
    })}
  </g>;
}

/* ---------------------------------------------------------------- a bee (drawn round 0, 0, facing right) */
export const Bee = ({ x, y, t, dir = 1, s = 1, dust = 0 }: { x: number; y: number; t: number; dir?: number; s?: number; dust?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <ellipse cx="-6" cy="-22" rx="18" ry="11" fill="#e0f2fe" stroke="#93c5fd" opacity=".85" transform={`rotate(${-25 + W(t, 40, 18)} -2 -12)`} />
    <ellipse cx="8" cy="-22" rx="15" ry="9" fill="#e0f2fe" stroke="#93c5fd" opacity=".85" transform={`rotate(${20 - W(t, 40, 18)} 4 -12)`} />
    <ellipse cx="0" cy="0" rx="28" ry="18" fill="#fbbf24" />
    <path d="M-10 -17 q-4 17 0 34 M4 -18 q-4 18 0 36" stroke="#1f2937" strokeWidth="7" fill="none" />
    <circle cx="28" cy="-2" r="12" fill="#1f2937" /><circle cx="32" cy="-6" r="3" fill="#fff" />
    <path d="M30 -12 q6 -12 14 -12 M26 -13 q0 -12 6 -16" stroke="#1f2937" strokeWidth="2" fill="none" />
    <path d="M-28 0 l-10 2 l10 3z" fill="#1f2937" />
    {Array.from({ length: Math.round(dust * 8) }, (_, i) => <circle key={i} cx={-16 + (i % 4) * 9} cy={12 + Math.floor(i / 4) * 6} r="3.4" fill="#facc15" stroke="#a16207" strokeWidth=".8" />)}
  </g>
);

/* ---------------------------------------------------------------- a bean plant growing through its life (g 0..5) */
export function BeanPlant({ g, x = 790, soil = 470, t = 0 }: { g: number; x?: number; soil?: number; t?: number }) {
  const sy = soil + 70, sw = 1 + 0.3 * clamp(g), crack = g > 0.5;
  const root = clamp((g - 0.4) / 1.2), H = g < 0.7 ? 0 : g < 1.3 ? ((g - 0.7) / 0.6) * 58 : 58 + clamp((g - 1.3) / 1.7) * 300;
  const top = sy - 14 - H, stem = H > 0 ? `M${x + 4} ${sy - 14} Q${x - 14} ${sy - 14 - H * 0.5} ${x} ${top}` : "";
  const leafAt = [0.32, 0.52, 0.72].map((f) => ({ f, on: clamp((H - 58 - f * 300 * 0.9) / 40) }));
  const flower = clamp((g - 3) / 0.8), pod = clamp((g - 4) / 0.6), open = clamp((g - 4.6) / 0.2), drop = clamp((g - 4.8) / 0.2);
  const sway = W(t, 1.2, 2);
  const pY = (f: number) => sy - 14 - H * f, pX = (f: number) => x - 14 * Math.sin(f * Math.PI) * 0.9;
  const blooms = [{ f: 0.98, s: 1 }, { f: 0.72, s: 0.8 }, { f: 0.52, s: 0.75 }];
  return <g>
    {/* roots */}
    <g stroke="#efe3c5" strokeLinecap="round" fill="none">
      <path d={`M${x} ${sy + 12} q-8 ${40 * root} 4 ${90 * root}`} strokeWidth="5" />
      {g > 1.4 && [[-1, 0.3], [1, 0.45], [-1, 0.6], [1, 0.75]].map(([s, f], i) => <path key={i} d={`M${x - 2 + s * 2} ${sy + 12 + 90 * f * root} q${s * 14} 6 ${s * 30 * clamp((g - 1.4 - i * 0.2) / 1)} ${18}`} strokeWidth="3" />)}
    </g>
    {/* the seed: swells, splits, then shrivels as the plant uses its food */}
    <g transform={`translate(${x} ${sy}) rotate(-18) scale(${sw * (1 - clamp((g - 2) / 2) * 0.35)})`}>
      <ellipse rx="30" ry="21" fill={g > 2.5 ? "#8b6a3e" : "#a0703c"} /><ellipse cx="-8" cy="-7" rx="14" ry="7" fill="#fff" opacity=".18" />
      {crack && <path d="M-26 -4 q26 -10 52 0" stroke="#5d3a1a" strokeWidth="3" fill="none" />}
    </g>
    {/* stem, leaves */}
    {H > 0 && <g transform={`rotate(${sway} ${x} ${sy})`}>
      <path d={stem} stroke="#5b8f2b" strokeWidth={5 + Math.min(5, H / 60)} fill="none" strokeLinecap="round" />
      {H > 40 && <g transform={`translate(${x} ${top})`}><path d="M0 2 q-26 -20 -36 2 q18 8 36 -2z" fill="#8bc34a" /><path d="M0 0 q26 -22 36 0 q-18 8 -36 0z" fill="#7cb342" /></g>}
      {leafAt.map(({ f, on }, i) => on > 0 && <g key={i} transform={`translate(${pX(f)} ${pY(f)}) scale(${on})`}>
        <path d={`M0 0 q${i % 2 ? 40 : -40} -34 ${i % 2 ? 78 : -78} -8 q${i % 2 ? -34 : 34} 26 ${i % 2 ? -78 : 78} 8z`} fill="#6aa83f" />
        <path d={`M0 0 q${i % 2 ? 36 : -36} -12 ${i % 2 ? 74 : -74} -8`} stroke="#3d6e22" strokeWidth="2" fill="none" /></g>)}
      {blooms.map(({ f, s }, i) => {
        const bx = pX(f) + (i ? (i % 2 ? -26 : 26) : 0), by = pY(f) - (i ? 6 : 18), fl = clamp(flower * 1.4 - i * 0.2) * (1 - pod);
        const pd = clamp(pod * 1.3 - i * 0.15);
        return <g key={i}>
          {fl > 0 && <g transform={`translate(${bx} ${by}) scale(${s * fl})`}>{Array.from({ length: 5 }, (_, j) => <ellipse key={j} cx="0" cy="-13" rx="9" ry="14" fill={j % 2 ? "#ffffff" : "#f3e5f5"} stroke="#ce93d8" strokeWidth="1.5" transform={`rotate(${j * 72})`} />)}<circle r="6" fill="#7b1fa2" /></g>}
          {pd > 0 && <g transform={`translate(${bx} ${by}) rotate(${i % 2 ? 70 : -70}) scale(${s * pd})`}>
            <path d="M0 0 q40 -14 84 6 q-40 22 -84 -6z" fill="#7cb342" stroke="#33691e" strokeWidth="2" />
            {i === 0 && open > 0 && <g>{[22, 42, 62].map((px) => <circle key={px} cx={px} cy={3} r={8} fill="#c8a165" stroke="#7a5230" strokeWidth="1.5" />)}
              <path d="M0 0 q40 -14 84 6" stroke="#33691e" strokeWidth="2" fill="#9ccc65" transform={`rotate(${-open * 28})`} /></g>}
          </g>}
        </g>;
      })}
    </g>}
    {drop > 0 && <circle cx={x + 90} cy={top + 40 + drop * (soil - top - 30)} r="9" fill="#c8a165" stroke="#7a5230" strokeWidth="2" />}
  </g>;
}

/* ---------------------------------------------------------------- a pine tree with cones */
export function Pine({ x, y, h = 330, pollen = 0, t = 0 }: { x: number; y: number; h?: number; pollen?: number; t?: number }) {
  const layers = [0, 1, 2, 3, 4];
  return <g>
    <rect x={x - 14} y={y - 70} width="28" height="70" fill="#7a4f2a" />
    {layers.map((i) => { const ly = y - 60 - i * (h - 80) / 5, w = 170 - i * 28; return <path key={i} d={`M${x - w} ${ly} L${x} ${ly - 110} L${x + w} ${ly} q-${w} 24 -${w * 2} 0z`} fill={i % 2 ? "#2e7d32" : "#1b5e20"} />; })}
    {/* male cones (small, low), female cone (big, high) */}
    {[[-120, -80], [-90, -74], [110, -96]].map(([dx, dy], i) => <g key={i} transform={`translate(${x + dx} ${y + dy})`}>{[0, 1, 2].map((j) => <ellipse key={j} cx={j * 9 - 9} cy="0" rx="5" ry="10" fill="#d4a017" stroke="#8a6512" strokeWidth="1.2" />)}</g>)}
    <g transform={`translate(${x + 40} ${y - h + 120})`}><ellipse rx="20" ry="34" fill="#8d5a2b" />{[-18, -6, 6, 18].map((yy) => <path key={yy} d={`M-18 ${yy} q18 8 36 0`} stroke="#5d3a1a" strokeWidth="2.4" fill="none" />)}</g>
    {pollen > 0 && Array.from({ length: 16 }, (_, i) => { const p = clamp(pollen * 1.3 - i * 0.02), sx = x - 110 + (i % 4) * 10, sy = y - 86, ex = x + 40, ey = y - h + 120;
      return <circle key={i} cx={sx + (ex - sx) * p + W(t + i, 3, 10)} cy={sy + (ey - sy) * p - Math.sin(p * Math.PI) * 120 + (i % 3) * 6} r="4.5" fill="#fde047" opacity={p > 0 && p < 1 ? 0.95 : 0} />; })}
  </g>;
}

/* ---------------------------------------------------------------- a child's head with the sense organs and the brain */
export type Org = "eye" | "ear" | "nose" | "tongue" | "skin";
export const ORGAN_AT: Record<Org | "brain", [number, number]> = { eye: [902, 318], ear: [726, 366], nose: [986, 362], tongue: [946, 428], skin: [1072, 560], brain: [768, 262] };
export const NERVE: Record<Org, [number, number][]> = {
  eye: [[902, 318], [860, 300], [820, 286], [790, 276]],
  ear: [[730, 360], [736, 330], [748, 304], [760, 286]],
  nose: [[980, 358], [930, 336], [870, 314], [810, 292]],
  tongue: [[940, 424], [900, 396], [850, 352], [800, 300]],
  skin: [[1060, 562], [1000, 588], [930, 600], [860, 586], [800, 540], [778, 470], [770, 390], [768, 300]],
};
export function along(pts: [number, number][], f: number): [number, number] {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), L = seg.reduce((a, b) => a + b, 0);
  let d = clamp(f) * L, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
  const k = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
}
export function Head({ glow = [], brain = 0, nerves = [], tongue = 0, id = "hd" }: { glow?: string[]; brain?: number; nerves?: Org[]; tongue?: number; id?: string }) {
  const gl = (k: string) => (glow.includes(k) ? `url(#${id}-g)` : undefined);
  return <g>
    <defs>
      <radialGradient id={`${id}-sk`} cx=".55" cy=".4" r=".7"><stop offset="0" stopColor="#f9d9bd" /><stop offset="1" stopColor="#e5a982" /></radialGradient>
      <radialGradient id={`${id}-br`} cx=".5" cy=".45" r=".6"><stop offset="0" stopColor={brain > 0.3 ? "#fff3b0" : "#fbcfe8"} /><stop offset="1" stopColor={brain > 0.3 ? "#f9a8d4" : "#f472b6"} /></radialGradient>
      <filter id={`${id}-g`} x="-60%" y="-60%" width="220%" height="220%"><feMorphology operator="dilate" radius="4" in="SourceAlpha" result="d" /><feFlood floodColor="#facc15" /><feComposite in2="d" operator="in" result="o" /><feGaussianBlur in="o" stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    {/* shirt, arm and hand */}
    <path d="M640 640 q10 -80 120 -86 q110 6 130 70 l170 -56 q20 -4 26 14 l-160 92z" fill="#2f7fc1" />
    <g filter={gl("skin")}><path d="M1040 548 q20 -18 46 -16 l40 -2 q10 2 8 10 l-30 4 l36 -2 q10 2 8 12 l-36 6 l30 2 q8 4 4 12 l-34 2 q-20 14 -50 6 q-20 -8 -22 -34z" fill={`url(#${id}-sk)`} stroke="#c58d68" strokeWidth="2" /></g>
    <rect x="726" y="470" width="88" height="96" rx="20" fill="#e9b48f" />
    {/* head */}
    <path d="M760 488 C660 486 600 420 600 320 C600 210 690 150 800 152 C900 154 966 220 968 300 L992 352 Q998 366 982 370 L966 374 Q974 394 962 404 Q972 418 958 430 Q962 452 940 456 Q900 470 860 482 Q810 492 760 488 Z" fill={`url(#${id}-sk)`} stroke="#c58d68" strokeWidth="3" />
    {/* the brain, seen through */}
    <g opacity=".96"><path d="M660 270 C650 200 720 168 790 176 C860 180 902 222 896 276 C892 320 850 338 790 338 C716 338 668 320 660 270 Z" fill={`url(#${id}-br)`} stroke="#db2777" strokeWidth="3" />
      {["M690 240 q20 -20 40 0 t40 0", "M720 290 q20 -16 40 0 t40 0 t40 0", "M680 280 q14 10 24 -6", "M810 206 q16 16 36 4", "M780 250 q20 -14 36 4 t30 -2"].map((d, i) => <path key={i} d={d} stroke="#be185d" strokeWidth="3" fill="none" opacity=".7" />)}</g>
    {brain > 0 && <circle cx="778" cy="258" r={130 + brain * 20} fill="#fde047" opacity={brain * 0.28} />}
    {/* nerves */}
    {nerves.map((k) => <polyline key={k} points={NERVE[k].map((p) => p.join(",")).join(" ")} fill="none" stroke="#f59e0b" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" opacity=".9" />)}
    {/* ear, eye, nose, mouth */}
    <g filter={gl("ear")}><path d="M736 330 q-34 -6 -38 34 q-2 38 34 42 q14 -2 10 -16 q-18 -4 -18 -26 q0 -18 16 -18z" fill="#e9b48f" stroke="#c58d68" strokeWidth="3" /><path d="M726 352 q-10 4 -8 16" stroke="#b9805a" strokeWidth="3" fill="none" /></g>
    <g filter={gl("eye")}><ellipse cx="902" cy="318" rx="22" ry="15" fill="#fff" stroke="#8a5a3a" strokeWidth="2" /><circle cx="910" cy="318" r="9" fill="#5a3b1f" /><circle cx="912" cy="318" r="4.5" fill="#111" /><circle cx="914" cy="314" r="2.2" fill="#fff" />
      <path d="M876 296 q26 -14 52 -2" stroke="#4a2f1a" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
    <g filter={gl("nose")}><path d="M968 300 L992 352 Q998 366 982 370 L962 372" fill="#efbf9b" stroke="#c58d68" strokeWidth="3" /><ellipse cx="972" cy="362" rx="6" ry="4" fill="#b9805a" /></g>
    <g filter={gl("tongue")}><path d="M962 404 Q944 414 922 410" stroke="#a8433f" strokeWidth="5" fill="none" strokeLinecap="round" />
      {tongue > 0 && <path d={`M924 410 q22 ${8 + tongue * 10} 40 -2`} fill="#f87171" stroke="#b91c1c" strokeWidth="2" />}</g>
    {/* hair */}
    <path d="M600 318 C590 190 690 140 800 146 C890 150 950 196 966 262 C930 214 870 196 820 200 C760 170 690 196 660 250 C640 280 640 300 632 330 Z" fill="#3b2a1a" opacity=".92" />
  </g>;
}

/* ---------------------------------------------------------------- a graduated cylinder (bottom at y, max mL) */
export function Cylinder({ x, y, h = 400, w = 120, max = 100, v, step = 10, id = "cy", children }: { x: number; y: number; h?: number; w?: number; max?: number; v: number; step?: number; id?: string; children?: ReactNode }) {
  const top = y - h, base = y - 14, Y = (q: number) => base - (q / max) * (h - 50), lv = Y(v);
  const ticks: number[] = []; for (let q = 0; q <= max; q += step / 2) ticks.push(q);
  return <g>
    <defs>
      <clipPath id={`${id}-in`}><rect x={x - w / 2} y={top} width={w} height={h - 14} rx="10" /></clipPath>
      <linearGradient id={`${id}-w`} x1="0" x2="1"><stop offset="0" stopColor="#7cc4ea" /><stop offset=".5" stopColor="#a9dcf5" /><stop offset="1" stopColor="#5fb0dc" /></linearGradient>
      <linearGradient id={`${id}-gl`} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".2" stopColor="#fff" stopOpacity=".08" /><stop offset=".85" stopColor="#fff" stopOpacity=".05" /><stop offset="1" stopColor="#9cc6dc" stopOpacity=".5" /></linearGradient>
    </defs>
    <ellipse cx={x} cy={y + 8} rx={w * 0.95} ry="12" fill="#000" opacity=".18" />
    <path d={`M${x - w * 0.9} ${y + 4} h${w * 1.8} l-14 -18 h${-w * 1.8 + 28}z`} fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
    <rect x={x - w / 2} y={top} width={w} height={h - 14} rx="10" fill="#eef7fc" opacity=".5" />
    <g clipPath={`url(#${id}-in)`}>
      <rect x={x - w / 2} y={lv} width={w} height={base - lv + 20} fill={`url(#${id}-w)`} opacity=".9" />
      <path d={`M${x - w / 2} ${lv - 6} q${w / 2} 14 ${w} 0 v6 h${-w}z`} fill="#5fb0dc" opacity=".8" />
      {children}
    </g>
    <rect x={x - w / 2} y={top} width={w} height={h - 14} rx="10" fill={`url(#${id}-gl)`} stroke="#8fb3c7" strokeWidth="3" />
    <path d={`M${x - w / 2 - 8} ${top} h${w + 16}`} stroke="#8fb3c7" strokeWidth="5" strokeLinecap="round" />
    {ticks.map((q) => { const major = q % step === 0; return <g key={q}>
      <line x1={x - w / 2} y1={Y(q)} x2={x - w / 2 + (major ? 30 : 16)} y2={Y(q)} stroke="#334155" strokeWidth={major ? 3 : 1.6} />
      {major && q > 0 && <T x={x - w / 2 - 14} y={Y(q)} s={22} c="#334155" a="end" w={700}>{q}</T>}
    </g>; })}
    <T x={x} y={top - 26} s={22} c="#334155" w={700}>mL</T>
  </g>;
}
