"use client";
/* Grades 5–8 data pictures, drawn in SVG with the axes left to right as in the book:
 *   plane: the coordinate plane (x to the right, y up) with labelled points; walk = the index of a point reached by
 *          moving from the origin along x, then up along y (the book's way of reading and plotting a point);
 *   line:  a line graph: one point per label on the x axis, joined by straight segments (brk = the y axis starts
 *          above 0, shown with a zigzag);
 *   dbar:  a double bar graph: two bars per category, each set in its own colour, with a key.
 * Plot draws one into a box of the SVG it is put in; t (seconds) animates it (points, segments and bars appear one
 * after another), or everything is shown when t is left out. PlotBox is the same picture on its own, for questions. */
import type { ReactNode } from "react";
import { GeoFig, GEO_KINDS, type GeoSpec } from "./Geo";
import { StatFig, STAT_KINDS, statH, type StatSpec } from "./Stat";
import { XYFig, xyH, type XYSpec } from "./XY";
import { NLFig, nlH, type NLSpec } from "./NL";

export type PlotSpec =
  | { kind: "plane"; xmax: number; ymax: number; pts?: { x: number; y: number; l?: string; c?: string }[]; walk?: number; poly?: boolean; xl?: string; yl?: string }
  | { kind: "line"; xs: string[]; ys: number[]; ymin?: number; ymax: number; step: number; title?: string; xl?: string; yl?: string }
  | { kind: "dbar"; cats: string[]; a: { t: string; n: number[] }; b: { t: string; n: number[] }; max: number; step: number; title?: string; xl?: string; yl?: string }
  /** a 10 × 10 hundred grid: n squares shaded in reading order, or the listed cells (row × 10 + column, from the top left) */
  | { kind: "hgrid"; n?: number; cells?: number[]; c?: string; title?: string; xl?: string; yl?: string }
  /** geometry pictures (teen/Geo.tsx): angles at a point, polygons with marks, shapes on a grid, prisms and pyramids */
  | GeoSpec
  /** statistics and chance pictures (teen/Stat.tsx): dot plots, bar graphs, double line graphs, spinners */
  | StatSpec
  /** the four-quadrant plane with straight lines, points and a slope triangle (teen/XY.tsx) */
  | XYSpec
  /** the number line with the solutions of an inequality (teen/NL.tsx) */
  | NLSpec;

const isGeo = (p: PlotSpec): p is GeoSpec => GEO_KINDS.includes(p.kind);
const isStat = (p: PlotSpec): p is StatSpec => STAT_KINDS.includes(p.kind);
const A = "#3d8bff", B = "#ff5fa2", ORANGE = "#f26b2a";
const cl = (v: number) => Math.max(0, Math.min(1, v));

function Txt({ x, y, s, c, children, a = "middle", rot, w = 700 }: { x: number; y: number; s: number; c: string; children: ReactNode; a?: "start" | "middle" | "end"; rot?: number; w?: number }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} direction="ltr" dominantBaseline="central" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{ fontFamily: "inherit" }}>{children}</text>;
}

/** where the plane's origin and unit fall in the box (shared with the tap-a-point question) */
export function planeGeom(p: Extract<PlotSpec, { kind: "plane" }>, x: number, y: number, w: number, h: number) {
  const fs = Math.max(14, Math.min(26, h / 18)), L = x + fs * 3.4, R = x + w - fs * 1.2, TOP = y + fs * 0.8, BOT = y + h - fs * 2.4;
  const u = Math.min((R - L) / (p.xmax + 0.6), (BOT - TOP) / (p.ymax + 0.6)), ox = L, oy = BOT;
  return { u, ox, oy, px: (v: number) => ox + v * u, py: (v: number) => oy - v * u };
}

/** the picture inside the box (x, y, w, h) of an SVG; dark = light lines for a dark backdrop */
export function Plot({ p, x, y, w, h, t, dark }: { p: PlotSpec; x: number; y: number; w: number; h: number; t?: number; dark?: boolean }) {
  if (isGeo(p)) return <GeoFig p={p} x={x} y={y} w={w} h={h} t={t} dark={dark} />;
  if (isStat(p)) return <StatFig p={p} x={x} y={y} w={w} h={h} t={t} dark={dark} />;
  if (p.kind === "xy") return <XYFig p={p} x={x} y={y} w={w} h={h} t={t} dark={dark} />;
  if (p.kind === "nl") return <NLFig p={p} x={x} y={y} w={w} h={h} t={t} dark={dark} />;
  if (p.kind === "hgrid") {
    const S = Math.min(w, h) / 10.4, x0 = x + w / 2 - S * 5, y0 = y + h / 2 - S * 5;
    const on = new Set(p.cells ?? Array.from({ length: p.n ?? 0 }, (_, i) => i));
    return <g>{Array.from({ length: 100 }, (_, i) => <rect key={i} x={x0 + (i % 10) * S} y={y0 + Math.floor(i / 10) * S} width={S} height={S} fill={on.has(i) ? p.c ?? "#5fb3c9" : dark ? "rgba(255,255,255,.06)" : "#fff"} stroke={dark ? "rgba(255,255,255,.35)" : "#0f172a"} strokeWidth="1.5" />)}</g>;
  }
  const ink = dark ? "#e2e8f0" : "#0f172a", grid = dark ? "rgba(255,255,255,.16)" : "#cbd5e1", sub = dark ? "#94a3b8" : "#475569";
  const T = t ?? 1e9, fs = Math.max(14, Math.min(26, h / 18));
  const head = "title" in p && p.title ? fs * 2 : 0;
  const L = x + fs * 3.4, R = x + w - fs * 1.2, TOP = y + head + fs * 0.8, BOT = y + h - fs * (p.kind === "plane" ? 2.4 : 3.6);
  const title = "title" in p && p.title ? <Txt x={x + w / 2} y={y + fs} s={fs * 1.1} c={dark ? "#7ee0b8" : "#0f766e"}>{p.title}</Txt> : null;
  const yLab = p.yl ? <Txt x={x + fs * 0.7} y={(TOP + BOT) / 2} s={fs * 0.85} c={sub} rot={-90}>{p.yl}</Txt> : null;
  const xLab = p.xl ? <Txt x={(L + R) / 2} y={y + h - fs * 0.7} s={fs * 0.85} c={sub}>{p.xl}</Txt> : null;

  if (p.kind === "plane") {
    const { u, ox, oy, px, py } = planeGeom(p, x, y, w, h);
    const pts = p.pts ?? [];
    const wk = p.walk !== undefined ? pts[p.walk] : undefined, s1 = cl((T - 0.6) / 1.4), s2 = cl((T - 2.2) / 1.2);
    const shown = (i: number) => (p.walk === i ? T > 3.4 : T > 0.4 + i * 0.5);
    return (
      <g>
        {[...Array(p.xmax + 1)].map((_, i) => <line key={`v${i}`} x1={px(i)} x2={px(i)} y1={py(0)} y2={py(p.ymax)} stroke={grid} strokeWidth="2" />)}
        {[...Array(p.ymax + 1)].map((_, i) => <line key={`h${i}`} x1={px(0)} x2={px(p.xmax)} y1={py(i)} y2={py(i)} stroke={grid} strokeWidth="2" />)}
        <line x1={px(0)} x2={px(p.xmax) + u * 0.5} y1={oy} y2={oy} stroke={ink} strokeWidth="3.5" />
        <line x1={ox} x2={ox} y1={oy} y2={py(p.ymax) - u * 0.5} stroke={ink} strokeWidth="3.5" />
        <Txt x={px(p.xmax) + u * 0.55} y={oy + fs * 0.9} s={fs} c={ink} w={800}>x</Txt>
        <Txt x={ox - fs * 0.9} y={py(p.ymax) - u * 0.5} s={fs} c={ink} w={800}>y</Txt>
        {[...Array(p.xmax + 1)].map((_, i) => <Txt key={`xl${i}`} x={px(i)} y={oy + fs * 0.95} s={fs * 0.85} c={sub}>{i}</Txt>)}
        {[...Array(p.ymax)].map((_, i) => <Txt key={`yl${i}`} x={ox - fs * 0.8} y={py(i + 1)} s={fs * 0.85} c={sub}>{i + 1}</Txt>)}
        {p.poly && pts.length > 2 && <polygon points={pts.map((q) => `${px(q.x)},${py(q.y)}`).join(" ")} fill={ORANGE} fillOpacity={0.12 * cl((T - 0.4 - pts.length * 0.5) / 0.8)} stroke={ORANGE} strokeWidth="4" strokeOpacity={cl((T - 0.4 - pts.length * 0.5) / 0.8)} />}
        {wk && <g>
          <line x1={ox} y1={oy} x2={ox + (px(wk.x) - ox) * s1} y2={oy} stroke={ORANGE} strokeWidth="7" strokeLinecap="round" />
          {s2 > 0 && <line x1={px(wk.x)} y1={oy} x2={px(wk.x)} y2={oy + (py(wk.y) - oy) * s2} stroke={A} strokeWidth="7" strokeLinecap="round" />}
          {s1 > 0.98 && <Txt x={(ox + px(wk.x)) / 2} y={oy - fs * 0.9} s={fs * 0.9} c={ORANGE} w={800}>{`x = ${wk.x}`}</Txt>}
          {s2 > 0.98 && <Txt x={px(wk.x) + fs * 2.2} y={(oy + py(wk.y)) / 2} s={fs * 0.9} c={A} w={800}>{`y = ${wk.y}`}</Txt>}
        </g>}
        {pts.map((q, i) => shown(i) && (
          <g key={i}>
            <circle cx={px(q.x)} cy={py(q.y)} r={Math.max(7, u * 0.14)} fill={q.c ?? (dark ? "#ffd27a" : ORANGE)} stroke={dark ? "#0b1324" : "#fff"} strokeWidth="2.5" />
            {q.l && <Txt x={px(q.x) + u * 0.32} y={py(q.y) - u * 0.3} s={fs * 1.05} c={ink} w={900}>{q.l}</Txt>}
          </g>
        ))}
        {yLab}{xLab}
      </g>
    );
  }

  const lo = p.kind === "line" ? p.ymin ?? 0 : 0, hi = p.kind === "line" ? p.ymax : p.max;
  const yv = (v: number) => BOT - ((v - lo) / (hi - lo)) * (BOT - TOP);
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += p.step) ticks.push(Math.round(v * 100) / 100);
  const axes = (
    <g>
      {ticks.map((v) => <g key={v}>
        <line x1={L} x2={R} y1={yv(v)} y2={yv(v)} stroke={grid} strokeWidth="2" />
        <Txt x={L - fs * 0.5} y={yv(v)} s={fs * 0.85} c={sub} a="end">{v}</Txt>
      </g>)}
      <line x1={L} x2={L} y1={TOP - fs * 0.4} y2={BOT} stroke={ink} strokeWidth="3.5" />
      <line x1={L} x2={R} y1={BOT} y2={BOT} stroke={ink} strokeWidth="3.5" />
      {lo > 0 && <path d={`M${L - 10} ${BOT - 14} l10 -6 l-10 -6 l10 -6`} fill="none" stroke={ink} strokeWidth="3" transform={`translate(5 ${-fs * 0.6})`} />}
    </g>
  );

  if (p.kind === "line") {
    const n = p.xs.length, gx = (R - L) / n, xv = (i: number) => L + gx * (i + 0.5);
    const each = 0.55;
    return (
      <g>
        {title}{axes}
        {p.xs.map((s, i) => <Txt key={i} x={xv(i)} y={BOT + fs * 1.05} s={fs * (n > 6 ? 0.72 : 0.85)} c={sub}>{s}</Txt>)}
        {p.ys.slice(1).map((v, i) => {
          const k = cl((T - 0.6 - (i + 1) * each) / each);
          const x1 = xv(i), y1 = yv(p.ys[i]), x2 = xv(i + 1), y2 = yv(v);
          return k > 0 && <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={ORANGE} strokeWidth="5" strokeLinecap="round" />;
        })}
        {p.ys.map((v, i) => T > 0.6 + i * each && <circle key={i} cx={xv(i)} cy={yv(v)} r={8} fill={ORANGE} stroke={dark ? "#0b1324" : "#fff"} strokeWidth="2.5" />)}
        {yLab}{xLab}
      </g>
    );
  }

  const n = p.cats.length, gx = (R - L) / n, bw = Math.min(gx * 0.34, fs * 2.6);
  const kx = R - fs * 7, ky = TOP + fs * 0.2;
  return (
    <g>
      {title}{axes}
      {p.cats.map((s, i) => {
        const cx = L + gx * (i + 0.5), k = cl((T - 0.5 - i * 0.45) / 0.6);
        return (
          <g key={i}>
            <rect x={cx - bw - 2} y={yv(p.a.n[i] * k)} width={bw} height={BOT - yv(p.a.n[i] * k)} fill={A} rx="3" />
            <rect x={cx + 2} y={yv(p.b.n[i] * k)} width={bw} height={BOT - yv(p.b.n[i] * k)} fill={B} rx="3" />
            <Txt x={cx} y={BOT + fs * 1.05} s={fs * (n > 5 ? 0.72 : 0.85)} c={sub}>{s}</Txt>
          </g>
        );
      })}
      <g>
        <rect x={kx - fs * 0.5} y={ky - fs * 0.7} width={fs * 7.2} height={fs * 2.8} rx="8" fill={dark ? "rgba(11,19,36,.7)" : "#fff"} stroke={grid} />
        <rect x={kx + fs * 5.4} y={ky - fs * 0.35} width={fs * 0.8} height={fs * 0.8} fill={A} />
        <Txt x={kx + fs * 5.1} y={ky + fs * 0.05} s={fs * 0.8} c={ink} a="end">{p.a.t}</Txt>
        <rect x={kx + fs * 5.4} y={ky + fs * 0.95} width={fs * 0.8} height={fs * 0.8} fill={B} />
        <Txt x={kx + fs * 5.1} y={ky + fs * 1.35} s={fs * 0.8} c={ink} a="end">{p.b.t}</Txt>
      </g>
      {yLab}{xLab}
    </g>
  );
}

/** the picture on its own (above a question) */
export const plotH = (p: PlotSpec) => (isStat(p) ? statH(p) : p.kind === "xy" ? xyH(p) : p.kind === "nl" ? nlH(p) : p.kind === "ggrid" ? Math.min(520, 60 + p.h * 44) : GEO_KINDS.includes(p.kind) ? 380 : p.kind === "hgrid" ? 380 : p.kind === "plane" ? Math.min(560, 120 + (p.ymax + 1) * 70) : 440);
export function PlotBox({ p }: { p: PlotSpec }) {
  const W = 760, H = plotH(p);
  return (
    <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-line bg-white" dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
        <Plot p={p} x={10} y={8} w={W - 20} h={H - 16} />
      </svg>
    </div>
  );
}
