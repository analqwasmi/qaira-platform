"use client";
/* The drawn sets the cinematic shots are filmed on, and the actors that travel through them. */
import type { ReactNode } from "react";
import { Planet, Starfield, Sun } from "../social/space";

type Set = { size: [number, number]; far: (t: number) => ReactNode; near: (t: number) => ReactNode };

/* ---------- the solar system: the Sun on the left and the planets in their order, far enough apart to fly between */
export const SOLAR: Record<string, [number, number, number]> = {
  mercury: [640, 520, 10], venus: [800, 480, 18], earth: [980, 530, 20], mars: [1150, 490, 14],
  jupiter: [1440, 520, 62], saturn: [1790, 480, 48], uranus: [2070, 520, 30], neptune: [2300, 490, 29],
};
const SUN: [number, number, number] = [250, 500, 210];
const solar: Set = {
  size: [2500, 1000],
  far: (t) => <Starfield w={2500} h={1000} id="cfar" t={t} n={420} />,
  near: (t) => (<>
    {Object.entries(SOLAR).map(([k, [x, y]]) => <circle key={`o${k}`} cx={SUN[0]} cy={SUN[1]} r={Math.hypot(x - SUN[0], y - SUN[1])} fill="none" stroke="#7c8db5" strokeOpacity=".22" strokeWidth="1.5" />)}
    <Sun x={SUN[0]} y={SUN[1]} r={SUN[2]} t={t} id="csun" />
    {/* flares licking off the Sun's edge */}
    {[0, 1, 2, 3, 4].map((i) => { const a = i * 1.3 + Math.sin(t * 0.7 + i) * 0.2, rr = SUN[2] * (1.02 + 0.06 * Math.sin(t * 2 + i));
      return <path key={i} d={`M${SUN[0] + Math.cos(a - 0.08) * SUN[2]} ${SUN[1] + Math.sin(a - 0.08) * SUN[2]} Q${SUN[0] + Math.cos(a) * rr * 1.18} ${SUN[1] + Math.sin(a) * rr * 1.18} ${SUN[0] + Math.cos(a + 0.08) * SUN[2]} ${SUN[1] + Math.sin(a + 0.08) * SUN[2]}`} fill="none" stroke="#ffb02e" strokeWidth="6" strokeOpacity=".55" strokeLinecap="round" />; })}
    {Object.entries(SOLAR).map(([k, [x, y, r]]) => { const d = Math.hypot(SUN[0] - x, SUN[1] - y); return (
      <g key={k}><Planet kind={k} x={x} y={y} r={r} lx={(SUN[0] - x) / d} ly={(SUN[1] - y) / d} t={t} id={`c${k}`} />
        {k === "earth" && (() => { const a = t * 0.5, mx = x + Math.cos(a) * 46, my = y + Math.sin(a) * 16; return <Planet kind="moon" x={mx} y={my} r={5.5} lx={-1} ly={0} t={t} id="cmoon" />; })()}
      </g>); })}
  </>),
};
export const SETS: Record<string, Set> = { solar };

/* ---------- actors */
/** The QAIRA spaceship: a silver saucer with a glass dome, the child and the owl inside, and a flickering engine. */
export function Ship({ x, y, s, t, flip }: { x: number; y: number; s: number; t: number; flip?: boolean }) {
  const bob = Math.sin(t * 2.2) * 3, fl = 0.75 + 0.25 * Math.sin(t * 30);
  return (<g transform={`translate(${x} ${y + bob}) scale(${(flip ? -1 : 1) * s} ${s}) rotate(${Math.sin(t * 1.4) * 3})`}>
    <defs>
      <linearGradient id="shbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f7fb" /><stop offset=".55" stopColor="#b6c2d1" /><stop offset="1" stopColor="#5f6f85" /></linearGradient>
      <radialGradient id="shglass" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#e9f7ff" stopOpacity=".9" /><stop offset=".6" stopColor="#8fd0ff" stopOpacity=".35" /><stop offset="1" stopColor="#3a7fc0" stopOpacity=".45" /></radialGradient>
      <radialGradient id="shfire"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#ffd34d" /><stop offset=".7" stopColor="#ff7a1a" /><stop offset="1" stopColor="#ff3d00" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx={-78 - 18 * fl} cy="4" rx={30 * fl} ry={9 * fl} fill="url(#shfire)" />
    {/* the child */}
    <g transform="translate(-14 -30)"><circle r="13" fill="#f1c7a3" /><path d="M-13 -2 q2 -15 15 -13 q12 2 11 13 q-6 -7 -14 -6 q-8 0 -12 6z" fill="#3b2a1a" />
      <circle cx="-4" cy="0" r="1.8" fill="#222" /><circle cx="5" cy="0" r="1.8" fill="#222" /><path d="M-4 6 q4 4 8 0" fill="none" stroke="#a0522d" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-12 12 q12 6 24 0 v10 h-24z" fill="#2f8f5b" /></g>
    {/* the owl */}
    <g transform="translate(16 -28)"><ellipse rx="12" ry="14" fill="#e8913a" /><path d="M-10 -10 l-2 -8 l7 5z M10 -10 l2 -8 l-7 5z" fill="#c46f22" />
      <circle cx="-5" cy="-3" r="5" fill="#fff" /><circle cx="5" cy="-3" r="5" fill="#fff" /><circle cx="-4" cy="-3" r="2.4" fill="#222" /><circle cx="6" cy="-3" r="2.4" fill="#222" />
      <path d="M-2 2 l2 4 l2 -4z" fill="#f2c230" /><ellipse cy="8" rx="7" ry="5" fill="#f6d7a7" /></g>
    <path d="M-44 -6 a44 40 0 0 1 88 0z" fill="url(#shglass)" stroke="#d9efff" strokeOpacity=".8" strokeWidth="2" />
    <path d="M-30 -28 q10 -12 26 -12" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="0" cy="2" rx="78" ry="17" fill="url(#shbody)" stroke="#4a5568" strokeWidth="1.5" />
    <path d="M-70 4 h140" stroke="#f08a24" strokeWidth="3" />
    {[-48, -24, 0, 24, 48].map((lx, i) => <circle key={lx} cx={lx} cy="12" r="3.2" fill={Math.floor(t * 4 + i) % 2 ? "#7CFFB2" : "#2f8f5b"} />)}
  </g>);
}
