"use client";
/* Grades 5–8 geometry pictures in SVG, drawn into a box (x, y, w, h) like teen/Plot.tsx (which hands these kinds here),
 * light on a white question card or dark on the film studio; t (seconds) animates them, left out = everything shown.
 *   gang:   rays from one point (directions in degrees, 0 = right, counter-clockwise) with the angles between them
 *           marked by arcs and labelled (65°, x°), a right angle as a small square; circle = the dashed full turn
 *           around the point (angles around a point).
 *   gpoly:  polygons (or curved shapes, d = an SVG path in a 100 × 100 box) with the book's marks: ticks = equal sides,
 *           arrows = parallel sides, right = right angles, arcs = congruent angles (1–3 arcs), angs = angle labels, sides = side lengths, names = vertex
 *           letters, dash = dashed segments (a cut, a fold line). Shapes stand side by side, each with its label under
 *           it, or all in one frame (one: a net, a door with a cut).
 *   ggrid:  shapes on a square grid (cells or polygon points in grid units); move = translate one shape dx right
 *           (negative = left) and dy down (negative = up): it slides across, then down, leaving its image A′ and the
 *           dashed path of one vertex.
 *   gsolid: a prism or a pyramid on a regular base of n sides, see-through with hidden edges dashed; hl lights up the
 *           bases, a lateral face, an edge or a vertex in turn (with hlt captions on the film).
 *   gtrans: lines (y as a fraction of the height, tilted by ang degrees, par = parallel arrows) cut by transversals
 *           (x at the top and at the bottom, as fractions of the width); angs label the four angles at a crossing
 *           (q 1 = above-right, 2 = above-left, 3 = below-left, 4 = below-right), hl/c light one up with an arc. */
import type { ReactNode } from "react";
import { Geo3Fig, G3_KINDS, type G3Spec } from "./Geo3";

type Pt = [number, number];
export type GShape = {
  pts?: Pt[]; d?: string; ticks?: number[]; arrows?: number[]; right?: number[]; arcs?: number[]; angs?: (string | null)[];
  sides?: (string | null)[]; names?: (string | null)[]; dash?: [Pt, Pt][]; c?: string; l?: string; open?: boolean;
  /** a label in the middle of the shape (A₁ = 8 cm²) */
  mid?: string;
};
export type GeoSpec =
  | { kind: "gang"; rays: number[]; arcs: { a: number; b: number; l?: string; c?: string; right?: boolean }[]; circle?: boolean; title?: string }
  | { kind: "gpoly"; shapes: GShape[]; one?: boolean; title?: string }
  | { kind: "ggrid"; w: number; h: number; shapes: { cells?: Pt[]; pts?: Pt[]; l?: string; c?: string }[]; move?: { i: number; dx: number; dy: number }; dots?: Pt[]; axes?: boolean; title?: string }
  | { kind: "gsolid"; type: "prism" | "pyramid"; n: number; hl?: ("base" | "face" | "edge" | "vertex")[]; hlt?: string[]; c?: string; title?: string }
  | { kind: "gtrans"; lines: { y: number; ang?: number; l?: string; par?: number }[]; trans: { t: number; b: number; l?: string }[];
      angs?: { at: [number, number]; q: 1 | 2 | 3 | 4; l?: string; hl?: boolean; c?: string; right?: boolean }[]; title?: string }
  | G3Spec;
export const GEO_KINDS = ["gang", "gpoly", "ggrid", "gsolid", "gtrans", ...G3_KINDS];

const RED = "#e0393e", ORANGE = "#f28c28", YEL = "#ffd27a";
const cl = (v: number) => Math.max(0, Math.min(1, v));
const ez = (v: number) => 1 - Math.pow(1 - cl(v), 3);
const rad = (d: number) => (d * Math.PI) / 180;

function Txt({ x, y, s, c, children, a = "middle", w = 800, ar }: { x: number; y: number; s: number; c: string; children: ReactNode; a?: "start" | "middle" | "end"; w?: number; ar?: boolean }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} direction={ar ? "rtl" : "ltr"} dominantBaseline="central" style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>{children}</text>;
}

/* ---------------------------------------------------------------- angles at a point */
function Gang({ p, x, y, w, h, T, ink, dark }: { p: Extract<GeoSpec, { kind: "gang" }>; x: number; y: number; w: number; h: number; T: number; ink: string; dark: boolean }) {
  const top = p.title ? 40 : 0, cx = x + w / 2, cy = y + top + (h - top) / 2, R = Math.min(w, h - top) * 0.44;
  const fs = Math.max(18, Math.min(30, R / 6.5));
  const pt = (d: number, r: number): Pt => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))];
  const k = ez(T / 0.8);
  const cols = ["#3d8bff", "#e0393e", "#16a34a", "#f28c28", "#a855f7", "#0ea5e9"];
  return (
    <g>
      {p.title && <Txt x={cx} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      {p.circle && <circle cx={cx} cy={cy} r={R * 0.5} fill="none" stroke={dark ? "#64748b" : "#94a3b8"} strokeWidth="2.5" strokeDasharray="8 7" opacity={k} />}
      {p.arcs.map((a, i) => {
        const o = ez((T - 0.9 - i * 0.55) / 0.5), c = a.c ?? cols[i % cols.length];
        let span = a.b - a.a; while (span <= 0) span += 360;
        const r = R * (0.34 + (i % 2) * 0.09), mid = a.a + span / 2;
        const [x1, y1] = pt(a.a, r), [x2, y2] = pt(a.b, r);
        const [lx, ly] = pt(mid, r + fs * (span < 40 ? 2.4 : 1.6));
        if (a.right) {
          const s = R * 0.13, [ax, ay] = pt(a.a, s), [bx, by] = pt(a.b, s), [mx, my] = [ax + bx - cx, ay + by - cy];
          return <g key={i} opacity={o}><path d={`M${ax} ${ay} L${mx} ${my} L${bx} ${by}`} fill="none" stroke={c} strokeWidth="3.5" />{a.l && <Txt x={lx} y={ly} s={fs * 1.15} c={c} w={900}>{a.l}</Txt>}</g>;
        }
        return <g key={i} opacity={o}>
          <path d={`M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${span > 180 ? 1 : 0} 0 ${x2} ${y2} Z`} fill={c} fillOpacity=".18" stroke="none" />
          <path d={`M${x1} ${y1} A${r} ${r} 0 ${span > 180 ? 1 : 0} 0 ${x2} ${y2}`} fill="none" stroke={c} strokeWidth="4" />
          {a.l && <Txt x={lx} y={ly} s={fs * 1.15} c={c} w={900}>{a.l}</Txt>}
        </g>;
      })}
      {p.rays.map((d, i) => {
        const [ex, ey] = pt(d, R * k), [hx, hy] = pt(d, R * k - 16);
        const nx = Math.cos(rad(d + 90)) * 8, ny = -Math.sin(rad(d + 90)) * 8;
        return <g key={i}>
          <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d={`M${ex} ${ey} L${hx + nx} ${hy + ny} L${hx - nx} ${hy - ny} Z`} fill={ink} />
        </g>;
      })}
      <circle cx={cx} cy={cy} r="6" fill={ink} />
    </g>
  );
}

/* ---------------------------------------------------------------- polygons with the book's marks */
function Marks({ s, P, k, ink, fs }: { s: GShape; P: Pt[]; k: number; ink: string; fs: number }) {
  const n = P.length, cx = P.reduce((a, q) => a + q[0], 0) / n, cy = P.reduce((a, q) => a + q[1], 0) / n;
  const out: ReactNode[] = [];
  const sides = s.open ? n - 1 : n;
  for (let i = 0; i < sides; i++) {
    const [ax, ay] = P[i], [bx, by] = P[(i + 1) % n], mx = (ax + bx) / 2, my = (ay + by) / 2;
    const L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L;
    let nx = -uy, ny = ux;
    if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
    const tk = s.ticks?.[i] ?? 0;
    for (let j = 0; j < tk; j++) {
      const o = (j - (tk - 1) / 2) * 9 - ((s.arrows?.[i] ?? 0) ? 14 : 0), px = mx + ux * o, py = my + uy * o;
      out.push(<line key={`t${i}-${j}`} x1={px - nx * 10} y1={py - ny * 10} x2={px + nx * 10} y2={py + ny * 10} stroke={RED} strokeWidth="3" />);
    }
    const ar = s.arrows?.[i] ?? 0;
    // parallel sides carry arrows pointing the same way (rightwards, or downwards on an upright side)
    const fl = ux < -0.05 || (Math.abs(ux) <= 0.05 && uy < 0) ? -1 : 1, vx = ux * fl, vy = uy * fl;
    for (let j = 0; j < ar; j++) {
      const o = (j - (ar - 1) / 2) * 13 + (tk ? 16 : 6), px = mx + vx * o, py = my + vy * o;
      out.push(<path key={`a${i}-${j}`} d={`M${px - vx * 13 - nx * 10} ${py - vy * 13 - ny * 10} L${px} ${py} L${px - vx * 13 + nx * 10} ${py - vy * 13 + ny * 10}`} fill="none" stroke={ORANGE} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />);
    }
    const sl = s.sides?.[i];
    if (sl) out.push(<Txt key={`s${i}`} x={mx + nx * fs * 1.25} y={my + ny * fs * 1.05} s={fs * 0.9} c={ink} w={700}>{sl}</Txt>);
  }
  for (let i = 0; i < n; i++) {
    if (s.open && (i === 0 || i === n - 1)) continue;
    const [vx, vy] = P[i], [ax, ay] = P[(i - 1 + n) % n], [bx, by] = P[(i + 1) % n];
    const la = Math.hypot(ax - vx, ay - vy) || 1, lb = Math.hypot(bx - vx, by - vy) || 1;
    const ux = (ax - vx) / la, uy = (ay - vy) / la, wx = (bx - vx) / lb, wy = (by - vy) / lb;
    let bxs = ux + wx, bys = uy + wy; const bl = Math.hypot(bxs, bys) || 1; bxs /= bl; bys /= bl;
    // the bisector must point inside the shape
    if ((cx - vx) * bxs + (cy - vy) * bys < 0) { bxs = -bxs; bys = -bys; }
    if (s.right?.includes(i)) {
      const q = 15;
      out.push(<path key={`r${i}`} d={`M${vx + ux * q} ${vy + uy * q} L${vx + (ux + wx) * q} ${vy + (uy + wy) * q} L${vx + wx * q} ${vy + wy * q}`} fill="none" stroke={RED} strokeWidth="3" />);
    }
    const ac = s.arcs?.[i] ?? 0;
    // congruent angles carry the same number of arcs, as in the book
    for (let j = 0; j < ac; j++) {
      const r = 24 + j * 7, sw = ux * wy - uy * wx > 0 ? 1 : 0;
      out.push(<path key={`c${i}-${j}`} d={`M${vx + ux * r} ${vy + uy * r} A${r} ${r} 0 0 ${sw} ${vx + wx * r} ${vy + wy * r}`} fill="none" stroke={RED} strokeWidth="2.6" />);
    }
    const al = s.angs?.[i];
    if (al) {
      const cosA = ux * wx + uy * wy, ang = Math.acos(Math.max(-1, Math.min(1, cosA)));
      const d = Math.min(fs * 2.6, Math.max(fs * 1.5, fs * 1.1 / Math.sin(ang / 2 || 0.5)));
      out.push(<Txt key={`g${i}`} x={vx + bxs * d} y={vy + bys * d} s={fs * 0.82} c={RED} w={800}>{al}</Txt>);
    }
    const nm = s.names?.[i];
    if (nm) out.push(<Txt key={`n${i}`} x={vx - bxs * fs * 1.1} y={vy - bys * fs * 1.1} s={fs} c={ink} w={800}>{nm}</Txt>);
  }
  return <g opacity={k}>{out}</g>;
}

function Gpoly({ p, x, y, w, h, T, ink, dark }: { p: Extract<GeoSpec, { kind: "gpoly" }>; x: number; y: number; w: number; h: number; T: number; ink: string; dark: boolean }) {
  const top = p.title ? 40 : 0, fs = Math.max(16, Math.min(26, h / 16));
  const fills = ["#3d8bff", "#16a34a", "#f28c28", "#a855f7", "#e0393e", "#0ea5e9", "#eab308", "#ec4899"];
  const hasL = p.shapes.some((s) => s.l);
  const draw = (s: GShape, i: number, P: Pt[] | null, sc: number, ox: number, oy: number) => {
    const k = ez((T - 0.3 - i * 0.45) / 0.5), km = ez((T - 0.8 - i * 0.45) / 0.5), c = s.c ?? fills[i % fills.length];
    return <g key={i} opacity={k}>
      {s.d ? <path d={s.d} transform={`translate(${ox} ${oy}) scale(${sc})`} fill={c} fillOpacity=".16" stroke={dark ? "#93c5fd" : "#1d4ed8"} strokeWidth={3.5 / sc} />
        : P && (s.open ? <polyline points={P.map((q) => q.join(",")).join(" ")} fill="none" stroke={dark ? "#93c5fd" : "#1d4ed8"} strokeWidth="3.5" strokeLinejoin="round" />
          : <polygon points={P.map((q) => q.join(",")).join(" ")} fill={c} fillOpacity=".18" stroke={dark ? "#93c5fd" : "#1d4ed8"} strokeWidth="3.5" strokeLinejoin="round" />)}
      {s.dash?.map(([a, b], j) => <line key={j} x1={ox + a[0] * sc} y1={oy + a[1] * sc} x2={ox + b[0] * sc} y2={oy + b[1] * sc} stroke={dark ? "#e2e8f0" : "#334155"} strokeWidth="3" strokeDasharray="10 8" />)}
      {P && <Marks s={s} P={P} k={km} ink={ink} fs={fs} />}
      {P && s.mid && <g opacity={km}><Txt x={P.reduce((a, q) => a + q[0], 0) / P.length} y={P.reduce((a, q) => a + q[1], 0) / P.length} s={fs * 0.95} c={ink} w={900}>{s.mid}</Txt></g>}
    </g>;
  };
  const box = (ss: GShape[]) => {
    const all = ss.flatMap((s) => (s.d ? [[0, 0], [100, 100]] as Pt[] : s.pts ?? []));
    const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
    return { x0: Math.min(...xs), y0: Math.min(...ys), bw: Math.max(1e-6, Math.max(...xs) - Math.min(...xs)), bh: Math.max(1e-6, Math.max(...ys) - Math.min(...ys)) };
  };
  const body: ReactNode[] = [];
  if (p.one) {
    const b = box(p.shapes), pad = fs * 2.6, sc = Math.min((w - 2 * pad) / b.bw, (h - top - 2 * pad) / b.bh);
    const ox = x + w / 2 - (b.bw * sc) / 2 - b.x0 * sc, oy = y + top + (h - top) / 2 - (b.bh * sc) / 2 - b.y0 * sc;
    p.shapes.forEach((s, i) => body.push(draw(s, i, s.pts ? s.pts.map((q) => [ox + q[0] * sc, oy + q[1] * sc] as Pt) : null, sc, ox, oy)));
  } else {
    const n = p.shapes.length, cw = w / n, lh = hasL ? fs * 2 : 0;
    // one scale for every cell, so that equal sizes in the data look equal
    const sc = Math.min(...p.shapes.map((s) => { const b = box([s]); return Math.min((cw - fs * 4) / b.bw, (h - top - lh - fs * 3.4) / b.bh); }));
    p.shapes.forEach((s, i) => {
      const b = box([s]), ccx = x + w - cw * (i + 0.5), ccy = y + top + (h - top - lh) / 2;
      const ox = ccx - (b.bw * sc) / 2 - b.x0 * sc, oy = ccy - (b.bh * sc) / 2 - b.y0 * sc;
      body.push(draw(s, i, s.pts ? s.pts.map((q) => [ox + q[0] * sc, oy + q[1] * sc] as Pt) : null, sc, ox, oy));
      if (s.l) body.push(<g key={`l${i}`} opacity={ez((T - 0.3 - i * 0.45) / 0.5)}><Txt x={ccx} y={y + h - fs * 0.9} s={fs * 0.95} c={ink} w={800} ar>{s.l}</Txt></g>);
    });
  }
  return <g>{p.title && <Txt x={x + w / 2} y={y + 18} s={fs * 1.05} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}{body}</g>;
}

/* ---------------------------------------------------------------- shapes on a grid, translation */
function Ggrid({ p, x, y, w, h, T, ink, dark }: { p: Extract<GeoSpec, { kind: "ggrid" }>; x: number; y: number; w: number; h: number; T: number; ink: string; dark: boolean }) {
  const top = p.title ? 40 : 0, u = Math.min(w / (p.w + 0.6), (h - top) / (p.h + 0.6));
  const ox = x + w / 2 - (p.w * u) / 2, oy = y + top + (h - top) / 2 - (p.h * u) / 2, fs = Math.max(15, Math.min(28, u * 0.62));
  const gl = dark ? "rgba(125,211,252,.35)" : "#7dd3fc";
  const cols = ["#5fb3e8", "#5cbf86", "#f2a65a", "#b58ee8"];
  const shape = (s: Extract<GeoSpec, { kind: "ggrid" }>["shapes"][number], dx: number, dy: number, c: string, o: number, l?: string, key?: string) => {
    const lab = s.cells?.[0] ?? s.pts?.[0] ?? [0, 0];
    return <g key={key} opacity={o}>
      {s.cells?.map(([a, b], j) => <rect key={j} x={ox + (a + dx) * u} y={oy + (b + dy) * u} width={u} height={u} fill={c} fillOpacity=".85" stroke={dark ? "#0b1324" : "#0f172a"} strokeOpacity=".35" strokeWidth="1.5" />)}
      {s.pts && <polygon points={s.pts.map(([a, b]) => `${ox + (a + dx) * u},${oy + (b + dy) * u}`).join(" ")} fill={c} fillOpacity=".8" stroke={dark ? "#e2e8f0" : "#0f172a"} strokeWidth="2.5" />}
      {l && <Txt x={ox + (lab[0] + dx + (s.cells ? 0.5 : 0.6)) * u} y={oy + (lab[1] + dy + (s.cells ? 0.5 : 0.6)) * u} s={fs} c={dark ? "#0b1324" : "#0f172a"} w={900}>{l}</Txt>}
    </g>;
  };
  const mv = p.move, ms = mv ? p.shapes[mv.i] : undefined;
  const kx = ez((T - 1) / 1.4), ky = ez((T - 2.6) / 1.4);
  const anchor: Pt | undefined = ms ? (ms.cells ? [ms.cells[0][0], ms.cells[0][1]] : ms.pts?.[0]) : undefined;
  return (
    <g>
      {p.title && <Txt x={x + w / 2} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      {[...Array(p.w + 1)].map((_, i) => <line key={`v${i}`} x1={ox + i * u} x2={ox + i * u} y1={oy} y2={oy + p.h * u} stroke={gl} strokeWidth="1.5" />)}
      {[...Array(p.h + 1)].map((_, i) => <line key={`h${i}`} x1={ox} x2={ox + p.w * u} y1={oy + i * u} y2={oy + i * u} stroke={gl} strokeWidth="1.5" />)}
      {p.dots?.map(([a, b], i) => <circle key={i} cx={ox + a * u} cy={oy + b * u} r={u * 0.16} fill={ORANGE} />)}
      {p.shapes.map((s, i) => shape(s, 0, 0, s.c ?? cols[i % cols.length], 1, s.l, `s${i}`))}
      {ms && mv && anchor && <g>
        {shape(ms, mv.dx * kx, mv.dy * ky, "#5cbf86", ez((T - 0.8) / 0.4), ms.l ? `${ms.l}′` : undefined)}
        <line x1={ox + anchor[0] * u} y1={oy + anchor[1] * u} x2={ox + (anchor[0] + mv.dx * kx) * u} y2={oy + anchor[1] * u} stroke={RED} strokeWidth="3.5" strokeDasharray="9 6" />
        {ky > 0 && <line x1={ox + (anchor[0] + mv.dx) * u} y1={oy + anchor[1] * u} x2={ox + (anchor[0] + mv.dx) * u} y2={oy + (anchor[1] + mv.dy * ky) * u} stroke={RED} strokeWidth="3.5" strokeDasharray="9 6" />}
        {[[anchor[0], anchor[1]], [anchor[0] + mv.dx * kx, anchor[1] + mv.dy * ky]].map(([a, b], j) => <circle key={j} cx={ox + a * u} cy={oy + b * u} r={u * 0.15} fill={RED} />)}
      </g>}
      {p.axes && <g>
        <line x1={ox} y1={oy + p.h * u} x2={ox + p.w * u + u * 0.4} y2={oy + p.h * u} stroke={ink} strokeWidth="3" />
        <line x1={ox} y1={oy + p.h * u} x2={ox} y2={oy - u * 0.4} stroke={ink} strokeWidth="3" />
        {[...Array(p.w + 1)].map((_, i) => <Txt key={`xa${i}`} x={ox + i * u} y={oy + p.h * u + fs * 0.8} s={fs * 0.7} c={ink} w={600}>{i}</Txt>)}
        {[...Array(p.h)].map((_, i) => <Txt key={`ya${i}`} x={ox - fs * 0.7} y={oy + (p.h - i - 1) * u} s={fs * 0.7} c={ink} w={600}>{i + 1}</Txt>)}
      </g>}
    </g>
  );
}

/* ---------------------------------------------------------------- prisms and pyramids */
function Gsolid({ p, x, y, w, h, T, ink, dark }: { p: Extract<GeoSpec, { kind: "gsolid" }>; x: number; y: number; w: number; h: number; T: number; ink: string; dark: boolean }) {
  const top = p.title ? 40 : 0, fs = Math.max(18, Math.min(30, h / 15));
  const capH = p.hlt ? fs * 2.2 : 0;
  const H = (h - top - capH) * 0.52, R = Math.min(w * 0.3, H * 1.05), tilt = 0.42;
  const cx = x + w / 2, by = y + top + (h - top - capH) / 2 + H / 2 - R * tilt * 0.2;
  // turned a little from "a vertex straight in front", so that no two vertices stand one behind the other
  const th = [...Array(p.n)].map((_, i) => rad(110 + (i * 360) / p.n));
  const B: Pt[] = th.map((a) => [cx + R * Math.cos(a), by + R * tilt * Math.sin(a)]);
  const U: Pt[] = B.map(([a, b]) => [a, b - H]);
  const apex: Pt = [cx, by - H];
  const depth = th.map((a) => Math.sin(a)); // > 0 = nearer the viewer
  const xs = B.map((q) => q[0]), lft = xs.indexOf(Math.min(...xs)), rgt = xs.indexOf(Math.max(...xs));
  const back = (i: number) => depth[i] < -0.02 && i !== lft && i !== rgt;
  const c = p.c ?? "#a855f7", line = dark ? "#e9d5ff" : "#4c1d95";
  const k = ez(T / 0.7);
  const hl = p.hl ?? [], step = 1.6, cur = hl.length ? Math.min(hl.length - 1, Math.floor(Math.max(0, T - 1) / step)) : -1;
  const on = cur >= 0 && T > 1 ? hl[cur] : undefined, ko = cur >= 0 ? ez((T - 1 - cur * step) / 0.4) : 0;
  const poly = (P: Pt[]) => P.map((q) => q.join(",")).join(" ");
  const edges: { a: Pt; b: Pt; hid: boolean }[] = [];
  for (let i = 0; i < p.n; i++) {
    const j = (i + 1) % p.n;
    edges.push({ a: B[i], b: B[j], hid: back(i) && back(j) || (depth[i] + depth[j] < -0.2 && (back(i) || back(j))) });
    if (p.type === "prism") { edges.push({ a: U[i], b: U[j], hid: false }); edges.push({ a: B[i], b: U[i], hid: back(i) }); }
    else edges.push({ a: B[i], b: apex, hid: back(i) });
  }
  const front = depth.indexOf(Math.max(...depth));
  const fj = depth[(front + 1) % p.n] >= depth[(front - 1 + p.n) % p.n] ? (front + 1) % p.n : (front - 1 + p.n) % p.n;
  const face: Pt[] = p.type === "prism" ? [B[front], B[fj], U[fj], U[front]] : [B[front], B[fj], apex];
  const ed = p.type === "prism" ? [B[front], U[front]] : [B[front], apex];
  const vx = p.type === "prism" ? U[front] : apex;
  return (
    <g opacity={k}>
      {p.title && <Txt x={cx} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      <polygon points={poly(B)} fill={c} fillOpacity={on === "base" ? 0.75 * ko + 0.15 : 0.15} />
      {p.type === "prism" && <polygon points={poly(U)} fill={c} fillOpacity={on === "base" ? 0.75 * ko + 0.15 : 0.22} />}
      {[...Array(p.n)].map((_, i) => { const j = (i + 1) % p.n; return <polygon key={i} points={poly(p.type === "prism" ? [B[i], B[j], U[j], U[i]] : [B[i], B[j], apex])} fill={c} fillOpacity=".1" />; })}
      {on === "face" && <polygon points={poly(face)} fill={YEL} fillOpacity={0.7 * ko} stroke={ORANGE} strokeWidth="4" />}
      {edges.map((e, i) => <line key={i} x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} stroke={line} strokeWidth={e.hid ? 2.5 : 4} strokeDasharray={e.hid ? "9 7" : undefined} strokeLinecap="round" />)}
      {on === "edge" && <line x1={ed[0][0]} y1={ed[0][1]} x2={ed[1][0]} y2={ed[1][1]} stroke={ORANGE} strokeWidth={10 * ko} strokeLinecap="round" />}
      {on === "vertex" && <circle cx={vx[0]} cy={vx[1]} r={14 * ko} fill={RED} stroke="#fff" strokeWidth="3" />}
      {p.hlt && cur >= 0 && T > 1 && p.hlt[cur] && <g opacity={ko}><Txt x={cx} y={y + h - capH / 2} s={fs * 1.05} c={dark ? YEL : "#b45309"} w={900} ar>{p.hlt[cur]}</Txt></g>}
      {void ink}
    </g>
  );
}

/* ---------------------------------------------------------------- lines cut by a transversal */
function Gtrans({ p, x, y, w, h, T, ink, dark }: { p: Extract<GeoSpec, { kind: "gtrans" }>; x: number; y: number; w: number; h: number; T: number; ink: string; dark: boolean }) {
  const top = y + (p.title ? 44 : 10), bot = y + h - 10, L = x + 14, R = x + w - 14, cx = (L + R) / 2;
  const fs = Math.max(18, Math.min(28, (bot - top) / 12));
  const k = ez(T / 0.8), kt = ez((T - 0.7) / 0.7);
  const col = dark ? "#93c5fd" : "#1d4ed8", tcol = dark ? "#fcd34d" : "#b45309";
  const cols = ["#e0393e", "#16a34a", "#a855f7", "#f28c28", "#0ea5e9", "#db2777"];
  const ln = (i: number) => { const a = p.lines[i]; const m = Math.tan(rad(a.ang ?? 0)); const y0 = top + (bot - top) * a.y; return { y0, m }; };
  const lineY = (i: number, X: number) => { const { y0, m } = ln(i); return y0 - m * (X - cx); };
  const tr = (j: number) => { const t = p.trans[j]; return { x1: L + (R - L) * t.t, x2: L + (R - L) * t.b }; };
  const cross = (i: number, j: number): Pt => {
    const { y0, m } = ln(i), { x1, x2 } = tr(j), H = bot - top;
    // x = x1 + (x2 − x1) s ; y = top + H s = y0 − m (x − cx)
    const s = (y0 + m * cx - m * x1 - top) / (H + m * (x2 - x1));
    return [x1 + (x2 - x1) * s, top + H * s];
  };
  const unit = (dx: number, dy: number): Pt => { const n = Math.hypot(dx, dy) || 1; return [dx / n, dy / n]; };
  return (
    <g>
      {p.title && <Txt x={x + w / 2} y={y + 20} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      {p.lines.map((a, i) => {
        const xe = L + (R - L) * k;
        const ux = unit(1, -Math.tan(rad(a.ang ?? 0)));
        const ax = L + (R - L) * 0.12, ay = lineY(i, ax);
        return <g key={"l" + i}>
          <line x1={L} y1={lineY(i, L)} x2={xe} y2={lineY(i, xe)} stroke={col} strokeWidth="4" strokeLinecap="round" />
          {k > 0.95 && <path d={`M${R} ${lineY(i, R)} l${-14 * ux[0] - 7 * ux[1]} ${-14 * ux[1] + 7 * ux[0]} l${14 * ux[1]} ${-14 * ux[0]} Z`} fill={col} />}
          {k > 0.95 && <path d={`M${L} ${lineY(i, L)} l${14 * ux[0] - 7 * ux[1]} ${14 * ux[1] + 7 * ux[0]} l${14 * ux[1]} ${-14 * ux[0]} Z`} fill={col} />}
          {k > 0.95 && (a.par ?? 0) > 0 && Array.from({ length: a.par! }, (_, j) => {
            const px = ax + j * 12 * ux[0], py = ay + j * 12 * ux[1];
            return <path key={j} d={`M${px - 9 * ux[0] - 7 * ux[1]} ${py - 9 * ux[1] + 7 * ux[0]} L${px} ${py} L${px - 9 * ux[0] + 7 * ux[1]} ${py - 9 * ux[1] - 7 * ux[0]}`} fill="none" stroke={col} strokeWidth="3.5" strokeLinejoin="round" />;
          })}
          {a.l && <Txt x={R - 4} y={lineY(i, R - 4) - fs * 0.9} s={fs} c={col} a="end">{a.l}</Txt>}
        </g>;
      })}
      {p.trans.map((t, j) => {
        const { x1, x2 } = tr(j), xe = x1 + (x2 - x1) * kt, ye = top + (bot - top) * kt;
        return <g key={"t" + j}>
          <line x1={x1} y1={top} x2={xe} y2={ye} stroke={tcol} strokeWidth="4" strokeLinecap="round" />
          {t.l && kt > 0.9 && <Txt x={x1 + (x1 < x2 ? -fs : fs) * 0.9} y={top + fs * 0.6} s={fs} c={tcol}>{t.l}</Txt>}
        </g>;
      })}
      {(p.angs ?? []).map((a, n) => {
        const o = ez((T - 1.6 - n * 0.45) / 0.45);
        if (o <= 0) return null;
        const [px, py] = cross(a.at[0], a.at[1]);
        const { x1, x2 } = tr(a.at[1]);
        const dl = unit(1, -ln(a.at[0]).m), dt = unit(x1 - x2, top - bot); // line → right, transversal → up
        const A = { 1: [dl, dt], 2: [dt, [-dl[0], -dl[1]]], 3: [[-dl[0], -dl[1]], [-dt[0], -dt[1]]], 4: [[-dt[0], -dt[1]], dl] }[a.q] as [Pt, Pt];
        const bis = unit(A[0][0] + A[1][0], A[0][1] + A[1][1]);
        const c = a.c ?? (a.hl ? cols[n % cols.length] : ink), r = fs * 1.5;
        const show = a.hl || a.c;
        const p1: Pt = [px + A[0][0] * r, py + A[0][1] * r], p2: Pt = [px + A[1][0] * r, py + A[1][1] * r];
        const cr = A[0][0] * A[1][1] - A[0][1] * A[1][0];
        return <g key={"a" + n} opacity={o}>
          {show && !a.right && <path d={`M${px} ${py} L${p1[0]} ${p1[1]} A${r} ${r} 0 0 ${cr > 0 ? 1 : 0} ${p2[0]} ${p2[1]} Z`} fill={c} fillOpacity=".22" stroke={c} strokeWidth="3" />}
          {a.right && (() => { const s2 = fs * 0.7, q1: Pt = [px + A[0][0] * s2, py + A[0][1] * s2], q2: Pt = [px + A[1][0] * s2, py + A[1][1] * s2];
            return <path d={`M${q1[0]} ${q1[1]} L${q1[0] + q2[0] - px} ${q1[1] + q2[1] - py} L${q2[0]} ${q2[1]}`} fill="none" stroke={c} strokeWidth="3" />; })()}
          {a.l && <Txt x={px + bis[0] * fs * (show ? 2.5 : a.right ? 1.9 : 1.35)} y={py + bis[1] * fs * (show ? 2.5 : a.right ? 1.9 : 1.35)} s={fs * (show ? 1.05 : 0.85)} c={show ? c : (dark ? "#cbd5e1" : "#334155")} w={show ? 900 : 700}>{a.l}</Txt>}
        </g>;
      })}
    </g>
  );
}

export function GeoFig({ p, x, y, w, h, t, dark }: { p: GeoSpec; x: number; y: number; w: number; h: number; t?: number; dark?: boolean }) {
  const T = t ?? 1e9, ink = dark ? "#e2e8f0" : "#0f172a", d = !!dark;
  if (p.kind === "gang") return <Gang p={p} x={x} y={y} w={w} h={h} T={T} ink={ink} dark={d} />;
  if (p.kind === "gpoly") return <Gpoly p={p} x={x} y={y} w={w} h={h} T={T} ink={ink} dark={d} />;
  if (p.kind === "ggrid") return <Ggrid p={p} x={x} y={y} w={w} h={h} T={T} ink={ink} dark={d} />;
  if (p.kind === "gtrans") return <Gtrans p={p} x={x} y={y} w={w} h={h} T={T} ink={ink} dark={d} />;
  if (p.kind === "gcubes" || p.kind === "gviews" || p.kind === "gprism" || p.kind === "ground") return <Geo3Fig p={p} x={x} y={y} w={w} h={h} T={T} dark={d} />;
  return <Gsolid p={p} x={x} y={y} w={w} h={h} T={T} ink={ink} dark={d} />;
}
