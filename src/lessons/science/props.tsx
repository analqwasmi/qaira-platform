"use client";
/* Lifelike lab props for the science virtual labs, drawn in code with light and shade: a lab room and bench, a candle with a
 * living flame, a torch and its soft beam, cardboard, a screen on a stand, a glass bulb with a glowing filament, a battery,
 * insulated wires, a knife switch, a tree, a teddy bear, a cardboard box, shiny balls and balloons, a horseshoe magnet and a
 * paper clip. Every prop draws itself around (x, y) and takes `t` (seconds) where it moves. */
import type { ReactNode } from "react";

/** The room: a soft wall with light from the top-left and a wooden bench whose top edge is at `bench`. */
export function LabRoom({ w = 600, h = 300, bench, id = "lr", tone = "lab" }: { w?: number; h?: number; bench: number; id?: string; tone?: "lab" | "dark" }) {
  const dark = tone === "dark";
  return (<>
    <defs>
      <radialGradient id={`${id}-wall`} cx=".25" cy=".1" r="1.1"><stop offset="0" stopColor={dark ? "#2a3550" : "#f7fbff"} /><stop offset="1" stopColor={dark ? "#0e1424" : "#cfdbe6"} /></radialGradient>
      <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8955c" /><stop offset=".12" stopColor="#a8743f" /><stop offset="1" stopColor="#6e4522" /></linearGradient>
      <pattern id={`${id}-grain`} width="120" height="14" patternUnits="userSpaceOnUse"><path d="M0 4 q30 -3 60 0 t60 0 M0 10 q40 3 80 0 t40 0" fill="none" stroke="#5a3616" strokeOpacity=".18" strokeWidth="1" /></pattern>
    </defs>
    <rect width={w} height={h} fill={`url(#${id}-wall)`} />
    {!dark && Array.from({ length: Math.ceil(w / 40) }, (_, i) => <line key={i} x1={i * 40} y1={bench - 70} x2={i * 40} y2={bench} stroke="#b9c8d6" strokeOpacity=".45" />)}
    {!dark && <line x1="0" y1={bench - 70} x2={w} y2={bench - 70} stroke="#b9c8d6" strokeOpacity=".6" />}
    <rect y={bench} width={w} height={h - bench} fill={`url(#${id}-top)`} /><rect y={bench} width={w} height={h - bench} fill={`url(#${id}-grain)`} />
    <rect y={bench} width={w} height="3" fill="#e2b47a" opacity=".8" />
  </>);
}
/** A soft drop shadow ellipse on the bench. */
export const Floor = ({ x, y, rx, o = 0.28 }: { x: number; y: number; rx: number; o?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.16} fill="#000" opacity={o} />;

export function Candle({ x, y, t, s = 1 }: { x: number; y: number; t: number; s?: number }) {
  const f = 1 + 0.08 * Math.sin(t * 17) + 0.05 * Math.sin(t * 7.3), sway = Math.sin(t * 3.1) * 1.6;
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="cdwax" x1="0" x2="1"><stop offset="0" stopColor="#efe4cf" /><stop offset=".45" stopColor="#fffaf0" /><stop offset="1" stopColor="#d8c9ac" /></linearGradient>
      <radialGradient id="cdflame" cx=".5" cy=".7" r=".6"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#fff2a8" /><stop offset=".7" stopColor="#ffb02e" /><stop offset="1" stopColor="#ff6a00" stopOpacity="0" /></radialGradient>
      <radialGradient id="cdglow"><stop offset="0" stopColor="#ffd56a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd56a" stopOpacity="0" /></radialGradient>
    </defs>
    <circle cx="0" cy="-62" r={46 * f} fill="url(#cdglow)" />
    <Floor x={0} y={0} rx={20} />
    <rect x="-13" y="-48" width="26" height="48" rx="3" fill="url(#cdwax)" /><ellipse cx="0" cy="-48" rx="13" ry="3.5" fill="#fff6e4" />
    <path d="M6 -48 q2 8 0 14 q-2 4 1 6" fill="none" stroke="#fffaf0" strokeWidth="3" strokeLinecap="round" />
    <line x1="0" y1="-48" x2="0" y2="-56" stroke="#3b2a1a" strokeWidth="1.6" />
    <path d={`M0 -54 C${-7 * f} -60 ${-5 + sway} ${-72 * f} ${sway} ${-82 * f} C${5 + sway} ${-72 * f} ${7 * f} -60 0 -54Z`} fill="url(#cdflame)" />
    <ellipse cx="0" cy="-57" rx="2.4" ry="4" fill="#4a8bff" opacity=".7" />
  </g>);
}

/** A torch pointing right (dir 1) or left (-1); `on` lights the lens. The beam is drawn separately with Beam. */
export function Torch({ x, y, on = true, dir = 1, s = 1 }: { x: number; y: number; on?: boolean; dir?: 1 | -1; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <defs>
      <linearGradient id="trbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b7a8f" /><stop offset=".3" stopColor="#e3e9f0" /><stop offset=".55" stopColor="#8796aa" /><stop offset="1" stopColor="#3b4656" /></linearGradient>
      <radialGradient id="trlens"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#fff3b0" /><stop offset="1" stopColor="#f2c230" /></radialGradient>
    </defs>
    <rect x="-56" y="-9" width="44" height="18" rx="5" fill="url(#trbody)" />
    {[-48, -40, -32].map((gx) => <rect key={gx} x={gx} y="-9" width="3" height="18" fill="#000" opacity=".18" />)}
    <path d="M-14 -10 L6 -17 L6 17 L-14 10Z" fill="url(#trbody)" />
    <rect x="-30" y="-12" width="8" height="5" rx="1.5" fill="#d94b3d" />
    <ellipse cx="6" cy="0" rx="3.5" ry="17" fill={on ? "url(#trlens)" : "#9aa7b6"} />
    {on && <ellipse cx="8" cy="0" rx="8" ry="22" fill="#fff3b0" opacity=".45" />}
  </g>);
}
/** A soft beam of light from (x1, y1) opening to the band yTop–yBot at x2. */
export function Beam({ x1, y1, x2, yTop, yBot, o = 0.7, id = "bm", spread = 4 }: { x1: number; y1: number; x2: number; yTop: number; yBot: number; o?: number; id?: string; spread?: number }) {
  return (<>
    <defs>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1="0" x2={x2} y2="0"><stop offset="0" stopColor="#fff6c2" stopOpacity={o} /><stop offset="1" stopColor="#ffe27a" stopOpacity={o * 0.45} /></linearGradient>
      <filter id={`${id}-b`} x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation={spread} /></filter>
    </defs>
    <polygon points={`${x1},${y1 - 6} ${x2},${yTop} ${x2},${yBot} ${x1},${y1 + 6}`} fill={`url(#${id})`} filter={`url(#${id}-b)`} />
  </>);
}
/** A sheet on a small stand: cardboard (with an optional hole at holeY), white screen, glass, thin paper or wood. */
export function Sheet({ x, y, h, kind = "card", holeY, w = 12 }: { x: number; y: number; h: number; kind?: "card" | "screen" | "glass" | "paper" | "wood" | "metal"; holeY?: number; w?: number }) {
  const fill = { card: "#c79a62", screen: "#fbfcfd", glass: "#cfeeff", paper: "#f6ecd2", wood: "#9a6532", metal: "#9aa5b1" }[kind];
  const edge = { card: "#8a6232", screen: "#9aa9b8", glass: "#7fb7d6", paper: "#cbb98c", wood: "#5e3a18", metal: "#5b6675" }[kind];
  return (<g>
    <Floor x={x} y={y} rx={w * 2.4} />
    <rect x={x - w * 1.8} y={y - 6} width={w * 3.6} height="6" rx="2" fill="#4b5563" />
    <rect x={x - w / 2} y={y - h} width={w} height={h - 4} rx="2" fill={fill} stroke={edge} strokeWidth="1.5" opacity={kind === "glass" ? 0.55 : 1} />
    {kind === "glass" && <line x1={x - w / 2 + 3} y1={y - h + 8} x2={x - w / 2 + 3} y2={y - h * 0.4} stroke="#fff" strokeWidth="2" opacity=".9" />}
    {kind === "wood" && [0.2, 0.45, 0.7].map((f) => <path key={f} d={`M${x - w / 2} ${y - h * f} q${w / 2} 6 ${w} 0`} stroke="#5e3a18" strokeOpacity=".4" fill="none" />)}
    {kind === "card" && <rect x={x - w / 2} y={y - h} width={w} height={h - 4} fill="#000" opacity=".06" />}
    {holeY !== undefined && <circle cx={x} cy={holeY} r={w * 0.32} fill="#1f2937" />}
  </g>);
}

export function Bulb({ x, y, on, s = 1 }: { x: number; y: number; on: boolean; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={`blg${on ? 1 : 0}`} cx=".4" cy=".35" r=".7"><stop offset="0" stopColor={on ? "#fffbe6" : "#ffffff"} stopOpacity={on ? 1 : 0.9} /><stop offset=".7" stopColor={on ? "#ffe27a" : "#dfe8f0"} stopOpacity={on ? 0.95 : 0.55} /><stop offset="1" stopColor={on ? "#ffb02e" : "#b9c6d3"} stopOpacity={on ? 0.9 : 0.6} /></radialGradient>
      <radialGradient id="blhalo"><stop offset="0" stopColor="#fff3b0" stopOpacity=".85" /><stop offset=".5" stopColor="#ffd54a" stopOpacity=".3" /><stop offset="1" stopColor="#ffd54a" stopOpacity="0" /></radialGradient>
      <linearGradient id="blbase" x1="0" x2="1"><stop offset="0" stopColor="#7d8794" /><stop offset=".45" stopColor="#eef2f6" /><stop offset="1" stopColor="#6b7480" /></linearGradient>
    </defs>
    {on && <circle cx="0" cy="-8" r="70" fill="url(#blhalo)" />}
    <path d="M-22 -12 a24 24 0 1 1 44 0 q-6 10 -8 22 h-28 q-2 -12 -8 -22z" fill={`url(#blg${on ? 1 : 0})`} stroke={on ? "#f2b632" : "#9fb0c0"} strokeWidth="1.5" />
    <path d="M-5 10 L-4 -6 L-2 -12 L0 -6 L2 -12 L4 -6 L5 10" fill="none" stroke={on ? "#fff" : "#6b7280"} strokeWidth={on ? 2.2 : 1.4} />
    {on && <path d="M-4 -6 L-2 -12 L0 -6 L2 -12 L4 -6" fill="none" stroke="#ff9a1a" strokeWidth="5" opacity=".5" />}
    <path d="M-12 -24 q6 -10 16 -10" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
    <rect x="-14" y="10" width="28" height="16" rx="2" fill="url(#blbase)" />{[13, 17, 21].map((gy) => <line key={gy} x1="-14" x2="14" y1={gy} y2={gy + 2} stroke="#4b5563" strokeOpacity=".5" />)}
    <path d="M-8 26 h16 l-4 6 h-8z" fill="#3b4148" />
  </g>);
}
/** A cylinder battery lying down, + on the right. */
export function Battery({ x, y, w = 90 }: { x: number; y: number; w?: number }) {
  const h = w * 0.36;
  return (<g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id="btbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3f47" /><stop offset=".3" stopColor="#8b939e" /><stop offset=".55" stopColor="#2b3038" /><stop offset="1" stopColor="#14171c" /></linearGradient>
      <linearGradient id="btband" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c25a12" /><stop offset=".3" stopColor="#ffb35c" /><stop offset=".6" stopColor="#e26d14" /><stop offset="1" stopColor="#8a3a06" /></linearGradient>
      <linearGradient id="btcap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f98a3" /><stop offset=".35" stopColor="#f1f4f7" /><stop offset="1" stopColor="#5f6874" /></linearGradient></defs>
    <Floor x={0} y={h / 2 + 2} rx={w * 0.55} o={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.25} fill="url(#btbody)" />
    <rect x={w * 0.1} y={-h / 2} width={w * 0.4 - 2} height={h} fill="url(#btband)" />
    <rect x={w / 2 - 2} y={-h * 0.22} width={w * 0.08} height={h * 0.44} rx="2" fill="url(#btcap)" />
    <rect x={-w / 2 - 2} y={-h * 0.42} width="4" height={h * 0.84} rx="2" fill="url(#btcap)" />
    <text x={w * 0.3} y="1" fill="#fff" fontSize={h * 0.5} fontWeight="800" textAnchor="middle" dominantBaseline="central">+</text>
    <text x={-w * 0.25} y="1" fill="#e5e7eb" fontSize={h * 0.5} fontWeight="800" textAnchor="middle" dominantBaseline="central">−</text>
  </g>);
}
/** An insulated wire along path d (rounded corners look best). */
export const Wire = ({ d, c = "#d33a2c", w = 6 }: { d: string; c?: string; w?: number }) => (<g fill="none" strokeLinecap="round" strokeLinejoin="round">
  <path d={d} stroke="#000" strokeOpacity=".35" strokeWidth={w + 2.5} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeOpacity=".35" strokeWidth={w * 0.25} transform={`translate(0 ${-w * 0.2})`} />
</g>);
/** A knife switch: the lever swings down to close it. */
export function Switch({ x, y, closed }: { x: number; y: number; closed: boolean }) {
  return (<g transform={`translate(${x} ${y})`}>
    <Floor x={0} y={12} rx={36} o={0.2} />
    <rect x="-34" y="-4" width="68" height="16" rx="4" fill="#3b2f2a" /><rect x="-34" y="-4" width="68" height="4" rx="2" fill="#6b5a50" />
    <rect x="-26" y="-12" width="10" height="10" rx="2" fill="#c0c8d2" /><rect x="16" y="-12" width="10" height="10" rx="2" fill="#c0c8d2" />
    <g transform={`rotate(${closed ? 0 : -38} -21 -8)`} style={{ transition: "transform .4s" }}>
      <rect x="-21" y="-11" width="46" height="6" rx="2" fill="#d6dde5" stroke="#7d8794" /><rect x="22" y="-16" width="12" height="16" rx="4" fill="#1f2937" /></g>
  </g>);
}
export function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id="trcan" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#8fd16a" /><stop offset=".6" stopColor="#3f8f3a" /><stop offset="1" stopColor="#245c26" /></radialGradient>
      <linearGradient id="trtrunk" x1="0" x2="1"><stop offset="0" stopColor="#8a5a32" /><stop offset=".5" stopColor="#6b4223" /><stop offset="1" stopColor="#3f2512" /></linearGradient></defs>
    <path d="M-8 0 q2 -40 -2 -70 h20 q-4 30 -2 70z" fill="url(#trtrunk)" /><path d="M2 -40 q14 -10 22 -26" stroke="#6b4223" strokeWidth="6" fill="none" />
    {[[-30, -86, 34], [26, -92, 32], [0, -118, 38], [-14, -70, 26], [22, -66, 26]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="url(#trcan)" />)}
  </g>);
}
export function Teddy({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const fur = "#b07a45", dk = "#7a4f26", lt = "#e0b98a";
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <Floor x={0} y={0} rx={34} />
    <ellipse cx="-16" cy="-8" rx="11" ry="9" fill={dk} /><ellipse cx="16" cy="-8" rx="11" ry="9" fill={dk} />
    <ellipse cx="0" cy="-32" rx="24" ry="28" fill={fur} /><ellipse cx="0" cy="-26" rx="14" ry="16" fill={lt} />
    <ellipse cx="-26" cy="-38" rx="8" ry="14" fill={fur} transform="rotate(25 -26 -38)" /><ellipse cx="26" cy="-38" rx="8" ry="14" fill={fur} transform="rotate(-25 26 -38)" />
    <circle cx="-15" cy="-82" r="9" fill={fur} /><circle cx="15" cy="-82" r="9" fill={fur} /><circle cx="-15" cy="-82" r="4.5" fill={lt} /><circle cx="15" cy="-82" r="4.5" fill={lt} />
    <circle cx="0" cy="-66" r="20" fill={fur} /><ellipse cx="0" cy="-60" rx="9" ry="7" fill={lt} /><ellipse cx="0" cy="-63" rx="3.5" ry="2.5" fill="#2b1a10" />
    <circle cx="-7" cy="-71" r="2.4" fill="#111" /><circle cx="7" cy="-71" r="2.4" fill="#111" />
    <ellipse cx="-6" cy="-78" rx="8" ry="5" fill="#fff" opacity=".12" />
  </g>);
}
export function Box({ x, y, w = 50, h = 44 }: { x: number; y: number; w?: number; h?: number }) {
  return (<g transform={`translate(${x} ${y})`}>
    <Floor x={w / 2} y={h} rx={w * 0.6} o={0.25} />
    <rect width={w} height={h} fill="#c9935a" /><path d={`M0 0 h${w} v${h * 0.18} h${-w}z`} fill="#dcae74" /><rect x={w * 0.42} width={w * 0.16} height={h} fill="#e6c28f" opacity=".7" />
    <rect x={w * 0.78} width={w * 0.22} height={h} fill="#000" opacity=".1" /><rect width={w} height={h} fill="none" stroke="#8a5a2a" strokeWidth="1.5" />
  </g>);
}
export function Ball({ x, y, r, c = "#3d6fd1", id }: { x: number; y: number; r: number; c?: string; id: string }) {
  return (<g><defs><radialGradient id={id} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".25" stopColor={c} /><stop offset="1" stopColor="#0b1530" /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>);
}
export function Football({ x, y, r, rot = 0 }: { x: number; y: number; r: number; rot?: number }) {
  return (<g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <defs><radialGradient id="fbsh" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".7" stopColor="#e5e7eb" /><stop offset="1" stopColor="#9aa3ad" /></radialGradient>
      <clipPath id="fbclip"><circle r={r} /></clipPath></defs>
    <circle r={r} fill="url(#fbsh)" />
    <g clipPath="url(#fbclip)" fill="#1f2937">
      <path d={`M0 ${-r * 0.32} l${r * 0.3} ${r * 0.22} l${-r * 0.12} ${r * 0.36} h${-r * 0.36} l${-r * 0.12} ${-r * 0.36}z`} />
      {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a}) translate(0 ${-r * 0.95})`} d={`M0 ${-r * 0.2} l${r * 0.22} ${r * 0.16} l${-r * 0.08} ${r * 0.26} h${-r * 0.28} l${-r * 0.08} ${-r * 0.26}z`} />)}
    </g>
    <circle r={r} fill="none" stroke="#6b7280" strokeOpacity=".4" />
  </g>);
}
export function Balloon({ x, y, c = "#e23d4b", id, r = 30 }: { x: number; y: number; c?: string; id: string; r?: number }) {
  return (<g><defs><radialGradient id={id} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".2" stopColor={c} /><stop offset="1" stopColor="#5a0d16" /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={r * 0.9} ry={r} fill={`url(#${id})`} /><path d={`M${x - 4} ${y + r} l4 6 l4 -6z`} fill={c} /></g>);
}
/** A horseshoe magnet, its open end (poles) pointing left. */
export function Magnet({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><linearGradient id="mgred" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff6b6b" /><stop offset=".4" stopColor="#d62828" /><stop offset="1" stopColor="#7a0f0f" /></linearGradient>
      <linearGradient id="mgtip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f4f7" /><stop offset="1" stopColor="#7d8794" /></linearGradient></defs>
    <path d="M0 -34 h-30 v20 h30 a14 14 0 0 1 0 28 h-30 v20 h30 a34 34 0 0 0 0 -68z" fill="url(#mgred)" />
    <rect x="-44" y="-34" width="16" height="20" fill="url(#mgtip)" /><rect x="-44" y="14" width="16" height="20" fill="url(#mgtip)" />
    <text x="-36" y="-20" fontSize="11" fontWeight="800" textAnchor="middle" dominantBaseline="central" fill="#1f2937">N</text>
    <text x="-36" y="25" fontSize="11" fontWeight="800" textAnchor="middle" dominantBaseline="central" fill="#1f2937">S</text>
  </g>);
}
export const Clip = ({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="none" strokeLinecap="round">
    <path d="M-14 4 v-8 a6 6 0 0 1 12 0 v12 a4 4 0 0 1 -8 0 v-10 M-2 -4 v10 a6 6 0 0 0 12 0 v-12 a4 4 0 0 0 -8 0" stroke="#5f6874" strokeWidth="3" />
    <path d="M-14 4 v-8 a6 6 0 0 1 12 0 v12 a4 4 0 0 1 -8 0 v-10 M-2 -4 v10 a6 6 0 0 0 12 0 v-12 a4 4 0 0 0 -8 0" stroke="#e5e9ee" strokeWidth="1.2" /></g>);
/** Small caption plate drawn inside a lab. */
export const Plate = ({ x, y, children, c = "#0b1226" }: { x: number; y: number; children: ReactNode; c?: string }) => {
  const w = typeof children === "string" ? Math.max(180, children.length * 8.6 + 36) : 180;
  return (
  <g><rect x={x - w / 2} y={y - 15} width={w} height="30" rx="15" fill={c} fillOpacity=".78" />
    <text x={x} y={y + 1} fill="#fff" fontSize="15" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>);
};
