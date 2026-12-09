"use client";
/* Realistic space pieces drawn in code for the social-studies and science activities: a starfield, a glowing Sun and lit planets
 * (each sphere is shaded from the side that faces the light, with its own surface: Jupiter's bands, Earth's land and clouds,
 * Mars' polar cap, Saturn's rings …). Shapes only, no text. */
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Calls f with the seconds since start on every frame while `on`. */
export function useClock(on = true) {
  const [t, setT] = useState(0);
  const t0 = useRef(0);
  useEffect(() => {
    if (!on) return;
    let id = 0; const start = performance.now() - t0.current * 1000;
    const tick = (now: number) => { t0.current = (now - start) / 1000; setT(t0.current); id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on]);
  return t;
}

/** Deep-space background: a faint nebula and stars that twinkle. */
export function Starfield({ w, h, id, t = 0, n = 90 }: { w: number; h: number; id: string; t?: number; n?: number }) {
  return (<>
    <defs>
      <radialGradient id={`${id}-neb`} cx=".72" cy=".25" r=".7"><stop offset="0" stopColor="#3b2a6b" stopOpacity=".55" /><stop offset=".5" stopColor="#1a1f4a" stopOpacity=".35" /><stop offset="1" stopColor="#05070f" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${id}-neb2`} cx=".2" cy=".85" r=".55"><stop offset="0" stopColor="#0e4a6b" stopOpacity=".35" /><stop offset="1" stopColor="#05070f" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={w} height={h} fill="#05070f" /><rect width={w} height={h} fill={`url(#${id}-neb)`} /><rect width={w} height={h} fill={`url(#${id}-neb2)`} />
    {Array.from({ length: n }, (_, i) => {
      const x = (i * 137.5) % w, y = (i * 71.3 + (i % 7) * 13) % h, big = i % 9 === 0;
      return <circle key={i} cx={x} cy={y} r={big ? 1.6 : i % 3 ? 0.7 : 1.1} fill={i % 11 === 0 ? "#cfe3ff" : "#fff"} opacity={0.35 + 0.45 * Math.abs(Math.sin(t * 1.3 + i))} />;
    })}
  </>);
}

/** The Sun: a hot core, a soft corona that breathes and a glow around it. */
export function Sun({ x, y, r, t = 0, id }: { x: number; y: number; r: number; t?: number; id: string }) {
  const pulse = 1 + 0.035 * Math.sin(t * 2);
  return (<g>
    <defs>
      <radialGradient id={`${id}-core`} cx=".42" cy=".4" r=".65"><stop offset="0" stopColor="#fffbe6" /><stop offset=".35" stopColor="#ffe27a" /><stop offset=".75" stopColor="#ffa41b" /><stop offset="1" stopColor="#e8590c" /></radialGradient>
      <radialGradient id={`${id}-glow`}><stop offset=".45" stopColor="#ffb02e" stopOpacity=".55" /><stop offset=".7" stopColor="#ff7a00" stopOpacity=".18" /><stop offset="1" stopColor="#ff7a00" stopOpacity="0" /></radialGradient>
      <filter id={`${id}-blur`}><feGaussianBlur stdDeviation={r * 0.04} /></filter>
      <filter id={`${id}-gran`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={Math.min(0.9, 6 / r)} numOctaves="3" seed="3" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.45  0 0 0 0 0.05  0 0 0 -1.6 1.1" /></filter>
      <radialGradient id={`${id}-limb`}><stop offset=".55" stopColor="#ff8c00" stopOpacity="0" /><stop offset=".92" stopColor="#d9480f" stopOpacity=".45" /><stop offset="1" stopColor="#9c2a00" stopOpacity=".7" /></radialGradient>
      <clipPath id={`${id}-clip`}><circle cx={x} cy={y} r={r} /></clipPath>
    </defs>
    <circle cx={x} cy={y} r={r * 2.1 * pulse} fill={`url(#${id}-glow)`} />
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-core)`} />
    {r > 40 && <g clipPath={`url(#${id}-clip)`}><rect x={x - r} y={y - r} width={r * 2} height={r * 2} filter={`url(#${id}-gran)`} opacity=".55" transform={`rotate(${t * 2} ${x} ${y})`} /></g>}
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-limb)`} />
    {Array.from({ length: 14 }, (_, i) => { const a = i * 0.9 + t * 0.15, d = r * (0.25 + (i % 5) * 0.13);
      return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={r * (0.06 + (i % 3) * 0.03)} fill="#fff3c4" opacity=".35" filter={`url(#${id}-blur)`} />; })}
  </g>);
}

type Look = { base: string; dark: string; light: string };
export const LOOKS: Record<string, Look> = {
  mercury: { base: "#9c958d", dark: "#3f3a36", light: "#d8d2ca" }, venus: { base: "#e3c27a", dark: "#7a5524", light: "#fbecc0" },
  earth: { base: "#2f6fd1", dark: "#0b2350", light: "#8cc4ff" }, mars: { base: "#c1502e", dark: "#4f1a0c", light: "#f0a07a" },
  jupiter: { base: "#d3a77a", dark: "#5e3d22", light: "#f6e0c2" }, saturn: { base: "#e2c98f", dark: "#6e5630", light: "#fbefcf" },
  uranus: { base: "#8fd8e6", dark: "#2b6c7a", light: "#d6f6fb" }, neptune: { base: "#3e64e0", dark: "#101f66", light: "#9fb6ff" },
  moon: { base: "#b9b6b0", dark: "#45423e", light: "#efede8" },
};

/** A lit planet. `lx, ly` is the direction the light comes from (unit vector). */
export function Planet({ kind, x, y, r, lx = -1, ly = 0, t = 0, id, rings = true }: { kind: string; x: number; y: number; r: number; lx?: number; ly?: number; t?: number; id: string; rings?: boolean }) {
  const L = LOOKS[kind] ?? LOOKS.moon;
  const g = `${id}-${kind}`;
  const fx = 0.5 + lx * 0.32, fy = 0.5 + ly * 0.32;
  const surface: ReactNode[] = [];
  if (kind === "jupiter") {
    const bands = [[-0.7, 0.12, "#b07a4f"], [-0.42, 0.1, "#f1d9b5"], [-0.2, 0.14, "#a86e43"], [0.08, 0.12, "#ecd2ad"], [0.3, 0.13, "#9c653d"], [0.58, 0.1, "#e7c9a1"]] as const;
    bands.forEach(([dy, hh, c], i) => surface.push(<rect key={i} x={x - r} y={y + dy * r} width={r * 2} height={hh * r} fill={c} opacity=".75" />));
    surface.push(<ellipse key="spot" cx={x + r * 0.3 - ((t * 6) % (r * 0.6))} cy={y + r * 0.36} rx={r * 0.2} ry={r * 0.11} fill="#b5482c" opacity=".85" />);
  }
  if (kind === "saturn") [[-0.4, "#d6b773"], [-0.05, "#f3e1b0"], [0.3, "#cfae6c"]].forEach(([dy, c], i) =>
    surface.push(<rect key={i} x={x - r} y={y + (dy as number) * r} width={r * 2} height={r * 0.16} fill={c as string} opacity=".6" />));
  if (kind === "earth") {
    const rot = (t * 4) % (r * 4);
    [[-0.5, -0.25, 0.42, 0.3], [0.15, 0.1, 0.3, 0.45], [0.95, -0.35, 0.5, 0.28], [1.45, 0.3, 0.35, 0.3], [-1.3, 0.2, 0.4, 0.35]].forEach(([dx, dy, rx, ry], i) => {
      const cx0 = x + dx * r - rot; const cx1 = cx0 < x - r * 1.6 ? cx0 + r * 4 : cx0;
      surface.push(<ellipse key={`l${i}`} cx={cx1} cy={y + dy * r} rx={rx * r} ry={ry * r} fill={i % 2 ? "#4f8f3a" : "#6b9a45"} />);
      surface.push(<ellipse key={`d${i}`} cx={cx1 + rx * r * 0.3} cy={y + dy * r + ry * r * 0.2} rx={rx * r * 0.45} ry={ry * r * 0.4} fill="#c2a66b" opacity=".7" />);
    });
    surface.push(<ellipse key="np" cx={x} cy={y - r * 0.93} rx={r * 0.55} ry={r * 0.14} fill="#f1f5f9" />, <ellipse key="sp" cx={x} cy={y + r * 0.95} rx={r * 0.6} ry={r * 0.12} fill="#f1f5f9" />);
    [[-0.3, -0.55, 0.5], [0.4, 0.35, 0.45], [-0.6, 0.45, 0.35]].forEach(([dx, dy, w], i) =>
      surface.push(<ellipse key={`c${i}`} cx={x + dx * r + ((t * 7) % (r * 0.4))} cy={y + dy * r} rx={w * r} ry={r * 0.08} fill="#fff" opacity=".75" />));
  }
  if (kind === "mars") surface.push(<ellipse key="cap" cx={x} cy={y - r * 0.88} rx={r * 0.42} ry={r * 0.16} fill="#fbeee6" />,
    <ellipse key="d1" cx={x - r * 0.25} cy={y + r * 0.1} rx={r * 0.35} ry={r * 0.18} fill="#8f3416" opacity=".6" />, <ellipse key="d2" cx={x + r * 0.35} cy={y - r * 0.25} rx={r * 0.2} ry={r * 0.12} fill="#8f3416" opacity=".5" />);
  if (kind === "mercury" || kind === "moon") [[-0.3, -0.2, 0.16], [0.25, 0.3, 0.12], [0.35, -0.35, 0.09], [-0.15, 0.45, 0.1], [0.05, 0.02, 0.07]].forEach(([dx, dy, rr], i) =>
    surface.push(<circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r} fill={L.dark} opacity=".35" stroke={L.light} strokeOpacity=".35" strokeWidth={r * 0.02} />));
  if (kind === "venus") surface.push(<ellipse key="v" cx={x + r * 0.1} cy={y - r * 0.2} rx={r * 0.8} ry={r * 0.22} fill="#f7dc9c" opacity=".5" />);
  if (kind === "neptune") surface.push(<ellipse key="n" cx={x - r * 0.2} cy={y + r * 0.2} rx={r * 0.22} ry={r * 0.12} fill="#0d1a55" opacity=".7" />);
  const ring = (front: boolean) => kind === "saturn" && rings ? (
    <path d={front ? `M${x - r * 2.2} ${y} A${r * 2.2} ${r * 0.62} 0 0 0 ${x + r * 2.2} ${y}` : `M${x - r * 2.2} ${y} A${r * 2.2} ${r * 0.62} 0 0 1 ${x + r * 2.2} ${y}`}
      fill="none" stroke={`url(#${g}-ring)`} strokeWidth={r * 0.42} opacity={front ? 0.95 : 0.7} transform={`rotate(-14 ${x} ${y})`} />) : kind === "uranus" && rings ? (
    <ellipse cx={x} cy={y} rx={r * 0.35} ry={r * 1.6} fill="none" stroke="#cdeff5" strokeOpacity={front ? 0.5 : 0.25} strokeWidth={r * 0.06} transform={`rotate(-8 ${x} ${y})`} />) : null;
  return (<g>
    <defs>
      <radialGradient id={`${g}-lit`} cx={fx} cy={fy} r=".85" fx={fx} fy={fy}><stop offset="0" stopColor={L.light} /><stop offset=".45" stopColor={L.base} /><stop offset="1" stopColor={L.dark} /></radialGradient>
      <radialGradient id={`${g}-sh`} cx={0.5 - lx * 0.55} cy={0.5 - ly * 0.55} r=".75"><stop offset=".35" stopColor="#000" stopOpacity=".72" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${g}-atm`}><stop offset=".86" stopColor={L.light} stopOpacity="0" /><stop offset="1" stopColor={L.light} stopOpacity=".55" /></radialGradient>
      <clipPath id={`${g}-clip`}><circle cx={x} cy={y} r={r} /></clipPath>
      <linearGradient id={`${g}-ring`} x1="0" x2="1"><stop offset="0" stopColor="#8a7450" /><stop offset=".3" stopColor="#efdcaa" /><stop offset=".5" stopColor="#bfa46c" /><stop offset=".7" stopColor="#f3e3b8" /><stop offset="1" stopColor="#8a7450" /></linearGradient>
    </defs>
    {ring(false)}
    <circle cx={x} cy={y} r={r} fill={`url(#${g}-lit)`} />
    <g clipPath={`url(#${g}-clip)`}>{surface}<circle cx={x} cy={y} r={r} fill={`url(#${g}-sh)`} /></g>
    {(kind === "earth" || kind === "venus" || kind === "neptune" || kind === "uranus") && <circle cx={x} cy={y} r={r * 1.06} fill={`url(#${g}-atm)`} />}
    {ring(true)}
  </g>);
}
