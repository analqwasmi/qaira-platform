"use client";
/* Social studies filmed as big inserts of a lesson film (same frame and clock as SciInsert.tsx):
 *   jmap:   the map of Jordan. pins: places pop up one by one, each with a card on the left; govs: the twelve
 *           governorates ranked by area as bars; nat: the natural map's colours; pol: the political map; swap: the
 *           natural map turns into the political one; els: the map's elements (title, key, direction) numbered;
 *   amap:   the Levant and Iraq ("levant") or the Arabian Peninsula ("pen"): countries pop up with their capitals,
 *           seas and rivers; three = the water round the peninsula on three sides;
 *   tline:  a timeline read right to left, the events dropping on it one by one;
 *   dress:  a man and a woman in Jordanian traditional dress, piece by piece;
 *   powers: "build" the three powers as three columns under the constitution; "pyramid" constitution, laws, regulations;
 *   rule:   parliamentary (a ballot box), monarchic (the crown), hereditary (the line of kings);
 *   chain:  raw material, factory, product rows;
 *   drip:   flood irrigation beside drip irrigation, with their water tanks;
 *   rose:   the four main directions, the four between them, then a compass needle finds the north;
 *   solar:  "order" the eight planets in order from the Sun; "star" a star shines by itself, a planet is lit by it;
 *           "moon" the Moon goes round the Earth and its shape changes;
 *   zones:  the Sun's rays straight on the equator and slanting to the poles; the hot, temperate and cold zones;
 *   cal:    the Hijri (moon) and Gregorian (sun) calendars as two rings of twelve months.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (x 170–1430, y 118–622). */
import type { ReactNode } from "react";
import { clamp, ease, Panel } from "./MulInsert";
import { GREEN, INK, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl, lerp } from "./SciInsert2";
import { Relief, Shadow, smoothPath } from "../social/mapfx";
import { AQABA, ARAB, DEAD, JO, LAND, MOUNT, PLAIN, PLANETS, VALLEY } from "../social/SocialLabsG4";
import { Planet, Starfield, Sun } from "../social/space";

type ET = { e: string; t: string };
type P2 = [number, number];
export type Pin = { lon: number; lat: number; e: string; t: string; s?: string; c?: string; dx?: number; dy?: number };
export type SocProp =
  | { kind: "jmap"; pins?: Pin[]; govs?: boolean; nat?: boolean; pol?: boolean; swap?: boolean; els?: boolean; frame?: boolean; sq?: boolean; title?: string; hl?: number; note?: string }
  | { kind: "amap"; view: "levant" | "pen"; keys: string[]; rivers?: boolean; three?: boolean; title?: string; note?: string }
  | { kind: "tline"; ev: { y: string; e: string; t: string }[]; title?: string; ends?: [string, string] }
  | { kind: "dress" }
  | { kind: "powers"; phase: "build" | "pyramid" }
  | { kind: "rule" }
  | { kind: "chain"; rows: { a: ET; b: ET; tag: string; c: string }[]; title?: string }
  | { kind: "drip" }
  | { kind: "rose"; compass?: boolean }
  | { kind: "solar"; phase: "order" | "star" | "moon" }
  | { kind: "zones" }
  | { kind: "cal" };
export const SOC_KINDS = ["jmap", "amap", "tline", "dress", "powers", "rule", "chain", "drip", "rose", "solar", "zones", "cal"];

const AR = (n: number | string) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
/** text; a = "start" in this right-to-left set means the text runs leftwards from x */
const Tx = ({ x, y, s = 20, c = INK, w = 800, a = "middle", o = 1, halo = false, children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "middle" | "start" | "end"; o?: number; halo?: boolean; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor={a} dominantBaseline="central"
    style={{ fontFamily: "inherit", ...(halo ? { paintOrder: "stroke", stroke: "#fffdf6", strokeWidth: 5, strokeLinejoin: "round" } : {}) }}>{children}</text>
);
/** a card on the left of a map: coloured edge and emoji on the right, title and subtitle running leftwards */
function Card({ x, y, w, h, e, t, s, c = "#2563eb", o = 1, hot = false }: { x: number; y: number; w: number; h: number; e: string; t: string; s?: string; c?: string; o?: number; hot?: boolean }) {
  if (o <= 0) return null;
  const fs = Math.min(23, h * 0.36);
  return <g opacity={o} transform={`translate(${(1 - o) * 30} 0)`}>
    <rect x={x} y={y} width={w} height={h} rx={16} fill="#fff" stroke={hot ? c : "#e4dcc8"} strokeWidth={hot ? 4 : 2} />
    <rect x={x + w - 12} y={y + 6} width={8} height={h - 12} rx={4} fill={c} />
    <Emo x={x + w - 48} y={y + h / 2} s={Math.min(40, h * 0.56)}>{e}</Emo>
    <Tx x={x + w - 84} y={s ? y + h * 0.33 : y + h / 2} s={fs} a="start">{t}</Tx>
    {s && <Tx x={x + w - 84} y={y + h * 0.7} s={fs * 0.78} w={600} c="#475569" a="start">{s}</Tx>}
  </g>;
}
/** split a sentence into lines of at most n characters */
function wrap(s: string, n: number): string[] {
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) { if (cur && (cur + " " + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out;
}
const Lines = ({ x, y, lines, s = 19, c = INK, w = 700, lh = 1.3 }: { x: number; y: number; lines: string[]; s?: number; c?: string; w?: number; lh?: number }) => (
  <>{lines.map((l, i) => <Tx key={i} x={x} y={y + (i - (lines.length - 1) / 2) * s * lh} s={s} c={c} w={w}>{l}</Tx>)}</>
);

/* ================================================================ the map of Jordan */
const JX = (lon: number, lat: number): P2 => [905 + (lon - 34.9) * 108, 140 + (33.4 - lat) * 108];
const jpath = (q: readonly (readonly [number, number])[]) => smoothPath(q.map(([lo, la]) => JX(lo, la)));
/* the twelve governorates: centre (lon, lat), name, area in km² (rounded official figures) */
const GOV: [number, number, string, number][] = [
  [35.73, 30.19, "معان", 32832], [36.21, 32.34, "المفرق", 26551], [35.93, 31.95, "العاصمة (عمّان)", 7579], [35.0, 29.53, "العقبة", 6905],
  [36.09, 32.07, "الزرقاء", 4761], [35.7, 31.18, "الكرك", 3495], [35.6, 30.84, "الطفيلة", 2209], [35.85, 32.55, "إربد", 1572],
  [35.73, 32.04, "البلقاء", 1119], [35.79, 31.72, "مادبا", 940], [35.75, 32.33, "عجلون", 420], [35.9, 32.28, "جرش", 410],
];
const CITIES: [number, number, string][] = [[35.85, 32.55, "إربد"], [36.09, 32.07, "الزرقاء"], [35.7, 31.18, "الكرك"], [35.73, 30.19, "معان"], [35.0, 29.53, "العقبة"]];
const NEIGH: [string, number, number][] = [["سوريا", 36.3, 32.98], ["العراق", 39.05, 32.75], ["السعوديّة", 37.2, 29.55], ["فلسطين", 35.08, 31.25]];
/* main roads (red on the political map when the key shows roads) */
const ROADS: P2[][] = [[[35.85, 32.55], [35.89, 32.27], [35.93, 31.95], [36.05, 31.25], [35.95, 30.75], [35.73, 30.19], [35.4, 29.85], [35.0, 29.53]],
  [[35.93, 31.95], [36.09, 32.07], [36.2, 32.34], [37.1, 32.35], [38.2, 32.5], [38.95, 32.33]]];
const EL4: [string, string, string][] = [["الإطار", "يحيطُ بالخريطةِ من جميعِ الجهات", "🖼️"], ["العنوان", "يبيّنُ مضمونَ الخريطةِ وموضوعَها", "🏷️"],
  ["المفتاح", "يوضّحُ الرموزَ والألوانَ ومعانيَها", "🔑"], ["مؤشّرُ الاتّجاهات", "يبيّنُ الاتّجاهاتِ الأصليّةَ والفرعيّة", "🧭"]];
const NATKEY: [string, string][] = [["#8b5a2b", "جبال"], ["#e9c46a", "هضاب"], ["#6aa84f", "سهول"], ["#3b8fd0", "مسطّحاتٌ مائيّة"]];

function Star({ x, y, r = 11, c = RED }: { x: number; y: number; r?: number; c?: string }) {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`; }).join(" ");
  return <polygon points={p} fill={c} stroke="#fff" strokeWidth="2" />;
}
function NorthArrow({ x, y, r = 30, o = 1 }: { x: number; y: number; r?: number; o?: number }) {
  return <g opacity={o}><circle cx={x} cy={y} r={r} fill="#fffaf0" stroke="#6b5530" strokeWidth="2" />
    <path d={`M${x} ${y - r * 0.85} L${x + r * 0.28} ${y} L${x} ${y + r * 0.85} L${x - r * 0.28} ${y}Z`} fill="#6b5530" />
    <path d={`M${x} ${y - r * 0.85} L${x + r * 0.28} ${y} L${x - r * 0.28} ${y}Z`} fill={RED} />
    <Tx x={x} y={y - r - 14} s={18} c="#6b5530">ش</Tx></g>;
}

function JMap({ p, u, t }: { p: Extract<SocProp, { kind: "jmap" }>; u: number; t: number }) {
  const pins = p.pins ?? [], n = pins.length, span = 0.74;
  const ap = (i: number) => 0.05 + (i * span) / Math.max(1, n);
  const natO = p.swap ? 1 - at(u, 0.46, 0.08) : p.nat ? 1 : 0, polO = p.swap ? at(u, 0.46, 0.08) : p.pol || p.els ? 1 : 0;
  const [ax, ay] = JX(35.93, 31.95);
  /* the governorates: bars on the left, ranked by area */
  const gap = (i: number) => 0.06 + i * 0.062;
  const cur = p.govs ? GOV.reduce((k, _, i) => (u >= gap(i) ? i : k), -1) : -1, gEnd = at(u, 0.84);
  /* side cards for the pins */
  const ch = Math.min(78, (470 - (n - 1) * 10) / Math.max(1, n)), cy0 = 140 + (470 - n * ch - (n - 1) * 10) / 2;
  const curPin = pins.reduce((k, _, i) => (u >= ap(i) ? i : k), -1);
  const fr = !!(p.els && p.frame), sq = fr || !!p.sq;
  /* els: title, key, arrow (frame adds the frame first; then the key uses the square capital, black-dot cities and red roads) */
  const els = p.els ? (fr ? [at(u, 0.26), at(u, 0.46), at(u, 0.66)] : [at(u, 0.08), at(u, 0.34), at(u, 0.6)]) : [0, 0, 0];
  const frO = fr ? at(u, 0.06) : 0, frHot = fr && frO > 0 && els[0] === 0;
  return <g>
    <defs>
      <linearGradient id="sj-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a55" /><stop offset=".35" stopColor="#e9cd92" /><stop offset="1" stopColor="#f3e2b6" /></linearGradient>
      <linearGradient id="sj-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd0ea" /><stop offset="1" stopColor="#5fa8d3" /></linearGradient>
      <Relief id="sj-rel" scale={3} freq={0.03} /><Relief id="sj-rel2" scale={6} freq={0.05} /><Shadow id="sj-sh" o={0.32} d={5} />
      <clipPath id="sj-jo"><path d={jpath(JO)} /></clipPath>
      <clipPath id="sj-frame"><rect x={880} y={122} width={540} height={496} rx={22} /></clipPath>
    </defs>
    <g clipPath="url(#sj-frame)">
      <rect x={880} y={122} width={540} height={496} fill="#ece2c8" />
      <rect x={880} y={122} width={540} height={496} fill="#d9c9a3" opacity=".45" filter="url(#sj-rel)" />
      <path d={jpath(AQABA)} fill="url(#sj-sea)" />
      {/* the land of Jordan */}
      <g filter="url(#sj-sh)"><path d={jpath(JO)} fill={polO > 0.5 && natO < 0.5 ? "#f8e2bd" : "url(#sj-land)"} /></g>
      <path d={jpath(JO)} fill="#8b6a3a" opacity=".2" filter="url(#sj-rel)" />
      {natO > 0 && <g opacity={natO}>
        <path d={jpath(JO)} fill="#e9c46a" />
        <g clipPath="url(#sj-jo)">
          <path d={jpath(MOUNT)} fill="#8b5a2b" opacity=".9" filter="url(#sj-rel2)" />
          <path d={jpath(VALLEY)} fill="#6aa84f" /><path d={jpath(PLAIN)} fill="#6aa84f" />
        </g>
        <path d={jpath(JO)} fill="#8b6a3a" opacity=".18" filter="url(#sj-rel)" />
      </g>}
      {polO > 0 && <g opacity={polO}>
        {natO > 0 && <path d={jpath(JO)} fill="#f8e2bd" opacity={1 - natO} />}
        {sq && ROADS.map((r, i) => <path key={i} d={"M" + r.map(([lo, la]) => JX(lo, la).join(" ")).join(" L")} stroke="#dc2626" strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round" opacity=".85" />)}
        {CITIES.map(([lo, la, nm]) => { const [x, y] = JX(lo, la); return <g key={nm}>{sq ? <circle cx={x} cy={y} r={7} fill={INK} stroke="#fff" strokeWidth="2" /> : <><circle cx={x} cy={y} r={7} fill="#fff" stroke={INK} strokeWidth="3" /><circle cx={x} cy={y} r={3} fill={INK} /></>}
          {!p.govs && n === 0 && <Tx x={x + (lo < 35.2 ? 44 : 40)} y={y} s={17} halo>{nm}</Tx>}</g>; })}
        {sq ? <rect x={ax - 11} y={ay - 11} width={22} height={22} fill={RED} stroke="#fff" strokeWidth="2.5" /> : <Star x={ax} y={ay} r={14} />}
        {!p.govs && n === 0 && <Tx x={ax - 30} y={ay + 24} s={19} w={900} halo>عمّان</Tx>}
        {NEIGH.map(([nm, lo, la]) => <Tx key={nm} x={JX(lo, la)[0]} y={JX(lo, la)[1]} s={18} c="#7a6a4f" halo>{nm}</Tx>)}
      </g>}
      <path d={jpath(JO)} fill="none" stroke={polO > 0.5 ? "#7c2d12" : "#7a5a2a"} strokeWidth={polO > 0.5 ? 4 : 3} strokeDasharray={polO > 0.5 ? "14 6" : undefined} strokeLinejoin="round" />
      <path d={jpath(DEAD)} fill="url(#sj-sea)" stroke="#1d5f8f" strokeWidth="1.5" />
      <path d={`M${JX(35.57, 32.64).join(" ")} Q${JX(35.6, 32.2).join(" ")} ${JX(35.55, 31.78).join(" ")}`} stroke="#3b8fd0" strokeWidth="3.5" fill="none" />
      {natO > 0.5 && <><Tx x={JX(35.2, 31.5)[0]} y={JX(35.2, 31.5)[1]} s={15} c="#1d4f7a" halo>البحرُ الميّت</Tx><Tx x={JX(35.0, 29.05)[0] + 60} y={JX(35.0, 29.05)[1] + 6} s={15} c="#1d4f7a" halo>خليجُ العقبة</Tx></>}
      {!p.govs && n === 0 && !p.els && !natO && !polO && <Tx x={JX(37.9, 31.0)[0]} y={JX(37.9, 31.0)[1]} s={30} c="#7a5a2a" halo>الأردنّ</Tx>}
      {/* governorates */}
      {p.govs && GOV.map(([lo, la, nm], i) => { const [x, y] = JX(lo, la), o = at(u, gap(i), 0.04), on = i === cur && gEnd < 1, big = i === 0 && gEnd > 0;
        return o > 0 && <g key={nm}>
          {(on || big) && <circle cx={x} cy={y} r={16 + Math.sin(t * 5) * 4} fill={big ? RED : "#f59e0b"} opacity=".35" />}
          <circle cx={x} cy={y} r={7} fill={big ? RED : on ? "#f59e0b" : "#1d6fa5"} stroke="#fff" strokeWidth="2" />
          {(on || big) && <g><rect x={x + 16} y={y - 19} width={nm.length * 11 + 34} height={38} rx={19} fill={big ? RED : INK} opacity=".9" />
            <Tx x={x + 16 + (nm.length * 11 + 34) / 2} y={y} s={19} c="#fff">{nm}</Tx></g>}
        </g>; })}
      {/* pins */}
      {pins.map((q, i) => { const o = at(u, ap(i), 0.05), [px, py] = JX(q.lon, q.lat), x = px + (q.dx ?? 0), y = py + (q.dy ?? 0), c = q.c ?? "#1d6fa5", hot = i === curPin || i === p.hl;
        if (o <= 0) return null;
        return <g key={i} opacity={o}>
          {(q.dx || q.dy) ? <line x1={px} y1={py} x2={x} y2={y} stroke={c} strokeWidth="2.5" strokeDasharray="5 4" /> : null}
          <circle cx={px} cy={py} r={6} fill={c} stroke="#fff" strokeWidth="2" />
          {hot && <circle cx={x} cy={y} r={34 + Math.sin(t * 5) * 4} fill={c} opacity=".25" />}
          <circle cx={x} cy={y} r={27 * (0.6 + 0.4 * o)} fill="#fff" stroke={c} strokeWidth="4" />
          <Emo x={x} y={y + 1} s={30}>{q.e}</Emo>
        </g>; })}
      {/* the map's elements */}
      {p.els && <g>
        <g opacity={els[0]}><rect x={985} y={128} width={340} height={44} rx={10} fill="#fffaf0" stroke="#6b5530" strokeWidth="2" /><Tx x={1155} y={150} s={22} w={900}>{p.title ?? "خريطةُ الأردنِّ السياسيّة"}</Tx></g>
        <g opacity={els[1]}><rect x={1262} y={462} width={150} height={146} rx={10} fill="#fffaf0" stroke="#6b5530" strokeWidth="2" /><Tx x={1337} y={480} s={16} w={900}>المفتاح</Tx>
          {sq ? <rect x={1384} y={500} width={16} height={16} fill={RED} /> : <Star x={1392} y={508} r={10} />}<Tx x={1376} y={508} s={15} a="start">العاصمة</Tx>
          {sq ? <circle cx={1392} cy={531} r={6} fill={INK} /> : <circle cx={1392} cy={538} r={6} fill="#fff" stroke={INK} strokeWidth="3" />}<Tx x={1376} y={sq ? 531 : 538} s={15} a="start">مدينة</Tx>
          {sq && <><line x1={1380} y1={553} x2={1404} y2={553} stroke="#dc2626" strokeWidth="4" /><Tx x={1372} y={553} s={15} a="start">طريقٌ رئيس</Tx></>}
          <line x1={1380} y1={sq ? 574 : 566} x2={1404} y2={sq ? 574 : 566} stroke="#7c2d12" strokeWidth="4" strokeDasharray="7 3" /><Tx x={1372} y={sq ? 574 : 566} s={15} a="start">حدود</Tx>
          <rect x={1382} y={sq ? 589 : 585} width={20} height={13} rx={3} fill="#5fa8d3" /><Tx x={1372} y={sq ? 595 : 591} s={15} a="start">ماء</Tx></g>
        <NorthArrow x={935} y={200} o={els[2]} />
        {[[996, 154], [1262, 462], [935, 150]].map(([x, y], i) => els[i] > 0 && <g key={i} opacity={els[i]}><circle cx={x} cy={y - 4} r={17} fill={PURPLE} stroke="#fff" strokeWidth="3" /><Tx x={x} y={y - 4} s={18} c="#fff">{AR(i + 1 + (fr ? 1 : 0))}</Tx></g>)}
      </g>}
      {natO > 0 && !p.els && <g opacity={natO}><rect x={1262} y={470} width={150} height={138} rx={10} fill="#fffaf0" stroke="#6b5530" strokeWidth="2" /><Tx x={1337} y={488} s={16} w={900}>المفتاح</Tx>
        {NATKEY.map(([c, nm], i) => <g key={nm}><rect x={1384} y={505 + i * 25} width={22} height={16} rx={3} fill={c} /><Tx x={1374} y={513 + i * 25} s={15} a="start">{nm}</Tx></g>)}</g>}
      {(p.nat || p.pol || p.swap) && !p.els && <NorthArrow x={935} y={200} />}
      {p.title && !p.els && <g><rect x={1155 - p.title.length * 6.2 - 24} y={128} width={p.title.length * 12.4 + 48} height={40} rx={20} fill="#fffaf0" fillOpacity=".92" stroke="#6b5530" strokeWidth="1.5" /><Tx x={1155} y={148} s={20} w={900}>{p.title}</Tx></g>}
    </g>
    <rect x={880} y={122} width={540} height={496} rx={22} fill="none" stroke="#6b5530" strokeWidth="4" />
    {fr && frO > 0 && <g opacity={frO}>
      <rect x={880} y={122} width={540} height={496} rx={22} fill="none" stroke={PURPLE} strokeWidth={frHot ? 9 + Math.sin(t * 6) * 3 : 6} opacity={frHot ? 0.9 : 0.6} />
      <circle cx={898} cy={600} r={17} fill={PURPLE} stroke="#fff" strokeWidth="3" /><Tx x={898} y={600} s={18} c="#fff">{AR(1)}</Tx></g>}
    {/* left column */}
    {p.govs && <g>
      <Tx x={520} y={146} s={24} w={900} o={at(u, 0.02)}>محافظاتُ الأردنّ الاثنتا عشرة: من الأكبرِ مساحةً</Tx>
      {GOV.map(([, , nm, a], i) => { const o = at(u, gap(i), 0.05), y = 186 + i * 35.5, w = 520 * Math.sqrt(a / GOV[0][3]) * ease(clamp((u - gap(i)) / 0.06)), big = i === 0 && gEnd > 0;
        return o > 0 && <g key={nm} opacity={o}>
          <Tx x={850} y={y} s={19} a="start" c={i === cur || big ? RED : INK}>{nm}</Tx>
          <rect x={692 - w} y={y - 12} width={Math.max(4, w)} height={24} rx={8} fill={big ? RED : i === cur ? "#f59e0b" : "#1d6fa5"} opacity=".9" />
        </g>; })}
    </g>}
    {pins.map((q, i) => <Card key={i} x={190} y={cy0 + i * (ch + 10)} w={670} h={ch} e={q.e} t={q.t} s={q.s} c={q.c ?? "#1d6fa5"} o={at(u, ap(i) + 0.02, 0.05)} hot={i === curPin || i === p.hl} />)}
    {fr && EL4.map(([tt, s, e], i) => { const o = i === 0 ? frO : els[i - 1], hot = o > 0 && (i === 3 || (i === 0 ? els[0] : els[i]) === 0);
      return <g key={tt}><Card x={250} y={146 + i * 118} w={600} h={100} e={e} t={tt} s={s} c={PURPLE} o={o} hot={hot} />
        {o > 0 && <g opacity={o}><circle cx={215} cy={196 + i * 118} r={22} fill={PURPLE} /><Tx x={215} y={196 + i * 118} s={22} c="#fff">{AR(i + 1)}</Tx></g>}</g>; })}
    {p.els && !fr && [["اسمُ الخريطة", "يدلُّ على ما وُضعتِ الخريطةُ لأجلِه", "🏷️"], ["المفتاح", "يوضّحُ دلالةَ الرموزِ والألوان", "🔑"], ["مؤشّرُ الاتّجاهات", "يدلُّ على جهةِ الشمال", "🧭"]].map(([tt, s, e], i) =>
      <g key={tt}><Card x={250} y={170 + i * 140} w={600} h={110} e={e} t={tt} s={s} c={PURPLE} o={els[i]} hot={els[i] > 0 && (i === 2 || els[i + 1] === 0)} />
        {els[i] > 0 && <g opacity={els[i]}><circle cx={215} cy={225 + i * 140} r={22} fill={PURPLE} /><Tx x={215} y={225 + i * 140} s={22} c="#fff">{AR(i + 1)}</Tx></g>}</g>)}
    {p.note && <Lbl x={525} y={598} text={p.note} fill={GREEN} fs={20} o={at(u, 0.86)} />}
  </g>;
}

/* ================================================================ the Levant, Iraq and the Arabian Peninsula */
const VIEW = { levant: { lo: 32.4, la: 37.6, s: 32, y: 212, h: 314 }, pen: { lo: 33.4, la: 33.4, s: 20, y: 150, h: 440 } } as const;
const CAP: Record<string, [number, number, string, number, number]> = {
  jordan: [35.93, 31.95, "عمّان", 1, 1], palestine: [35.23, 31.78, "القدس", -1, 1], syria: [36.29, 33.51, "دمشق", 1, 0], lebanon: [35.5, 33.89, "بيروت", 1, -1],
  iraq: [44.37, 33.31, "بغداد", 1, 0], saudi: [46.72, 24.71, "الرياض", 1, 0], yemen: [44.21, 15.35, "صنعاء", 1, 0], oman: [58.41, 23.59, "مسقط", -1, -1],
  uae: [54.37, 24.45, "أبوظبي", -1, 1], qatar: [51.53, 25.29, "الدوحة", 1, -1], bahrain: [50.58, 26.23, "المنامة", -1, -1], kuwait: [47.98, 29.37, "الكويت", 0, -1],
};
/* where each country's name sits (lon, lat), when not at its pin */
const NAME_AT: Record<string, [number, number]> = { palestine: [33.8, 32.4], lebanon: [33.9, 34.2], bahrain: [56.5, 27.8], qatar: [56.5, 26.2], kuwait: [45.6, 28.6], uae: [53.6, 21.9] };
const TIGRIS: P2[] = [[42.0, 37.3], [43.1, 36.3], [43.7, 34.6], [44.4, 33.3], [45.8, 32.5], [47.1, 31.8], [47.4, 31.0]];
const EUPHR: P2[] = [[38.0, 36.8], [39.0, 35.95], [40.15, 35.33], [40.9, 34.45], [42.35, 34.1], [43.3, 33.42], [43.78, 33.35], [44.4, 32.48], [45.3, 31.3], [46.25, 31.05], [47.4, 31.0], [47.8, 30.5], [48.5, 29.95]];
const PEN_SEAS: [string, number, number][] = [["البحرُ الأحمر", 38.2, 20.6], ["الخليجُ العربيّ", 53.0, 29.2], ["بحرُ العرب", 57.6, 16.2]];
function AMap({ p, u, t }: { p: Extract<SocProp, { kind: "amap" }>; u: number; t: number }) {
  const V = VIEW[p.view], F = (lo: number, la: number): P2 => [880 + (lo - V.lo) * V.s, V.y + (V.la - la) * V.s];
  const W = 540, n = p.keys.length, span = p.three ? 0.5 : 0.72, ap = (i: number) => 0.08 + (i * span) / Math.max(1, n);
  const cur = p.keys.reduce((k, _, i) => (u >= ap(i) ? i : k), -1);
  const ch = Math.min(76, (470 - (n - 1) * 10) / Math.max(1, n)), cy0 = 140 + (470 - n * ch - (n - 1) * 10) / 2;
  const line = (q: P2[]) => "M" + q.map(([lo, la]) => F(lo, la).join(" ")).join(" L");
  const th = p.three ? at(u, 0.66) : 0;
  return <g>
    <defs>
      <linearGradient id="sa-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5d8f0" /><stop offset="1" stopColor="#5fa8d3" /></linearGradient>
      <linearGradient id="sa-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9cd92" /><stop offset="1" stopColor="#d9b276" /></linearGradient>
      <Relief id="sa-rel" scale={3} freq={0.03} /><Shadow id="sa-sh" o={0.3} d={4} />
      <clipPath id="sa-frame"><rect x={880} y={V.y} width={W} height={V.h} rx={20} /></clipPath>
    </defs>
    <g clipPath="url(#sa-frame)">
      <rect x={880} y={V.y} width={W} height={V.h} fill="url(#sa-sea)" />
      <g filter="url(#sa-sh)"><path d={smoothPath(LAND.map(([lo, la]) => F(lo, la)), 1 / 20)} fill="url(#sa-land)" /></g>
      <path d={smoothPath(LAND.map(([lo, la]) => F(lo, la)), 1 / 20)} fill="#8b6a3a" opacity=".22" filter="url(#sa-rel)" />
      {p.view === "levant" && <path d={smoothPath(DEAD.map(([lo, la]) => F(lo, la)))} fill="#3b8fd0" />}
      {p.view === "levant" && <path d={`M${F(35.6, 33.1).join(" ")} L${F(35.57, 32.75).join(" ")} L${F(35.58, 32.2).join(" ")} L${F(35.55, 31.78).join(" ")}`} stroke="#3b8fd0" strokeWidth="3" fill="none" />}
      {p.rivers && <g><path d={line(TIGRIS)} stroke="#2f7fc1" strokeWidth="4" fill="none" strokeLinejoin="round" /><path d={line(EUPHR)} stroke="#2f7fc1" strokeWidth="4" fill="none" strokeLinejoin="round" />
        <Tx x={F(43.2, 35.6)[0] + 26} y={F(43.2, 35.6)[1]} s={17} c="#1d4f7a" halo>دجلة</Tx><Tx x={F(40.4, 34.6)[0] - 6} y={F(40.4, 34.6)[1] + 20} s={17} c="#1d4f7a" halo>الفرات</Tx></g>}
      {p.view === "levant" && <><Tx x={F(33.6, 35.7)[0]} y={F(33.6, 35.7)[1]} s={15} c="#0c4a6e" halo>البحرُ</Tx><Tx x={F(33.6, 35.7)[0]} y={F(33.6, 35.7)[1] + 18} s={15} c="#0c4a6e" halo>المتوسّط</Tx></>}
      {p.view === "pen" && PEN_SEAS.map(([nm, lo, la], i) => { const hot = th > 0; return <g key={nm}>
        {hot && <circle cx={F(lo, la)[0]} cy={F(lo, la)[1]} r={42 + Math.sin(t * 4 + i) * 5} fill="#38bdf8" opacity={0.3 * th} />}
        <Tx x={F(lo, la)[0]} y={F(lo, la)[1]} s={16} c="#0c4a6e" w={900} halo>{nm}</Tx></g>; })}
      {p.keys.map((k, i) => { const [lo, la, c, nm] = ARAB[k], [x, y] = F(lo, la), o = at(u, ap(i), 0.05), hot = i === cur && u < ap(n - 1) + 0.12;
        const [clo, cla, cn, sx, sy] = CAP[k], [cx, cy] = F(clo, cla), na = NAME_AT[k] ? F(...NAME_AT[k]) : [x, y];
        if (o <= 0) return null;
        return <g key={k} opacity={o}>
          <circle cx={x} cy={y} r={(p.view === "levant" ? 34 : 30) * (k === "saudi" ? 3 : k === "bahrain" || k === "qatar" || k === "lebanon" || k === "palestine" ? 0.6 : 1)} fill={c} opacity={hot ? 0.45 : 0.25} />
          {NAME_AT[k] && <line x1={na[0]} y1={na[1]} x2={x} y2={y} stroke={c} strokeWidth="2" strokeDasharray="4 3" />}
          <Tx x={na[0]} y={na[1]} s={hot ? 21 : 18} c={c} w={900} halo>{nm}</Tx>
          <Star x={cx} y={cy} r={9} c={c} />
          <Tx x={cx + sx * 34} y={cy + sy * 16} s={14} c={INK} w={800} halo>{cn}</Tx>
        </g>; })}
      {p.three && th > 0 && <g opacity={th}>
        <Arrow x1={F(36.6, 19.4)[0]} y1={F(36.6, 19.4)[1]} x2={F(40.2, 20.6)[0]} y2={F(40.2, 20.6)[1]} c="#0284c7" w={8} />
        <Arrow x1={F(54.0, 13.6)[0]} y1={F(54.0, 13.6)[1]} x2={F(51.8, 17.0)[0]} y2={F(51.8, 17.0)[1]} c="#0284c7" w={8} />
        <Arrow x1={F(52.4, 28.2)[0]} y1={F(52.4, 28.2)[1]} x2={F(50.4, 26.9)[0]} y2={F(50.4, 26.9)[1]} c="#0284c7" w={8} />
      </g>}
    </g>
    <rect x={880} y={V.y} width={W} height={V.h} rx={20} fill="none" stroke="#6b5530" strokeWidth="4" />
    <NorthArrow x={1385} y={V.y + 46} r={24} o={0.95} />
    {p.title && <Tx x={1150} y={V.y - 26} s={22} w={900}>{p.title}</Tx>}
    {p.keys.map((k, i) => { const [, , c, nm] = ARAB[k]; return <Card key={k} x={190} y={cy0 + i * (ch + 10)} w={650} h={ch} e="🏳️" t={nm} s={`العاصمة: ${CAP[k][2]}`} c={c} o={at(u, ap(i) + 0.02, 0.05)} hot={i === cur} />; })}
    {p.three && <Lbl x={1150} y={608} text="المياهُ تحيطُ بها من ثلاثِ جهات" fill="#0369a1" fs={20} o={th} />}
    {p.note && <Lbl x={515} y={606} text={p.note} fill={GREEN} fs={19} o={at(u, 0.86)} />}
  </g>;
}

/* ================================================================ timeline, right to left */
function Tline({ u, t, ev, title, ends = ["الأقدم", "الأحدث"] }: { u: number; t: number; ev: { y: string; e: string; t: string }[]; title?: string; ends?: [string, string] }) {
  const n = ev.length, X0 = 1380, X1 = 220, Y = 382, step = (X0 - X1) / n, cw = Math.min(230, step * 2 - 16), draw = ease(clamp(u / 0.1));
  const ap = (i: number) => 0.1 + (i * 0.74) / n, cur = ev.reduce((k, _, i) => (u >= ap(i) ? i : k), -1);
  return <g>
    <defs><linearGradient id="st-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6e3" /><stop offset="1" stopColor="#efe2c1" /></linearGradient></defs>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="url(#st-bg)" />
    {title && <Tx x={800} y={148} s={24} w={900} o={at(u, 0.02)}>{title}</Tx>}
    <line x1={1410} y1={Y} x2={lerp(1410, 196, draw)} y2={Y} stroke="#8a6238" strokeWidth="9" strokeLinecap="round" />
    {draw > 0.98 && <path d={`M182 ${Y} l26 -16 v32z`} fill="#8a6238" />}
    <Tx x={1380} y={Y + 34} s={16} c="#8a6238" o={draw}>{ends[0]}</Tx><Tx x={230} y={Y + 34} s={16} c="#8a6238" o={draw}>{ends[1]}</Tx>
    {ev.map((e, i) => { const o = at(u, ap(i), 0.05), x = X0 - (i + 0.5) * step, up = i % 2 === 0, hot = i === cur, ls = wrap(e.t, Math.floor(cw / 11.5)), ch = 62 + ls.length * 25, cy = up ? Y - 62 - ch : Y + 62, drop = (1 - o) * (up ? -26 : 26);
      if (o <= 0) return null;
      return <g key={i} opacity={o} transform={`translate(0 ${drop})`}>
        <line x1={x} y1={up ? cy + ch : Y + 22} x2={x} y2={up ? Y - 22 : cy} stroke={hot ? RED : "#a78b5f"} strokeWidth="3" />
        <rect x={x - cw / 2} y={cy} width={cw} height={ch} rx={16} fill="#fff" stroke={hot ? RED : "#d6c7a3"} strokeWidth={hot ? 4 : 2} />
        <Emo x={x} y={cy + 32} s={34}>{e.e}</Emo>
        <Lines x={x} y={cy + 62 + (ls.length * 25) / 2 - 4} lines={ls} s={19} />
        <rect x={x - 62} y={Y - 21} width={124} height={42} rx={21} fill={hot ? RED : PURPLE} stroke="#fff" strokeWidth="3" />
        <Tx x={x} y={Y} s={21} c="#fff" w={900}>{e.y}</Tx>
        {hot && <circle cx={x} cy={Y} r={36 + Math.sin(t * 5) * 4} fill={RED} opacity=".15" />}
      </g>; })}
  </g>;
}

/* ================================================================ traditional dress */
/* a face looking at us (local coords: centre 0, -140) */
function Face({ woman = false, t }: { woman?: boolean; t: number }) {
  const blink = (t % 4) > 3.85 ? 0.15 : 1;
  return <g>
    <ellipse cx={0} cy={-140} rx={30} ry={36} fill="#dca777" />
    <ellipse cx={-30} cy={-138} rx={5} ry={9} fill="#cf9867" /><ellipse cx={30} cy={-138} rx={5} ry={9} fill="#cf9867" />
    <path d="M-18 -156 q7 -5 14 0 M4 -156 q7 -5 14 0" stroke="#3b2414" strokeWidth={woman ? 2.5 : 4} fill="none" strokeLinecap="round" />
    <ellipse cx={-11} cy={-146} rx={4} ry={4.5 * blink} fill="#2b1a0e" /><ellipse cx={11} cy={-146} rx={4} ry={4.5 * blink} fill="#2b1a0e" />
    <path d="M0 -142 q-4 10 2 12" stroke="#b77b4e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {woman ? <g><circle cx={-17} cy={-128} r={6} fill="#f0857a" opacity=".45" /><circle cx={17} cy={-128} r={6} fill="#f0857a" opacity=".45" />
      <path d="M-9 -120 q9 8 18 0" stroke="#b4473f" strokeWidth="3" fill="none" strokeLinecap="round" /></g>
      : <g><path d="M-16 -124 q8 -6 16 -2 q8 -4 16 2 q-8 6 -16 2 q-8 4 -16 -2z" fill="#2b1a0e" />
        <path d="M-8 -116 q8 5 16 0" stroke="#7a3d1f" strokeWidth="2.5" fill="none" strokeLinecap="round" /></g>}
  </g>;
}
/* a Jordanian man: white thobe, then the shmagh, the agal and the brown cloak with gold trim */
function Man({ worn, t }: { worn: Record<string, number>; t: number }) {
  const sw = Math.sin(t * 1.5) * 1.5;
  return <g transform={`translate(0 ${sw})`}>
    <ellipse cx={0} cy={234} rx={90} ry={12} fill="#000" opacity=".15" />
    {/* the thobe */}
    <path d="M-52 -98 Q0 -112 52 -98 L72 226 L-72 226Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
    <path d="M0 -96 V40" stroke="#e2e8f0" strokeWidth="3" />
    <path d="M-52 -96 L-80 60 L-62 64 L-44 -40Z" fill="#f1f5f9" stroke="#cbd5e1" /><path d="M52 -96 L80 60 L62 64 L44 -40Z" fill="#f1f5f9" stroke="#cbd5e1" />
    <circle cx={-71} cy={70} r={10} fill="#dca777" /><circle cx={71} cy={70} r={10} fill="#dca777" />
    <path d="M-34 226 h22 M12 226 h22" stroke="#4b3621" strokeWidth="9" strokeLinecap="round" />
    {/* the cloak */}
    <g opacity={worn.bisht}>
      <path d="M-58 -100 Q-74 60 -90 226 L-24 226 L-16 -92Z" fill="#7a4a24" /><path d="M58 -100 Q74 60 90 226 L24 226 L16 -92Z" fill="#7a4a24" />
      <path d="M-16 -92 L-24 226 M16 -92 L24 226" stroke="#e2b04a" strokeWidth="5" />
      <path d="M-58 -100 L-86 50 L-66 56 Z M58 -100 L86 50 L66 56 Z" fill="#6b3f1d" />
    </g>
    <rect x={-10} y={-108} width={20} height={14} fill="#dca777" />
    {/* the shmagh behind the face */}
    <g opacity={worn.shmagh}>
      <path d="M-44 -168 Q0 -205 44 -168 L62 -72 Q40 -60 30 -104 L-30 -104 Q-40 -60 -62 -72Z" fill="url(#sd-check)" stroke="#b91c1c" strokeWidth="2" />
    </g>
    <Face t={t} />
    <g opacity={worn.shmagh}><path d="M-40 -164 Q0 -196 40 -164 Q0 -176 -40 -164Z" fill="url(#sd-check)" stroke="#b91c1c" strokeWidth="2" />
      <path d="M-38 -166 Q0 -192 38 -166" fill="none" stroke="#fff" strokeWidth="6" /></g>
    <g opacity={worn.agal} transform={`translate(0 ${(1 - worn.agal) * -30})`}>
      <ellipse cx={0} cy={-176} rx={38} ry={9} fill="none" stroke="#111" strokeWidth="6" /><ellipse cx={0} cy={-183} rx={35} ry={8} fill="none" stroke="#222" strokeWidth="5" />
    </g>
  </g>;
}
/* a Jordanian woman: a dark dress, then its hand embroidery, the head cover with the band, and the sash */
function Woman({ worn, t }: { worn: Record<string, number>; t: number }) {
  const sw = Math.sin(t * 1.5 + 1) * 1.5;
  const X = (x: number, y: number, k: string) => <path key={k} d={`M${x - 4} ${y - 4} l8 8 m-8 0 l8 -8`} stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />;
  return <g transform={`translate(0 ${sw})`}>
    <ellipse cx={0} cy={234} rx={100} ry={12} fill="#000" opacity=".15" />
    {/* the head cover behind */}
    <g opacity={worn.scarf}><path d="M-46 -150 Q-50 -196 0 -200 Q50 -196 46 -150 L66 -70 Q0 -50 -66 -70Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" /></g>
    {/* the dress */}
    <path d="M-50 -98 Q0 -112 50 -98 L92 226 L-92 226Z" fill="#1e1b2e" />
    <path d="M-50 -96 L-86 54 L-66 62 L-42 -36Z M50 -96 L86 54 L66 62 L42 -36Z" fill="#26223a" />
    <circle cx={-76} cy={66} r={10} fill="#dca777" /><circle cx={76} cy={66} r={10} fill="#dca777" />
    <path d="M-34 228 h22 M12 228 h22" stroke="#7c2d12" strokeWidth="9" strokeLinecap="round" />
    {/* the embroidery */}
    <g opacity={worn.thob}>
      <rect x={-28} y={-94} width={56} height={66} rx={4} fill="#7f1d1d" opacity=".35" />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => X(-16 + c * 16, -82 + r * 16, `c${r}${c}`)))}
      {[-1, 1].map((sd) => [0, 1, 2, 3, 4, 5, 6].map((r) => X(sd * (54 + r * 4), 20 + r * 28, `s${sd}${r}`)))}
      <path d="M-90 214 H90" stroke="#dc2626" strokeWidth="8" /><path d="M-88 214 H88" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 6" />
      {[-60, -40, -20, 0, 20, 40, 60].map((x) => X(x, 198, `h${x}`))}
      {[-1, 1].map((sd) => [0, 1, 2].map((r) => X(sd * 66, -40 + r * 22, `a${sd}${r}`)))}
    </g>
    <g opacity={worn.belt}><rect x={-62} y={-32} width={124} height={24} rx={6} fill="#b91c1c" /><path d="M-60 -20 H60" stroke="#fde68a" strokeWidth="3" strokeDasharray="8 5" />
      <path d="M40 -10 l10 44 l8 -4 l-6 -40z" fill="#b91c1c" /></g>
    <rect x={-10} y={-108} width={20} height={14} fill="#dca777" />
    <Face woman t={t} />
    {/* the band over the forehead, with little coins */}
    <g opacity={worn.scarf}><path d="M-38 -162 Q0 -186 38 -162" stroke="#b91c1c" strokeWidth="9" fill="none" strokeLinecap="round" />
      {[-24, -12, 0, 12, 24].map((x) => <circle key={x} cx={x} cy={-171 + Math.abs(x) * 0.28} r={3.5} fill="#fbbf24" />)}</g>
    {worn.scarf < 1 && <path d="M-33 -146 Q-36 -188 0 -188 Q36 -188 33 -146 Q28 -168 0 -170 Q-28 -168 -33 -146Z" fill="#2b1d12" opacity={1 - worn.scarf} />}
  </g>;
}
function Dress({ u, t }: { u: number; t: number }) {
  const A = { shmagh: 0.12, agal: 0.26, bisht: 0.4, thob: 0.55, scarf: 0.68, belt: 0.8 };
  const w = Object.fromEntries(Object.entries(A).map(([k, a]) => [k, at(u, a, 0.05)])) as Record<string, number>;
  const L = (k: keyof typeof A, x: number, y: number, tx: number, text: string) => { const o = w[k]; return o > 0 && <g key={k} opacity={o}>
    <line x1={x} y1={y} x2={tx} y2={y} stroke="#6b5530" strokeWidth="2.5" strokeDasharray="5 4" /><circle cx={x} cy={y} r={6} fill="#6b5530" />
    <Lbl x={tx + (tx < x ? -1 : 1) * (text.length * 5.2 + 30)} y={y} text={text} fill="#7c2d12" fs={19} /></g>; };
  return <g>
    <defs><linearGradient id="sd-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf2e0" /><stop offset="1" stopColor="#ecd9b4" /></linearGradient>
      <pattern id="sd-check" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff" /><rect width="5" height="5" fill="#dc2626" /><rect x="5" y="5" width="5" height="5" fill="#fca5a5" /></pattern></defs>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="url(#sd-bg)" />
    <rect x={430} y={578} width={740} height={34} rx={8} fill="#9b2226" /><path d="M440 595 H1160" stroke="#e9c46a" strokeWidth="4" strokeDasharray="18 10" />
    <g transform="translate(640 380) scale(0.88)"><Man worn={w} t={t} /></g>
    <g transform="translate(960 380) scale(0.88)"><Woman worn={w} t={t} /></g>
    {L("shmagh", 594, 270, 520, "الشماغ")}{L("agal", 670, 220, 740, "العقال")}
    {L("bisht", 585, 440, 520, "الثوبُ والعباءة")}
    {L("thob", 1010, 450, 1090, "ثوبٌ مطرّزٌ يدويّاً")}{L("scarf", 1000, 232, 1070, "غطاءُ الرأس: المنديلُ والعصبة")}{L("belt", 910, 361, 840, "الحزام")}
    <Lbl x={800} y={150} text="لكلِّ منطقةٍ زيٌّ خاصّ: في التصميمِ واللونِ والتطريز" fill={INK} fs={20} o={at(u, 0.9)} />
  </g>;
}

/* ================================================================ the three powers */
function Column({ x, top, bot, h, c }: { x: number; top: number; bot: number; h: number; c: string }) {
  const y = bot - (bot - top) * h;
  return <g>
    <rect x={x - 52} y={y} width={104} height={bot - y} fill="#f1ede4" stroke="#b9ae97" strokeWidth="2" />
    {[-30, -10, 10, 30].map((d) => <line key={d} x1={x + d} y1={y + 8} x2={x + d} y2={bot - 4} stroke="#cfc6b3" strokeWidth="5" />)}
    <rect x={x - 66} y={y - 18} width={132} height={20} rx={4} fill={c} />
    <rect x={x - 62} y={bot - 2} width={124} height={14} rx={3} fill="#d9d2c2" />
  </g>;
}
function Powers({ u, t, phase }: { u: number; t: number; phase: "build" | "pyramid" }) {
  if (phase === "pyramid") {
    const T3: [string, string, string, number][] = [["📜 الدستور", "القانونُ الأعلى في الدولة", "#7c3aed", 0.06], ["⚖️ القوانين", "تضعُها السلطةُ التشريعيّة", "#2563eb", 0.36], ["📋 الأنظمة", "تضعُها السلطةُ التنفيذيّة لتنفيذِ القوانين", "#0f766e", 0.62]];
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f7f3ea" />
      {T3.map(([a, b, c, s], i) => { const o = at(u, s), w = 360 + i * 300, y = 160 + i * 140, drop = (1 - o) * -40;
        return o > 0 && <g key={a} opacity={o} transform={`translate(0 ${drop})`}>
          <path d={`M${800 - w / 2 + 40} ${y} H${800 + w / 2 - 40} L${800 + w / 2} ${y + 120} H${800 - w / 2}Z`} fill={c} />
          <Tx x={800} y={y + 40} s={30} c="#fff" w={900}>{a}</Tx><Tx x={800} y={y + 84} s={21} c="#fff" w={700}>{b}</Tx></g>; })}
      <Lbl x={1250} y={220} text="لا يخالفُه أيُّ قانونٍ آخر" fill={RED} fs={19} o={at(u, 0.84)} />
    </g>;
  }
  const C: [number, string, string, string, string, number][] = [
    [1120, "التشريعيّة", "تضعُ القوانين", "مجلسُ الأعيانِ ومجلسُ النوّاب", "#2563eb", 0.2],
    [800, "التنفيذيّة", "تنفّذُ القوانين", "الملكُ بواسطةِ مجلسِ الوزراء", "#0f766e", 0.42],
    [480, "القضائيّة", "تفصلُ في النزاعات", "تتولّاها المحاكم", "#b45309", 0.64],
  ];
  const roof = at(u, 0.05), TOP = 262, BOT = 500;
  return <g>
    <defs><linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbeafe" /><stop offset="1" stopColor="#f8fafc" /></linearGradient></defs>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="url(#sp-sky)" />
    <rect x={330} y={BOT + 10} width={940} height={22} rx={4} fill="#cbbfa6" />
    <rect x={300} y={BOT + 30} width={1000} height={20} rx={4} fill="#b9ae97" />
    {C.map(([x, , , , c, s]) => { const h = ease(clamp((u - s) / 0.12)); return h > 0 && <Column key={x} x={x} top={TOP} bot={BOT + 10} h={h} c={c} />; })}
    <g opacity={roof} transform={`translate(0 ${(1 - roof) * -40})`}>
      <path d={`M300 ${TOP - 6} L800 140 L1300 ${TOP - 6}Z`} fill="#7c3aed" stroke="#fff" strokeWidth="4" />
      <Tx x={800} y={TOP - 46} s={28} c="#fff" w={900}>📜 الدستور</Tx>
    </g>
    {C.map(([x, nm, a, b, c, s]) => { const o = at(u, s + 0.1); return o > 0 && <g key={nm} opacity={o}>
      <rect x={x - 112} y={326} width={224} height={46} rx={23} fill={c} /><Tx x={x} y={349} s={21} c="#fff" w={900}>{`السلطةُ ${nm}`}</Tx>
      <Tx x={x} y={412} s={21} w={900} halo>{a}</Tx>
      <Tx x={x} y={576} s={17} w={700} c="#334155">{b}</Tx>
      {Math.abs(u - s - 0.16) < 0.1 && <circle cx={x} cy={390} r={120 + Math.sin(t * 5) * 6} fill={c} opacity=".08" />}
    </g>; })}
  </g>;
}

/* ================================================================ parliamentary, monarchic, hereditary */
function Rule({ u, t }: { u: number; t: number }) {
  const P: [number, string, string, string, number][] = [[1180, "نيابيّ", "الشعبُ ينتخبُ نوّابَه", "#2563eb", 0.04], [800, "ملكيّ", "الملكُ رأسُ الدولة", "#b45309", 0.34], [420, "وراثيّ", "ينتقلُ الحكمُ في أسرةِ الملكِ عبدِ الله الأوّل", "#7c3aed", 0.6]];
  const KINGS = ["عبدُ اللهِ الأوّل", "طلال", "الحسين", "عبدُ اللهِ الثاني", "وليُّ العهد: الحسين"];
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f7f3ea" />
    {P.map(([x, nm, s, c, a], i) => { const o = at(u, a); return o > 0 && <g key={nm} opacity={o} transform={`translate(0 ${(1 - o) * 30})`}>
      <rect x={x - 175} y={140} width={350} height={460} rx={22} fill="#fff" stroke={c} strokeWidth="4" />
      <rect x={x - 175} y={140} width={350} height={60} rx={22} fill={c} /><rect x={x - 175} y={176} width={350} height={24} fill={c} />
      <Tx x={x} y={170} s={30} c="#fff" w={900}>{nm}</Tx>
      {i === 0 && <g>{/* a ballot box, papers dropping in */}
        <rect x={x - 90} y={330} width={180} height={150} rx={10} fill="#e0f2fe" stroke="#0369a1" strokeWidth="4" /><rect x={x - 40} y={326} width={80} height={10} rx={4} fill="#0369a1" />
        {[0, 1, 2].map((k) => { const f = ((u - a) * 6 + k / 3) % 1; return u > a + 0.04 && <rect key={k} x={x - 22 + (k - 1) * 4} y={250 + f * 80} width={44} height={56} rx={4} fill="#fff" stroke="#64748b" strokeWidth="2" opacity={f < 0.9 ? 1 : (1 - f) * 10} transform={`rotate(${(k - 1) * 8} ${x} ${280 + f * 80})`} />; })}
        <Emo x={x - 120} y={270} s={44}>🙋‍♂️</Emo><Emo x={x + 120} y={270} s={44}>🙋‍♀️</Emo>
        <Tx x={x} y={410} s={24} c="#0369a1">صندوقُ الاقتراع</Tx></g>}
      {i === 1 && <g><Emo x={x} y={360} s={150}>👑</Emo></g>}
      {i === 2 && KINGS.map((k, j) => { const o2 = at(u, a + 0.04 + j * 0.05, 0.04); return o2 > 0 && <g key={k} opacity={o2}>
        {j > 0 && <line x1={x} y1={234 + j * 64 - 30} x2={x} y2={234 + j * 64 - 18} stroke={c} strokeWidth="4" />}
        <rect x={x - 140} y={234 + j * 64 - 22} width={280} height={44} rx={22} fill={j === 4 ? "#ede9fe" : "#f5f3ff"} stroke={c} strokeWidth="2" />
        <Tx x={x} y={234 + j * 64} s={20}>{`👑 ${k}`}</Tx></g>; })}
      {i < 2 && <Lines x={x} y={545} lines={wrap(s, 18)} s={22} w={800} />}
      {i === 2 && <Lines x={x} y={566} lines={wrap(s, 22)} s={18} w={700} />}
      {Math.abs(u - a - 0.14) < 0.12 && <rect x={x - 181} y={134} width={362} height={472} rx={26} fill="none" stroke={c} strokeWidth="3" opacity={0.5 + Math.sin(t * 5) * 0.3} />}
    </g>; })}
  </g>;
}

/* ================================================================ raw material → factory → product */
function Chain({ u, t, rows, title }: { u: number; t: number; rows: { a: ET; b: ET; tag: string; c: string }[]; title?: string }) {
  const n = rows.length, top = title ? 180 : 140, h = Math.min(126, (600 - top - (n - 1) * 14) / n), ap = (i: number) => 0.06 + (i * 0.78) / n, d = 0.78 / n;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f3f4f6" />
    {title && <Tx x={800} y={150} s={24} w={900} o={at(u, 0.02)}>{title}</Tx>}
    {rows.map((r, i) => { const a = ap(i), o = at(u, a, 0.05), y = top + i * (h + 14), cy = y + h / 2, f = clamp((u - a - d * 0.2) / (d * 0.6)), out = at(u, a + d * 0.75, 0.05);
      if (o <= 0) return null;
      const bx = f < 0.5 ? lerp(1010, 820, f * 2) : lerp(820, 640, f * 2 - 1);
      return <g key={i} opacity={o}>
        <rect x={190} y={y} width={1220} height={h} rx={18} fill="#fff" stroke="#e5e7eb" strokeWidth="2" />
        <rect x={1250} y={cy - 24} width={150} height={48} rx={24} fill={r.c} /><Tx x={1325} y={cy} s={18} c="#fff" w={900}>{r.tag}</Tx>
        <Emo x={1180} y={cy} s={Math.min(54, h * 0.5)}>{r.a.e}</Emo><Tx x={1180} y={cy + h * 0.36} s={17} w={800}>{r.a.t}</Tx>
        <Arrow x1={1100} y1={cy} x2={900} y2={cy} c="#94a3b8" w={6} />
        <g transform={`translate(820 ${cy})`}><rect x={-60} y={-h * 0.32} width={120} height={h * 0.64} rx={8} fill="#64748b" />
          <rect x={20} y={-h * 0.32 - 34} width={22} height={36} fill="#475569" />
          {f > 0 && f < 1 && [0, 1].map((k) => <circle key={k} cx={31 + Math.sin(t * 3 + k) * 6} cy={-h * 0.32 - 44 - k * 18 - ((t * 20) % 18)} r={8 + k * 3} fill="#cbd5e1" opacity=".7" />)}
          <circle cx={-22} cy={0} r={h * 0.16} fill="none" stroke="#fbbf24" strokeWidth="6" strokeDasharray="8 6" transform={`rotate(${t * 120} -22 0)`} />
          <Tx x={0} y={h * 0.32 + 14} s={14} c="#475569">مصنع</Tx></g>
        <Arrow x1={740} y1={cy} x2={560} y2={cy} c="#94a3b8" w={6} />
        {f > 0 && f < 1 && <circle cx={bx} cy={cy} r={11} fill={r.c} />}
        <g opacity={out}><rect x={230} y={cy - h * 0.4} width={300} height={h * 0.8} rx={14} fill={r.c} opacity=".12" stroke={r.c} strokeWidth="3" />
          <Emo x={470} y={cy} s={Math.min(50, h * 0.46)}>{r.b.e}</Emo><Tx x={430} y={cy} s={20} a="start">{r.b.t}</Tx></g>
      </g>; })}
  </g>;
}

/* ================================================================ flood and drip irrigation */
function Drip({ u, t }: { u: number; t: number }) {
  const go = clamp((u - 0.1) / 0.5), G = 470, PL = (x0: number) => [0, 1, 2, 3, 4].map((i) => x0 + 50 + i * 105);
  const tank = (x: number, lvl: number, c: string) => <g><rect x={x - 46} y={180} width={92} height={150} rx={12} fill="#fff" stroke="#64748b" strokeWidth="3" />
    <rect x={x - 42} y={326 - 142 * lvl} width={84} height={142 * lvl} rx={8} fill={c} opacity=".75" /><Tx x={x} y={346} s={15} c="#475569">الماءُ المستعمل</Tx></g>;
  return <g>
    <defs><linearGradient id="sr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bae6fd" /><stop offset="1" stopColor="#fefce8" /></linearGradient></defs>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="url(#sr-sky)" />
    <line x1={800} y1={130} x2={800} y2={610} stroke="#94a3b8" strokeWidth="3" strokeDasharray="10 8" />
    {[[830, false], [200, true]].map(([x0, drip]) => { const dr = drip as boolean, X = x0 as number; return <g key={X}>
      <rect x={X} y={G} width={570} height={130} fill="#8b5e34" /><rect x={X} y={G} width={570} height={16} fill="#6b4423" />
      {/* the water */}
      {!dr && <g><rect x={X} y={G - 6} width={570 * go} height={22} fill="#38bdf8" opacity=".75" />
        {go > 0.3 && [0, 1, 2, 3].map((k) => <path key={k} d={`M${X + 80 + k * 140} ${G - 20 - ((t * 25 + k * 13) % 60)} q8 -10 0 -20 q-8 -10 0 -20`} stroke="#94a3b8" strokeWidth="3" fill="none" opacity={0.6 * go} />)}</g>}
      {dr && <g><line x1={X} y1={G - 70} x2={X + 570} y2={G - 70} stroke="#111827" strokeWidth="7" opacity={at(u, 0.08)} />
        {PL(X).map((x, k) => <g key={k}>{go > 0 && <circle cx={x + 16} cy={G - 64 + ((t * 70 + k * 11) % 56)} r={5} fill="#0ea5e9" />}
          <ellipse cx={x} cy={G + 6} rx={34 * go} ry={8} fill="#0369a1" opacity=".5" /></g>)}</g>}
      {PL(X).map((x, k) => <g key={k}><path d={`M${x} ${G} V${G - 74}`} stroke="#15803d" strokeWidth="6" />
        <ellipse cx={x - 20} cy={G - 46} rx={22} ry={10} fill="#22c55e" transform={`rotate(-30 ${x - 20} ${G - 46})`} /><ellipse cx={x + 20} cy={G - 60} rx={22} ry={10} fill="#16a34a" transform={`rotate(30 ${x + 20} ${G - 60})`} />
        <circle cx={x} cy={G - 82} r={11} fill="#ef4444" /></g>)}
      {tank(dr ? 720 : 1350, dr ? 0.25 * go : 0.92 * go, dr ? "#38bdf8" : "#0284c7")}
      <Lbl x={X + 285} y={160} text={dr ? "💧 الريُّ بالتنقيط" : "🌊 الريُّ بالغمر"} fill={dr ? GREEN : "#0369a1"} fs={22} />
      <Lbl x={X + 285} y={600} text={dr ? "قطراتٌ عندَ الجذور: توفّرُ الماء" : "الماءُ يغمرُ الحقلَ ويضيعُ كثيرٌ منه"} fill={dr ? GREEN : RED} fs={18} o={at(u, 0.66)} />
    </g>; })}
  </g>;
}

/* ================================================================ the directions and the compass */
function Rose({ u, t, compass }: { u: number; t: number; compass?: boolean }) {
  const cx = compass ? 600 : 800, cy = 372, R = 170;
  const MAIN: [number, string][] = [[90, "الشمال"], [270, "الجنوب"], [0, "الشرق"], [180, "الغرب"]];
  const SUB: [number, string][] = [[45, "الشمالُ الشرقيّ"], [135, "الشمالُ الغربيّ"], [315, "الجنوبُ الشرقيّ"], [225, "الجنوبُ الغربيّ"]];
  const pt = (d: number, r: number): P2 => [cx + r * Math.cos((d * Math.PI) / 180), cy - r * Math.sin((d * Math.PI) / 180)];
  const needle = compass ? at(u, 0.72) : 0, ang = needle > 0 ? 70 * Math.exp(-(u - 0.72) * 14) * Math.cos((u - 0.72) * 60) : 70;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f8f5ec" />
    <circle cx={cx} cy={cy} r={R + 8} fill="#fffaf0" stroke="#d6c7a3" strokeWidth="3" />
    {SUB.map(([d, nm], i) => { const o = at(u, 0.4 + i * 0.06), [x, y] = pt(d, R * 0.78), [lx, ly] = pt(d, R + 58), [a1, b1] = pt(d + 90, 16), [a2, b2] = pt(d - 90, 16); return o > 0 && <g key={nm} opacity={o}>
      <path d={`M${x} ${y} L${a1} ${b1} L${cx} ${cy} L${a2} ${b2}Z`} fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
      <rect x={lx - 82} y={ly - 19} width={164} height={38} rx={19} fill="#64748b" /><Tx x={lx} y={ly} s={18} c="#fff">{nm}</Tx></g>; })}
    {MAIN.map(([d, nm], i) => { const o = at(u, 0.06 + i * 0.07), [x, y] = pt(d, R), [a1, b1] = pt(d + 90, 26), [a2, b2] = pt(d - 90, 26), [lx, ly] = pt(d, R + 40); return o > 0 && <g key={nm} opacity={o}>
      <path d={`M${x} ${y} L${a1} ${b1} L${cx} ${cy} L${a2} ${b2}Z`} fill={d === 90 ? RED : "#1e3a8a"} stroke="#fff" strokeWidth="2" />
      <rect x={lx - 58} y={ly - 21} width={116} height={42} rx={21} fill={d === 90 ? RED : "#1e3a8a"} /><Tx x={lx} y={ly} s={21} c="#fff" w={900}>{nm}</Tx></g>; })}
    <circle cx={cx} cy={cy} r={12} fill="#fde68a" stroke="#92400e" strokeWidth="3" />
    <Lbl x={cx - 270} y={150} text="الاتّجاهاتُ الأصليّة" fill="#1e3a8a" fs={17} o={at(u, 0.08) * (1 - at(u, 0.4))} />
    <Lbl x={cx - 270} y={150} text="الاتّجاهاتُ الفرعيّة: بينَ الأصليّة" fill="#475569" fs={17} o={at(u, 0.42)} />
    {compass && needle > 0 && <g opacity={needle}>
      <circle cx={1170} cy={cy} r={150} fill="#1f2937" /><circle cx={1170} cy={cy} r={136} fill="#f8fafc" stroke="#94a3b8" strokeWidth="3" />
      {Array.from({ length: 36 }, (_, i) => { const a = (i * 10 * Math.PI) / 180; return <line key={i} x1={1170 + 122 * Math.sin(a)} y1={cy - 122 * Math.cos(a)} x2={1170 + (i % 9 === 0 ? 104 : 114) * Math.sin(a)} y2={cy - (i % 9 === 0 ? 104 : 114) * Math.cos(a)} stroke="#475569" strokeWidth={i % 9 === 0 ? 4 : 2} />; })}
      <Tx x={1170} y={cy - 86} s={22} c={RED} w={900}>ش</Tx><Tx x={1170} y={cy + 86} s={20} c="#334155">ج</Tx><Tx x={1256} y={cy} s={20} c="#334155">ق</Tx><Tx x={1084} y={cy} s={20} c="#334155">غ</Tx>
      <g transform={`rotate(${ang} 1170 ${cy})`}><path d={`M1170 ${cy - 100} L1184 ${cy} L1156 ${cy}Z`} fill={RED} /><path d={`M1170 ${cy + 100} L1184 ${cy} L1156 ${cy}Z`} fill="#334155" /></g>
      <circle cx={1170} cy={cy} r={10} fill="#fbbf24" />
      <Lbl x={1170} y={580} text="البوصلةُ: إبرتُها تشيرُ إلى الشمال" fill={INK} fs={19} o={at(u, 0.82)} />
    </g>}
  </g>;
}

/* ================================================================ the solar system */
const PL_ORDER = ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"];
function Moon({ x, y, r, f }: { x: number; y: number; r: number; f: number }) {
  const rx = r * Math.abs(Math.cos(Math.PI * f));
  return <g><circle cx={x} cy={y} r={r} fill="#334155" />
    {f > 0.02 && <path d={`M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r} A${rx} ${r} 0 0 ${f < 0.5 ? 0 : 1} ${x} ${y - r}Z`} fill="#f1f5f9" />}</g>;
}
function Solar({ u, t, phase }: { u: number; t: number; phase: "order" | "star" | "moon" }) {
  const sky = <g><rect x={170} y={118} width={1260} height={504} rx={26} fill="#050a1a" /><g transform="translate(170 118)"><Starfield w={1260} h={504} id="ss" t={t} n={160} /></g></g>;
  if (phase === "order") {
    const X = [1210, 1130, 1040, 955, 810, 620, 450, 300], RR = [10, 17, 18, 13, 52, 40, 27, 26], Y = 370;
    return <g>{sky}
      <clipPath id="ss-clip"><rect x={170} y={118} width={1260} height={504} rx={26} /></clipPath>
      <g clipPath="url(#ss-clip)"><Sun x={1440} y={Y} r={170} t={t} id="ssun" /></g>
      <Tx x={1330} y={176} s={22} c="#fde68a" w={900} o={at(u, 0.02)}>الشمس</Tx>
      {PL_ORDER.map((k, i) => { const o = at(u, 0.06 + i * 0.09, 0.05), x = X[i], r = RR[i], hot = k === "earth" && u > 0.82; return o > 0 && <g key={k} opacity={o}>
        <ellipse cx={1440} cy={Y} rx={1440 - x} ry={(1440 - x) * 0.18} fill="none" stroke="#7c8db5" strokeOpacity=".22" />
        <Planet kind={k} x={x} y={Y} r={r} lx={1} ly={0} t={t} id={`so${k}`} />
        <circle cx={x} cy={Y - r - 34} r={17} fill={hot ? GREEN : "#334155"} /><Tx x={x} y={Y - r - 34} s={18} c="#fff">{AR(i + 1)}</Tx>
        <Tx x={x} y={Y + r + (k === "saturn" ? 34 : 24)} s={19} c={hot ? "#86efac" : "#e2e8f0"} w={hot ? 900 : 700}>{PLANETS[k][2]}</Tx>
        {hot && <circle cx={x} cy={Y} r={r + 12 + Math.sin(t * 5) * 3} fill="none" stroke="#86efac" strokeWidth="3" />}
      </g>; })}
      <Lbl x={760} y={600} text="ثمانيةُ كواكبَ معتمةٌ تدورُ حولَ الشمس" fill="#1e3a8a" fs={20} o={at(u, 0.82)} />
    </g>;
  }
  if (phase === "star") {
    const rays = at(u, 0.4);
    return <g>{sky}
      <Sun x={420} y={360} r={150} t={t} id="sst" />
      {rays > 0 && [-90, -45, 0, 45, 90].map((d) => <line key={d} x1={600} y1={360 + d * 0.6} x2={lerp(600, 1040, rays)} y2={360 + d * 0.9} stroke="#fde68a" strokeWidth="4" strokeDasharray="16 12" strokeDashoffset={-t * 60} opacity=".7" />)}
      <g opacity={at(u, 0.34)}><Planet kind="earth" x={1140} y={360} r={105} lx={-1} ly={0} t={t * 2} id="sse" /></g>
      <Lbl x={420} y={570} text="النجم: مضيءٌ بذاتِه، حرارتُه عاليةٌ جدّاً" fill="#b45309" fs={20} o={at(u, 0.12)} />
      <Lbl x={1140} y={570} text="الكوكب: معتمٌ يستمدُّ الضوءَ من النجم" fill="#1e3a8a" fs={20} o={at(u, 0.5)} />
      <Tx x={420} y={170} s={24} c="#fde68a" o={at(u, 0.06)}>الشمسُ نجم</Tx><Tx x={1140} y={170} s={24} c="#93c5fd" o={at(u, 0.4)}>الأرضُ كوكب</Tx>
    </g>;
  }
  const a = -Math.PI / 2 + u * Math.PI * 2 * 0.98, mx = 800 + 300 * Math.cos(a), my = 350 - 120 * Math.sin(a);
  const f = ((u * 0.98) % 1), lit = 0.5 - 0.5 * Math.cos(2 * Math.PI * f);
  return <g>{sky}
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={1430} y1={190 + k * 80} x2={1300} y2={190 + k * 80} stroke="#fde68a" strokeWidth="4" strokeDasharray="14 10" strokeDashoffset={-t * 50} opacity=".6" />)}
    <Tx x={1360} y={160} s={18} c="#fde68a">ضوءُ الشمس</Tx>
    <ellipse cx={800} cy={350} rx={300} ry={120} fill="none" stroke="#7c8db5" strokeOpacity=".4" strokeDasharray="6 6" />
    {my < 350 && <Planet kind="moon" x={mx} y={my} r={30} lx={1} ly={0} t={t} id="smo" />}
    <Planet kind="earth" x={800} y={350} r={90} lx={1} ly={0} t={t * 2} id="sme" />
    {my >= 350 && <Planet kind="moon" x={mx} y={my} r={30} lx={1} ly={0} t={t} id="smo2" />}
    <Tx x={668} y={350} s={20} c="#e2e8f0">الأرض</Tx><Tx x={mx} y={my < 350 ? my - 48 : my + 46} s={18} c="#e2e8f0">القمر</Tx>
    <g opacity={at(u, 0.2)}><rect x={300} y={524} width={1000} height={84} rx={20} fill="#0b1226" stroke="#334155" />
      <Tx x={1200} y={566} s={18} c="#cbd5e1" a="middle">شكلُ القمرِ كما نراه:</Tx>
      <Moon x={1000} y={566} r={30} f={lit} />
      {[0.1, 0.25, 0.5, 0.75].map((ff, i) => <Moon key={ff} x={860 - i * 120} y={566} r={24} f={ff} />)}</g>
    <Lbl x={800} y={150} text="القمرُ يدورُ حولَ الأرض، ويستمدُّ ضوءَه من الشمس" fill="#1e3a8a" fs={20} o={at(u, 0.04)} />
  </g>;
}

/* ================================================================ the thermal zones */
function Zones({ u, t }: { u: number; t: number }) {
  const cx = 860, cy = 372, R = 220;
  const band = (y1: number, y2: number) => { const h = (y: number) => Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy)));
    return `M${cx - h(y1)} ${y1} L${cx + h(y1)} ${y1} A${R} ${R} 0 0 1 ${cx + h(y2)} ${y2} L${cx - h(y2)} ${y2} A${R} ${R} 0 0 1 ${cx - h(y1)} ${y1}Z`; };
  const Z: [string, string, string, number, [number, number][], number][] = [
    ["المنطقةُ الحارّة", "🌴🐪", "#f97316", 0.34, [[cy - 58, cy + 58]], cy],
    ["المنطقةُ المعتدلة", "🌳🍊", "#84cc16", 0.5, [[cy - 158, cy - 58], [cy + 58, cy + 158]], cy - 108],
    ["المنطقةُ الباردة", "🐻‍❄️🧊", "#7dd3fc", 0.66, [[cy - R, cy - 158], [cy + 158, cy + R]], cy - 190],
  ];
  const rays = [-190, -150, -110, -60, -20, 20, 60, 110, 150, 190], eq = at(u, 0.2);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#050a1a" /><g transform="translate(170 118)"><Starfield w={1260} h={504} id="sz" t={t} n={120} /></g>
    <clipPath id="sz-clip"><rect x={170} y={118} width={1260} height={504} rx={26} /></clipPath>
    <g clipPath="url(#sz-clip)"><Sun x={120} y={cy} r={170} t={t} id="szs" /></g>
    {rays.map((d) => { const y = cy + d, hx = cx - Math.sqrt(Math.max(0, R * R - d * d)), o = at(u, 0.04); return <line key={d} x1={300} y1={y} x2={hx} y2={y} stroke="#fde68a" strokeWidth={Math.abs(d) < 60 ? 6 : 3} strokeDasharray="16 10" strokeDashoffset={-t * 50} opacity={o * (1 - Math.abs(d) / 300)} />; })}
    <Planet kind="earth" x={cx} y={cy} r={R} lx={-1} ly={0} t={t * 2} id="sze" />
    {Z.map(([, , c, a, bs]) => bs.map(([y1, y2], i) => <path key={`${a}${i}`} d={band(y1, y2)} fill={c} opacity={0.42 * at(u, a)} />))}
    <g opacity={eq}><line x1={cx - R - 20} y1={cy} x2={cx + R + 20} y2={cy} stroke={RED} strokeWidth="4" strokeDasharray="12 7" />
      <Lbl x={cx + R + 120} y={cy + 54} text="خطُّ الاستواء" fill={RED} fs={19} /></g>
    {Z.map(([nm, e, c, a, , y]) => { const o = at(u, a + 0.03); return o > 0 && <g key={nm} opacity={o}>
      <line x1={cx + 40} y1={y} x2={cx + R + 50} y2={y} stroke={c} strokeWidth="3" /><rect x={cx + R + 50} y={y - 24} width={250} height={48} rx={24} fill={c} />
      <Tx x={cx + R + 175} y={y} s={20} c="#0b1226" w={900}>{`${e} ${nm}`}</Tx></g>; })}
    <Lbl x={480} y={180} text="أشعّةٌ عموديّة على الوسط: حرارةٌ أعلى" fill="#b45309" fs={18} o={at(u, 0.08) * (1 - at(u, 0.3))} />
    <Lbl x={480} y={180} text="أشعّةٌ مائلةٌ شمالاً وجنوباً: حرارةٌ أقلّ" fill="#0369a1" fs={18} o={at(u, 0.3) * (1 - at(u, 0.82))} />
    <Lbl x={800} y={600} text="تنوّعُ المناطقِ يعني تنوّعَ النباتاتِ والحيواناتِ والزراعة" fill={GREEN} fs={19} o={at(u, 0.84)} />
  </g>;
}

/* ================================================================ the two calendars */
const HIJRI = ["محرّم", "صفر", "ربيعٌ الأوّل", "ربيعٌ الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوّال", "ذو القعدة", "ذو الحجّة"];
const MILADI = ["كانونُ الثاني", "شباط", "آذار", "نيسان", "أيّار", "حزيران", "تمّوز", "آب", "أيلول", "تشرينُ الأوّل", "تشرينُ الثاني", "كانونُ الأوّل"];
function Cal({ u, t }: { u: number; t: number }) {
  const ring = (cx: number, names: string[], a0: number, c: string, moon: boolean, title: string, base: string) => {
    const R = 150, o = at(u, a0);
    return <g opacity={o}>
      <circle cx={cx} cy={372} r={R} fill={c} opacity=".12" stroke={c} strokeWidth="4" />
      {names.map((nm, i) => { const oi = at(u, a0 + 0.02 + i * 0.022, 0.03), a = -Math.PI / 2 + (i * Math.PI * 2) / 12, x = cx + (R + 52) * Math.cos(a), y = 372 + (R + 44) * Math.sin(a), first = i === 0;
        return oi > 0 && <g key={nm} opacity={oi}>
          <line x1={cx + (R - 14) * Math.cos(a)} y1={372 + (R - 14) * Math.sin(a)} x2={cx + (R + 8) * Math.cos(a)} y2={372 + (R + 8) * Math.sin(a)} stroke={c} strokeWidth="3" />
          {first && <rect x={x - 64} y={y - 20} width={128} height={40} rx={20} fill={c} opacity={0.75 + Math.sin(t * 5) * 0.2} />}
          <Tx x={x} y={y} s={first ? 20 : 17} c={first ? "#fff" : INK} w={first ? 900 : 800}>{nm}</Tx></g>; })}
      {moon ? <g><circle cx={cx} cy={340} r={46} fill="#fde68a" /><circle cx={cx + 24} cy={328} r={42} fill="#e6efe9" /></g> : <g><circle cx={cx} cy={336} r={36} fill="#fbbf24" />
        {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6 + t * 0.4; return <line key={i} x1={cx + 44 * Math.cos(a)} y1={336 + 44 * Math.sin(a)} x2={cx + 58 * Math.cos(a)} y2={336 + 58 * Math.sin(a)} stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />; })}</g>}
      <Tx x={cx} y={430} s={22} w={900} c={c}>{title}</Tx>
      <Lbl x={cx} y={610} text={base} fill={c} fs={18} o={at(u, a0 + 0.3)} />
    </g>;
  };
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f7f4ec" />
    {ring(1090, HIJRI, 0.04, "#0f766e", true, "التقويمُ الهجريّ", "يعتمدُ على دورةِ القمر")}
    {ring(510, MILADI, 0.46, "#b45309", false, "التقويمُ الميلاديّ", "يعتمدُ على دورةِ الشمس")}
  </g>;
}

export function SocInsert({ p, t, dur }: { p: SocProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "jmap": return <JMap p={p} u={u} t={t} />;
      case "amap": return <AMap p={p} u={u} t={t} />;
      case "tline": return <Tline u={u} t={t} ev={p.ev} title={p.title} ends={p.ends} />;
      case "dress": return <Dress u={u} t={t} />;
      case "powers": return <Powers u={u} t={t} phase={p.phase} />;
      case "rule": return <Rule u={u} t={t} />;
      case "chain": return <Chain u={u} t={t} rows={p.rows} title={p.title} />;
      case "drip": return <Drip u={u} t={t} />;
      case "rose": return <Rose u={u} t={t} compass={p.compass} />;
      case "solar": return <Solar u={u} t={t} phase={p.phase} />;
      case "zones": return <Zones u={u} t={t} />;
      default: return <Cal u={u} t={t} />;
    }
  })()}</g>;
}
