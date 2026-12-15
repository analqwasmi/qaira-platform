"use client";
/* More lifelike props for the Grade 1–3 science labs, drawn in code with light and shade, so no emoji stands in for a real
 * thing: an outdoor scene, a drawn child, a car, a bicycle, fruit and everyday objects, brass gram masses, a two-pan balance,
 * glassware, bowls, a pot on a gas ring, a thermometer, spoons, a drum, a sink with a tap, bar magnets, a dinosaur and its
 * bones, a sheep and birds, and a traffic light. Every prop draws itself around (x, y). */
import type { ReactNode } from "react";
import { Floor } from "./props";

/** Sky, far hills and ground. `horizon` is the y where the ground starts. */
export function Outdoor({ w = 600, h = 320, horizon, id, sky = ["#5ea9e6", "#d6ecfa"], ground = ["#8cc36a", "#4f8a3a"], hills = "#9bbfa0" }: {
  w?: number; h?: number; horizon: number; id: string; sky?: [string, string]; ground?: [string, string]; hills?: string | null;
}) {
  return (<>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
      <linearGradient id={`${id}-gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ground[0]} /><stop offset="1" stopColor={ground[1]} /></linearGradient>
    </defs>
    <rect width={w} height={h} fill={`url(#${id}-sky)`} />
    {hills && <path d={`M0 ${horizon + 4} Q${w * 0.18} ${horizon - 46} ${w * 0.38} ${horizon - 10} T${w * 0.72} ${horizon - 22} T${w} ${horizon - 6} V${horizon + 4}Z`} fill={hills} opacity=".7" />}
    <rect y={horizon} width={w} height={h - horizon} fill={`url(#${id}-gr)`} />
  </>);
}

/** A drawn child, standing at (x, y) = between the feet. `walk` swings the legs with t; `dir` -1 faces left. */
export function Child({ x, y, s = 1, t = 0, walk = false, shirt = "#4fa3e0", pants = "#2f4f7f", mood = "happy", dir = 1, hair = "#3b2a1a", arm = 0, children }: {
  x: number; y: number; s?: number; t?: number; walk?: boolean; shirt?: string; pants?: string; mood?: "happy" | "sad" | "hot" | "calm"; dir?: 1 | -1; hair?: string; arm?: number; children?: ReactNode;
}) {
  const sw = walk ? Math.sin(t * 9) * 16 : 0, bob = walk ? Math.abs(Math.sin(t * 9)) * 2 : 0;
  const skin = "#f1c7a3", mouth = mood === "sad" || mood === "hot" ? "M-6 -8 q6 -4 12 0" : mood === "calm" ? "M-5 -9 h10" : "M-7 -10 q7 7 14 0";
  return (<g transform={`translate(${x} ${y - bob}) scale(${dir * s} ${s})`}>
    <ellipse cx="0" cy={bob} rx="26" ry="5" fill="#000" opacity=".16" />
    <g transform={`rotate(${sw} 0 -52)`}><rect x="-13" y="-54" width="12" height="50" rx="5" fill={pants} /><ellipse cx="-5" cy="-3" rx="10" ry="5" fill="#fff" stroke="#9aa3ad" /></g>
    <g transform={`rotate(${-sw} 0 -52)`}><rect x="1" y="-54" width="12" height="50" rx="5" fill={pants} /><ellipse cx="9" cy="-3" rx="10" ry="5" fill="#fff" stroke="#9aa3ad" /></g>
    <path d="M-19 -100 q19 -8 38 0 l4 48 h-46z" fill={shirt} /><path d="M10 -100 l4 48 h9 l-4 -48z" fill="#000" opacity=".12" />
    <g transform={`rotate(${10 - sw * 0.6} -22 -98)`}><rect x="-28" y="-100" width="11" height="34" rx="5" fill={shirt} /><circle cx="-22.5" cy="-63" r="6" fill={skin} /></g>
    <g transform={`rotate(${-10 + sw * 0.6 - arm} 22 -98)`}><rect x="17" y="-100" width="11" height="34" rx="5" fill={shirt} /><circle cx="22.5" cy="-63" r="6" fill={skin} />{children}</g>
    <rect x="-5" y="-112" width="10" height="12" fill="#e2ac86" />
    <circle cx="0" cy="-130" r="20" fill={skin} /><path d="M-20 -132 q4 -22 22 -20 q18 0 18 18 q-8 -10 -20 -10 q-12 0 -20 12z" fill={hair} />
    <circle cx="-7" cy="-128" r="2.4" fill="#222" /><circle cx="7" cy="-128" r="2.4" fill="#222" />
    <path d={mouth.replace(/^M(-?\d+) (-?\d+)/, (_, a, b) => `M${a} ${Number(b) - 110}`)} fill="none" stroke="#a0522d" strokeWidth="2" strokeLinecap="round" />
    <circle cx="-12" cy="-122" r="3.5" fill="#f08080" opacity={mood === "hot" ? 0.9 : 0.45} /><circle cx="12" cy="-122" r="3.5" fill="#f08080" opacity={mood === "hot" ? 0.9 : 0.45} />
    {mood === "hot" && <path d="M16 -142 q3 6 0 9 q-3 -3 0 -9z" fill="#7fd3ff" />}
  </g>);
}

/** A side-view car facing right (dir -1 faces left); `roll` is the distance travelled, which turns the wheels. */
export function Car({ x, y, s = 1, c = "#d94b3d", dir = 1, roll = 0, id = "car" }: { x: number; y: number; s?: number; c?: string; dir?: 1 | -1; roll?: number; id?: string }) {
  const rot = (roll / 13) * (180 / Math.PI);
  const wheel = (wx: number) => (<g transform={`translate(${wx} -13)`}>
    <circle r="13" fill="#1f2328" /><circle r="7.5" fill="#c9d1da" /><circle r="7.5" fill={`url(#${id}-hub)`} />
    <g transform={`rotate(${rot})`} stroke="#6b7480" strokeWidth="1.6">{[0, 72, 144, 216, 288].map((a) => <line key={a} x1="0" y1="0" x2="0" y2="-7" transform={`rotate(${a})`} />)}</g></g>);
  return (<g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".25" stopColor={c} stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
      <radialGradient id={`${id}-hub`}><stop offset="0" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#8a96a3" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="0" cy="0" rx="58" ry="5" fill="#000" opacity=".25" />
    <path d="M-60 -14 q0 -18 14 -22 l18 -4 l16 -18 q6 -5 16 -5 h26 q10 0 16 7 l12 16 q16 2 20 10 q2 6 2 16 z" fill={c} />
    <path d="M-60 -14 q0 -18 14 -22 l18 -4 l16 -18 q6 -5 16 -5 h26 q10 0 16 7 l12 16 q16 2 20 10 q2 6 2 16 z" fill={`url(#${id}-b)`} />
    <path d="M-24 -42 l13 -15 q4 -3 10 -3 h8 v18z" fill="#bfe1f5" /><path d="M11 -60 h14 q8 0 12 6 l9 12 h-35z" fill="#bfe1f5" />
    <path d="M-20 -44 l6 -8 h6 l-8 8z" fill="#fff" opacity=".6" />
    <line x1="7" y1="-42" x2="7" y2="-16" stroke="#000" strokeOpacity=".25" /><rect x="-4" y="-34" width="8" height="2.5" rx="1" fill="#000" opacity=".35" />
    <rect x="52" y="-30" width="8" height="6" rx="2" fill="#ffe9a6" /><rect x="-61" y="-30" width="5" height="6" rx="2" fill="#e23d3d" />
    {wheel(-34)}{wheel(36)}
  </g>);
}

/** A child's bicycle facing right, with or without a rider's helmet drawn on a rider (the rider is drawn by Child). */
export function Bike({ x, y, s = 1, c = "#2b7bd6" }: { x: number; y: number; s?: number; c?: string }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="0" cy="0" rx="48" ry="4" fill="#000" opacity=".2" />
    {[-28, 28].map((wx) => <g key={wx}><circle cx={wx} cy="-20" r="19" stroke="#1f2328" strokeWidth="4" /><circle cx={wx} cy="-20" r="3" fill="#9aa3ad" /></g>)}
    <path d="M-28 -20 L-6 -20 L14 -46 L-14 -46 Z M-6 -20 L-16 -52 M14 -46 L28 -20 M12 -52 l4 6" stroke={c} strokeWidth="4" />
    <path d="M-22 -54 h12" stroke="#1f2328" strokeWidth="5" /><path d="M8 -54 q6 -4 12 0" stroke="#1f2328" strokeWidth="3" />
  </g>);
}

export function Apple({ x, y, r = 26, id = "apl" }: { x: number; y: number; r?: number; id?: string }) {
  return (<g transform={`translate(${x} ${y})`}>
    <defs><radialGradient id={id} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ff8a80" /><stop offset=".45" stopColor="#d7261e" /><stop offset="1" stopColor="#6e0b0b" /></radialGradient></defs>
    <path d={`M0 ${-r * 0.78} C${r * 0.5} ${-r * 1.15} ${r * 1.1} ${-r * 0.7} ${r} ${-r * 0.05} C${r * 0.95} ${r * 0.7} ${r * 0.4} ${r} 0 ${r * 0.86} C${-r * 0.4} ${r} ${-r * 0.95} ${r * 0.7} ${-r} ${-r * 0.05} C${-r * 1.1} ${-r * 0.7} ${-r * 0.5} ${-r * 1.15} 0 ${-r * 0.78}Z`} fill={`url(#${id})`} />
    <path d={`M0 ${-r * 0.75} q2 ${-r * 0.3} ${r * 0.12} ${-r * 0.45}`} stroke="#5a3a1a" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
    <path d={`M${r * 0.08} ${-r * 0.95} q${r * 0.45} ${-r * 0.35} ${r * 0.7} ${-r * 0.1} q${-r * 0.35} ${r * 0.3} ${-r * 0.7} ${r * 0.1}z`} fill="#4caf50" />
    <ellipse cx={-r * 0.42} cy={-r * 0.3} rx={r * 0.16} ry={r * 0.28} fill="#fff" opacity=".35" transform={`rotate(20 ${-r * 0.42} ${-r * 0.3})`} />
  </g>);
}
export function TennisBall({ x, y, r = 20, id = "tnb" }: { x: number; y: number; r?: number; id?: string }) {
  return (<g transform={`translate(${x} ${y})`}>
    <defs><radialGradient id={id} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#f6ff9a" /><stop offset=".5" stopColor="#c8e02a" /><stop offset="1" stopColor="#6f7d0c" /></radialGradient></defs>
    <circle r={r} fill={`url(#${id})`} />
    <path d={`M${-r * 0.95} ${-r * 0.3} q${r * 0.9} ${r * 0.5} ${r * 0.4} ${r * 1.2} M${r * 0.95} ${r * 0.3} q${-r * 0.9} ${-r * 0.5} ${-r * 0.4} ${-r * 1.2}`} stroke="#fff" strokeWidth={r * 0.12} fill="none" />
  </g>);
}
/** A closed book lying flat, seen from the front edge. */
export function Book({ x, y, w = 70, h = 18, c = "#c0392b" }: { x: number; y: number; w?: number; h?: number; c?: string }) {
  return (<g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2} 0 h${w} v${-h} h${-w}z`} fill={c} /><path d={`M${-w / 2 + 4} -3 h${w - 8} v${-h + 6} h${-w + 8}z`} fill="#f7f1e3" />
    {[0.3, 0.55, 0.8].map((f) => <line key={f} x1={-w / 2 + 4} x2={w / 2 - 4} y1={-3 - (h - 6) * f} y2={-3 - (h - 6) * f} stroke="#d8cfb8" />)}
    <path d={`M${-w / 2} 0 h${w} v-3 h${-w}z M${-w / 2} ${-h} h${w} v3 h${-w}z`} fill={c} /><rect x={-w / 2} y={-h} width={w} height={h} fill="none" stroke="#000" strokeOpacity=".25" />
  </g>);
}
export function Stone({ x, y, s = 1, id = "stn" }: { x: number; y: number; s?: number; id?: string }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><radialGradient id={id} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#c9c3ba" /><stop offset=".6" stopColor="#857d72" /><stop offset="1" stopColor="#4a443d" /></radialGradient></defs>
    <path d="M-30 0 q-6 -18 8 -28 q14 -10 30 -6 q18 2 22 18 q4 12 -4 16z" fill={`url(#${id})`} />
    <path d="M-12 -24 q8 -4 16 -2" stroke="#fff" strokeOpacity=".35" strokeWidth="3" fill="none" strokeLinecap="round" />
  </g>);
}
export function Eraser({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 0 h44 l6 -8 h-44z" fill="#d9d4cc" /><rect x="-22" y="-14" width="22" height="14" fill="#f3a6b4" /><rect x="0" y="-14" width="22" height="14" fill="#5b8bd6" />
    <path d="M22 0 l6 -8 v-14 l-6 8z" fill="#3e6cb3" /><path d="M-22 -14 l6 -8 h44 l-6 8z" fill="#f9c8d1" />
  </g>);
}
/** A brass gram mass (cylinder with a knob) standing at (x, y), labelled with its grams. */
export function Brass({ x, y, g, id = "brs" }: { x: number; y: number; g: number; id?: string }) {
  const w = g >= 100 ? 26 : g >= 50 ? 22 : g >= 20 ? 17 : 14, h = g >= 100 ? 26 : g >= 50 ? 21 : g >= 20 ? 16 : 13;
  return (<g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#7a5a12" /><stop offset=".35" stopColor="#f6d77a" /><stop offset=".6" stopColor="#c99a2e" /><stop offset="1" stopColor="#6b4c0d" /></linearGradient></defs>
    <rect x={-w / 2} y={-h} width={w} height={h} rx="2" fill={`url(#${id})`} /><ellipse cx="0" cy={-h} rx={w / 2} ry="2.5" fill="#f3d98c" />
    <rect x={-w * 0.18} y={-h - w * 0.35} width={w * 0.36} height={w * 0.35} fill={`url(#${id})`} /><circle cx="0" cy={-h - w * 0.4} r={w * 0.26} fill={`url(#${id})`} />
    <text x="0" y={-h / 2 + 1} fontSize={Math.max(7, w * 0.36)} fontWeight="800" textAnchor="middle" dominantBaseline="central" fill="#4a3305">{g}g</text>
  </g>);
}

/** A two-pan balance on a bench. `ang` tilts the beam (degrees, + = right pan down). left/right draw the pan contents
 *  around the given pan floor point. */
export function Balance({ x = 300, y = 300, ang, left, right, id = "bal" }: { x?: number; y?: number; ang: number; left?: (px: number, py: number) => ReactNode; right?: (px: number, py: number) => ReactNode; id?: string }) {
  const L = 160, top = y - 200, rad = (ang * Math.PI) / 180;
  const lx = x - L * Math.cos(rad), ly = top - L * Math.sin(rad), rx = x + L * Math.cos(rad), ry = top + L * Math.sin(rad);
  const pan = (px: number, py: number, kids?: ReactNode) => (<g>
    <path d={`M${px} ${py} L${px - 52} ${py + 80} M${px} ${py} L${px + 52} ${py + 80} M${px} ${py} L${px} ${py + 80}`} stroke="#8a929c" strokeWidth="1.6" strokeDasharray="3 2" />
    <circle cx={px} cy={py} r="4" fill="#b8c0c9" stroke="#59616b" />
    <ellipse cx={px} cy={py + 80} rx="62" ry="10" fill="#7d8691" />{kids}
    <path d={`M${px - 62} ${py + 80} q62 30 124 0 q-62 14 -124 0z`} fill={`url(#${id}-pan)`} />
  </g>);
  return (<g>
    <defs>
      <linearGradient id={`${id}-pan`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2f6" /><stop offset="1" stopColor="#7b8591" /></linearGradient>
      <linearGradient id={`${id}-post`} x1="0" x2="1"><stop offset="0" stopColor="#59616b" /><stop offset=".4" stopColor="#e9edf1" /><stop offset="1" stopColor="#4a525c" /></linearGradient>
      <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3d4650" /><stop offset="1" stopColor="#1c2228" /></linearGradient>
    </defs>
    <Floor x={x} y={y} rx={110} />
    <path d={`M${x - 90} ${y} q0 -16 16 -18 h148 q16 2 16 18z`} fill={`url(#${id}-base)`} />
    <rect x={x - 9} y={top} width="18" height={y - top - 16} fill={`url(#${id}-post)`} />
    <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#3d4650" strokeWidth="9" strokeLinecap="round" />
    <line x1={lx} y1={ly - 2} x2={rx} y2={ry - 2} stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
    <path d={`M${x} ${top - 34} L${x - 6} ${top} h12z`} fill="#d33a2c" transform={`rotate(${ang} ${x} ${top})`} />
    <circle cx={x} cy={top} r="10" fill="#f2c230" stroke="#8a6a10" strokeWidth="2" />
    {pan(lx, ly, left?.(lx, ly + 82))}{pan(rx, ry, right?.(rx, ry + 82))}
  </g>);
}

/** A glass beaker or jar. Its contents go in `children`, clipped to the inside. */
export function Glass({ x, y, w, h, id, children, round = false, lip = true }: { x: number; y: number; w: number; h: number; id: string; children?: ReactNode; round?: boolean; lip?: boolean }) {
  const d = round ? `M${x - w / 2} ${y - h} V${y - h * 0.35} Q${x - w / 2} ${y} ${x} ${y} Q${x + w / 2} ${y} ${x + w / 2} ${y - h * 0.35} V${y - h}`
    : `M${x - w / 2} ${y - h} V${y - 8} Q${x - w / 2} ${y} ${x - w / 2 + 8} ${y} H${x + w / 2 - 8} Q${x + w / 2} ${y} ${x + w / 2} ${y - 8} V${y - h}`;
  return (<g>
    <defs>
      <clipPath id={`${id}-in`}><path d={d + "Z"} /></clipPath>
      <linearGradient id={`${id}-gl`} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".15" stopColor="#dff1fb" stopOpacity=".12" /><stop offset=".8" stopColor="#dff1fb" stopOpacity=".08" /><stop offset="1" stopColor="#9cc6dc" stopOpacity=".5" /></linearGradient>
    </defs>
    <Floor x={x} y={y} rx={w * 0.6} o={0.18} />
    <path d={d + "Z"} fill="#e8f5fc" opacity=".35" />
    <g clipPath={`url(#${id}-in)`}>{children}</g>
    <path d={d + "Z"} fill={`url(#${id}-gl)`} />
    <path d={d} fill="none" stroke="#8fb3c7" strokeWidth="3" strokeLinejoin="round" />
    {lip && <ellipse cx={x} cy={y - h} rx={w / 2} ry="5" fill="none" stroke="#a9c7d8" strokeWidth="2.5" />}
    <rect x={x - w / 2 + 6} y={y - h + 10} width="5" height={h * 0.6} rx="2.5" fill="#fff" opacity=".7" />
  </g>);
}

/** A ceramic bowl standing on (x, y). Contents (children) are drawn between its back and front rims. */
export function Bowl({ x, y, w = 160, c = "#e9e1d4", id = "bwl", children }: { x: number; y: number; w?: number; c?: string; id?: string; children?: ReactNode }) {
  const h = w * 0.38;
  return (<g>
    <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#9a8f80" /><stop offset=".35" stopColor={c} /><stop offset=".7" stopColor={c} /><stop offset="1" stopColor="#8a7f70" /></linearGradient></defs>
    <Floor x={x} y={y} rx={w * 0.4} />
    <ellipse cx={x} cy={y - h} rx={w / 2} ry={w * 0.1} fill="#b9ae9e" />
    {children}
    <path d={`M${x - w / 2} ${y - h} Q${x - w / 2} ${y} ${x - w * 0.18} ${y} H${x + w * 0.18} Q${x + w / 2} ${y} ${x + w / 2} ${y - h} Q${x} ${y - h + w * 0.2} ${x - w / 2} ${y - h}Z`} fill={`url(#${id})`} />
    <path d={`M${x - w / 2} ${y - h} Q${x} ${y - h + w * 0.2} ${x + w / 2} ${y - h}`} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
  </g>);
}

/** A steel cooking pot standing on (x, y), with water inside. */
export function Pot({ x, y, w = 200, h = 90, id = "pot", water = true }: { x: number; y: number; w?: number; h?: number; id?: string; water?: boolean }) {
  return (<g>
    <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#4a525c" /><stop offset=".3" stopColor="#dfe5eb" /><stop offset=".55" stopColor="#9aa4af" /><stop offset="1" stopColor="#3d454e" /></linearGradient></defs>
    <rect x={x - w / 2} y={y - h} width={w} height={h} rx="8" fill={`url(#${id})`} />
    <ellipse cx={x} cy={y - h} rx={w / 2} ry="10" fill="#2f363e" />{water && <ellipse cx={x} cy={y - h + 3} rx={w / 2 - 6} ry="7" fill="#5fb6e3" />}
    <ellipse cx={x} cy={y - h} rx={w / 2} ry="10" fill="none" stroke="#e9eef3" strokeWidth="3" />
    <path d={`M${x - w / 2} ${y - h + 20} h-22 q-6 0 -6 6 v4 q0 6 6 6 h22`} fill="none" stroke="#2f363e" strokeWidth="6" />
    <path d={`M${x + w / 2} ${y - h + 20} h22 q6 0 6 6 v4 q0 6 -6 6 h-22`} fill="none" stroke="#2f363e" strokeWidth="6" />
  </g>);
}
/** A gas ring with blue flames; the pot or plate stands at y. */
export function Burner({ x, y, t, on = true, w = 160 }: { x: number; y: number; t: number; on?: boolean; w?: number }) {
  return (<g>
    <rect x={x - w / 2 - 30} y={y + 10} width={w + 60} height="40" rx="6" fill="#2b3036" /><rect x={x - w / 2 - 30} y={y + 10} width={w + 60} height="5" fill="#565e67" />
    <path d={`M${x - w / 2} ${y + 10} l10 -10 M${x + w / 2} ${y + 10} l-10 -10 M${x - 20} ${y + 10} v-10 M${x + 20} ${y + 10} v-10`} stroke="#15181b" strokeWidth="5" />
    <ellipse cx={x} cy={y + 8} rx={w * 0.3} ry="5" fill="#40464d" />
    {on && Array.from({ length: 9 }, (_, i) => { const fx = x - w * 0.28 + (i * w * 0.56) / 8, f = 1 + 0.25 * Math.sin(t * 19 + i * 2.1);
      return <path key={i} d={`M${fx - 4} ${y + 6} q4 ${-14 * f} 8 0z`} fill="#3b82f6" opacity=".85" />; })}
    {on && Array.from({ length: 9 }, (_, i) => { const fx = x - w * 0.28 + (i * w * 0.56) / 8; return <path key={i} d={`M${fx - 2} ${y + 6} q2 -6 4 0z`} fill="#bfe1ff" />; })}
    <circle cx={x + w / 2 + 12} cy={y + 32} r="7" fill="#9aa3ad" stroke="#15181b" strokeWidth="2" />
  </g>);
}
/** A thermometer; v from 0 to 1. */
export function Thermo({ x, y, h = 160, v, c = "#e23d3d" }: { x: number; y: number; h?: number; v: number; c?: string }) {
  const tube = h - 30;
  return (<g transform={`translate(${x} ${y})`}>
    <rect x="-12" y={-h} width="24" height={h - 6} rx="12" fill="#fff" stroke="#9aa7b4" strokeWidth="2" />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1="5" x2={i % 2 ? 9 : 11} y1={-26 - (tube * i) / 8} y2={-26 - (tube * i) / 8} stroke="#64748b" strokeWidth="1.4" />)}
    <rect x="-4" y={-22 - tube * v} width="8" height={tube * v + 12} rx="4" fill={c} />
    <circle cx="0" cy="-6" r="14" fill={c} /><circle cx="-4" cy="-10" r="4" fill="#fff" opacity=".45" />
    <rect x="-9" y={-h + 6} width="4" height={h - 30} rx="2" fill="#fff" opacity=".6" />
  </g>);
}
export function Spoon({ x, y, len = 200, rot = 0, mat = "metal", heat = 0 }: { x: number; y: number; len?: number; rot?: number; mat?: "metal" | "wood" | "plastic"; heat?: number }) {
  const base = mat === "metal" ? "#c4ccd5" : mat === "wood" ? "#b37a3e" : "#2fb67c", dk = mat === "metal" ? "#6b7480" : mat === "wood" ? "#7a4d20" : "#1c7a52";
  const hot = mat === "metal" && heat > 0 ? `rgba(230,60,30,${0.75 * heat})` : null;
  return (<g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx="0" cy="0" rx="26" ry="15" fill={base} stroke={dk} strokeWidth="2" /><ellipse cx="-4" cy="-4" rx="10" ry="5" fill="#fff" opacity=".45" />
    <path d={`M24 -3 L${len} -6 q8 0 8 6 q0 6 -8 6 L24 3z`} fill={base} stroke={dk} strokeWidth="2" />
    {hot && <path d={`M24 -3 L${len} -6 q8 0 8 6 q0 6 -8 6 L24 3z`} fill={hot} />}
    <path d={`M30 -2 L${len - 4} -4`} stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
  </g>);
}

/** A side-view drum; `shake` 0..1 vibrates its skin. */
export function Drum({ x, y, w = 180, h = 80, t = 0, shake = 0 }: { x: number; y: number; w?: number; h?: number; t?: number; shake?: number }) {
  const dy = shake * 5 * Math.sin(t * 70);
  return (<g>
    <defs><linearGradient id="drm" x1="0" x2="1"><stop offset="0" stopColor="#7a1d12" /><stop offset=".35" stopColor="#d9442c" /><stop offset=".65" stopColor="#c23a24" /><stop offset="1" stopColor="#5a140c" /></linearGradient></defs>
    <Floor x={x} y={y} rx={w * 0.55} />
    <path d={`M${x - w / 2} ${y - h} V${y - 8} Q${x} ${y + 12} ${x + w / 2} ${y - 8} V${y - h}`} fill="url(#drm)" />
    {Array.from({ length: 7 }, (_, i) => { const a = x - w / 2 + (i * w) / 6; return <path key={i} d={`M${a} ${y - h + 6} L${a + w / 12} ${y - 10} L${a + w / 6} ${y - h + 6}`} stroke="#f3e2b3" strokeWidth="2" fill="none" />; })}
    <path d={`M${x - w / 2} ${y - 8} Q${x} ${y + 12} ${x + w / 2} ${y - 8}`} stroke="#e8c35a" strokeWidth="5" fill="none" />
    <ellipse cx={x} cy={y - h + dy} rx={w / 2} ry={h * 0.22} fill="#f6ecd6" stroke="#e8c35a" strokeWidth="5" />
    <ellipse cx={x - w * 0.12} cy={y - h - 3 + dy} rx={w * 0.2} ry={h * 0.06} fill="#fff" opacity=".6" />
  </g>);
}

/** Two bar magnets facing each other; `flip` swaps the poles. */
export function BarMagnet({ x, y, flip, w = 160, onClick }: { x: number; y: number; flip: boolean; w?: number; onClick?: () => void }) {
  const [a, b] = flip ? ["S", "N"] : ["N", "S"];
  const g = (p: string) => (p === "N" ? "url(#bmN)" : "url(#bmS)");
  return (<g onClick={onClick} style={{ cursor: onClick ? "pointer" : undefined }}>
    <defs>
      <linearGradient id="bmN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8a8a" /><stop offset=".35" stopColor="#d62828" /><stop offset="1" stopColor="#6e0f0f" /></linearGradient>
      <linearGradient id="bmS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb8ff" /><stop offset=".35" stopColor="#2b63c9" /><stop offset="1" stopColor="#0f2a66" /></linearGradient>
    </defs>
    <Floor x={x + w / 2} y={y + 60} rx={w * 0.55} o={0.2} />
    <path d={`M${x} ${y + 6} q0 -6 6 -6 h${w / 2 - 6} v52 h${-w / 2 + 6} q-6 0 -6 -6z`} fill={g(a)} />
    <path d={`M${x + w / 2} ${y} h${w / 2 - 6} q6 0 6 6 v40 q0 6 -6 6 h${-w / 2 + 6}z`} fill={g(b)} />
    <rect x={x + 4} y={y + 4} width={w - 8} height="6" rx="3" fill="#fff" opacity=".3" />
    <text x={x + w / 4} y={y + 28} fill="#fff" fontSize="24" fontWeight="800" textAnchor="middle" dominantBaseline="central">{a}</text>
    <text x={x + (3 * w) / 4} y={y + 28} fill="#fff" fontSize="24" fontWeight="800" textAnchor="middle" dominantBaseline="central">{b}</text>
  </g>);
}

/** A long-necked dinosaur facing right standing at (x, y); `bones` draws only its skeleton, `lying` lays it on its side. */
export function Dino({ x, y, s = 1, bones = false, lying = false, c = "#5f9e57", o = 1 }: { x: number; y: number; s?: number; bones?: boolean; lying?: boolean; c?: string; o?: number }) {
  const body = "M-70 -40 q-30 4 -64 -6 q36 22 66 26 q4 20 0 20 h12 l4 -16 h40 l4 16 h12 q-2 -16 0 -30 q24 -16 40 -56 q4 -12 16 -12 q14 0 12 8 q-4 6 -14 4 q-14 34 -30 58 q-6 -26 -40 -30 q-24 -2 -58 18z";
  return (<g transform={`translate(${x} ${y}) scale(${s}) ${lying ? "rotate(8)" : ""}`} opacity={o}>
    {!bones && <><path d={body} fill={c} /><path d={body} fill="url(#dnsh)" /><circle cx="46" cy="-114" r="2.2" fill="#111" />
      <defs><linearGradient id="dnsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#000" stopOpacity=".3" /></linearGradient></defs></>}
    {bones && <g stroke="#efe3c8" strokeLinecap="round" fill="none">
      <path d="M-130 -42 q40 10 70 -4 q40 -14 66 -2 q20 -20 30 -54 q6 -14 18 -12" strokeWidth="5" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-50 + i * 7} ${-48 - Math.sin(i / 2.5) * 6} q4 16 0 28`} strokeWidth="3" />)}
      <path d="M-52 -26 v34 M-38 -26 v34 M2 -30 v38 M14 -30 v38" strokeWidth="5" />
      <path d="M40 -114 q8 -6 16 0 q-2 8 -14 6z" fill="#efe3c8" strokeWidth="2" />
    </g>}
  </g>);
}
export function Sheep({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="0" cy="0" rx="30" ry="4" fill="#000" opacity=".15" />
    {[-16, -6, 8, 18].map((lx) => <rect key={lx} x={lx - 2} y="-18" width="4" height="18" fill="#3a3a3a" />)}
    {[[-14, -30], [0, -34], [14, -30], [-6, -24], [8, -24], [-20, -24], [20, -24]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="11" fill="#f5f2ea" stroke="#d9d3c4" />)}
    <ellipse cx="30" cy="-32" rx="8" ry="10" fill="#3a3a3a" /><circle cx="33" cy="-34" r="1.5" fill="#fff" />
  </g>);
}
export const Bird = ({ x, y, s = 1, t = 0 }: { x: number; y: number; s?: number; t?: number }) => {
  const f = Math.sin(t * 8) * 6;
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-14 ${-f} q7 -4 14 4 q7 -8 14 -4`} fill="none" stroke="#2b2f36" strokeWidth="2.6" strokeLinecap="round" />;
};

export function TrafficLight({ x, y, green }: { x: number; y: number; green: boolean }) {
  return (<g transform={`translate(${x} ${y})`}>
    <rect x="-4" y="0" width="8" height="120" fill="#3d454e" /><rect x="-22" y="-92" width="44" height="96" rx="9" fill="#1f2328" />
    <defs><radialGradient id="tlr"><stop offset="0" stopColor="#ffb3a8" /><stop offset="1" stopColor="#e23d2d" /></radialGradient>
      <radialGradient id="tlg"><stop offset="0" stopColor="#b8ffc8" /><stop offset="1" stopColor="#1db954" /></radialGradient></defs>
    <circle cx="0" cy="-66" r="15" fill={green ? "#4a2420" : "url(#tlr)"} /><circle cx="0" cy="-26" r="15" fill={green ? "url(#tlg)" : "#1f3a28"} />
    {!green && <circle cx="0" cy="-66" r="26" fill="#ff5a44" opacity=".25" />}{green && <circle cx="0" cy="-26" r="26" fill="#2bd96a" opacity=".25" />}
  </g>);
}

/** A tap over a washbasin, seen from the front; `flow` 0..1. */
export function Basin({ x, y, flow, t }: { x: number; y: number; flow: number; t: number }) {
  return (<g>
    <defs>
      <linearGradient id="bsn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#c9d3dc" /></linearGradient>
      <linearGradient id="chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f7fa" /><stop offset=".5" stopColor="#8e99a5" /><stop offset="1" stopColor="#e3e8ed" /></linearGradient>
    </defs>
    <path d={`M${x - 120} ${y} h240 q-8 60 -70 66 h-100 q-62 -6 -70 -66z`} fill="url(#bsn)" stroke="#aab6c2" strokeWidth="2" />
    <ellipse cx={x} cy={y + 2} rx="112" ry="10" fill="#dfe7ee" /><ellipse cx={x} cy={y + 18} rx="10" ry="3" fill="#5b6672" />
    <rect x={x - 6} y={y - 70} width="12" height="64" fill="url(#chr)" /><path d={`M${x - 6} ${y - 70} q0 -16 20 -16 h30 v14 h-26 q-10 0 -10 8z`} fill="url(#chr)" />
    <rect x={x - 18} y={y - 96} width="36" height="10" rx="4" fill="url(#chr)" />
    {flow > 0 && <g><rect x={x + 30} y={y - 58} width={6 * flow + 1} height="72" fill="#7fd0f5" opacity=".85" />
      {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={x + 33} cy={y - 50 + ((t * 160 + i * 18) % 64)} rx="2.5" ry="5" fill="#fff" opacity=".7" />)}</g>}
  </g>);
}
