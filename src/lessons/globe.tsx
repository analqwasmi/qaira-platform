"use client";
/* A real globe drawn from Natural Earth coastlines (world-atlas, public domain) with an orthographic projection: it turns,
 * tilts, and is lit by the Sun (day side bright, night side dark with a soft dusk line). Used by the Earth labs and videos. */
import { geoCircle, geoDistance, geoGraticule10, geoOrthographic, geoPath, geoRotation } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection, Geometry } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";
import world from "world-atlas/countries-110m.json";

const topo = world as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const COUNTRIES = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
const LAND = feature(topo, topo.objects.land) as unknown as FeatureCollection;
const GRAT = geoGraticule10();
const rad = Math.PI / 180;

/* rough land cover by country, so deserts look sandy, steppes dry and the ice white */
const DESERT = new Set(["Egypt", "Libya", "Algeria", "Saudi Arabia", "Jordan", "Iraq", "Mauritania", "Mali", "Niger", "Chad", "Sudan", "W. Sahara", "Oman", "Yemen",
  "United Arab Emirates", "Kuwait", "Qatar", "Syria", "Israel", "Palestine", "Djibouti", "Eritrea", "Somalia", "Somaliland", "Namibia", "Botswana", "Turkmenistan", "Uzbekistan", "Afghanistan"]);
const DRY = new Set(["Iran", "Pakistan", "Kazakhstan", "Mongolia", "Australia", "Tunisia", "Morocco", "Ethiopia", "Kenya", "Turkey", "Mexico", "Argentina", "S. Sudan", "Burkina Faso", "Senegal", "South Africa", "Spain", "Kyrgyzstan", "Tajikistan", "China"]);
const ICE = new Set(["Antarctica", "Greenland", "Fr. S. Antarctic Lands"]);
const look = (n: string) => (ICE.has(n) ? "#eef3f7" : DESERT.has(n) ? "#d6b378" : DRY.has(n) ? "#a9a35e" : n === "Russia" || n === "Canada" ? "#4f7a46" : null);
export type GlobeMark = { lon: number; lat: number; label?: string; color?: string };
/** center: the longitude/latitude facing the viewer; sun: the point where the Sun is overhead (null = no night side). */
export function Globe({ cx, cy, r, center, sun, id, highlight = ["Jordan"], marks = [], tilt = 0 }: {
  cx: number; cy: number; r: number; center: [number, number]; sun: [number, number] | null; id: string;
  highlight?: string[]; marks?: GlobeMark[]; tilt?: number;
}) {
  const proj = geoOrthographic().translate([cx, cy]).scale(r).rotate([-center[0], -center[1], 0]).clipAngle(90).precision(0.5);
  const path = geoPath(proj);
  const night = sun ? path(geoCircle().center([sun[0] + 180, -sun[1]]).radius(90)()) : null;
  const dusk = sun ? path(geoCircle().center([sun[0] + 180, -sun[1]]).radius(96)()) : null;
  /* where the light comes from on screen, for the shading */
  const sp = (() => { if (!sun) return { x: -0.4, y: -0.4 }; const [l, q] = geoRotation([-center[0], -center[1]])(sun);
    return { x: Math.cos(q * rad) * Math.sin(l * rad), y: -Math.sin(q * rad) }; })();
  return (<g transform={tilt ? `rotate(${tilt} ${cx} ${cy})` : undefined}>
    <defs>
      <radialGradient id={`${id}-sea`} cx={0.5 + sp.x * 0.35} cy={0.5 + sp.y * 0.35} r=".8"><stop offset="0" stopColor="#4f9be0" /><stop offset=".6" stopColor="#1f5fa8" /><stop offset="1" stopColor="#0b2d5e" /></radialGradient>
      <radialGradient id={`${id}-atm`}><stop offset=".9" stopColor="#8fd0ff" stopOpacity="0" /><stop offset=".97" stopColor="#8fd0ff" stopOpacity=".55" /><stop offset="1" stopColor="#8fd0ff" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${id}-spec`} cx={0.5 + sp.x * 0.3} cy={0.5 + sp.y * 0.3} r=".35"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <filter id={`${id}-blur`}><feGaussianBlur stdDeviation={r * 0.04} /></filter>
      <clipPath id={`${id}-clip`}><circle cx={cx} cy={cy} r={r} /></clipPath>
    </defs>
    <circle cx={cx} cy={cy} r={r * 1.08} fill={`url(#${id}-atm)`} />
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-sea)`} />
    <g clipPath={`url(#${id}-clip)`}>
      <path d={path(GRAT) ?? ""} fill="none" stroke="#bfe3ff" strokeOpacity=".12" strokeWidth=".6" />
      <path d={path(LAND) ?? ""} fill="#5d8a3c" stroke="#3d6a2a" strokeWidth=".4" />
      {COUNTRIES.features.map((f) => { const c = look(f.properties.name); return c ? <path key={f.properties.name} d={path(f) ?? ""} fill={c} /> : null; })}
      {COUNTRIES.features.filter((f) => highlight.includes(f.properties.name)).map((f) => <path key={f.properties.name} d={path(f) ?? ""} fill="#f08a24" stroke="#fff" strokeWidth="1" />)}
      {dusk && <path d={dusk} fill="#03081a" opacity=".35" filter={`url(#${id}-blur)`} />}
      {night && <path d={night} fill="#03081a" opacity=".62" filter={`url(#${id}-blur)`} />}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-spec)`} />
    </g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#9fd6ff" strokeOpacity=".5" strokeWidth="1.5" />
    {marks.map((m, i) => { if (geoDistance([m.lon, m.lat], center) > Math.PI / 2 - 0.05) return null; const [x, y] = proj([m.lon, m.lat])!; return (
      <g key={i} transform={tilt ? `rotate(${-tilt} ${x} ${y})` : undefined}>
        <circle cx={x} cy={y} r={r * 0.05} fill={m.color ?? "#ff6b1a"} stroke="#fff" strokeWidth="2.5" />
        {m.label && <><rect x={x - 30} y={y - r * 0.05 - 30} width="60" height="22" rx="11" fill="#0b1226" fillOpacity=".8" />
          <text x={x} y={y - r * 0.05 - 19} fill="#fff" fontSize="13" fontWeight="700" textAnchor="middle" dominantBaseline="central">{m.label}</text></>}
      </g>); })}
  </g>);
}
/** true when the point is on the day side */
export const isDay = (p: [number, number], sun: [number, number]) => geoDistance(p, sun) < Math.PI / 2;
