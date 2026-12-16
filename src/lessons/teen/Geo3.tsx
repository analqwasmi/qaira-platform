"use client";
/* Grade 8 three-dimensional pictures for teen/Geo.tsx, drawn into a box (x, y, w, h), light on a white card or dark on
 * the film studio; t (seconds) animates them.
 *   gcubes: unit cubes [x, y, z] (x comes toward the viewer on the left, y on the right, z up) drawn in isometric
 *           view on dot paper; a cube may carry its own colour ([x, y, z, "#e0393e"]); plane = a see-through plane of
 *           symmetry x = at or y = at, drawn between the cubes behind it and the cubes in front of it.
 *   gviews: the same cubes as the three views on square paper: front (seen from x), top, side (seen from y), with the
 *           thick lines where the depth changes, like the book's المسقط الأماميّ والعلويّ والجانبيّ.
 *   gprism: a prism from its cross-section (pts in units, y up) pulled back d units in oblique view; sides label the
 *           edges of the cross-section, dl the length, right marks right angles, shade lights up the cross-section B.
 *   ground: a cylinder, cone, sphere, hemisphere or a cone with a hemisphere on it (icecream), with the radius,
 *           height, slant and diameter labels; cut = a plane across (h) or down through the axis (v) and the section
 *           it makes; axis = the axis of revolution. */
import type { ReactNode } from "react";

type Pt = [number, number];
export type G3Spec =
  | { kind: "gcubes"; cubes: (number | string)[][]; dots?: boolean; plane?: { axis: "x" | "y"; at: number }; c?: string; title?: string }
  | { kind: "gviews"; cubes: (number | string)[][]; only?: ("front" | "top" | "side")[]; title?: string }
  | { kind: "gprism"; pts: Pt[]; d: number; sides?: (string | null)[]; dl?: string; right?: number[]; shade?: boolean; c?: string; title?: string }
  | { kind: "ground"; type: "cylinder" | "cone" | "sphere" | "hemisphere" | "icecream"; r?: number; hgt?: number; rl?: string; hl?: string; sl?: string; dl?: string;
      cut?: "h" | "v"; axis?: boolean; great?: boolean; c?: string; title?: string };
export const G3_KINDS = ["gcubes", "gviews", "gprism", "ground"];

const RED = "#e0393e", GRN = "#16a34a";
const cl = (v: number) => Math.max(0, Math.min(1, v));
const ez = (v: number) => 1 - Math.pow(1 - cl(v), 3);
const C30 = Math.cos(Math.PI / 6);
const poly = (P: Pt[]) => P.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

function Txt({ x, y, s, c, children, a = "middle", w = 800, ar }: { x: number; y: number; s: number; c: string; children: ReactNode; a?: "start" | "middle" | "end"; w?: number; ar?: boolean }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} direction={ar ? "rtl" : "ltr"} dominantBaseline="central" style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>{children}</text>;
}

/** mix a #rrggbb colour with white (k > 0) or black (k < 0) */
function tint(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16), ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const m = ch.map((v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)));
  return "#" + m.map((v) => v.toString(16).padStart(2, "0")).join("");
}

function inside(P: Pt[], q: Pt) {
  let r = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i], [xj, yj] = P[j];
    if (yi > q[1] !== yj > q[1] && q[0] < ((xj - xi) * (q[1] - yi)) / (yj - yi) + xi) r = !r;
  }
  return r;
}

type Cube = { x: number; y: number; z: number; c?: string };
const toCubes = (cs: (number | string)[][]): Cube[] => cs.map((q) => ({ x: +q[0], y: +q[1], z: +q[2], c: typeof q[3] === "string" ? (q[3] as string) : undefined }));

/* ---------------------------------------------------------------- isometric cubes */
function Gcubes({ p, x, y, w, h, T, dark }: { p: Extract<G3Spec, { kind: "gcubes" }>; x: number; y: number; w: number; h: number; T: number; dark: boolean }) {
  const top = p.title ? 40 : 0, fs = Math.max(18, Math.min(28, h / 15));
  const cubes = toCubes(p.cubes);
  const has = new Set(cubes.map((c) => `${c.x},${c.y},${c.z}`));
  const iso = (X: number, Y: number, Z: number): Pt => [(Y - X) * C30, (X + Y) / 2 - Z];
  const all: Pt[] = [];
  cubes.forEach((c) => { for (const dx of [0, 1]) for (const dy of [0, 1]) for (const dz of [0, 1]) all.push(iso(c.x + dx, c.y + dy, c.z + dz)); });
  if (p.plane) {
    const ys = cubes.map((c) => (p.plane!.axis === "x" ? c.y : c.x)), zmax = Math.max(...cubes.map((c) => c.z)) + 1.6;
    const lo = Math.min(...ys) - 0.8, hi = Math.max(...ys) + 1.8;
    for (const a of [lo, hi]) for (const z of [-0.3, zmax]) all.push(p.plane.axis === "x" ? iso(p.plane.at, a, z) : iso(a, p.plane.at, z));
  }
  const X0 = Math.min(...all.map((q) => q[0])), X1 = Math.max(...all.map((q) => q[0])), Y0 = Math.min(...all.map((q) => q[1])), Y1 = Math.max(...all.map((q) => q[1]));
  const pad = fs * 1.6, s = Math.min(64, (w - 2 * pad) / Math.max(1, X1 - X0), (h - top - 2 * pad) / Math.max(1, Y1 - Y0));
  const ox = x + w / 2 - ((X0 + X1) / 2) * s, oy = y + top + (h - top) / 2 - ((Y0 + Y1) / 2) * s;
  const P = (X: number, Y: number, Z: number): Pt => { const q = iso(X, Y, Z); return [ox + q[0] * s, oy + q[1] * s]; };
  const base = p.c ?? "#fde68a", edge = dark ? "#1e293b" : "#1e3a8a";
  const k = ez(T / 0.6);
  const order = [...cubes].sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);
  const drawCube = (c: Cube, i: number) => {
    const col = c.c ?? base, out: ReactNode[] = [];
    const kk = ez((T - 0.15 - i * 0.04) / 0.35);
    if (!has.has(`${c.x},${c.y},${c.z + 1}`)) out.push(<polygon key="t" points={poly([P(c.x, c.y, c.z + 1), P(c.x + 1, c.y, c.z + 1), P(c.x + 1, c.y + 1, c.z + 1), P(c.x, c.y + 1, c.z + 1)])} fill={c.c ? tint(col, 0.25) : "#ffffff"} stroke={edge} strokeWidth="2" strokeLinejoin="round" />);
    if (!has.has(`${c.x + 1},${c.y},${c.z}`)) out.push(<polygon key="l" points={poly([P(c.x + 1, c.y, c.z), P(c.x + 1, c.y + 1, c.z), P(c.x + 1, c.y + 1, c.z + 1), P(c.x + 1, c.y, c.z + 1)])} fill={col} stroke={edge} strokeWidth="2" strokeLinejoin="round" />);
    if (!has.has(`${c.x},${c.y + 1},${c.z}`)) out.push(<polygon key="r" points={poly([P(c.x, c.y + 1, c.z), P(c.x + 1, c.y + 1, c.z), P(c.x + 1, c.y + 1, c.z + 1), P(c.x, c.y + 1, c.z + 1)])} fill={c.c ? tint(col, -0.15) : "#ffffff"} stroke={edge} strokeWidth="2" strokeLinejoin="round" />);
    return <g key={`${c.x},${c.y},${c.z}`} opacity={kk}>{out}</g>;
  };
  const dots: ReactNode[] = [];
  if (p.dots !== false) {
    const L = x + 6, R = x + w - 6, Tp = y + top + 4, B = y + h - 4;
    const u0 = Math.floor((L - ox) / (C30 * s)), u1 = Math.ceil((R - ox) / (C30 * s));
    for (let u = u0; u <= u1; u++) {
      const X = ox + u * C30 * s;
      const n0 = Math.floor((Tp - oy) / s - u / 2), n1 = Math.ceil((B - oy) / s - u / 2);
      for (let n = n0; n <= n1; n++) { const Y = oy + (u / 2 + n) * s; if (Y > Tp && Y < B) dots.push(<circle key={`${u},${n}`} cx={X} cy={Y} r={2.2} fill={dark ? "#475569" : "#93c5fd"} />); }
    }
  }
  let plane: ReactNode = null, behind = order, front: Cube[] = [];
  if (p.plane) {
    const pl = p.plane, zmax = Math.max(...cubes.map((c) => c.z)) + 1.6;
    const ys = cubes.map((c) => (pl.axis === "x" ? c.y : c.x)), lo = Math.min(...ys) - 0.8, hi = Math.max(...ys) + 1.8;
    const Q = pl.axis === "x" ? [P(pl.at, lo, -0.3), P(pl.at, hi, -0.3), P(pl.at, hi, zmax), P(pl.at, lo, zmax)] : [P(lo, pl.at, -0.3), P(hi, pl.at, -0.3), P(hi, pl.at, zmax), P(lo, pl.at, zmax)];
    plane = <polygon points={poly(Q)} fill="#bef264" fillOpacity=".45" stroke="#65a30d" strokeWidth="2" opacity={ez((T - 0.3) / 0.5)} />;
    behind = order.filter((c) => (pl.axis === "x" ? c.x : c.y) < pl.at);
    front = order.filter((c) => (pl.axis === "x" ? c.x : c.y) >= pl.at);
  }
  return (
    <g opacity={k}>
      {p.title && <Txt x={x + w / 2} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      {dots}
      {behind.map((c) => drawCube(c, order.indexOf(c)))}
      {plane}
      {front.map((c) => drawCube(c, order.indexOf(c)))}
    </g>
  );
}

/* ---------------------------------------------------------------- the three views */
function Gviews({ p, x, y, w, h, T, dark }: { p: Extract<G3Spec, { kind: "gviews" }>; x: number; y: number; w: number; h: number; T: number; dark: boolean }) {
  const top = p.title ? 40 : 0, fs = Math.max(18, Math.min(26, h / 15));
  const cubes = toCubes(p.cubes);
  const xs = cubes.map((c) => c.x), ys = cubes.map((c) => c.y), zs = cubes.map((c) => c.z);
  const [xa, xb, ya, yb, za, zb] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys), Math.min(...zs), Math.max(...zs)];
  // each view: a map from (col,row) to the depth of the nearest cube there
  type View = { key: "front" | "top" | "side"; name: string; nc: number; nr: number; d: Map<string, number> };
  const mk = (key: View["key"], name: string, nc: number, nr: number, f: (c: Cube) => [number, number, number]): View => {
    const d = new Map<string, number>();
    cubes.forEach((c) => { const [cc, rr, dd] = f(c); const k = `${cc},${rr}`; d.set(k, Math.max(d.get(k) ?? -1e9, dd)); });
    return { key, name, nc, nr, d };
  };
  const all: View[] = [
    mk("front", "المسقطُ الأماميّ", yb - ya + 1, zb - za + 1, (c) => [c.y - ya, zb - c.z, c.x]),
    mk("top", "المسقطُ العلويّ", yb - ya + 1, xb - xa + 1, (c) => [c.y - ya, c.x - xa, c.z]),
    mk("side", "المسقطُ الجانبيّ", xb - xa + 1, zb - za + 1, (c) => [xb - c.x, zb - c.z, c.y]),
  ];
  const views = p.only ? all.filter((v) => p.only!.includes(v.key)) : all;
  const n = views.length, cw = w / n, lh = fs * 2;
  const cell = Math.min(46, ...views.map((v) => Math.min((cw - fs * 1.5) / (v.nc + 2), (h - top - lh - 10) / (v.nr + 2))));
  const grid = dark ? "#334155" : "#bae6fd", ink = dark ? "#e2e8f0" : "#1e3a8a", fill = dark ? "#1e3a8a" : "#e0f2fe";
  return (
    <g>
      {p.title && <Txt x={x + w / 2} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      {views.map((v, i) => {
        const k = ez((T - i * 0.5) / 0.6);
        const gx = x + cw * i + cw / 2 - ((v.nc + 2) * cell) / 2, gy = y + top + (h - top - lh) / 2 - ((v.nr + 2) * cell) / 2;
        const out: ReactNode[] = [];
        for (let c = 0; c <= v.nc + 2; c++) out.push(<line key={`gc${c}`} x1={gx + c * cell} y1={gy} x2={gx + c * cell} y2={gy + (v.nr + 2) * cell} stroke={grid} strokeWidth="1.5" />);
        for (let r = 0; r <= v.nr + 2; r++) out.push(<line key={`gr${r}`} x1={gx} y1={gy + r * cell} x2={gx + (v.nc + 2) * cell} y2={gy + r * cell} stroke={grid} strokeWidth="1.5" />);
        const X = (c: number) => gx + (c + 1) * cell, Y = (r: number) => gy + (r + 1) * cell;
        v.d.forEach((_, key) => { const [c, r] = key.split(",").map(Number); out.push(<rect key={`f${key}`} x={X(c)} y={Y(r)} width={cell} height={cell} fill={fill} />); });
        // a thick line where a filled cell meets an empty one or a cell at another depth
        const dd = (c: number, r: number) => v.d.get(`${c},${r}`);
        for (let c = -1; c <= v.nc; c++) for (let r = -1; r <= v.nr; r++) {
          const a = dd(c, r), bR = dd(c + 1, r), bD = dd(c, r + 1);
          if (a !== bR && (a !== undefined || bR !== undefined)) out.push(<line key={`v${c},${r}`} x1={X(c + 1)} y1={Y(r)} x2={X(c + 1)} y2={Y(r + 1)} stroke={ink} strokeWidth="3.5" strokeLinecap="round" />);
          if (a !== bD && (a !== undefined || bD !== undefined)) out.push(<line key={`h${c},${r}`} x1={X(c)} y1={Y(r + 1)} x2={X(c + 1)} y2={Y(r + 1)} stroke={ink} strokeWidth="3.5" strokeLinecap="round" />);
        }
        return <g key={v.key} opacity={k}>{out}<Txt x={x + cw * i + cw / 2} y={y + h - lh / 2} s={fs * 0.95} c={dark ? "#fcd34d" : "#0369a1"} w={800} ar>{v.name}</Txt></g>;
      })}
    </g>
  );
}

/* ---------------------------------------------------------------- a prism from its cross-section */
function Gprism({ p, x, y, w, h, T, dark }: { p: Extract<G3Spec, { kind: "gprism" }>; x: number; y: number; w: number; h: number; T: number; dark: boolean }) {
  const top = p.title ? 40 : 0, fs = Math.max(18, Math.min(27, h / 15));
  const ang = (35 * Math.PI) / 180, kd = 0.55;
  const off: Pt = [p.d * kd * Math.cos(ang), -p.d * kd * Math.sin(ang)];
  const raw = p.pts.map(([a, b]) => [a, -b] as Pt);
  const all = [...raw, ...raw.map(([a, b]) => [a + off[0], b + off[1]] as Pt)];
  const X0 = Math.min(...all.map((q) => q[0])), X1 = Math.max(...all.map((q) => q[0])), Y0 = Math.min(...all.map((q) => q[1])), Y1 = Math.max(...all.map((q) => q[1]));
  const pad = fs * 2.6, s = Math.min((w - 2 * pad) / (X1 - X0), (h - top - 2 * pad) / (Y1 - Y0));
  const ox = x + w / 2 - ((X0 + X1) / 2) * s, oy = y + top + (h - top) / 2 - ((Y0 + Y1) / 2) * s;
  const F: Pt[] = raw.map(([a, b]) => [ox + a * s, oy + b * s]);
  const Bk: Pt[] = F.map(([a, b]) => [a + off[0] * s, b + off[1] * s]);
  const n = F.length, c = p.c ?? "#3d8bff", line = dark ? "#bfdbfe" : "#1d4ed8", ink = dark ? "#e2e8f0" : "#0f172a";
  const hidB = Bk.map((q) => inside(F, q));
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const k = ez(T / 0.6), kl = ez((T - 0.6) / 0.6);
  // the outward side of edge i, from the turning of the cross-section
  const area = F.reduce((a, q, i) => a + q[0] * F[(i + 1) % n][1] - F[(i + 1) % n][0] * q[1], 0);
  // the centre of the cross-section's area, where B goes
  const cen: Pt = F.reduce((a, q, i) => { const r = F[(i + 1) % n], c2 = q[0] * r[1] - r[0] * q[1]; return [a[0] + (q[0] + r[0]) * c2 / (3 * area), a[1] + (q[1] + r[1]) * c2 / (3 * area)]; }, [0, 0] as Pt);
  const out: ReactNode[] = [];
  out.push(<polygon key="bk" points={poly(Bk)} fill={c} fillOpacity=".08" />);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; out.push(<polygon key={`s${i}`} points={poly([F[i], F[j], Bk[j], Bk[i]])} fill={c} fillOpacity=".1" />); }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, hid = inside(F, mid(Bk[i], Bk[j])) || (hidB[i] && hidB[j]);
    out.push(<line key={`be${i}`} x1={Bk[i][0]} y1={Bk[i][1]} x2={Bk[j][0]} y2={Bk[j][1]} stroke={line} strokeWidth={hid ? 2.2 : 3.5} strokeDasharray={hid ? "8 7" : undefined} strokeLinecap="round" />);
    const hl = hidB[i] || inside(F, mid(F[i], Bk[i]));
    out.push(<line key={`le${i}`} x1={F[i][0]} y1={F[i][1]} x2={Bk[i][0]} y2={Bk[i][1]} stroke={line} strokeWidth={hl ? 2.2 : 3.5} strokeDasharray={hl ? "8 7" : undefined} strokeLinecap="round" />);
  }
  out.push(<polygon key="fr" points={poly(F)} fill={p.shade ? "#fde68a" : c} fillOpacity={p.shade ? 0.85 : 0.2} stroke={line} strokeWidth="3.5" strokeLinejoin="round" />);
  (p.right ?? []).forEach((i) => {
    const v = F[i], a = F[(i + 1) % n], b = F[(i - 1 + n) % n], q = Math.min(16, s * 0.35);
    const u = [(a[0] - v[0]) / Math.hypot(a[0] - v[0], a[1] - v[1]), (a[1] - v[1]) / Math.hypot(a[0] - v[0], a[1] - v[1])];
    const t = [(b[0] - v[0]) / Math.hypot(b[0] - v[0], b[1] - v[1]), (b[1] - v[1]) / Math.hypot(b[0] - v[0], b[1] - v[1])];
    out.push(<path key={`r${i}`} d={`M${v[0] + u[0] * q} ${v[1] + u[1] * q} L${v[0] + (u[0] + t[0]) * q} ${v[1] + (u[1] + t[1]) * q} L${v[0] + t[0] * q} ${v[1] + t[1] * q}`} fill="none" stroke={RED} strokeWidth="2.5" />);
  });
  const labels: ReactNode[] = [];
  (p.sides ?? []).forEach((l, i) => {
    if (!l) return;
    const a = F[i], b = F[(i + 1) % n], m = mid(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L;
    if (area < 0) { nx = -nx; ny = -ny; }
    labels.push(<Txt key={`sl${i}`} x={m[0] + nx * fs * 1.25} y={m[1] + ny * fs * 1.0} s={fs * 0.92} c={ink} w={800}>{l}</Txt>);
  });
  if (p.dl) {
    // the length on the lateral edge furthest right and low
    let bi = 0;
    F.forEach((q, i) => { if (!hidB[i] && q[0] - q[1] * 0.3 > F[bi][0] - F[bi][1] * 0.3) bi = i; });
    const m = mid(F[bi], Bk[bi]);
    labels.push(<Txt key="dl" x={m[0] + fs * 1.3} y={m[1] + fs * 0.7} s={fs * 0.92} c={ink} w={800}>{p.dl}</Txt>);
  }
  return (
    <g>
      {p.title && <Txt x={x + w / 2} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      <g opacity={k}>{out}</g>
      <g opacity={kl}>{labels}{p.shade && <Txt x={cen[0]} y={cen[1]} s={fs * 1.1} c="#92400e" w={900}>B</Txt>}</g>
    </g>
  );
}

/* ---------------------------------------------------------------- round solids */
function Ground({ p, x, y, w, h, T, dark }: { p: Extract<G3Spec, { kind: "ground" }>; x: number; y: number; w: number; h: number; T: number; dark: boolean }) {
  const top = p.title ? 40 : 0, fs = Math.max(18, Math.min(27, h / 15));
  const c = p.c ?? "#3d8bff", line = dark ? "#bfdbfe" : "#1d4ed8", ink = dark ? "#e2e8f0" : "#0f172a";
  const t = p.type, avail = h - top - fs * 3;
  const hr = p.hgt && p.r ? p.hgt / p.r : t === "cylinder" ? 1.6 : t === "cone" ? 1.8 : t === "icecream" ? 2 : 1;
  const tilt = 0.3;
  // vertical extent in units of R
  const ext = t === "sphere" ? 2 : t === "hemisphere" ? 1 + tilt : t === "icecream" ? hr + 1 : hr + 2 * tilt;
  const R = Math.min(w * 0.26, avail / ext), cx = x + w / 2;
  const cy0 = y + top + fs * 1.5 + (avail - ext * R) / 2; // top of the picture
  const k = ez(T / 0.6), kl = ez((T - 0.6) / 0.6), kc = ez((T - 1.2) / 0.6);
  const ry = R * tilt, out: ReactNode[] = [], lab: ReactNode[] = [];
  const ell = (cy: number, back: "solid" | "dash" | "none", key: string, fillO = 0) => [
    fillO > 0 ? <ellipse key={key + "f"} cx={cx} cy={cy} rx={R} ry={ry} fill={c} fillOpacity={fillO} /> : null,
    <path key={key + "f1"} d={`M${cx - R} ${cy} A${R} ${ry} 0 0 0 ${cx + R} ${cy}`} fill="none" stroke={line} strokeWidth="3.5" />,
    back === "none" ? null : <path key={key + "b"} d={`M${cx - R} ${cy} A${R} ${ry} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={line} strokeWidth={back === "dash" ? 2.2 : 3.5} strokeDasharray={back === "dash" ? "8 7" : undefined} />,
  ];
  const lbl = (xx: number, yy: number, s: string | undefined, key: string, col = ink) => s ? lab.push(<Txt key={key} x={xx} y={yy} s={fs * 0.95} c={col} w={800}>{s}</Txt>) : null;
  let mid = 0, ctr: Pt = [cx, 0], bodyTop = cy0, bodyBot = cy0;
  if (t === "cylinder") {
    const yt = cy0 + ry, yb = yt + hr * R;
    out.push(<path key="body" d={`M${cx - R} ${yt} L${cx - R} ${yb} A${R} ${ry} 0 0 0 ${cx + R} ${yb} L${cx + R} ${yt} Z`} fill={c} fillOpacity=".15" />);
    out.push(<line key="l" x1={cx - R} y1={yt} x2={cx - R} y2={yb} stroke={line} strokeWidth="3.5" />, <line key="r" x1={cx + R} y1={yt} x2={cx + R} y2={yb} stroke={line} strokeWidth="3.5" />);
    out.push(...ell(yt, "solid", "top", 0.25), ...ell(yb, "dash", "bot"));
    out.push(<line key="rad" x1={cx} y1={yt} x2={cx + R} y2={yt} stroke={RED} strokeWidth="3" />, <circle key="o" cx={cx} cy={yt} r={4.5} fill={ink} />);
    lbl(cx + R / 2, yt - fs * 0.8, p.rl, "rl"); lbl(cx + R + fs * 1.6, (yt + yb) / 2, p.hl, "hl"); lbl(cx, yt - ry - fs * 0.9, p.dl, "dl");
    mid = (yt + yb) / 2; ctr = [cx, yt]; bodyTop = yt; bodyBot = yb;
  } else if (t === "cone") {
    const ap = cy0, yb = cy0 + hr * R;
    out.push(<path key="body" d={`M${cx} ${ap} L${cx - R} ${yb} A${R} ${ry} 0 0 0 ${cx + R} ${yb} Z`} fill={c} fillOpacity=".15" />);
    out.push(<line key="l" x1={cx} y1={ap} x2={cx - R} y2={yb} stroke={line} strokeWidth="3.5" />, <line key="r" x1={cx} y1={ap} x2={cx + R} y2={yb} stroke={line} strokeWidth="3.5" />);
    out.push(...ell(yb, "dash", "bot"));
    out.push(<line key="h" x1={cx} y1={ap} x2={cx} y2={yb} stroke={line} strokeWidth="2.2" strokeDasharray="8 7" />, <line key="rad" x1={cx} y1={yb} x2={cx + R} y2={yb} stroke={RED} strokeWidth="3" />);
    out.push(<path key="ra" d={`M${cx} ${yb - 14} L${cx + 14} ${yb - 14} L${cx + 14} ${yb}`} fill="none" stroke={RED} strokeWidth="2.5" />, <circle key="o" cx={cx} cy={yb} r={4.5} fill={ink} />);
    lbl(cx + R / 2, yb + fs * 0.9, p.rl, "rl"); lbl(cx - fs * 1.4, (ap + yb) / 2 + fs, p.hl, "hl"); lbl(cx + R / 2 + fs * 1.6, (ap + yb) / 2, p.sl, "sl");
    mid = ap + (yb - ap) * 0.55; ctr = [cx, yb]; bodyTop = ap; bodyBot = yb;
  } else if (t === "sphere") {
    const cy = cy0 + R;
    out.push(<circle key="s" cx={cx} cy={cy} r={R} fill={c} fillOpacity=".18" stroke={line} strokeWidth="3.5" />);
    out.push(...ell(cy, "dash", "eq"));
    if (p.great) out.push(<ellipse key="gc" cx={cx} cy={cy} rx={R} ry={ry} fill="#f59e0b" fillOpacity=".3" />);
    out.push(<line key="rad" x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={RED} strokeWidth="3" />, <circle key="o" cx={cx} cy={cy} r={5} fill={ink} />);
    lbl(cx + R / 2, cy - fs * 0.8, p.rl, "rl");
    if (p.dl) { out.push(<line key="dia" x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={RED} strokeWidth="3" />); lbl(cx - R / 2, cy - fs * 0.8, p.dl, "dl"); }
    mid = cy; ctr = [cx, cy]; bodyTop = cy - R; bodyBot = cy + R;
  } else if (t === "hemisphere") {
    const cy = cy0 + ry;
    out.push(<path key="b" d={`M${cx - R} ${cy} A${R} ${R} 0 0 0 ${cx + R} ${cy}`} fill={c} fillOpacity=".18" stroke={line} strokeWidth="3.5" />);
    out.push(...ell(cy, "solid", "rim", 0.25));
    out.push(<line key="rad" x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={RED} strokeWidth="3" />, <circle key="o" cx={cx} cy={cy} r={5} fill={ink} />);
    lbl(cx + R / 2, cy - fs * 0.85, p.rl, "rl");
    mid = cy + R * 0.45; ctr = [cx, cy]; bodyTop = cy; bodyBot = cy + R;
  } else {
    // a cone with its tip down and a hemisphere on its base (the ice-cream cone, the spinning top)
    // hgt is the cone's height, so the tip sits hgt/r radii below the rim
    const cy = cy0 + R, tipY = cy + hr * R;
    out.push(<path key="hem" d={`M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill={c} fillOpacity=".18" stroke={line} strokeWidth="3.5" />);
    out.push(<path key="cone" d={`M${cx - R} ${cy} L${cx} ${tipY - R * 0} L${cx + R} ${cy}`} fill="#f59e0b" fillOpacity=".2" stroke={line} strokeWidth="3.5" strokeLinejoin="round" />);
    out.push(...ell(cy, "dash", "rim"));
    out.push(<line key="h" x1={cx} y1={cy} x2={cx} y2={tipY} stroke={line} strokeWidth="2.2" strokeDasharray="8 7" />, <line key="rad" x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={RED} strokeWidth="3" />, <circle key="o" cx={cx} cy={cy} r={5} fill={ink} />);
    lbl(cx + R / 2, cy - fs * 0.85, p.rl, "rl"); lbl(cx - fs * 1.5, (cy + tipY) / 2, p.hl, "hl"); lbl(cx + R / 2 + fs * 1.5, (cy + tipY) / 2 + fs * 0.4, p.sl, "sl");
    mid = cy; ctr = [cx, cy]; bodyTop = cy - R; bodyBot = tipY;
  }
  // a plane across the solid and the section it makes
  const cut: ReactNode[] = [];
  if (p.cut === "h") {
    const W = R * 1.6, D = R * 0.5;
    cut.push(<polygon key="pl" points={poly([[cx - W, mid + D], [cx + W - D, mid + D], [cx + W, mid - D], [cx - W + D, mid - D]])} fill="#a7f3d0" fillOpacity=".45" stroke={GRN} strokeWidth="2" />);
    let rr = R;
    if (t === "cone") rr = R * ((mid - bodyTop) / (bodyBot - bodyTop));
    if (t === "sphere") rr = R;
    cut.push(<ellipse key="sec" cx={cx} cy={mid} rx={rr} ry={rr * tilt} fill={RED} fillOpacity=".45" stroke={RED} strokeWidth="2.5" />);
  } else if (p.cut === "v") {
    const H0 = bodyTop - fs, H1 = bodyBot + fs;
    cut.push(<rect key="pl" x={cx - R * 1.35} y={H0} width={R * 2.7} height={H1 - H0} fill="#a7f3d0" fillOpacity=".35" stroke={GRN} strokeWidth="2" />);
    const sec = t === "cylinder" ? <rect key="sec" x={cx - R} y={bodyTop} width={2 * R} height={bodyBot - bodyTop} fill={RED} fillOpacity=".35" stroke={RED} strokeWidth="2.5" />
      : t === "cone" ? <polygon key="sec" points={poly([[cx, bodyTop], [cx - R, bodyBot], [cx + R, bodyBot]])} fill={RED} fillOpacity=".35" stroke={RED} strokeWidth="2.5" />
      : t === "sphere" ? <circle key="sec" cx={ctr[0]} cy={ctr[1]} r={R} fill={RED} fillOpacity=".3" stroke={RED} strokeWidth="2.5" />
      : <path key="sec" d={`M${cx - R} ${ctr[1]} A${R} ${R} 0 0 0 ${cx + R} ${ctr[1]} Z`} fill={RED} fillOpacity=".3" stroke={RED} strokeWidth="2.5" />;
    cut.push(sec);
  }
  const axis = p.axis ? [
    <line key="ax" x1={cx} y1={bodyTop - fs * 1.2} x2={cx} y2={bodyBot + fs * 1.2} stroke={RED} strokeWidth="2.5" strokeDasharray="10 6" />,
    <path key="rot" d={`M${cx - 22} ${bodyTop - fs * 0.9} A22 7 0 1 0 ${cx + 22} ${bodyTop - fs * 0.9}`} fill="none" stroke={RED} strokeWidth="2.5" />,
    <path key="rotH" d={`M${cx + 14} ${bodyTop - fs * 1.35} L${cx + 23} ${bodyTop - fs * 0.9} L${cx + 13} ${bodyTop - fs * 0.55}`} fill="none" stroke={RED} strokeWidth="2.5" />,
  ] : [];
  return (
    <g>
      {p.title && <Txt x={x + w / 2} y={y + 18} s={fs} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt>}
      <g opacity={k}>{out}</g>
      <g opacity={kc}>{cut}{axis}</g>
      <g opacity={kl}>{lab}</g>
    </g>
  );
}

export function Geo3Fig({ p, x, y, w, h, T, dark }: { p: G3Spec; x: number; y: number; w: number; h: number; T: number; dark: boolean }) {
  if (p.kind === "gcubes") return <Gcubes p={p} x={x} y={y} w={w} h={h} T={T} dark={dark} />;
  if (p.kind === "gviews") return <Gviews p={p} x={x} y={y} w={w} h={h} T={T} dark={dark} />;
  if (p.kind === "gprism") return <Gprism p={p} x={x} y={y} w={w} h={h} T={T} dark={dark} />;
  return <Ground p={p} x={x} y={y} w={w} h={h} T={T} dark={dark} />;
}
