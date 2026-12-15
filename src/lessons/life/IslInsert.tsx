"use client";
/* Islamic education filmed as big inserts of a lesson film (same frame and clock as SciInsert.tsx / SocInsert.tsx).
 * Nothing here voices or draws a prophet, an angel or a companion: stories are told with places, objects and stations.
 *   mushaf:  a page of the Mushaf with the surah's name, its ayahs (shown only, never spoken) and, on the left, the hard
 *            words one by one with their meanings; each word lights its ayah; info = the surah's facts as pills;
 *   hadith:  a parchment scroll: the saying appears word by word, key words light up, then the narrator and the source;
 *   path:    a winding road with stations (a story's events or a routine's steps), a light travelling from one to the next;
 *   tent:    the five pillars, then a tent on its pole: pull the pole out and the tent falls, put it back and it stands;
 *   river:   the river at the door: a cloth dipped five times (the five prayers) loses a stain each time;
 *   times:   the sun crosses the sky over a mosque and the five prayer times pop up; early = before the time / after;
 *   qibla:   Muslims in many cities turn their prayer rugs towards the Kaaba;
 *   hasanat: every letter read is a good deed and a good deed counts ten;
 *   ant:     a black ant on a black rock on a dark night, seen;
 *   nile:    a closed wooden box floats down the river from a house to a palace, then the way home (no person drawn);
 *   garden:  a fruitful orchard, a night, a burnt orchard at dawn;
 *   caravan: the winter journey to Yemen and the summer journey to the Levant on the map of the peninsula;
 *   arkan:   the positions of prayer in order, drawn as a praying boy;
 *   tree:    kind words become the fruit of a tree and a charity jar fills;
 *   shelf:   the Mushaf: 114 surahs from al-Fatiha to an-Nas, 30 parts;
 *   street:  a littered street is cleaned: rubbish flies into the bin and the street blooms.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (x 170–1430, y 118–622). */
import type { ReactNode } from "react";
import { clamp, ease, Panel } from "./MulInsert";
import { GREEN, INK, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { at, Lbl, lerp } from "./SciInsert2";
import { smoothPath } from "../social/mapfx";
import { LAND } from "../social/SocialLabsG4";
import { QFONT, qshow } from "../quran/Quran";

type ET = { e: string; t: string; s?: string };
type P2 = [number, number];
export type IslProp =
  | { kind: "mushaf"; name: string; ayahs: { n: number; t: string }[]; words?: { w: string; m: string; n?: number }[]; info?: [string, string][] }
  | { kind: "hadith"; text: string; head?: string; by?: string; src?: string; hl?: string[] }
  | { kind: "path"; items: ET[]; title?: string }
  | { kind: "tent" }
  | { kind: "river" }
  | { kind: "times"; early?: boolean }
  | { kind: "qibla" }
  | { kind: "hasanat" }
  | { kind: "ant" }
  | { kind: "nile" }
  | { kind: "garden" }
  | { kind: "caravan"; items?: ET[] }
  | { kind: "arkan" }
  | { kind: "tree"; words: string[] }
  | { kind: "shelf" }
  | { kind: "street" };
export const ISL_KINDS = ["mushaf", "hadith", "path", "tent", "river", "times", "qibla", "hasanat", "ant", "nile", "garden", "caravan", "arkan", "tree", "shelf", "street"];

const AR = (n: number | string) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
const GOLD = "#c9a227", DEEP = "#14532d";
/** text; a = "start" in this right-to-left set means the text runs leftwards from x */
const Tx = ({ x, y, s = 20, c = INK, w = 800, a = "middle", o = 1, halo = false, q = false, children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "middle" | "start" | "end"; o?: number; halo?: boolean; q?: boolean; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={q ? 400 : w} fill={c} opacity={o} textAnchor={a} dominantBaseline="central"
    style={{ fontFamily: "inherit", ...(q ? QFONT : {}), ...(halo ? { paintOrder: "stroke", stroke: "#fffdf6", strokeWidth: 5, strokeLinejoin: "round" } : {}) }}>{children}</text>
);
function wrap(s: string, n: number): string[] {
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) { if (cur && (cur + " " + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out;
}
/** the Quranic text by its letters (the marks above and below take no room) */
const MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭ]/g;
function qwrap(s: string, n: number): string[] {
  const out: string[] = []; let cur = "";
  const len = (x: string) => x.replace(MARKS, "").length;
  for (const w of s.split(" ")) { if (cur && len(cur + " " + w) > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out;
}
/** a card: coloured edge and emoji on the right, title and subtitle running leftwards */
function Card({ x, y, w, h, e, t, s, c = "#0f766e", o = 1, hot = false }: { x: number; y: number; w: number; h: number; e: string; t: string; s?: string; c?: string; o?: number; hot?: boolean }) {
  if (o <= 0) return null;
  // the text fits the card (a long line gets smaller); "a\nb" is two lines
  const lines = t.split("\n"), long = Math.max(...lines.map((l) => l.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "").length)) * (/[\u0600-\u06FF]/.test(t) ? 0.46 : 0.56);
  const fs = Math.min(23, h * (lines.length > 1 ? 0.3 : 0.34), (w - 88) / Math.max(1, long));
  return <g opacity={o} transform={`translate(${(1 - o) * 30} 0)`}>
    <rect x={x} y={y} width={w} height={h} rx={16} fill="#fff" stroke={hot ? c : "#e4dcc8"} strokeWidth={hot ? 4 : 2} />
    <rect x={x + w - 12} y={y + 6} width={8} height={h - 12} rx={4} fill={c} />
    <Emo x={x + w - 46} y={y + h / 2} s={Math.min(38, h * 0.5)}>{e}</Emo>
    {lines.length > 1 ? lines.map((l, i) => <Tx key={i} x={x + w - 80} y={y + h * (i ? 0.7 : 0.31)} s={fs} a="start">{l}</Tx>)
      : <Tx x={x + w - 80} y={s ? y + h * 0.34 : y + h / 2} s={fs} a="start">{t}</Tx>}
    {s && <Tx x={x + w - 80} y={y + h * 0.7} s={fs * 0.78} w={600} c="#475569" a="start">{s}</Tx>}
  </g>;
}
/** an eight-pointed star (Islamic ornament) */
const Star8 = ({ x, y, r, fill, o = 1 }: { x: number; y: number; r: number; fill: string; o?: number }) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <rect x={-r * 0.7} y={-r * 0.7} width={r * 1.4} height={r * 1.4} fill={fill} />
    <rect x={-r * 0.7} y={-r * 0.7} width={r * 1.4} height={r * 1.4} fill={fill} transform="rotate(45)" />
  </g>
);
const Sky = ({ top, bottom, id }: { top: string; bottom: string; id: string }) => <>
  <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
  <rect x={170} y={118} width={1260} height={504} rx={26} fill={`url(#${id})`} />
</>;
const mix = (a: string, b: string, f: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(f))).toString(16).padStart(2, "0")).join("");
};

/* ================================================================ a page of the Mushaf */
function Mushaf({ p, u, t }: { p: Extract<IslProp, { kind: "mushaf" }>; u: number; t: number }) {
  const words = p.words ?? [], nw = words.length, info = p.info ?? [];
  const rows = p.ayahs.map((a) => ({ n: a.n, lines: qwrap(qshow(a.t), 27) }));
  const nl = rows.reduce((k, r) => k + r.lines.length, 0);
  const fs = Math.min(31, 366 / (nl * 1.6 + (rows.length - 1) * 0.4)), lh = fs * 1.6, gap = fs * 0.4;
  const rowsEnd = nw ? 0.4 : 0.75;
  const wa = (i: number) => 0.44 + (i * 0.5) / Math.max(1, nw);
  const cur = words.reduce((k, _, i) => (u >= wa(i) ? i : k), -1);
  const hotN = cur >= 0 ? words[cur].n : undefined;
  let y = 222 + (366 - (nl * lh + (rows.length - 1) * gap)) / 2;
  const page = at(u, 0.0, 0.06);
  const ch = nw ? Math.min(92, (nw > 0 ? (info.length ? 392 : 452) - (nw - 1) * 12 : 0) / nw) : 0;
  const cy0 = info.length ? 214 : 150;
  return <g>
    {/* the page */}
    <g opacity={page}>
      <rect x={812} y={122} width={604} height={496} rx={14} fill="#7c2d12" />
      <rect x={822} y={132} width={584} height={476} rx={10} fill="#fffaf0" stroke={GOLD} strokeWidth="4" />
      <rect x={834} y={144} width={560} height={452} rx={6} fill="none" stroke={GOLD} strokeWidth="1.5" />
      {[[834, 144], [1394, 144], [834, 596], [1394, 596]].map(([x, y2], i) => <Star8 key={i} x={x} y={y2} r={9} fill={GOLD} />)}
      <rect x={852} y={156} width={524} height={50} rx={25} fill={DEEP} stroke={GOLD} strokeWidth="3" />
      <Star8 x={884} y={181} r={8} fill={GOLD} /><Star8 x={1344} y={181} r={8} fill={GOLD} />
      <Tx x={1114} y={183} s={30} c="#fff" q>{`سورة ${p.name}`}</Tx>
    </g>
    {rows.map((r, i) => {
      const top = y, h = r.lines.length * lh; y += h + gap;
      const o = at(u, 0.05 + (i * (rowsEnd - 0.08)) / rows.length, 0.05), hot = hotN === r.n;
      return o > 0 && <g key={r.n} opacity={o}>
        {hot && <rect x={846} y={top - 2} width={536} height={h + 4} rx={10} fill="#fde68a" opacity={0.65 + Math.sin(t * 5) * 0.2} />}
        <circle cx={1366} cy={top + lh / 2} r={fs * 0.62} fill={hot ? "#fde68a" : "#fff8dc"} stroke={GOLD} strokeWidth="2.5" />
        <Tx x={1366} y={top + lh / 2 + 1} s={fs * 0.56} c="#8a6d10" w={800}>{AR(r.n)}</Tx>
        {r.lines.map((l, k) => <Tx key={k} x={1336} y={top + lh * (k + 0.5)} s={fs} c="#1c1917" a="start" q>{l}</Tx>)}
      </g>;
    })}
    {/* the facts of the surah */}
    {info.map(([e, s], i) => {
      const k = info.length, x = nw ? 495 + ((k - 1) / 2 - i) * 205 : 495, yy = nw ? 160 : 370 + (i - (k - 1) / 2) * 112, o = at(u, 0.04 + i * 0.06, 0.05);
      return nw ? <Lbl key={i} x={x} y={yy} text={`${e} ${s}`} fill={[DEEP, "#a16207", "#1d4ed8", "#7c3aed"][i % 4]} fs={19} o={o} />
        : <Card key={i} x={210} y={yy - 45} w={560} h={90} e={e} t={s} c={[DEEP, "#a16207", "#1d4ed8", "#7c3aed"][i % 4]} o={o} />;
    })}
    {/* the hard words */}
    {words.map((w, i) => {
      const o = at(u, wa(i), 0.05), hot = i === cur, yy = cy0 + i * (ch + 12), ml = wrap(w.m, 26);
      if (o <= 0) return null;
      return <g key={i} opacity={o} transform={`translate(${(1 - o) * 30} 0)`}>
        <rect x={190} y={yy} width={600} height={ch} rx={16} fill="#fff" stroke={hot ? GREEN : "#e4dcc8"} strokeWidth={hot ? 4 : 2} />
        <rect x={598} y={yy + 8} width={182} height={ch - 16} rx={12} fill="#ecfdf5" />
        <Tx x={689} y={yy + ch / 2 + 2} s={Math.min(32, ch * 0.42)} c={DEEP} q>{qshow(w.w)}</Tx>
        {ml.map((l, k) => <Tx key={k} x={580} y={yy + ch / 2 + (k - (ml.length - 1) / 2) * Math.min(24, ch * 0.3) * 1.25} s={Math.min(23, ch * 0.3)} a="start" w={700}>{l}</Tx>)}
      </g>;
    })}
  </g>;
}

/* ================================================================ a saying on a scroll */
function Hadith({ p, u, t }: { p: Extract<IslProp, { kind: "hadith" }>; u: number; t: number }) {
  const lines = wrap(p.text, 44).map((l) => l.split(" "));
  const all = lines.flat().length, fs = lines.length > 5 ? 28 : 33, lh = fs * 1.55;
  const clean = (w: string) => w.replace(/[«»:.،؛!؟"()]/g, "");
  const hlSet = new Set((p.hl ?? []).flatMap((h) => h.split(" ").map(clean)));
  const hlOn = at(u, 0.64, 0.06);
  const unroll = ease(u / 0.08);
  const H = 440 * unroll, top = 370 - H / 2;
  let k = 0;
  const y0 = 384 - ((lines.length - 1) * lh) / 2 - (p.by || p.src ? 18 : 0);
  return <g>
    <defs><linearGradient id="il-parch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf3d8" /><stop offset="1" stopColor="#f1dfae" /></linearGradient></defs>
    <rect x={340} y={top} width={920} height={H} fill="url(#il-parch)" stroke="#d9bf86" strokeWidth="2" />
    {[top, top + H].map((yy, i) => <g key={i}>
      <rect x={312} y={yy - 16} width={976} height={32} rx={16} fill="#b98a4b" />
      <rect x={312} y={yy - 16} width={976} height={12} rx={6} fill="#d6a865" />
      <circle cx={300} cy={yy} r={20} fill="#7c4a1e" /><circle cx={1300} cy={yy} r={20} fill="#7c4a1e" />
    </g>)}
    {unroll > 0.95 && <g>
      <Tx x={800} y={top + 46} s={27} c={DEEP} w={900}>{p.head ?? "قالَ رسولُ اللهِ ﷺ"}</Tx>
      <line x1={520} y1={top + 46} x2={640} y2={top + 46} stroke={GOLD} strokeWidth="3" /><line x1={960} y1={top + 46} x2={1080} y2={top + 46} stroke={GOLD} strokeWidth="3" />
      <Star8 x={505} y={top + 46} r={7} fill={GOLD} /><Star8 x={1095} y={top + 46} r={7} fill={GOLD} />
      {lines.map((ws, li) => <text key={li} x={800} y={y0 + li * lh} fontSize={fs} fontWeight={800} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>
        {ws.map((w, wi) => { const i = k++, o = at(u, 0.08 + (i * 0.5) / all, 0.03), hot = hlOn > 0 && hlSet.has(clean(w));
          return <tspan key={wi} fill={hot ? "#c2410c" : "#3b2a14"} opacity={o}>{w + (wi < ws.length - 1 ? " " : "")}</tspan>; })}
      </text>)}
      {hlOn > 0 && <Emo x={800} y={y0 - lh + 6} s={22} o={0.4 + Math.sin(t * 4) * 0.2}>✨</Emo>}
      {p.by && <Lbl x={p.src ? 960 : 800} y={top + H - 46} text={p.by} fill={DEEP} fs={19} o={at(u, 0.74)} />}
      {p.src && <Lbl x={p.by ? 600 : 800} y={top + H - 46} text={p.src} fill="#a16207" fs={19} o={at(u, 0.82)} />}
    </g>}
  </g>;
}

/* ================================================================ a road with stations */
function Path({ p, u, t }: { p: Extract<IslProp, { kind: "path" }>; u: number; t: number }) {
  const n = p.items.length, A = 70, Y = 380 + (p.title ? 14 : 0);
  const pt = (s: number): P2 => [1350 - s * 1100, Y + A * Math.sin(s * Math.PI * 2 + 0.4)];
  const road = Array.from({ length: 61 }, (_, i) => pt(i / 60));
  const ss = (i: number) => (n === 1 ? 0.5 : 0.02 + (i * 0.96) / (n - 1));
  const ap = (i: number) => 0.07 + (i * 0.84) / n;
  const cur = p.items.reduce((k, _, i) => (u >= ap(i) ? i : k), -1);
  const go = cur < 0 ? 0 : cur === n - 1 || u < ap(cur) + 0.02 ? ss(Math.max(0, cur)) : lerp(ss(cur), ss(cur + 1), ease((u - ap(cur + 1) + 0.06) / 0.06));
  const [tx, ty] = pt(go);
  const d = "M" + road.map((q) => q.join(" ")).join(" L");
  return <g>
    <defs><linearGradient id="il-field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6f2fb" /><stop offset=".45" stopColor="#f3f7e6" /><stop offset="1" stopColor="#dcebc6" /></linearGradient></defs>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="url(#il-field)" />
    <path d="M170 300 Q420 240 700 290 T1430 270 V622 H170Z" fill="#cfe3b4" opacity=".55" />
    <path d={d} stroke="#a88f63" strokeWidth="64" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#e3d2ad" strokeWidth="54" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#fff" strokeWidth="4" strokeDasharray="18 16" fill="none" opacity=".8" />
    {p.title && <Lbl x={800} y={146} text={p.title} fill={DEEP} fs={20} o={at(u, 0.02)} />}
    {p.items.map((it, i) => {
      const [x, y] = pt(ss(i)), o = at(u, ap(i), 0.05), up = i % 2 === 0, cy = up ? y - 120 : y + 120, hot = i === cur;
      if (o <= 0) return null;
      const lines = wrap(it.t, 16), cw = 222, chh = it.s ? 96 : 62 + (lines.length - 1) * 24;
      return <g key={i} opacity={o}>
        <line x1={x} y1={y + (up ? -40 : 40)} x2={x} y2={cy + (up ? chh / 2 : -chh / 2)} stroke="#64748b" strokeWidth="3" strokeDasharray="5 5" />
        <circle cx={x} cy={y} r={44 * (0.7 + 0.3 * o)} fill="#fff" stroke={hot ? "#f59e0b" : DEEP} strokeWidth={hot ? 6 : 4} />
        <Emo x={x} y={y + 2} s={40}>{it.e}</Emo>
        <circle cx={x + 34} cy={y - 34} r={15} fill={DEEP} /><Tx x={x + 34} y={y - 33} s={16} c="#fff">{AR(i + 1)}</Tx>
        <rect x={x - cw / 2} y={cy - chh / 2} width={cw} height={chh} rx={14} fill="#fff" stroke={hot ? "#f59e0b" : "#e4dcc8"} strokeWidth={hot ? 4 : 2} />
        {lines.map((l, k) => <Tx key={k} x={x} y={cy - (it.s ? 16 : 0) + (k - (lines.length - 1) / 2) * 24} s={20} w={800}>{l}</Tx>)}
        {it.s && <Tx x={x} y={cy + 24} s={16} w={600} c="#475569">{it.s}</Tx>}
      </g>;
    })}
    {cur >= 0 && <g><circle cx={tx} cy={ty} r={16 + Math.sin(t * 6) * 3} fill="#fbbf24" opacity=".45" /><circle cx={tx} cy={ty} r={9} fill="#f59e0b" /></g>}
  </g>;
}

/* ================================================================ the tent and its pole */
const PILLARS = ["الشهادتان", "الصلاة", "الزكاة", "الحجّ", "صومُ رمضان"];
function Tent({ u, t }: { u: number; t: number }) {
  const build = at(u, 0.02, 0.1), out = at(u, 0.52, 0.08), back = at(u, 0.74, 0.08), down = out * (1 - back);
  const apex = lerp(470, 210, build) + down * 250, px = 800 + down * 400;
  const tent = `M470 560 Q640 ${apex + 70 + down * 30} 800 ${apex} Q960 ${apex + 70 + down * 30} 1130 560Z`;
  return <g>
    <Sky top="#bfe3f7" bottom="#f8ecd2" id="il-tsky" />
    <circle cx={1290} cy={190} r={40} fill="#fde68a" opacity=".85" />
    <path d="M170 560 H1430 V596 Q1430 622 1404 622 H196 Q170 622 170 596Z" fill="#e2c48e" />
    <defs><clipPath id="il-tent"><path d={tent} /></clipPath></defs>
    {/* ropes */}
    <line x1={lerp(470, 800, 0.45)} y1={lerp(560, apex, 0.45)} x2={330} y2={560} stroke="#6b4f2a" strokeWidth="3" />
    <line x1={lerp(1130, 800, 0.45)} y1={lerp(560, apex, 0.45)} x2={1270} y2={560} stroke="#6b4f2a" strokeWidth="3" />
    <rect x={322} y={548} width={10} height={18} fill="#4b3621" /><rect x={1266} y={548} width={10} height={18} fill="#4b3621" />
    <g opacity={build}>
      <path d={tent} fill="#3b2a20" />
      <g clipPath="url(#il-tent)">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={460} y={200 + i * 32} width={680} height={14} fill={i % 3 === 1 ? "#d9c7a3" : "#5b4636"} opacity=".9" />)}
        <path d={`M760 560 L800 ${apex + 120} L840 560Z`} fill="#1c130d" opacity={1 - down} />
      </g>
      <path d={tent} fill="none" stroke="#2a1d15" strokeWidth="3" />
    </g>
    {/* the pole */}
    <g opacity={build}>
      <rect x={px - 9} y={down > 0.02 ? 560 - 340 : apex - 14} width={18} height={down > 0.02 ? 340 : 560 - apex + 14} rx={6} fill={down > 0.02 ? "#16a34a" : "#a16207"} stroke="#422006" strokeWidth="2" />
      <circle cx={px} cy={down > 0.02 ? 560 - 346 : apex - 18} r={10} fill={GOLD} />
    </g>
    <Lbl x={800} y={150} text="الصلاةُ عمودُ الدين" fill={DEEP} fs={24} o={at(u, 0.12) * (1 - out) + back} />
    {down > 0.3 && <Lbl x={760} y={330} text="بلا عمودٍ… تسقطُ الخيمة!" fill={RED} fs={22} o={clamp((down - 0.3) / 0.3)} />}
    {down > 0.3 && <Lbl x={px} y={190} text="العمود" fill="#16a34a" fs={18} o={clamp((down - 0.3) / 0.3)} />}
    {PILLARS.map((nm, i) => {
      const x = 1290 - i * 245, o = at(u, 0.18 + i * 0.06, 0.05), hot = i === 1 && u > 0.46;
      return o > 0 && <g key={nm} opacity={o}>
        {hot && <rect x={x - 104} y={575} width={208} height={42} rx={21} fill="#fbbf24" opacity={0.5 + Math.sin(t * 5) * 0.3} />}
        <rect x={x - 98} y={579} width={196} height={34} rx={17} fill={hot ? DEEP : "#fff"} stroke={DEEP} strokeWidth="2" />
        <Tx x={x} y={596} s={18} c={hot ? "#fff" : INK}>{`${AR(i + 1)}. ${nm}`}</Tx>
      </g>;
    })}
    <Lbl x={330} y={150} text="أركانُ الإسلامِ خمسة" fill="#7c3aed" fs={19} o={at(u, 0.18)} />
  </g>;
}

/* ================================================================ the river at the door */
const FIVE = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"];
function River({ u, t }: { u: number; t: number }) {
  const dip = (k: number) => 0.14 + k * 0.14;
  const done = FIVE.reduce((n, _, k) => (u > dip(k) + 0.07 ? k + 1 : n), 0);
  const ph = FIVE.map((_, k) => clamp((u - dip(k)) / 0.1)).find((v) => v > 0 && v < 1) ?? 0;
  const cy = 300 + Math.sin(ph * Math.PI) * 170;
  const stains: P2[] = [[-34, -10], [22, -30], [30, 26], [-16, 34], [0, 2]];
  const end = at(u, 0.86, 0.06);
  return <g>
    <Sky top="#cfe9fb" bottom="#eaf5e1" id="il-rsky" />
    {/* the house and its door */}
    <rect x={1190} y={210} width={210} height={250} fill="#e7d3ad" stroke="#b08d57" strokeWidth="3" />
    <path d="M1176 214 L1295 150 L1414 214Z" fill="#a0522d" />
    <rect x={1262} y={340} width={66} height={120} rx={30} fill="#7c4a1e" /><circle cx={1314} cy={402} r={5} fill={GOLD} />
    <rect x={1210} y={250} width={44} height={44} fill="#9bd1f2" stroke="#b08d57" strokeWidth="3" />
    <Lbl x={1295} y={186} text="البيت" fill="#7c4a1e" fs={17} o={at(u, 0.03)} />
    {/* the river */}
    <path d="M170 470 Q480 440 800 468 T1430 462 V596 Q1430 622 1404 622 H196 Q170 622 170 596Z" fill="#3b8fd0" />
    {Array.from({ length: 9 }, (_, i) => { const x = 210 + ((i * 150 + t * 60) % 1260); return <path key={i} d={`M${x} ${505 + (i % 3) * 32} q20 -10 40 0 t40 0`} stroke="#bfe6ff" strokeWidth="4" fill="none" opacity=".8" />; })}
    <Lbl x={330} y={600} text="نهرٌ جارٍ غزيرٌ على البابِ" fill="#1d4f7a" fs={18} o={at(u, 0.06)} />
    {/* the cloth */}
    <g transform={`translate(760 ${cy})`}>
      <path d="M-70 -60 L-30 -74 Q0 -60 30 -74 L70 -60 L92 -20 L62 -6 L58 74 H-58 L-62 -6 L-92 -20Z" fill="#fff" stroke="#94a3b8" strokeWidth="3" />
      {stains.map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={14 - (k % 2) * 3} ry={10} fill="#6b4f2a" opacity={k < done ? 0 : 0.75} />)}
      {end > 0 && Array.from({ length: 6 }, (_, i) => <Emo key={i} x={Math.cos(i + t * 2) * 90} y={Math.sin(i * 2 + t * 2) * 70} s={22} o={end}>✨</Emo>)}
    </g>
    {ph > 0.3 && ph < 0.8 && <g>{[-60, -20, 30, 70].map((x, i) => <circle key={i} cx={760 + x} cy={462 - Math.sin(ph * Math.PI) * 30 - i * 6} r={6} fill="#bfe6ff" />)}</g>}
    {FIVE.map((nm, k) => {
      const x = 1040 - k * 190, ok = k < done, o = at(u, 0.04 + k * 0.02, 0.04);
      return <g key={nm} opacity={o}>
        <rect x={x - 80} y={136} width={160} height={46} rx={23} fill={ok ? "#16a34a" : "#fff"} stroke="#16a34a" strokeWidth="3" />
        <Tx x={x + (ok ? 14 : 0)} y={159} s={20} c={ok ? "#fff" : INK}>{nm}</Tx>
        {ok && <Tx x={x - 52} y={159} s={20} c="#fff">✓</Tx>}
      </g>;
    })}
    <Lbl x={420} y={260} text={`${AR(done)} مرّاتٍ في اليوم`} fill="#0f766e" fs={20} o={at(u, 0.16)} />
    <Lbl x={800} y={410} text="كذلكَ الصلواتُ الخمسُ تمحو الخطايا" fill={DEEP} fs={23} o={end} />
  </g>;
}

/* ================================================================ the five prayer times */
const PT: [string, number, P2][] = [["الفجر", -0.12, [1300, 500]], ["الظهر", 1.48, [760, 150]], ["العصر", 2.35, [470, 250]], ["المغرب", 3.16, [290, 498]], ["العشاء", 3.5, [1120, 306]]];
function Times({ p, u, t }: { p: Extract<IslProp, { kind: "times" }>; u: number; t: number }) {
  const span = p.early ? 0.66 : 0.86;
  const phi = lerp(-0.32, 3.62, clamp((u - 0.04) / span));
  const sx = 800 + 560 * Math.cos(phi), sy = 560 - 380 * Math.sin(phi), el = Math.sin(phi);
  const day = clamp(el * 2.2), dusk = clamp(1 - Math.abs(el) * 3);
  const top = mix(mix("#0b1a3a", "#5aa9e6", day), "#6d5aa8", dusk * 0.5), bot = mix(mix("#1e2d55", "#cfe9fb", day), "#f6a96b", dusk);
  const night = clamp(-el * 3);
  const early = p.early ? at(u, 0.74, 0.06) : 0;
  return <g>
    <defs><linearGradient id="il-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient>
      <clipPath id="il-dayclip"><rect x={170} y={118} width={1260} height={504} rx={26} /></clipPath></defs>
    <g clipPath="url(#il-dayclip)">
      <rect x={170} y={118} width={1260} height={504} fill="url(#il-day)" />
      {night > 0 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={190 + ((i * 337) % 1220)} cy={135 + ((i * 151) % 330)} r={i % 4 === 0 ? 2.4 : 1.4} fill="#fff" opacity={night * (0.5 + 0.5 * Math.sin(t * 3 + i))} />)}
      {phi > 3.3 && <g opacity={clamp((phi - 3.3) * 4)}><circle cx={1120} cy={238} r={30} fill="#fef3c7" /><circle cx={1134} cy={228} r={27} fill={top} /></g>}
      <path d={`M${800 - 560} 560 A560 380 0 0 1 ${800 + 560} 560`} stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeDasharray="8 10" fill="none" />
      <circle cx={sx} cy={sy} r={62} fill="#fde68a" opacity={0.35 * (el > -0.1 ? 1 : 0)} />
      <circle cx={sx} cy={sy} r={38} fill="#fbbf24" />
      {/* ground and the mosque */}
      <path d="M170 560 Q500 536 800 556 T1430 548 V622 H170Z" fill={mix("#1f2a1a", "#8fb36a", day)} />
      <g transform="translate(800 556)" fill={mix("#0f172a", "#f1e4c6", day)} stroke={mix("#020617", "#b08d57", day)} strokeWidth="2">
        <rect x={-110} y={-70} width={220} height={70} />
        <path d="M-70 -70 Q0 -170 70 -70Z" />
        <rect x={130} y={-200} width={30} height={200} />
        <path d="M126 -200 L145 -236 L164 -200Z" />
        <rect x={-30} y={-46} width={60} height={46} rx={30} fill={mix("#020617", "#7c4a1e", day)} />
      </g>
      <circle cx={945} cy={340} r={8} fill={GOLD} />
    </g>
    {PT.map(([nm, ph, [x, y]], i) => {
      const o = at(phi, ph, 0.25), hot = phi >= ph && (i === PT.length - 1 || phi < PT[i + 1][1]);
      return o > 0 && <g key={nm} opacity={o}>
        {hot && [0, 1, 2].map((r) => <circle key={r} cx={945} cy={356} r={20 + (((t * 40) + r * 26) % 80)} fill="none" stroke="#fde68a" strokeWidth="3" opacity={0.7 - (((t * 40) + r * 26) % 80) / 110} />)}
        <rect x={x - 78} y={y - 24} width={156} height={48} rx={24} fill={hot ? "#16a34a" : "#ffffffee"} stroke="#16a34a" strokeWidth="3" />
        <Tx x={x} y={y + 1} s={21} c={hot ? "#fff" : INK}>{`🕌 ${nm}`}</Tx>
      </g>;
    })}
    {early > 0 && <g opacity={early}>
      <rect x={270} y={190} width={1060} height={250} rx={24} fill="#fffdf6" stroke="#e4dcc8" strokeWidth="3" />
      <Card x={300} y={225} w={490} h={180} e="⏳" t="قبلَ دخولِ الوقت" s="لا تصحُّ الصلاة ❌" c={RED} />
      <Card x={810} y={225} w={490} h={180} e="📣" t="بعدَ الأذان" s="دخلَ الوقت: تصحُّ الصلاة ✅" c={GREEN} />
    </g>}
  </g>;
}

/* ================================================================ one qibla */
const CITIES: [string, number, number][] = [["عمّان", 340, 0.62], ["القاهرة", 305, 0.8], ["إسطنبول", 332, 1.12], ["الرباط", 290, 1.18], ["نيروبي", 205, 0.92], ["كراتشي", 72, 0.98], ["جاكرتا", 110, 1.3]];
function Qibla({ u, t }: { u: number; t: number }) {
  const K: P2 = [800, 392];
  const pos = (b: number, k: number): P2 => [K[0] + 440 * Math.sin((b * Math.PI) / 180) * k * 0.82, K[1] - 205 * Math.cos((b * Math.PI) / 180) * k];
  const turn = at(u, 0.4, 0.2), lines = at(u, 0.66, 0.1);
  return <g>
    <defs><radialGradient id="il-sea" cx=".5" cy=".55" r=".7"><stop offset="0" stopColor="#eaf4fb" /><stop offset="1" stopColor="#bcdcf0" /></radialGradient></defs>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="url(#il-sea)" />
    {[90, 170, 250].map((r) => <ellipse key={r} cx={K[0]} cy={K[1]} rx={r * 1.8} ry={r} fill="none" stroke="#94a3b8" strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 8" />)}
    {CITIES.map(([nm, b, k], i) => {
      const [x, y] = pos(b, k), o = at(u, 0.06 + i * 0.045, 0.05);
      const right = (Math.atan2(K[1] - y, K[0] - x) * 180) / Math.PI + 90, wrong = i * 77 + 40, ang = lerp(wrong, right, turn);
      return o > 0 && <g key={nm} opacity={o}>
        <line x1={x} y1={y} x2={lerp(x, K[0], 0.86 * lines)} y2={lerp(y, K[1], 0.86 * lines)} stroke="#16a34a" strokeWidth="3" strokeDasharray="8 6" opacity={lines} />
        <g transform={`translate(${x} ${y}) rotate(${ang})`}>
          <rect x={-14} y={-24} width={28} height={48} rx={4} fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2" />
          <path d="M-9 -14 L0 -21 L9 -14 V-6 H-9Z" fill="#fde68a" />
          <rect x={-9} y={4} width={18} height={14} fill="none" stroke="#fde68a" strokeWidth="2" />
        </g>
        <Tx x={x} y={y + 42} s={19} halo>{nm}</Tx>
      </g>;
    })}
    {/* the Kaaba */}
    <g transform={`translate(${K[0]} ${K[1]})`}>
      <circle r={70 + Math.sin(t * 3) * 6} fill="#fde68a" opacity=".35" />
      <path d="M-34 -34 L-14 -50 H48 L34 -34Z" fill="#334155" />
      <path d="M34 -34 L48 -50 V22 L34 38Z" fill="#111827" />
      <rect x={-34} y={-34} width={68} height={72} fill="#0b0b0b" />
      <rect x={-34} y={-20} width={68} height={9} fill={GOLD} /><path d="M34 -20 L48 -36 V-27 L34 -11Z" fill="#a8861f" />
      <rect x={6} y={4} width={16} height={26} fill={GOLD} />
    </g>
    <Lbl x={K[0]} y={K[1] + 74} text="الكعبةُ المشرّفة" fill="#0b0b0b" fs={18} o={at(u, 0.04)} />
    <Lbl x={800} y={148} text="قبلةٌ واحدة… أمّةٌ واحدة" fill={DEEP} fs={23} o={at(u, 0.8)} />
  </g>;
}

/* ================================================================ ten for every letter */
function Hasanat({ u, t }: { u: number; t: number }) {
  const L = ["ق", "ل", "م"], ap = (i: number) => 0.1 + i * 0.13;
  const got = L.reduce((n, _, i) => (u > ap(i) + 0.08 ? n + 1 : n), 0);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f7f4ec" />
    <Lbl x={1000} y={150} text="كلمةُ «قلم»: ثلاثةُ أحرف" fill={DEEP} fs={20} o={at(u, 0.03)} />
    {L.map((ch, i) => {
      const x = 1180 - i * 180, o = at(u, ap(i), 0.05), f = clamp((u - ap(i) - 0.02) / 0.08);
      return o > 0 && <g key={i} opacity={o}>
        <rect x={x - 70} y={200} width={140} height={150} rx={20} fill="#fffaf0" stroke={GOLD} strokeWidth="4" />
        <Tx x={x} y={272} s={96} c={DEEP} q>{ch}</Tx>
        {f > 0 && f < 1 && <g transform={`translate(${lerp(x, 420, f)} ${lerp(220, 300, f) - Math.sin(f * Math.PI) * 120})`}>
          <circle r={28} fill="#fbbf24" stroke="#b45309" strokeWidth="3" /><Tx x={0} y={1} s={20} c="#7c2d12">+١٠</Tx></g>}
        {f >= 1 && <Tx x={x} y={378} s={22} c="#b45309">+١٠</Tx>}
      </g>;
    })}
    {/* the counter */}
    <g opacity={at(u, 0.06)}>
      <rect x={290} y={196} width={260} height={210} rx={24} fill="#fff" stroke="#f59e0b" strokeWidth="4" />
      <Emo x={420} y={248} s={44}>🌟</Emo>
      <Tx x={420} y={318} s={64} c="#b45309" w={900}>{AR(got * 10)}</Tx>
      <Tx x={420} y={376} s={22} c="#78350f">حسنة</Tx>
    </g>
    <Lbl x={800} y={468} text="٣ أحرف × ١٠ = ٣٠ حسنة" fill="#b45309" fs={24} o={at(u, 0.56)} />
    <Lbl x={800} y={530} text="سورةٌ فيها ١٠٠ حرف × ١٠ = ١٠٠٠ حسنة" fill="#0f766e" fs={22} o={at(u, 0.7)} />
    <Lbl x={800} y={590} text="الحسنةُ بعشرِ أمثالِها" fill={DEEP} fs={24} o={at(u, 0.84)} />
    {u > 0.84 && <Emo x={1060} y={590} s={30} o={0.6 + Math.sin(t * 5) * 0.3}>✨</Emo>}
  </g>;
}

/* ================================================================ the black ant on the black rock */
function Ant({ u, t }: { u: number; t: number }) {
  const light = at(u, 0.2, 0.12), walk = ((t * 18) % 160) - 80;
  const ax = 800 + walk, ay = 410 - Math.sin((walk + 80) / 160 * Math.PI) * 18;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#070b17" />
    {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={190 + ((i * 263) % 1220)} cy={135 + ((i * 97) % 250)} r={i % 5 === 0 ? 2.2 : 1.2} fill="#fff" opacity={0.35 + 0.35 * Math.sin(t * 2 + i)} />)}
    <circle cx={1250} cy={200} r={26} fill="#1e293b" /><circle cx={1240} cy={194} r={24} fill="#070b17" />
    <path d="M170 520 Q500 480 800 500 T1430 490 V596 Q1430 622 1404 622 H196 Q170 622 170 596Z" fill="#0d1322" />
    {/* the rock */}
    <path d="M560 520 Q570 420 690 392 Q800 360 920 388 Q1040 410 1050 520Z" fill="#111" stroke="#1f2937" strokeWidth="3" />
    <defs><radialGradient id="il-spot"><stop offset="0" stopColor="#fef3c7" stopOpacity=".55" /><stop offset="1" stopColor="#fef3c7" stopOpacity="0" /></radialGradient></defs>
    <circle cx={ax} cy={ay} r={150} fill="url(#il-spot)" opacity={light} />
    {/* the ant */}
    <g transform={`translate(${ax} ${ay - 10}) scale(1.7)`}>
      {[-1, 0, 1].map((k) => <g key={k}><line x1={k * 7} y1={0} x2={k * 9 - 4} y2={9 + Math.sin(t * 20 + k) * 2} stroke="#000" strokeWidth="1.6" /><line x1={k * 7} y1={0} x2={k * 9 + 4} y2={-9 - Math.sin(t * 20 + k) * 2} stroke="#000" strokeWidth="1.6" /></g>)}
      <ellipse cx={-12} cy={0} rx={8} ry={6} fill="#0a0a0a" stroke={light > 0 ? "#fde68a" : "none"} strokeWidth=".8" />
      <ellipse cx={0} cy={0} rx={5} ry={4} fill="#0a0a0a" stroke={light > 0 ? "#fde68a" : "none"} strokeWidth=".8" />
      <ellipse cx={10} cy={0} rx={6} ry={5} fill="#0a0a0a" stroke={light > 0 ? "#fde68a" : "none"} strokeWidth=".8" />
      <line x1={14} y1={-3} x2={20} y2={-9} stroke="#000" strokeWidth="1.2" /><line x1={14} y1={3} x2={20} y2={-4} stroke="#000" strokeWidth="1.2" />
    </g>
    <Lbl x={1210} y={300} text="🌑 ليلةٌ مظلمة" fill="#334155" fs={19} o={at(u, 0.06)} />
    <Lbl x={1150} y={470} text="🪨 صخرةٌ سوداء" fill="#334155" fs={19} o={at(u, 0.12)} />
    <Lbl x={ax} y={ay - 70} text="🐜 نملةٌ سوداء" fill="#334155" fs={19} o={light} />
    <Lbl x={800} y={170} text="اللهُ البصيرُ يراها" fill="#a16207" fs={26} o={at(u, 0.42)} />
    {[["الكبيرُ والصغير", 0.58], ["ما نُظهرُ وما نُخفي", 0.68], ["في الليلِ والنهار", 0.78]].map(([s, a], i) =>
      <Lbl key={i} x={1130 - i * 330} y={584} text={`👁️ ${s}`} fill="#0f766e" fs={19} o={at(u, a as number)} />)}
  </g>;
}

/* ================================================================ the box on the river */
const NILE: P2[] = [[1300, 210], [1150, 280], [980, 260], [820, 340], [640, 330], [470, 420], [330, 470]];
function Nile({ u, t }: { u: number; t: number }) {
  const float = clamp((u - 0.12) / 0.4), home = at(u, 0.7, 0.12);
  const seg = float * (NILE.length - 1), i0 = Math.min(NILE.length - 2, Math.floor(seg)), f = seg - i0;
  const [bx, by] = [lerp(NILE[i0][0], NILE[i0 + 1][0], f), lerp(NILE[i0][1], NILE[i0 + 1][1], f) + Math.sin(t * 3) * 4];
  const river = smoothPath([[1440, 190], ...NILE, [160, 510]]);
  return <g>
    <Sky top="#f9e6b8" bottom="#e8c98e" id="il-nsky" />
    <path d={river} stroke="#2f7fc1" strokeWidth="96" fill="none" strokeLinecap="round" />
    <path d={river} stroke="#4fa3e0" strokeWidth="70" fill="none" strokeLinecap="round" />
    <path d={river} stroke="#bfe6ff" strokeWidth="3" strokeDasharray="20 30" strokeDashoffset={-t * 40} fill="none" opacity=".8" />
    {[[1080, 220], [900, 300], [700, 390], [560, 300], [420, 380]].map(([x, y], i) => <g key={i}>{[-10, 0, 10].map((d) => <path key={d} d={`M${x + d} ${y} q${d / 2} -40 ${d} -60`} stroke="#4d7c0f" strokeWidth="4" fill="none" />)}</g>)}
    {[[1210, 470], [640, 520], [240, 300]].map(([x, y], i) => <g key={i}><rect x={x - 5} y={y - 70} width={10} height={70} fill="#7c4a1e" /><path d={`M${x} ${y - 70} q-40 -10 -60 10 M${x} ${y - 70} q40 -10 60 10 M${x} ${y - 70} q-20 -30 -46 -26 M${x} ${y - 70} q20 -30 46 -26`} stroke="#3f6212" strokeWidth="9" fill="none" strokeLinecap="round" /></g>)}
    {/* the mother's house */}
    <g transform="translate(1330 150)"><rect x={-60} y={-10} width={120} height={80} fill="#d6b98a" stroke="#9a7b4f" strokeWidth="3" /><rect x={-14} y={26} width={28} height={44} fill="#7c4a1e" /><rect x={-48} y={6} width={22} height={18} fill="#4b3621" /></g>
    <Lbl x={1330} y={252} text="بيتُ الأمّ" fill="#7c4a1e" fs={17} o={at(u, 0.04)} />
    {/* the palace */}
    <g transform="translate(270 520)">
      <rect x={-90} y={-130} width={180} height={130} fill="#f1e4c6" stroke="#b08d57" strokeWidth="3" />
      {[-70, -35, 0, 35, 70].map((x) => <rect key={x} x={x - 7} y={-118} width={14} height={118} fill="#e2cfa3" stroke="#b08d57" />)}
      <rect x={-100} y={-146} width={200} height={18} fill="#c9a227" />
    </g>
    <Lbl x={270} y={346} text="👑 قصرُ فرعون" fill="#7c2d12" fs={17} o={at(u, 0.08)} />
    {/* the sister's watching eyes among the reeds */}
    {float > 0 && float < 1 && <Emo x={bx + 70} y={by - 70} s={26} o={0.8}>👀</Emo>}
    {/* the box */}
    {u > 0.08 && <g transform={`translate(${bx} ${by})`} opacity={at(u, 0.08, 0.04)}>
      <rect x={-34} y={-22} width={68} height={40} rx={6} fill="#a16207" stroke="#713f12" strokeWidth="3" />
      <rect x={-38} y={-30} width={76} height={14} rx={6} fill="#ca8a04" stroke="#713f12" strokeWidth="3" />
      <line x1={-34} y1={0} x2={34} y2={0} stroke="#713f12" strokeWidth="2" />
    </g>}
    <Lbl x={800} y={150} text="الخشبُ يطفو… والصندوقُ في حفظِ الله" fill="#1d4f7a" fs={20} o={at(u, 0.2) * (1 - home)} />
    {home > 0 && <g opacity={home}>
      <path d="M340 440 Q800 120 1300 190" stroke="#e11d48" strokeWidth="5" strokeDasharray="12 10" fill="none" />
      <Emo x={820} y={290} s={44}>💚</Emo>
      <Lbl x={800} y={150} text="عادَ إلى أمِّه… ووعدُ اللهِ حقّ" fill="#be123c" fs={22} />
    </g>}
  </g>;
}

/* ================================================================ the orchard */
function Garden({ u, t }: { u: number; t: number }) {
  const night = clamp((u - 0.28) / 0.1) * (1 - clamp((u - 0.66) / 0.1)), burn = at(u, 0.48, 0.12), dawn = at(u, 0.66, 0.1);
  const sky = mix(mix("#bfe3f7", "#0b1a3a", night), "#d6c1a6", burn * dawn);
  const trees: P2[] = [[1250, 430], [1110, 400], [960, 440], [820, 395], [680, 440], [540, 400], [400, 440]];
  return <g>
    <defs><clipPath id="il-gclip"><rect x={170} y={118} width={1260} height={504} rx={26} /></clipPath></defs>
    <g clipPath="url(#il-gclip)">
      <rect x={170} y={118} width={1260} height={504} fill={sky} />
      {night > 0.2 && <g opacity={night}><circle cx={1240} cy={190} r={30} fill="#fef3c7" /><circle cx={1252} cy={182} r={27} fill={sky} /></g>}
      <rect x={170} y={470} width={1260} height={152} fill={mix(mix("#7fb35a", "#1f2a1a", night), "#3f3a33", burn)} />
      {/* fence and gate */}
      {Array.from({ length: 26 }, (_, i) => <rect key={i} x={190 + i * 48} y={520} width={10} height={60} fill={mix("#a16207", "#292524", burn)} />)}
      <rect x={180} y={534} width={1240} height={8} fill={mix("#a16207", "#292524", burn)} />
      {trees.map(([x, y], i) => <g key={i}>
        <rect x={x - 9} y={y} width={18} height={90} fill={mix("#7c4a1e", "#1c1917", burn)} />
        <circle cx={x} cy={y - 20} r={62} fill={mix(mix("#3f8f3a", "#14301a", night), "#151312", burn)} />
        <circle cx={x - 30} cy={y + 4} r={40} fill={mix(mix("#4ea94a", "#183a1f", night), "#1c1917", burn)} />
        {burn < 0.9 && Array.from({ length: 6 }, (_, k) => <circle key={k} cx={x - 40 + ((k * 37) % 84)} cy={y - 50 + ((k * 23) % 70)} r={8} fill={k % 2 ? "#ef4444" : "#f59e0b"} opacity={1 - burn} />)}
        {burn > 0.1 && burn < 0.95 && <path d={`M${x - 30} ${y - 70} q10 -40 30 -20 q15 -40 35 10`} stroke="#57534e" strokeWidth="10" fill="none" opacity={0.6 * (1 - Math.abs(burn - 0.5) * 2)} strokeLinecap="round" />}
      </g>)}
      {burn > 0.05 && burn < 1 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={240 + i * 120 + Math.sin(t * 3 + i) * 20} cy={300 - ((t * 60 + i * 40) % 160)} r={18} fill="#44403c" opacity={0.4 * (1 - burn)} />)}
    </g>
    <Lbl x={800} y={150} text="🌳 بستانٌ مثمر" fill="#15803d" fs={21} o={at(u, 0.03) * (1 - night)} />
    <Lbl x={800} y={150} text="🌙 قرّروا: نقطفُ باكراً ولا يدخلُ مسكين" fill="#1e293b" fs={20} o={clamp((u - 0.3) / 0.06) * (1 - burn)} />
    <Lbl x={800} y={150} text="⚡ بلاءٌ من اللهِ وهم نائمون" fill="#7f1d1d" fs={21} o={burn * (1 - dawn)} />
    <Lbl x={800} y={150} text="🌅 أصبحَ أسودَ كالليلِ المظلم" fill="#292524" fs={21} o={dawn * (1 - at(u, 0.84))} />
    <Lbl x={800} y={150} text="😢 ندموا واعترفوا بظلمِهم" fill="#0f766e" fs={22} o={at(u, 0.84)} />
  </g>;
}

/* ================================================================ the winter and summer journeys */
const CF = (lo: number, la: number): P2 => [836 + (lo - 31) * 19, 124 + (37.5 - la) * 19];
const MAKKA: P2 = [39.83, 21.42], SHAM: [number, number][] = [[39.83, 21.42], [39.6, 24.5], [37.4, 27.4], [36.6, 30.2], [36.3, 33.5]], YEMEN: [number, number][] = [[39.83, 21.42], [41.4, 19.0], [43.0, 17.0], [44.2, 15.35]];
function Caravan({ p, u, t }: { p: Extract<IslProp, { kind: "caravan" }>; u: number; t: number }) {
  const items = p.items ?? [], n = items.length;
  const along = (q: [number, number][], f: number): P2 => { const s = clamp(f) * (q.length - 1), i = Math.min(q.length - 2, Math.floor(s)), k = s - i; const a = CF(...q[i]), b = CF(...q[i + 1]); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
  const w = clamp((u - 0.14) / 0.28), s = clamp((u - 0.5) / 0.28);
  const line = (q: [number, number][]) => "M" + q.map(([lo, la]) => CF(lo, la).join(" ")).join(" L");
  const [wx, wy] = along(YEMEN, w), [sx, sy] = along(SHAM, s), [mx, my] = CF(...MAKKA);
  return <g>
    <defs><linearGradient id="il-csea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5d8f0" /><stop offset="1" stopColor="#5fa8d3" /></linearGradient>
      <clipPath id="il-cframe"><rect x={836} y={124} width={560} height={490} rx={20} /></clipPath></defs>
    <g clipPath="url(#il-cframe)">
      <rect x={836} y={124} width={560} height={490} fill="url(#il-csea)" />
      <path d={smoothPath(LAND.map(([lo, la]) => CF(lo, la)), 1 / 20)} fill="#e6c98e" stroke="#b08d57" strokeWidth="2" />
      <path d={line(YEMEN)} stroke="#1d4ed8" strokeWidth="5" strokeDasharray="10 8" fill="none" opacity={at(u, 0.12)} />
      <path d={line(SHAM)} stroke="#c2410c" strokeWidth="5" strokeDasharray="10 8" fill="none" opacity={at(u, 0.48)} />
      <circle cx={mx} cy={my} r={12} fill="#0b0b0b" stroke={GOLD} strokeWidth="3" />
      <Tx x={mx - 50} y={my} s={19} halo>مكّة</Tx>
      <circle cx={CF(44.2, 15.35)[0]} cy={CF(44.2, 15.35)[1]} r={8} fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
      <circle cx={CF(36.3, 33.5)[0]} cy={CF(36.3, 33.5)[1]} r={8} fill="#c2410c" stroke="#fff" strokeWidth="2" />
      <Tx x={CF(44.2, 15.35)[0] + 52} y={CF(44.2, 15.35)[1] + 4} s={19} halo>اليمن</Tx>
      <Tx x={CF(36.3, 33.5)[0] + 52} y={CF(36.3, 33.5)[1] + 4} s={19} halo>الشام</Tx>
      {w > 0 && <Emo x={wx} y={wy - 14} s={34}>🐪</Emo>}
      {s > 0 && <Emo x={sx} y={sy - 14} s={34}>🐪</Emo>}
      <Lbl x={1270} y={470} text="❄️ رحلةُ الشتاء: إلى اليمن" fill="#1d4ed8" fs={17} o={at(u, 0.16)} />
      <Lbl x={1270} y={262} text="☀️ رحلةُ الصيف: إلى الشام" fill="#c2410c" fs={17} o={at(u, 0.52)} />
    </g>
    {items.map((it, i) => <Card key={i} x={200} y={170 + i * 112} w={590} h={96} e={it.e} t={it.t} s={it.s} c={["#1d4ed8", "#c2410c", DEEP, "#7c3aed"][i % 4]} o={at(u, 0.1 + (i * 0.76) / Math.max(1, n), 0.05)} />)}
  </g>;
}

/* ================================================================ the positions of prayer */
function Pose({ k, x, y }: { k: number; x: number; y: number }) {
  const thob = "#fff", line = "#64748b", skin = "#e0b48a";
  const head = (hx: number, hy: number) => <g><circle cx={hx} cy={hy} r={15} fill={skin} stroke={line} strokeWidth="2" /><path d={`M${hx - 15} ${hy - 3} A15 15 0 0 1 ${hx + 15} ${hy - 3}Z`} fill="#f8fafc" stroke={line} strokeWidth="2" /></g>;
  return <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={56} ry={7} fill="#0002" />
    <rect x={-60} y={-2} width={120} height={8} rx={3} fill="#b91c1c" opacity=".8" />
    {k <= 1 && <g>{/* standing: raising the hands for takbir, or hands folded while reciting */}
      <path d="M-22 -128 Q0 -136 22 -128 L28 0 H-28Z" fill={thob} stroke={line} strokeWidth="2" />
      {k === 0 ? <g><path d="M-20 -122 L-30 -150" stroke={thob} strokeWidth="11" strokeLinecap="round" /><path d="M20 -122 L30 -150" stroke={thob} strokeWidth="11" strokeLinecap="round" /><circle cx={-31} cy={-156} r={6} fill={skin} /><circle cx={31} cy={-156} r={6} fill={skin} /></g>
        : <path d="M-18 -116 Q0 -96 18 -110" stroke={line} strokeWidth="2" fill={thob} />}
      {head(0, -146)}</g>}
    {k === 2 && <g>{/* bowing */}
      <path d="M8 -80 L-2 0 H24 L26 -80Z" fill={thob} stroke={line} strokeWidth="2" />
      <path d="M26 -84 L-62 -92 L-62 -70 L18 -62Z" fill={thob} stroke={line} strokeWidth="2" />
      <path d="M-50 -76 L-4 -46" stroke={thob} strokeWidth="10" strokeLinecap="round" />
      {head(-78, -86)}</g>}
    {k === 3 && <g>{/* prostration */}
      <path d="M30 0 L4 -6 L16 -52 L36 -40Z" fill={thob} stroke={line} strokeWidth="2" />
      <path d="M22 -50 L-46 -22 L-40 -6 L30 -32Z" fill={thob} stroke={line} strokeWidth="2" />
      <path d="M-30 -26 L-56 -4" stroke={thob} strokeWidth="9" strokeLinecap="round" />
      {head(-58, -14)}</g>}
    {k >= 4 && <g>{/* sitting for the last tashahhud, then turning the head for the salam */}
      <path d="M-34 0 H34 L30 -26 H-26Z" fill={thob} stroke={line} strokeWidth="2" />
      <path d="M-18 -98 Q4 -104 20 -96 L24 -26 H-22Z" fill={thob} stroke={line} strokeWidth="2" />
      <path d="M-14 -70 L-24 -32" stroke={thob} strokeWidth="9" strokeLinecap="round" />
      {head(k === 5 ? 6 : 0, -114)}
      {k === 5 && <path d="M22 -118 l8 2" stroke={line} strokeWidth="3" />}</g>}
  </g>;
}
const ARKAN = ["تكبيرةُ الإحرام", "قراءةُ الفاتحة", "الركوع", "السجود", "التشهّدُ الأخير", "التسليم"];
function Arkan({ u, t }: { u: number; t: number }) {
  const ap = (i: number) => 0.06 + i * 0.13, cur = ARKAN.reduce((k, _, i) => (u >= ap(i) ? i : k), -1);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f3efe4" />
    <path d="M170 470 H1430" stroke="#d6cbb0" strokeWidth="3" />
    <Lbl x={800} y={150} text="أركانُ الصلاةِ بالترتيب" fill={DEEP} fs={22} o={at(u, 0.02)} />
    {ARKAN.map((nm, i) => {
      const x = 1320 - i * 204, o = at(u, ap(i), 0.05), hot = i === cur;
      return o > 0 && <g key={nm} opacity={o}>
        {hot && <circle cx={x} cy={380} r={100} fill="#fde68a" opacity={0.35 + Math.sin(t * 4) * 0.12} />}
        <Pose k={i} x={x} y={466} />
        <circle cx={x + 74} cy={230} r={18} fill={hot ? "#f59e0b" : DEEP} /><Tx x={x + 74} y={231} s={18} c="#fff">{AR(i + 1)}</Tx>
        <rect x={x - 92} y={514} width={184} height={52} rx={14} fill="#fff" stroke={hot ? "#f59e0b" : "#e4dcc8"} strokeWidth={hot ? 4 : 2} />
        <Tx x={x} y={540} s={19}>{nm}</Tx>
      </g>;
    })}
    <Lbl x={800} y={596} text="تركُ ركنٍ عمداً يُبطلُ الصلاة" fill={RED} fs={19} o={at(u, 0.88)} />
  </g>;
}

/* ================================================================ kind words become fruit */
function Tree({ p, u, t }: { p: Extract<IslProp, { kind: "tree" }>; u: number; t: number }) {
  const n = p.words.length, ap = (i: number) => 0.08 + (i * 0.7) / n;
  const spots: P2[] = [[700, 250], [880, 230], [790, 300], [620, 320], [960, 310], [850, 380], [700, 380], [540, 260]];
  const got = p.words.reduce((k, _, i) => (u > ap(i) + 0.08 ? k + 1 : k), 0);
  return <g>
    <Sky top="#dff1fb" bottom="#f4f8e9" id="il-tr" />
    <path d="M170 540 Q800 500 1430 540 V596 Q1430 622 1404 622 H196 Q170 622 170 596Z" fill="#9cc97a" />
    <path d="M770 540 Q780 440 760 380 L800 380 Q820 440 830 540Z" fill="#7c4a1e" />
    <path d="M780 420 Q700 380 640 330 M810 400 Q900 360 960 320" stroke="#7c4a1e" strokeWidth="14" fill="none" strokeLinecap="round" />
    {[[750, 280, 150], [620, 320, 100], [950, 310, 110], [800, 220, 110]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * (0.6 + 0.4 * clamp(got / Math.max(1, n) + 0.3))} fill={["#3f8f3a", "#4ea94a", "#46a043", "#5cb85c"][i]} opacity=".95" />)}
    {p.words.map((w, i) => {
      const f = clamp((u - ap(i)) / 0.08), [ex, ey] = spots[i % spots.length], sx = i % 2 ? 1360 : 240, sy = 200 + (i % 3) * 110;
      if (f <= 0) return null;
      const x = lerp(sx, ex, ease(f)), y = lerp(sy, ey, ease(f));
      return <g key={i}>
        {f < 1 ? <Lbl x={x} y={y} text={`💬 ${w}`} fill="#0f766e" fs={18} />
          : <g><circle cx={ex} cy={ey} r={16} fill="#f59e0b" stroke="#b45309" strokeWidth="2" /><Tx x={ex} y={ey - 30} s={15} c="#14532d" halo>{w}</Tx></g>}
      </g>;
    })}
    {/* the charity jar */}
    <g transform="translate(1210 470)">
      <path d="M-60 -110 H60 V-90 Q80 -70 80 -20 V40 Q80 64 56 64 H-56 Q-80 64 -80 40 V-20 Q-80 -70 -60 -90Z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="3" opacity=".9" />
      <rect x={-76} y={64 - (got / Math.max(1, n)) * 150} width={152} height={(got / Math.max(1, n)) * 150 - 2} fill="#fbbf24" opacity=".7" />
      <Tx x={0} y={-40} s={24} c="#0c4a6e" w={900}>صدقة</Tx>
      <Tx x={0} y={0} s={30} c="#b45309" w={900}>{AR(got)}</Tx>
    </g>
    <Lbl x={430} y={150} text="الكلمةُ الطيّبةُ صدقة" fill={DEEP} fs={24} o={at(u, 0.82)} />
  </g>;
}

/* ================================================================ the Mushaf: 114 surahs, 30 parts */
function Shelf({ u, t }: { u: number; t: number }) {
  const sur = Math.round(clamp((u - 0.12) / 0.36) * 114), juz = Math.round(clamp((u - 0.56) / 0.24) * 30);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#f7f4ec" />
    {/* the closed Mushaf */}
    <g transform="translate(1210 370)" opacity={at(u, 0.02)}>
      <rect x={-120} y={-170} width={240} height={330} rx={14} fill="#14532d" stroke={GOLD} strokeWidth="6" />
      <rect x={-96} y={-146} width={192} height={282} rx={8} fill="none" stroke={GOLD} strokeWidth="2.5" />
      <Star8 x={0} y={-20} r={44} fill={GOLD} /><Star8 x={0} y={-20} r={34} fill="#14532d" />
      <Tx x={0} y={-18} s={30} c={GOLD} q>القرآن</Tx>
      <Tx x={0} y={96} s={22} c={GOLD} q>الكريم</Tx>
    </g>
    {/* 114 surahs */}
    <Lbl x={640} y={150} text={`${AR(sur)} سورة`} fill={DEEP} fs={24} o={at(u, 0.1)} />
    {Array.from({ length: 114 }, (_, i) => {
      const c = i % 19, r = Math.floor(i / 19), x = 1010 - c * 39, y = 196 + r * 40, on = i < sur, first = i === 0, last = i === 113;
      return <rect key={i} x={x - 16} y={y - 16} width={32} height={32} rx={7} fill={on ? (first || last ? "#f59e0b" : "#16a34a") : "#e7e2d4"} opacity={on ? 1 : 0.6} />;
    })}
    {sur >= 1 && <Lbl x={1050} y={150} text="أوّلُها: الفاتحة" fill="#b45309" fs={18} />}
    {sur >= 114 && <Lbl x={360} y={460} text="آخرُها: الناس" fill="#b45309" fs={18} />}
    {/* 30 parts */}
    <Lbl x={640} y={514} text={`${AR(juz)} جزءاً`} fill="#1d4ed8" fs={22} o={at(u, 0.54)} />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={1010 - i * 26.6 - 11} y={548} width={22} height={52} rx={4} fill={i < juz ? "#2563eb" : "#e7e2d4"} />)}
    {u > 0.84 && <Emo x={1210} y={160} s={34} o={0.6 + Math.sin(t * 4) * 0.3}>✨</Emo>}
  </g>;
}

/* ================================================================ a clean street */
function Street({ u, t }: { u: number; t: number }) {
  const clean = at(u, 0.2, 0.36), bloom = at(u, 0.56, 0.12);
  const litter: [number, number, string][] = [[420, 520, "🥤"], [560, 560, "🛍️"], [700, 528, "📰"], [880, 566, "🥫"], [1020, 530, "🍌"], [1150, 560, "🧃"], [330, 580, "📦"]];
  const BIN: P2 = [1330, 520];
  return <g>
    <Sky top="#cfe9fb" bottom="#f1f5f9" id="il-st" />
    {[[200, 220, 180, "#e7d3ad"], [400, 180, 220, "#f1e4c6"], [640, 240, 160, "#e2cfa3"], [820, 200, 200, "#efe3c8"], [1040, 230, 170, "#e7d3ad"], [1230, 190, 200, "#f1e4c6"]].map(([x, y, w, c], i) =>
      <g key={i}><rect x={x as number} y={y as number} width={w as number} height={490 - (y as number)} fill={c as string} stroke="#c8b58f" strokeWidth="2" />
        {Array.from({ length: 4 }, (_, k) => <rect key={k} x={(x as number) + 20 + (k % 2) * ((w as number) / 2)} y={(y as number) + 30 + Math.floor(k / 2) * 80} width={(w as number) / 2 - 40} height={44} fill="#9bd1f2" stroke="#c8b58f" />)}</g>)}
    <rect x={170} y={490} width={1260} height={40} fill="#cbd5e1" />
    <path d="M170 530 H1430 V596 Q1430 622 1404 622 H196 Q170 622 170 596Z" fill="#64748b" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={230 + i * 250} y={574} width={110} height={8} fill="#f8fafc" />)}
    {[300, 760, 1200].map((x, i) => <g key={i}><rect x={x - 6} y={420} width={12} height={74} fill="#7c4a1e" /><circle cx={x} cy={410} r={34 + bloom * 8} fill={mix("#6b7f4e", "#3f8f3a", bloom)} />
      {bloom > 0 && [0, 1, 2].map((k) => <circle key={k} cx={x - 20 + k * 20} cy={396 + (k % 2) * 16} r={6 * bloom} fill={["#f472b6", "#fbbf24", "#f87171"][k]} />)}</g>)}
    <g transform={`translate(${BIN[0]} ${BIN[1]})`}><rect x={-30} y={-70} width={60} height={80} rx={8} fill="#16a34a" stroke="#14532d" strokeWidth="3" /><rect x={-36} y={-80} width={72} height={14} rx={5} fill="#15803d" /><Tx x={0} y={-30} s={26} c="#fff">♻</Tx></g>
    {litter.map(([x, y, e], i) => {
      const f = clamp((u - 0.2 - i * 0.045) / 0.08), lx = lerp(x, BIN[0], ease(f)), ly = lerp(y, BIN[1] - 60, ease(f)) - Math.sin(f * Math.PI) * 120;
      return f < 1 && <Emo key={i} x={lx} y={ly} s={34} o={1 - f * 0.4}>{e}</Emo>;
    })}
    {clean < 0.2 && <Lbl x={800} y={150} text="شارعٌ متّسخ… يؤذي الناس" fill="#7f1d1d" fs={21} o={at(u, 0.03) * (1 - clean * 5)} />}
    {[["✨ يظهرُ جمالَ بلدي", 0.6], ["🩺 يقينا من الأمراض", 0.7], ["⭐ نكسبُ الأجرَ العظيم", 0.8]].map(([s, a], i) =>
      <Lbl key={i} x={1120 - i * 320} y={150} text={s as string} fill={["#0f766e", "#1d4ed8", "#a16207"][i]} fs={19} o={at(u, a as number)} />)}
    {bloom > 0 && Array.from({ length: 3 }, (_, i) => <path key={i} d={`M${400 + i * 300 + Math.sin(t * 2 + i) * 30} ${250 + i * 20} q10 -10 20 0 q10 -10 20 0`} stroke="#1f2937" strokeWidth="3" fill="none" opacity={bloom} />)}
  </g>;
}

export function IslInsert({ p, t, dur }: { p: IslProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "mushaf": return <Mushaf p={p} u={u} t={t} />;
      case "hadith": return <Hadith p={p} u={u} t={t} />;
      case "path": return <Path p={p} u={u} t={t} />;
      case "tent": return <Tent u={u} t={t} />;
      case "river": return <River u={u} t={t} />;
      case "times": return <Times p={p} u={u} t={t} />;
      case "qibla": return <Qibla u={u} t={t} />;
      case "hasanat": return <Hasanat u={u} t={t} />;
      case "ant": return <Ant u={u} t={t} />;
      case "nile": return <Nile u={u} t={t} />;
      case "garden": return <Garden u={u} t={t} />;
      case "caravan": return <Caravan p={p} u={u} t={t} />;
      case "arkan": return <Arkan u={u} t={t} />;
      case "tree": return <Tree p={p} u={u} t={t} />;
      case "shelf": return <Shelf u={u} t={t} />;
      default: return <Street u={u} t={t} />;
    }
  })()}</g>;
}

export { Tx, Card, Star8, Sky, mix, AR, wrap, GOLD, DEEP };
