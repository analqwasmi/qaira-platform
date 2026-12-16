"use client";
/* The full coordinate plane of grades 7–8 (all four quadrants) with straight lines on it, for linear equations:
 *   lines: y = m x + b (m, b), an upright line x = k (x), or the line through two points (p); each drawn in turn,
 *          with its label at the edge it leaves through;
 *   pts:   labelled points (intercepts, points on a line);
 *   tri:   the slope triangle between two points: the run along x (orange) then the rise along y (blue), labelled;
 *   polys: polygons by their vertices (a shape and its image under a dilation), vertex names set outside the shape;
 *   rays:  dashed rays from a centre through points (the centre of a dilation and the vertices of the image).
 * XYFig draws into a box of an SVG; t (seconds) animates it, or everything is shown when t is left out. */
import type { ReactNode } from "react";

type Pt = [number, number];
export type XYLine = { m?: number; b?: number; x?: number; p?: [Pt, Pt]; c?: string; l?: string; dash?: boolean };
export type XYSpec = {
  kind: "xy"; x0: number; x1: number; y0: number; y1: number; step?: number;
  lines?: XYLine[]; pts?: { x: number; y: number; l?: string; c?: string }[];
  tri?: { a: Pt; b: Pt; rise?: string; run?: string }; title?: string; xl?: string; yl?: string;
  polys?: { pts: Pt[]; names?: (string | null)[]; c?: string; dash?: boolean }[]; rays?: { from: Pt; to: Pt[] };
};

const COLS = ["#3d8bff", "#ff5fa2", "#22b07d", "#f2a91a"], ORANGE = "#f26b2a", BLUE = "#3d8bff";
const cl = (v: number) => Math.max(0, Math.min(1, v));

function Txt({ x, y, s, c, children, w = 700 }: { x: number; y: number; s: number; c: string; children: ReactNode; w?: number }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor="middle" direction="ltr" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{children}</text>;
}

/** a round step that gives at most about 10 grid lines over a range n */
function niceStep(n: number) {
  for (const e of [0.01, 0.1, 1, 10, 100, 1000, 10000]) for (const k of [1, 2, 2.5, 5]) if (n / (k * e) <= 10) return k * e;
  return n / 10;
}
const ticks = (a: number, b: number, s: number) => { const out: number[] = []; for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9; v += s) out.push(Math.round(v * 1000) / 1000); return out; };
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100));

/** the part of a line inside the window [x0, x1] × [y0, y1], as two points (or null) */
function clip(l: XYLine, p: XYSpec): [Pt, Pt] | null {
  if (l.x !== undefined) return l.x >= p.x0 && l.x <= p.x1 ? [[l.x, p.y0], [l.x, p.y1]] : null;
  let m: number, b: number;
  if (l.p) {
    const [[ax, ay], [bx, by]] = l.p;
    if (ax === bx) return ax >= p.x0 && ax <= p.x1 ? [[ax, p.y0], [ax, p.y1]] : null;
    m = (by - ay) / (bx - ax); b = ay - m * ax;
  } else { m = l.m ?? 0; b = l.b ?? 0; }
  const out: Pt[] = [];
  const add = (q: Pt) => { if (!out.some((o) => Math.abs(o[0] - q[0]) < 1e-6 && Math.abs(o[1] - q[1]) < 1e-6)) out.push(q); };
  for (const x of [p.x0, p.x1]) { const y = m * x + b; if (y >= p.y0 - 1e-9 && y <= p.y1 + 1e-9) add([x, y]); }
  if (m !== 0) for (const y of [p.y0, p.y1]) { const x = (y - b) / m; if (x >= p.x0 - 1e-9 && x <= p.x1 + 1e-9) add([x, y]); }
  if (out.length < 2) return null;
  out.sort((a, c) => a[0] - c[0] || a[1] - c[1]);
  return [out[0], out[out.length - 1]];
}

export function XYFig({ p, x, y, w, h, t, dark }: { p: XYSpec; x: number; y: number; w: number; h: number; t?: number; dark?: boolean }) {
  const T = t ?? 1e9, ink = dark ? "#e2e8f0" : "#0f172a", grid = dark ? "rgba(255,255,255,.14)" : "#dbe3ec", sub = dark ? "#94a3b8" : "#475569";
  const fs = Math.max(13, Math.min(24, h / 20)), head = p.title ? fs * 2 : 0;
  const nx = p.x1 - p.x0, ny = p.y1 - p.y0;
  /* a square grid when the two ranges are alike (algebra lessons), otherwise each axis gets its own scale (word problems) */
  const sq = nx <= 24 && ny <= 24 && nx / ny <= 2.5 && ny / nx <= 2.5;
  const ux0 = (w - fs * 3) / nx, uy0 = (h - head - fs * 2.6) / ny, u = Math.min(ux0, uy0);
  const ux = sq ? u : ux0, uy = sq ? u : uy0;
  const L = x + (w - ux * nx) / 2, TOP = y + head + fs * 1.1;
  const px = (v: number) => L + (v - p.x0) * ux, py = (v: number) => TOP + (p.y1 - v) * uy;
  const gx = sq ? 1 : niceStep(nx), gy = sq ? 1 : niceStep(ny);
  const lx = sq ? (p.step ?? (Math.max(nx, ny) > 16 ? Math.ceil(Math.max(nx, ny) / 12) : 1)) : gx, ly = sq ? lx : gy;
  const ax = p.y0 <= 0 && p.y1 >= 0, ay = p.x0 <= 0 && p.x1 >= 0;
  const xs = ticks(p.x0, p.x1, gx), ys = ticks(p.y0, p.y1, gy);
  const onL = (v: number, s: number) => Math.abs(v / s - Math.round(v / s)) < 1e-6;
  const g0 = cl(T / 0.6), lines = p.lines ?? [], pts = p.pts ?? [];
  const lineAt = (i: number) => 0.6 + i * 1.2;
  const polys = p.polys ?? [], polyAt = (i: number) => 0.6 + lines.length * 1.2 + i * 1.1;
  const ptsAt = 0.6 + lines.length * 1.2 + polys.length * 1.1 + (p.rays ? 0.8 : 0);
  const tri = p.tri, triAt = ptsAt + pts.length * 0.4 + 0.2;
  return (
    <g opacity={g0}>
      {p.title && <Txt x={x + w / 2} y={y + fs} s={fs * 1.1} c={dark ? "#7ee0b8" : "#0f766e"}>{p.title}</Txt>}
      {xs.map((v) => <line key={`v${v}`} x1={px(v)} x2={px(v)} y1={py(p.y0)} y2={py(p.y1)} stroke={grid} strokeWidth="1.5" />)}
      {ys.map((v) => <line key={`h${v}`} x1={px(p.x0)} x2={px(p.x1)} y1={py(v)} y2={py(v)} stroke={grid} strokeWidth="1.5" />)}
      {ax && <line x1={px(p.x0)} x2={px(p.x1)} y1={py(0)} y2={py(0)} stroke={ink} strokeWidth="3" />}
      {ay && <line x1={px(0)} x2={px(0)} y1={py(p.y0)} y2={py(p.y1)} stroke={ink} strokeWidth="3" />}
      {ax && <Txt x={px(p.x1) - fs * 0.5} y={py(0) - fs * 0.8} s={fs} c={ink} w={800}>{p.xl ?? "x"}</Txt>}
      {ay && <Txt x={px(0) + fs * 0.9} y={py(p.y1) + fs * 0.5} s={fs} c={ink} w={800}>{p.yl ?? "y"}</Txt>}
      {ax && xs.filter((v) => Math.abs(v) > 1e-9 && onL(v, lx)).map((v) => <Txt key={`xl${v}`} x={px(v)} y={py(0) + fs * 0.85} s={fs * 0.75} c={sub}>{fmt(v)}</Txt>)}
      {ay && ys.filter((v) => Math.abs(v) > 1e-9 && onL(v, ly)).map((v) => <Txt key={`yl${v}`} x={px(0) - fs * 0.85} y={py(v)} s={fs * 0.75} c={sub}>{fmt(v)}</Txt>)}
      {ax && ay && <Txt x={px(0) - fs * 0.6} y={py(0) + fs * 0.75} s={fs * 0.75} c={sub}>0</Txt>}
      {lines.map((l, i) => {
        const seg = clip(l, p); if (!seg) return null;
        const k = cl((T - lineAt(i)) / 1), c = l.c ?? COLS[i % COLS.length];
        const [[a1, b1], [a2, b2]] = seg, ex = a1 + (a2 - a1) * k, ey = b1 + (b2 - b1) * k;
        const lx = px(a2) - (px(a2) - px(a1)) * 0.08, ly = py(b2) - (py(b2) - py(b1)) * 0.08;
        return (
          <g key={`l${i}`}>
            {k > 0 && <line x1={px(a1)} y1={py(b1)} x2={px(ex)} y2={py(ey)} stroke={c} strokeWidth="4.5" strokeLinecap="round" strokeDasharray={l.dash ? "12 9" : undefined} />}
            {l.l && k > 0.95 && <g><rect x={lx - fs * 0.35 - l.l.length * fs * 0.27} y={ly - fs * 0.75} width={fs * 0.7 + l.l.length * fs * 0.54} height={fs * 1.5} rx="7" fill={dark ? "rgba(11,19,36,.85)" : "rgba(255,255,255,.92)"} stroke={c} strokeWidth="2" />
              <Txt x={lx} y={ly} s={fs * 0.85} c={c} w={800}>{l.l}</Txt></g>}
          </g>
        );
      })}
      {polys.map((q, i) => {
        const k = cl((T - polyAt(i)) / 0.9), c = q.c ?? COLS[i % COLS.length];
        if (k <= 0) return null;
        const cx = q.pts.reduce((a, v) => a + v[0], 0) / q.pts.length, cy = q.pts.reduce((a, v) => a + v[1], 0) / q.pts.length;
        return (
          <g key={`g${i}`} opacity={k}>
            <polygon points={q.pts.map(([a, b]) => `${px(a)},${py(b)}`).join(" ")} fill={c} fillOpacity=".18" stroke={c} strokeWidth="4" strokeLinejoin="round" strokeDasharray={q.dash ? "12 8" : undefined} />
            {q.pts.map(([a, b], j) => <circle key={j} cx={px(a)} cy={py(b)} r={Math.max(4, fs * 0.25)} fill={c} />)}
            {q.names?.map((n, j) => {
              if (!n) return null;
              const [a, b] = q.pts[j], dx = px(a) - px(cx), dy = py(b) - py(cy), d = Math.hypot(dx, dy) || 1;
              return <Txt key={`n${j}`} x={px(a) + (dx / d) * fs * 0.95} y={py(b) + (dy / d) * fs * 0.95} s={fs * 0.9} c={c} w={900}>{n}</Txt>;
            })}
          </g>
        );
      })}
      {p.rays && (() => {
        const at = polyAt(polys.length), k = cl((T - at) / 0.8), [fx, fy] = p.rays.from;
        if (k <= 0) return null;
        return <g>
          {p.rays.to.map(([a, b], j) => <line key={j} x1={px(fx)} y1={py(fy)} x2={px(fx + (a - fx) * k)} y2={py(fy + (b - fy) * k)} stroke={sub} strokeWidth="2.5" strokeDasharray="8 7" />)}
          <circle cx={px(fx)} cy={py(fy)} r={Math.max(6, fs * 0.38)} fill={dark ? "#ffd27a" : ORANGE} stroke={dark ? "#0b1324" : "#fff"} strokeWidth="2.5" />
        </g>;
      })()}
      {tri && T > triAt && (() => {
        const [[a1, b1], [a2, b2]] = [tri.a, tri.b], s1 = cl((T - triAt) / 0.8), s2 = cl((T - triAt - 0.9) / 0.8);
        return (
          <g>
            <line x1={px(a1)} y1={py(b1)} x2={px(a1 + (a2 - a1) * s1)} y2={py(b1)} stroke={ORANGE} strokeWidth="5" strokeDasharray="10 6" />
            {s2 > 0 && <line x1={px(a2)} y1={py(b1)} x2={px(a2)} y2={py(b1 + (b2 - b1) * s2)} stroke={BLUE} strokeWidth="5" strokeDasharray="10 6" />}
            {tri.run && s1 > 0.95 && <Txt x={(px(a1) + px(a2)) / 2} y={py(b1) + (b2 > b1 ? fs * 0.95 : -fs * 0.95)} s={fs * 0.85} c={ORANGE} w={800}>{tri.run}</Txt>}
            {tri.rise && s2 > 0.95 && <Txt x={px(a2) + (a2 > a1 ? fs * 2.2 : -fs * 2.2)} y={(py(b1) + py(b2)) / 2} s={fs * 0.85} c={BLUE} w={800}>{tri.rise}</Txt>}
          </g>
        );
      })()}
      {pts.map((q, i) => T > ptsAt + i * 0.4 && (
        <g key={`p${i}`}>
          <circle cx={px(q.x)} cy={py(q.y)} r={Math.max(6, fs * 0.38)} fill={q.c ?? (dark ? "#ffd27a" : ORANGE)} stroke={dark ? "#0b1324" : "#fff"} strokeWidth="2.5" />
          {q.l && <Txt x={px(q.x) + (q.x >= (p.x0 + p.x1) / 2 ? -fs * 2.4 : fs * 2.4)} y={py(q.y) - fs * 0.8} s={fs * 0.85} c={ink} w={900}>{q.l}</Txt>}
        </g>
      ))}
    </g>
  );
}

export const xyH = (p: XYSpec) => {
  const nx = p.x1 - p.x0, ny = p.y1 - p.y0;
  const sq = nx <= 24 && ny <= 24 && nx / ny <= 2.5 && ny / nx <= 2.5;
  return sq ? Math.min(560, Math.max(380, 60 + ny * 34)) : 440;
};
