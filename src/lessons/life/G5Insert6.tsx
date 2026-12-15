"use client";
/* Grades 5–8 geometry shots of a lesson film:
 *   geofig: any teen/Geo.tsx picture (angles at a point, polygons with marks, a grid with a translation, a prism or a
 *          pyramid) on a studio panel, animated by the film clock, with a note under it;
 *   tsum:  the angle sum of a triangle: its three corners (coloured arcs) are torn off and slide to one point on a
 *          straight line, where they fill a straight angle: a + b + c = 180°;
 *   qtree: the family tree of quadrilaterals (quadrilateral → trapezoid, parallelogram → rectangle, rhombus → square),
 *          built level by level with each shape's marks. */
import { GeoFig, type GeoSpec } from "../teen/Geo";
import { Panel, Tx, ease } from "./G5Insert";

export type G5Prop6 =
  | { kind: "geofig"; fig: GeoSpec; note?: string; wide?: boolean }
  | { kind: "tsum"; a: number; b: number; c: number; note?: string }
  | { kind: "qtree"; hl?: number };
export const G5_KINDS6 = ["geofig", "tsum", "qtree"];

const RED = "#ef4444", BLUE = "#3d8bff", ORANGE = "#f5b041";
const rad = (d: number) => (d * Math.PI) / 180;

function Gfig({ p, t }: { p: Extract<G5Prop6, { kind: "geofig" }>; t: number }) {
  const w = p.wide === false ? 900 : 1240, x = 800 - w / 2, h = p.note ? 470 : 530;
  return (
    <g>
      <Panel x={x} y={110} w={w} h={h + 20} />
      <GeoFig p={p.fig} x={x + 20} y={120} w={w - 40} h={h} t={t} dark />
      {p.note && <Tx x={800} y={620} s={34} c="#ffd27a" w={800}>{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- the triangle's corners make a straight angle */
function Tsum({ p, t }: { p: Extract<G5Prop6, { kind: "tsum" }>; t: number }) {
  // triangle with base angles b (left) and c (right) on a base of length L
  const tb = Math.tan(rad(p.b)), tc = Math.tan(rad(p.c));
  const L = Math.min(560, (290 * (tb + tc)) / (tb * tc)), A0: [number, number] = [620 - L / 2, 500];
  const hx = (L * tc) / (tb + tc), hy = hx * tb;
  const B: [number, number] = A0, C: [number, number] = [A0[0] + L, A0[1]], A: [number, number] = [A0[0] + hx, A0[1] - hy];
  const r = 62;
  // directions (math convention, y up) of the first arm of each corner and its size
  const corners = [
    { v: B, from: 0, size: p.b, c: BLUE, l: `${p.b}°` },
    { v: A, from: 180 + p.b, size: p.a, c: RED, l: `${p.a}°` },
    { v: C, from: 180 - p.c, size: p.c, c: ORANGE, l: `${p.c}°` },
  ];
  // on the line: B's corner first (from 0°), then A's, then C's: together 0° → 180°
  const P: [number, number] = [1210, 500];
  const target = [0, p.b, p.b + p.a];
  const k = ease((t - 1.4) / 1.8), kl = ease((t - 3.4) / 0.6);
  const sector = (size: number) => {
    const [x2, y2] = [r * Math.cos(rad(size)), -r * Math.sin(rad(size))];
    return `M0 0 L${r} 0 A${r} ${r} 0 0 0 ${x2} ${y2} Z`;
  };
  return (
    <g>
      <Panel x={200} y={150} w={1200} h={470} />
      <polygon points={[A, B, C].map((q) => q.join(",")).join(" ")} fill="#ffffff" fillOpacity=".05" stroke="#cbd5e1" strokeWidth="4" />
      {corners.map((q, i) => {
        // the wedge, drawn from 0°, is rotated to its corner, then slides and turns to its place on the line
        const rot = q.from + (target[i] - q.from) * k;
        const x = q.v[0] + (P[0] - q.v[0]) * k, y = q.v[1] + (P[1] - q.v[1]) * k;
        const mid = rad(rot + q.size / 2);
        return <g key={i}>
          <path d={sector(q.size)} transform={`translate(${q.v[0]} ${q.v[1]}) rotate(${-q.from})`} fill={q.c} fillOpacity={0.25} />
          <g transform={`translate(${x} ${y})`}>
            <path d={sector(q.size)} transform={`rotate(${-rot})`} fill={q.c} fillOpacity=".85" stroke="#0b1324" strokeWidth="2" />
            <Tx x={Math.cos(mid) * (r + 34)} y={-Math.sin(mid) * (r + 34)} s={28} w={900} c={q.c} ltr>{q.l}</Tx>
          </g>
        </g>;
      })}
      <g opacity={ease((t - 1.2) / 0.5)}>
        <line x1={P[0] - 160} y1={P[1]} x2={P[0] + 160} y2={P[1]} stroke="#e2e8f0" strokeWidth="4" />
        <circle cx={P[0]} cy={P[1]} r="6" fill="#e2e8f0" />
      </g>
      <g opacity={kl}>
        <Tx x={P[0]} y={P[1] + 60} s={34} w={900} c="#ffd27a" ltr>{`${p.b}° + ${p.a}° + ${p.c}° = 180°`}</Tx>
      </g>
      {p.note && <Tx x={800} y={585} s={30} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- the quadrilateral family tree */
type Node = { t: string; x: number; y: number; pts: [number, number][]; ticks?: number[]; arrows?: number[]; right?: boolean; lvl: number };
const NODES: Node[] = [
  { t: "شكلٌ رباعيّ", x: 800, y: 150, pts: [[-55, -25], [50, -35], [60, 28], [-70, 25]], lvl: 0 },
  { t: "شبهُ منحرف", x: 450, y: 275, pts: [[-40, -28], [40, -28], [70, 28], [-70, 28]], arrows: [1, 0, 1, 0], lvl: 1 },
  { t: "متوازي أضلاع", x: 1010, y: 275, pts: [[-45, -28], [75, -28], [45, 28], [-75, 28]], arrows: [1, 2, 1, 2], ticks: [1, 2, 1, 2], lvl: 1 },
  { t: "مستطيل", x: 830, y: 400, pts: [[-65, -30], [65, -30], [65, 30], [-65, 30]], ticks: [1, 2, 1, 2], right: true, lvl: 2 },
  { t: "معيّن", x: 1190, y: 400, pts: [[0, -38], [70, 0], [0, 38], [-70, 0]], ticks: [1, 1, 1, 1], lvl: 2 },
  { t: "مربّع", x: 1010, y: 525, pts: [[-32, -32], [32, -32], [32, 32], [-32, 32]], ticks: [1, 1, 1, 1], right: true, lvl: 3 },
];
const LINKS: [number, number, boolean][] = [[0, 1, true], [0, 2, false], [2, 3, false], [2, 4, false], [3, 5, false], [4, 5, false]];

function Qtree({ p, t }: { p: Extract<G5Prop6, { kind: "qtree" }>; t: number }) {
  const show = (lvl: number) => ease((t - 0.4 - lvl * 1.1) / 0.6);
  return (
    <g>
      <Panel x={220} y={95} w={1180} h={500} />
      {LINKS.map(([a, b, d], i) => {
        const A = NODES[a], B = NODES[b];
        return <line key={i} x1={A.x} y1={A.y + 42} x2={B.x} y2={B.y - 42} stroke="#94a3b8" strokeWidth="3" strokeDasharray={d ? "8 7" : undefined} opacity={show(B.lvl)} />;
      })}
      {NODES.map((n, i) => {
        const o = show(n.lvl), on = p.hl === i;
        const P = n.pts.map(([a, b]) => [n.x - 85 + a * 0.8, n.y + b * 0.8] as [number, number]);
        return <g key={i} opacity={o}>
          <rect x={n.x - 165} y={n.y - 42} width={330} height={84} rx="18" fill={on ? "#3b2f0b" : "#0b1324"} fillOpacity=".75" stroke={on ? "#ffd27a" : "#334155"} strokeWidth={on ? 4 : 2} />
          <polygon points={P.map((q) => q.join(",")).join(" ")} fill="#5fb3e8" fillOpacity=".25" stroke="#7dd3fc" strokeWidth="3" />
          {P.map((q, j) => {
            const r = P[(j + 1) % P.length], mx = (q[0] + r[0]) / 2, my = (q[1] + r[1]) / 2, L = Math.hypot(r[0] - q[0], r[1] - q[1]), ux = (r[0] - q[0]) / L, uy = (r[1] - q[1]) / L;
            const tk = n.ticks?.[j] ?? 0, ar = n.arrows?.[j] ?? 0;
            return <g key={j}>
              {[...Array(tk)].map((_, z) => { const o2 = (z - (tk - 1) / 2) * 7; return <line key={z} x1={mx + ux * o2 + uy * 7} y1={my + uy * o2 - ux * 7} x2={mx + ux * o2 - uy * 7} y2={my + uy * o2 + ux * 7} stroke={RED} strokeWidth="2.5" />; })}
              {[...Array(ar)].map((_, z) => { const o2 = (z - (ar - 1) / 2) * 9 + 14; const px = mx + ux * o2, py = my + uy * o2; return <path key={`a${z}`} d={`M${px - ux * 7 - uy * 6} ${py - uy * 7 + ux * 6} L${px} ${py} L${px - ux * 7 + uy * 6} ${py - uy * 7 - ux * 6}`} fill="none" stroke={ORANGE} strokeWidth="2.5" />; })}
            </g>;
          })}
          {n.right && P.map((q, j) => <rect key={`r${j}`} x={q[0] + (j === 0 || j === 3 ? 0 : -10)} y={q[1] + (j < 2 ? 0 : -10)} width="10" height="10" fill="none" stroke={RED} strokeWidth="2" />)}
          <Tx x={n.x + 62} y={n.y} s={32} w={900} c={on ? "#ffd27a" : "#f1f5f9"}>{n.t}</Tx>
        </g>;
      })}
    </g>
  );
}

export function G5Insert6({ p, t }: { p: G5Prop6; t: number; dur: number }) {
  return p.kind === "geofig" ? <Gfig p={p} t={t} /> : p.kind === "tsum" ? <Tsum p={p} t={t} /> : <Qtree p={p} t={t} />;
}
