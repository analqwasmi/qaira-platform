"use client";
/* Grades 5–8 geography shots of a lesson film, drawn from Natural Earth country shapes (world-atlas, public domain):
 *   geo: a real map, either a flat map of a region (bounds) or a turning globe (center). Countries light up one by one
 *        with their names, lines of latitude and longitude draw themselves in with their degrees, points (capitals,
 *        straits, canals) pop up with a label, and seas get their names in italics. */
import { geoEquirectangular, geoGraticule, geoOrthographic, geoPath, type GeoProjection } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import { useId } from "react";
import { Tx, ease } from "./G5Insert";

const topo = world as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const COUNTRIES = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
const LAND = feature(topo, topo.objects.land) as unknown as FeatureCollection;
const byName = (n: string) => COUNTRIES.features.filter((f) => f.properties.name === n);

export type GeoHl = { n: string | string[]; label?: string; c?: string; at?: [number, number] };
export type GeoLine = { lat?: number; lon?: number; label?: string; c?: string; dash?: boolean };
export type GeoMark = { at: [number, number]; label?: string; c?: string; icon?: string };
export type GeoSea = { at: [number, number]; label: string };
export type G5Prop9 = {
  kind: "geo";
  /** flat map of [[west, south], [east, north]], or a globe facing center ([lon, lat]) that turns by spin degrees a second */
  bounds?: [[number, number], [number, number]];
  center?: [number, number];
  spin?: number;
  hl?: GeoHl[];
  lines?: GeoLine[];
  /** a faint 10° or 30° grid behind */
  grid?: number;
  marks?: GeoMark[];
  seas?: GeoSea[];
  /** a road drawn in after the points, like a route in a maps app */
  route?: [number, number][];
  title?: string;
};
export type G5Prop9c = { kind: "compass"; center: string; n?: string; s?: string; e?: string; w?: string; title?: string };
export const G5_KINDS9 = ["geo", "compass"];

const PAL = ["#f59e0b", "#ec4899", "#22c55e", "#3b82f6", "#a855f7", "#ef4444", "#14b8a6", "#eab308"];
const GOLD = "#ffd27a";
const lineGeo = (l: GeoLine): Feature => ({
  type: "Feature", properties: {},
  geometry: { type: "LineString", coordinates: l.lat !== undefined
    ? Array.from({ length: 73 }, (_, i) => [-180 + i * 5, l.lat as number])
    : Array.from({ length: 37 }, (_, i) => [l.lon as number, -90 + i * 5]) },
});

function Compass({ p, t }: { p: G5Prop9c; t: number }) {
  const cx = 800, cy = 370;
  const dirs: [string | undefined, string, number, number][] = [[p.n, "الشمال", 0, -1], [p.e, "الشرق", 1, 0], [p.s, "الجنوب", 0, 1], [p.w, "الغرب", -1, 0]];
  return (
    <g>
      {p.title && <Tx x={800} y={128} s={38} c={GOLD}>{p.title}</Tx>}
      <circle cx={cx} cy={cy} r={86} fill="#f59e0b" fillOpacity=".9" stroke="#fff" strokeWidth="4" opacity={ease(t / 0.5)} />
      <Tx x={cx} y={cy} s={34} c="#1f1300">{p.center}</Tx>
      {dirs.map(([lab, dn, dx, dy], i) => {
        const k = ease((t - 0.7 - i * 0.8) / 0.6);
        if (!lab) return null;
        const x = cx + dx * 470, y = cy + dy * 170;
        const gx = dx ? 470 - 180 - 92 : 0, gy = dy ? 170 - 40 - 92 : 0;
        return <g key={i} opacity={k}>
          <line x1={cx + dx * 92} y1={cy + dy * 92} x2={cx + dx * (92 + gx * k)} y2={cy + dy * (92 + gy * k)} stroke="#e2e8f0" strokeWidth="5" />
          <rect x={x - 180} y={y - 40} width="360" height="80" rx="40" fill="#0b1226" fillOpacity=".85" stroke="#38bdf8" strokeWidth="2" />
          <Tx x={x} y={y - 12} s={22} c="#7dd3fc">{dn}</Tx>
          <Tx x={x} y={y + 16} s={28} c="#fff">{lab}</Tx>
        </g>;
      })}
    </g>
  );
}

export function G5Insert9(props: { p: G5Prop9 | G5Prop9c; t: number; dur: number }) {
  return props.p.kind === "compass" ? <Compass p={props.p} t={props.t} /> : <GeoMap p={props.p} t={props.t} />;
}

function GeoMap({ p, t }: { p: G5Prop9; t: number }) {
  const uid = useId().replace(/:/g, "");
  const top = p.title ? 165 : 110, bottom = 655;
  let proj: GeoProjection;
  let globe = false, cx = 800, cy = 0, r = 0;
  if (p.bounds) {
    const [[w, s], [e, n]] = p.bounds;
    const box: Feature = { type: "Feature", properties: {}, geometry: { type: "MultiPoint", coordinates: [[w, s], [e, n], [w, n], [e, s]] } };
    proj = geoEquirectangular().fitExtent([[150, top], [1450, bottom]], box);
  } else {
    globe = true; r = (bottom - top) / 2 - 6; cy = (top + bottom) / 2;
    const c = p.center ?? [30, 20];
    proj = geoOrthographic().translate([cx, cy]).scale(r).rotate([-(c[0] + (p.spin ?? 0) * t), -c[1], 0]).clipAngle(90).precision(0.5);
  }
  const path = geoPath(proj);
  const pt = (q: [number, number]) => proj(q) as [number, number] | null;
  const hl = p.hl ?? [], lines = p.lines ?? [], marks = p.marks ?? [];
  const tHl = (i: number) => 0.6 + i * 0.8;
  const tLn = (i: number) => 0.6 + hl.length * 0.8 + i * 0.9;
  const tMk = (i: number) => 0.8 + hl.length * 0.8 + lines.length * 0.9 + i * 0.6;
  const grat = p.grid ? geoGraticule().step([p.grid, p.grid])() : null;
  return (
    <g>
      <defs>
        <clipPath id={`geo9-clip${uid}`}>{globe ? <circle cx={cx} cy={cy} r={r} /> : <rect x={150} y={top} width={1300} height={bottom - top} rx="24" />}</clipPath>
        <radialGradient id={`geo9-sea${uid}`} cx=".4" cy=".35" r=".85"><stop offset="0" stopColor="#3f8fd6" /><stop offset=".65" stopColor="#1d5a9e" /><stop offset="1" stopColor="#0c2f5c" /></radialGradient>
      </defs>
      {p.title && <Tx x={800} y={128} s={38} c={GOLD}>{p.title}</Tx>}
      {globe ? <circle cx={cx} cy={cy} r={r} fill={`url(#geo9-sea${uid})`} /> : <rect x={150} y={top} width={1300} height={bottom - top} rx="24" fill={`url(#geo9-sea${uid})`} />}
      <g clipPath={`url(#geo9-clip${uid})`}>
        {grat && <path d={path(grat) ?? ""} fill="none" stroke="#cfe8ff" strokeOpacity=".22" strokeWidth="1" />}
        <path d={path(LAND) ?? ""} fill="#e9dcc0" stroke="#8a7a5c" strokeWidth=".8" />
        <path d={path(COUNTRIES) ?? ""} fill="none" stroke="#9c8a66" strokeWidth=".7" />
        {hl.map((h, i) => {
          const k = ease((t - tHl(i)) / 0.6), names = Array.isArray(h.n) ? h.n : [h.n];
          return names.flatMap(byName).map((f, j) => <path key={`${i}-${j}`} d={path(f) ?? ""} fill={h.c ?? PAL[i % PAL.length]} fillOpacity={0.85 * k} stroke="#fff" strokeWidth={1.5 * k} />);
        })}
        {lines.map((l, i) => {
          const k = ease((t - tLn(i)) / 0.9);
          return <path key={i} d={path(lineGeo(l)) ?? ""} fill="none" stroke={l.c ?? "#ef4444"} strokeWidth="4" strokeDasharray={l.dash ? "14 10" : undefined} pathLength={1} style={{ strokeDasharray: l.dash ? undefined : `${k} 1` }} opacity={k > 0 ? 1 : 0} />;
        })}
        {p.route && (() => {
          const k = ease((t - tMk(marks.length)) / 1.6);
          const d = path({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: p.route } } as Feature) ?? "";
          return <><path d={d} fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: `${k} 1` }} opacity={k > 0 ? 0.9 : 0} />
            <path d={d} fill="none" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: `${k} 1` }} opacity={k > 0 ? 1 : 0} /></>;
        })()}
        {(p.seas ?? []).map((s, i) => { const q = pt(s.at); return q ? <g key={i} opacity={ease((t - 0.3) / 0.8)}><Tx x={q[0]} y={q[1]} s={24} c="#cfe8ff" w={600}>{s.label}</Tx></g> : null; })}
      </g>
      {globe && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#9fd6ff" strokeOpacity=".6" strokeWidth="2" />}
      {hl.map((h, i) => {
        if (!h.label) return null;
        const names = Array.isArray(h.n) ? h.n : [h.n], fs = names.flatMap(byName);
        const q = h.at ? pt(h.at) : fs.length ? (path.centroid(fs[0]) as [number, number]) : null;
        if (!q || !isFinite(q[0])) return null;
        const k = ease((t - tHl(i) - 0.3) / 0.5);
        return <g key={i} opacity={k}><rect x={q[0] - h.label.length * 9 - 14} y={q[1] - 22} width={h.label.length * 18 + 28} height="44" rx="22" fill="#0b1226" fillOpacity=".78" />
          <Tx x={q[0]} y={q[1]} s={28} c="#fff">{h.label}</Tx></g>;
      })}
      {lines.map((l, i) => {
        if (!l.label) return null;
        const k = ease((t - tLn(i) - 0.6) / 0.5);
        let q: [number, number] | null;
        if (globe) q = l.lat !== undefined ? pt([(p.center?.[0] ?? 0) + (p.spin ?? 0) * t, l.lat]) : pt([l.lon as number, (p.center?.[1] ?? 0) + 30 - 18 * i]);
        else { const [[w, s], [e, n]] = p.bounds!; q = l.lat !== undefined ? pt([e, l.lat]) : pt([l.lon as number, n]); if (q) q = l.lat !== undefined ? [q[0] - 150, q[1] - 22] : [q[0], q[1] + 26]; void w; void s; }
        if (!q) return null;
        return <g key={i} opacity={k}><rect x={q[0] - l.label.length * 8.5 - 12} y={q[1] - 19} width={l.label.length * 17 + 24} height="38" rx="19" fill={l.c ?? "#ef4444"} fillOpacity=".92" />
          <Tx x={q[0]} y={q[1]} s={24} c="#fff">{l.label}</Tx></g>;
      })}
      {marks.map((m, i) => {
        const q = pt(m.at); if (!q) return null;
        const k = ease((t - tMk(i)) / 0.4);
        return <g key={i} opacity={k} transform={`translate(${q[0]} ${q[1]}) scale(${0.6 + 0.4 * k})`}>
          {m.icon ? <Tx x={0} y={0} s={40}>{m.icon}</Tx> : <circle r="11" fill={m.c ?? "#dc2626"} stroke="#fff" strokeWidth="3" />}
          {m.label && <><rect x={-m.label.length * 8 - 12} y={-62} width={m.label.length * 16 + 24} height="38" rx="19" fill="#0b1226" fillOpacity=".85" />
            <Tx x={0} y={-43} s={24} c="#fff">{m.label}</Tx></>}
        </g>;
      })}
    </g>
  );
}
