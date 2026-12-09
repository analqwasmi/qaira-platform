"use client";
/* Cinematic shots for the lesson videos ("cine" scenes). A shot is filmed on a big drawn set: the camera moves through
 * keyframes (centre x, y and the width it sees) so a shot can open wide and push in, pan along, or pull back to reveal;
 * the far background moves slower (parallax); actors (the spaceship with the child and the owl) travel their own path;
 * and short labels pop in next to things as the narrator names them. Only the subtitle carries the narration. */
import { useMemo, type ReactNode } from "react";
import { useClock } from "../social/space";
import { SETS, Ship } from "./sets";
import { SETS2 } from "./sets2";

export type CineCam = [number, number, number];               // centre x, centre y, visible width (the set's units)
export type CineTag = { at: number; x: number; y: number; t: string; to?: "up" | "down" };
export type Cine = { set: string; cam: CineCam[]; ship?: [number, number, number][]; tags?: CineTag[]; ease?: "io" | "out" };

const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
/** position along keyframes (u in 0..1), each segment eased, so the camera glides and settles at each stop */
function along<T extends number[]>(keys: T[], u: number): T {
  if (keys.length === 1) return keys[0];
  const f = Math.min(0.9999, Math.max(0, u)) * (keys.length - 1), i = Math.floor(f), e = ease(f - i);
  return keys[i].map((v, j) => v + (keys[i + 1][j] - v) * e) as T;
}

export function CineShot({ c, dur }: { c: Cine; dur: number }) {
  const t = useClock(true);
  const set = SETS[c.set] ?? SETS2[c.set];
  const u = Math.min(1, t / Math.max(1, dur - 0.6));
  const [x, y, w] = along(c.cam, u);
  const h = (w * 9) / 16;
  const vb = `${x - w / 2} ${y - h / 2} ${w} ${h}`;
  /* parallax: the far layer sees a wider, slower-moving view */
  const W = set.size[0], H = set.size[1];
  const fw = Math.min(W, (H * 16) / 9, w * 1.6 + W * 0.25), fh = (fw * 9) / 16;
  const fx = Math.min(W - fw / 2, Math.max(fw / 2, W / 2 + (x - W / 2) * 0.25)), fy = Math.min(H - fh / 2, Math.max(fh / 2, H / 2 + (y - H / 2) * 0.25));
  const fvb = `${fx - fw / 2} ${fy - fh / 2} ${fw} ${fh}`;
  const ship = c.ship ? along(c.ship, u) : null;
  const prev = c.ship ? along(c.ship, Math.max(0, u - 0.02)) : null;
  const k = w / 1100; // keeps labels the same size on screen whatever the zoom
  const tags = useMemo(() => c.tags ?? [], [c.tags]);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox={fvb} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">{set.far(t)}</svg>
      <svg viewBox={vb} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {set.near(t)}
        {ship && prev && <Ship x={ship[0]} y={ship[1]} s={ship[2]} t={t} flip={ship[0] < prev[0] - 0.5} />}
        {tags.map((g, i) => { const on = u >= g.at; if (!on) return null; const age = Math.min(1, (t - g.at * Math.max(1, dur - 0.6)) / 0.45);
          const dy = (g.to === "down" ? 1 : -1) * 70 * k; return (
          <g key={i} transform={`translate(${g.x} ${g.y + dy}) scale(${k * (0.6 + 0.4 * Math.min(1, age * 1.4))})`} opacity={Math.min(1, age * 2)}>
            <line x1="0" y1={g.to === "down" ? -40 : 40} x2="0" y2={g.to === "down" ? -14 : 14} stroke="#fde68a" strokeWidth="3" />
            <rect x={-(g.t.length * 15 + 40) / 2} y="-30" width={g.t.length * 15 + 40} height="60" rx="30" fill="#0b1226" fillOpacity=".82" stroke="#fde68a" strokeOpacity=".7" strokeWidth="2.5" />
            <text x="0" y="2" fill="#fff" fontSize="30" fontWeight="800" textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{g.t}</text>
          </g>); })}
      </svg>
      {/* lens: a soft vignette and a little film grain of light */}
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.35))" }} />
    </div>
  );
}
export type { ReactNode };
