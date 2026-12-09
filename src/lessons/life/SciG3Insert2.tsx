"use client";
/* Grade 3 science, term 2, filmed as big inserts of a lesson film (same frame and clock as SciInsert.tsx):
 *   land:    a landscape from the mountains to the sea; each landform of `hl` in turn gets a ring, its name, an example
 *            (`ex`) and its meaning (mountain with its summit and base, valley, plain, island, sea, river);
 *   waters:  ocean, sea and river side by side: salty or fresh, size, an example of each;
 *   gmap:    a geographic map and its key: blue for water, green plains, brown mountains, yellow desert;
 *   atmo:    "gases" the air around the Earth and what it is made of; "cloud" water vapour rises, cools, condenses
 *            into droplets, the droplets gather into a cloud, rain falls;
 *   fos:     fossils: "form" (dies, buried in sand and mud, the soft parts decay, rock and fossil), "trace" (dinosaur
 *            footprints, worm tunnels), "body" (bones, teeth, shells), "amber" (an insect kept whole in resin),
 *            "layers" (older rock lies lower; `lab` tags the top, middle and bottom fossils), "clue" (a fern or a fish
 *            found in the desert tells what the place was like long ago);
 *   hazard:  a scene (kitchen, room, school, street, park, wild) where each hazard in `items` gets a red ring and a name;
 *   signs:   traffic and safety signs drawn as they look, each with its meaning;
 *   gps:     the three parts of GPS: satellites, ground stations, a receiver that shows where I am;
 *   alarm:   "smoke" a smoke alarm sounds, "deaf" a phone app turns the alarm into light and vibration, "purifier" an
 *            air purifier's filters catch the dust.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (y 100–640). */
import type React from "react";
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl, lerp, YEL } from "./SciInsert2";

type LandKey = "mount" | "valley" | "plain" | "island" | "sea" | "river";
type SignKey = "stop" | "school" | "cross" | "disabled" | "slip" | "plight";
type Scene = "kitchen" | "room" | "school" | "street" | "park" | "wild";
type HItem = { e: string; t: string; x: number; y: number; s?: number };
export type SciG3Prop2 =
  | { kind: "land"; hl: LandKey[]; ex?: Partial<Record<LandKey, string>> }
  | { kind: "waters" }
  | { kind: "gmap" }
  | { kind: "atmo"; phase: "gases" | "cloud" }
  | { kind: "fos"; phase: "form" | "trace" | "body" | "amber" | "layers" | "clue"; lab?: [string, string, string]; clue?: "fern" | "fish" }
  | { kind: "hazard"; bg: Scene; items: HItem[]; title?: string }
  | { kind: "signs"; items: SignKey[]; title?: string }
  | { kind: "gps" }
  | { kind: "alarm"; phase: "smoke" | "deaf" | "purifier" };
export const SCIG3B_KINDS = ["land", "waters", "gmap", "atmo", "fos", "hazard", "signs", "gps", "alarm"];

const SLATE = "#334155", SKY = "#bae6fd", SEA = "#2563eb", MUD = "#8b6b4a", ROCK = "#a8a29e";
const rnd = (i: number, k = 1) => { const v = Math.sin(i * 12.9898 * k + 78.233) * 43758.5453; return v - Math.floor(v); };
const tri = (f: number) => 1 - Math.abs((((f % 2) + 2) % 2) - 1);
const Note = ({ text, y = 612, fill = GREEN, o = 1 }: { text: string; y?: number; fill?: string; o?: number }) =>
  <Pill x={800} y={y} w={Math.max(420, text.length * 13.5 + 70)} h={44} fill={fill} fs={23} o={o}>{text}</Pill>;
const Clip = ({ id, children }: { id: string; children: React.ReactNode }) => <g>
  <defs><clipPath id={id}><rect x={170} y={118} width={1260} height={504} rx="26" /></clipPath></defs>
  <g clipPath={`url(#${id})`}>{children}</g>
</g>;
/* a tag that fades in at a and (if b) out at b */
const win = (u: number, a: number, b?: number) => at(u, a) * (b === undefined ? 1 : 1 - at(u, b));
const Ring = ({ x, y, rx, ry, t, o, c = YEL }: { x: number; y: number; rx: number; ry: number; t: number; o: number; c?: string }) =>
  o > 0 ? <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth="9" strokeDasharray="22 12" strokeDashoffset={-t * 30} opacity={o * (0.65 + 0.35 * Math.sin(t * 5))} /> : null;

/* ---------------------------------------------------------------- land */
const LAND: Record<LandKey, { n: string; d: string; x: number; y: number; c: string; r: [number, number, number, number]; ex?: [number, number] }> = {
  mount: { n: "الجبل", d: "الجبل: يابسةٌ مرتفعةٌ لها قمّةٌ وقاع", x: 1290, y: 330, c: "#92400e", r: [1275, 330, 165, 170] },
  valley: { n: "الوادي", d: "الوادي: منطقةٌ منخفضةٌ بينَ جبلين", x: 1105, y: 398, c: "#4d7c0f", r: [1105, 470, 70, 56] },
  plain: { n: "السهل", d: "السهل: أرضٌ منبسطةٌ ممتدّةٌ على مساحاتٍ واسعة", x: 700, y: 410, c: GREEN, r: [715, 525, 175, 78] },
  island: { n: "الجزيرة", d: "الجزيرة: يابسةٌ صغيرةٌ يحيطُ بها الماءُ من الجهاتِ جميعِها", x: 330, y: 318, c: "#b45309", r: [330, 432, 118, 54] },
  sea: { n: "البحر", d: "البحر: تجمّعٌ مائيٌّ مالحٌ أصغرُ من المحيط", x: 260, y: 548, c: BLUE, r: [330, 540, 150, 84] },
  river: { n: "النهر", d: "النهر: مياهٌ عذبةٌ تجري", x: 1010, y: 590, c: "#0284c7", r: [0, 0, 0, 0], ex: [-250, 0] },
};
const RIVER = "M1105 474 C1092 520 990 520 905 545 S700 595 560 578";
function Land({ hl, ex = {}, u, t }: { hl: LandKey[]; ex?: Partial<Record<LandKey, string>>; u: number; t: number }) {
  const n = Math.max(1, hl.length), span = 0.86 / n, cur = Math.min(n - 1, Math.max(0, Math.floor((u - 0.04) / span)));
  const on = (k: LandKey) => { const i = hl.indexOf(k); return i < 0 ? -1 : i; };
  const isCur = (k: LandKey) => hl[cur] === k && u > 0.04;
  const mt = on("mount") >= 0 ? at(u, 0.04 + on("mount") * span + span * 0.3) : 0;
  return <Clip id="g3-land">
    <defs>
      <linearGradient id="g3-lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#f0f9ff" /></linearGradient>
      <linearGradient id="g3-lsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b82f6" /><stop offset="1" stopColor="#1e3a8a" /></linearGradient>
      <linearGradient id="g3-lmt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b45309" /><stop offset="1" stopColor="#713f12" /></linearGradient>
    </defs>
    <rect x={170} y={118} width={1260} height={360} fill="url(#g3-lsky)" />
    <circle cx={250} cy={190} r={40} fill="#fde047" /><circle cx={250} cy={190} r={56} fill="#fde047" opacity=".25" />
    {[[620, 200], [900, 170]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t * 0.3 + i) * 20} ${y})`} opacity=".9"><ellipse rx={60} ry={22} fill="#fff" /><ellipse cx={-34} cy={6} rx={36} ry={18} fill="#fff" /><ellipse cx={36} cy={8} rx={38} ry={16} fill="#fff" /></g>)}
    {/* the sea and the island */}
    <rect x={170} y={446} width={400} height={176} fill="url(#g3-lsea)" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 90 + Math.sin(t + i) * 10} ${500 + i * 26} q18 -10 36 0 q18 10 36 0`} stroke="#bfdbfe" strokeWidth="3" fill="none" opacity=".7" />)}
    <path d="M236 452 Q330 404 424 452z" fill="#fcd34d" /><path d="M262 446 Q330 414 398 446z" fill="#65a30d" />
    <Emo x={330} y={410} s={56}>🌴</Emo>
    {/* the land: beach, plain, valley floor */}
    <rect x={548} y={458} width={882} height={164} fill="#84cc16" />
    <path d="M548 458 H600 L585 622 H548z" fill="#fcd34d" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${605} ${478 + i * 24} H${880 - i * 6}`} stroke={i % 2 ? "#ca8a04" : "#a3e635"} strokeWidth="9" strokeLinecap="round" opacity=".8" />)}
    <Emo x={760} y={466} s={40}>🌾</Emo><Emo x={660} y={470} s={36}>🌾</Emo>
    <path d="M1040 460 Q1105 512 1170 460z" fill="#4d7c0f" />
    {/* the mountains */}
    <path d="M845 462 L992 262 L1068 462z" fill="url(#g3-lmt)" />
    <path d="M1140 462 L1272 172 L1446 462z" fill="url(#g3-lmt)" />
    <path d="M1272 172 L1240 236 L1258 226 L1272 244 L1288 226 L1306 238z" fill="#fff" />
    <path d="M992 262 L974 290 L992 284 L1008 292z" fill="#f5f5f4" />
    {/* the river: from the valley to the sea */}
    <path d={RIVER} stroke="#38bdf8" strokeWidth="18" fill="none" strokeLinecap="round" />
    <path d={RIVER} stroke="#e0f2fe" strokeWidth="4" fill="none" strokeDasharray="14 22" strokeDashoffset={-t * 40} />
    {isCur("river") && <path d={RIVER} stroke={YEL} strokeWidth="34" fill="none" strokeLinecap="round" opacity={0.35 + 0.25 * Math.sin(t * 5)} />}
    {hl.filter((k) => k !== "river").map((k) => { const L = LAND[k]; return <Ring key={k} x={L.r[0]} y={L.r[1]} rx={L.r[2]} ry={L.r[3]} t={t} o={isCur(k) ? 1 : 0} />; })}
    {/* summit and base */}
    <g opacity={mt}>
      <Lbl x={1272} y={140} text="القمّة" fill="#92400e" fs={20} /><path d="M1272 158 V176" stroke="#92400e" strokeWidth="4" />
      <Lbl x={1346} y={492} text="القاع" fill="#92400e" fs={20} />
    </g>
    {hl.map((k, i) => { const L = LAND[k], o = at(u, 0.04 + i * span), [dx, dy] = L.ex ?? [0, 46];
      return <g key={k} opacity={o}>
        <Lbl x={L.x} y={L.y} text={L.n} fill={L.c} fs={24} />
        {ex[k] && <Lbl x={L.x + dx} y={L.y + dy} text={ex[k]!} fill={SLATE} fs={19} />}
      </g>; })}
    {hl.map((k, i) => <Note key={k} text={LAND[k].d} y={150} fill={LAND[k].c} o={win(u, 0.04 + i * span + span * 0.15, i === n - 1 ? undefined : 0.04 + (i + 1) * span)} />)}
  </Clip>;
}

/* ---------------------------------------------------------------- ocean, sea, river */
function Waters({ u, t }: { u: number; t: number }) {
  const W = [
    { n: "المحيط", s: "ماءٌ مالح · كبيرٌ وعميق", ex: "مثلُ المحيطِ الأطلسيّ", c: "#1e3a8a" },
    { n: "البحر", s: "ماءٌ مالح · أصغرُ من المحيط", ex: "مثلُ البحرِ الأحمرِ عندَ العقبة", c: BLUE },
    { n: "النهر", s: "ماءٌ عذبٌ يجري", ex: "مثلُ نهرِ الأردنّ", c: "#0284c7" },
  ];
  const xs = [1180, 800, 420], top = 140, H = 290, w = 340;
  return <g>
    {W.map((it, i) => { const cx = xs[i], o = at(u, 0.04 + i * 0.27), id = `g3-wt${i}`;
      return <g key={i} opacity={o} transform={`translate(0 ${(1 - o) * 30})`}>
        <defs><clipPath id={id}><rect x={cx - w / 2} y={top} width={w} height={H} rx="20" /></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          {i === 0 && <g>
            <rect x={cx - w / 2} y={top} width={w} height={70} fill={SKY} />
            <defs><linearGradient id="g3-deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2563eb" /><stop offset="1" stopColor="#0b1f4d" /></linearGradient></defs>
            <rect x={cx - w / 2} y={top + 70} width={w} height={H - 70} fill="url(#g3-deep)" />
            <Emo x={cx + 70 + Math.sin(t * 0.5) * 12} y={top + 58} s={44}>🚢</Emo>
            <Emo x={cx - 60 + Math.sin(t * 0.4) * 20} y={top + 190} s={64}>🐋</Emo>
            <Arrow x1={cx + 140} y1={top + 90} x2={cx + 140} y2={top + H - 16} c="#93c5fd" w={7} />
          </g>}
          {i === 1 && <g>
            <rect x={cx - w / 2} y={top} width={w} height={H} fill="#e7c48a" />
            <path d={`M${cx - 90} ${top + H} Q${cx - 120} ${top + 120} ${cx - 40} ${top + 40} Q${cx + 40} ${top + 10} ${cx + 70} ${top + 90} Q${cx + 120} ${top + 200} ${cx + 90} ${top + H}z`} fill="#3b82f6" />
            <Emo x={cx + 120} y={top + 50} s={40}>🏖️</Emo><Emo x={cx - 10 + Math.sin(t * 0.6) * 14} y={top + 160} s={44}>⛵</Emo>
          </g>}
          {i === 2 && <g>
            <rect x={cx - w / 2} y={top} width={w} height={H} fill="#86efac" />
            <path d={`M${cx - 40} ${top} C${cx + 90} ${top + 80} ${cx - 110} ${top + 170} ${cx + 30} ${top + H}`} stroke="#38bdf8" strokeWidth="46" fill="none" />
            <path d={`M${cx - 40} ${top} C${cx + 90} ${top + 80} ${cx - 110} ${top + 170} ${cx + 30} ${top + H}`} stroke="#e0f2fe" strokeWidth="4" fill="none" strokeDasharray="12 20" strokeDashoffset={-t * 50} />
            <Emo x={cx + 110} y={top + 70} s={40}>🌳</Emo><Emo x={cx - 120} y={top + 220} s={40}>🌳</Emo>
          </g>}
        </g>
        <rect x={cx - w / 2} y={top} width={w} height={H} rx="20" fill="none" stroke={it.c} strokeWidth="5" />
        <Pill x={cx} y={top + H + 36} w={170} h={50} fill={it.c} fs={27}>{it.n}</Pill>
        <T x={cx} y={top + H + 86} s={22} c={INK} ltr={false} o={at(u, 0.1 + i * 0.27)}>{it.s}</T>
        <T x={cx} y={top + H + 122} s={20} c={SLATE} w={700} ltr={false} o={at(u, 0.14 + i * 0.27)}>{it.ex}</T>
      </g>; })}
  </g>;
}

/* ---------------------------------------------------------------- geographic map */
const MAP = {
  land: "M330 250 Q420 150 620 170 Q800 150 910 230 Q1010 300 970 420 Q935 540 770 565 Q600 600 480 545 Q330 505 318 400 Q280 320 330 250z",
  desert: "M372 420 Q420 352 525 378 Q610 420 566 500 Q480 545 420 505z",
  mount: "M640 224 Q760 190 868 252 Q912 300 846 334 Q740 326 664 294z",
  island: "M215 560 Q250 520 300 540 Q320 580 270 596 Q220 600 215 560z",
};
function GMap({ u, t }: { u: number; t: number }) {
  const rows = [
    { c: "#3b82f6", t: "الماء: بحارٌ ومحيطاتٌ وأنهار" },
    { c: "#4ade80", t: "سهولٌ منبسطة" },
    { c: "#a16207", t: "جبال" },
    { c: "#fde68a", t: "صحراء" },
  ];
  const k = (i: number) => 0.14 + i * 0.17, cur = rows.findIndex((_, i) => u >= k(i) && (i === rows.length - 1 || u < k(i + 1)));
  const glow = (i: number) => (cur === i ? 0.55 + 0.45 * Math.sin(t * 5) : 0);
  return <Clip id="g3-gmap">
    <rect x={170} y={118} width={1260} height={504} fill="#60a5fa" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${200 + (i % 3) * 300 + Math.sin(t * 0.6 + i) * 8} ${170 + Math.floor(i / 3) * 170} q14 -8 28 0 q14 8 28 0`} stroke="#bfdbfe" strokeWidth="3" fill="none" />)}
    <rect x={170} y={118} width={1260} height={504} fill="none" stroke="#fde047" strokeWidth="16" opacity={glow(0)} />
    <path d={MAP.land} fill="#4ade80" stroke="#166534" strokeWidth="4" />
    <path d={MAP.island} fill="#4ade80" stroke="#166534" strokeWidth="4" />
    <path d={MAP.land} fill="none" stroke={YEL} strokeWidth="12" opacity={glow(1)} />
    <path d={MAP.desert} fill="#fde68a" stroke={glow(3) ? YEL : "#ca8a04"} strokeWidth={glow(3) ? 12 : 3} />
    <path d={MAP.mount} fill="#a16207" stroke={glow(2) ? YEL : "#713f12"} strokeWidth={glow(2) ? 12 : 3} />
    {[[700, 262], [760, 240], [820, 270]].map(([x, y], i) => <path key={i} d={`M${x - 22} ${y + 14} L${x} ${y - 14} L${x + 22} ${y + 14}`} stroke="#fef3c7" strokeWidth="4" fill="none" />)}
    <path d="M770 320 C760 380 820 420 790 470 S760 540 770 565" stroke="#2563eb" strokeWidth="9" fill="none" />
    <ellipse cx={640} cy={430} rx={34} ry={20} fill="#2563eb" />
    {/* the key */}
    <rect x={1060} y={150} width={350} height={330} rx="20" fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
    <T x={1235} y={186} s={24} c={INK} ltr={false}>مفتاحُ الخريطة</T>
    {rows.map((r, i) => { const y = 246 + i * 62, o = at(u, k(i));
      return <g key={i} opacity={0.25 + 0.75 * o}>
        {cur === i && <rect x={1072} y={y - 26} width={326} height={52} rx="12" fill="#fef9c3" />}
        <rect x={1350} y={y - 18} width={40} height={36} rx="6" fill={r.c} stroke="#64748b" strokeWidth="2" />
        <T x={1336} y={y} s={21} c={INK} a="start" ltr={false}>{r.t}</T>
      </g>; })}
    <Note text="الخريطةُ الجغرافيّة: نموذجٌ يبيّنُ أشكالَ اليابسةِ والماء" fill={BLUE} y={604} o={at(u, 0.84)} />
  </Clip>;
}

/* ---------------------------------------------------------------- the air around the Earth */
const BLOB = ["M-60 -90 q40 -20 70 10 q10 40 -20 60 q-30 10 -40 40 q-30 -20 -20 -60z", "M40 20 q40 -10 50 30 q0 40 -40 50 q-30 -20 -10 -80z", "M-110 30 q20 -10 30 20 q-10 30 -30 20z"];
function Gases({ u, t }: { u: number; t: number }) {
  const G = [
    { c: "#3b82f6", t: "نيتروجين: الجزءُ الأكبر", n: 15, r: 13 },
    { c: RED, t: "أكسجين: نتنفّسُه", n: 5, r: 13 },
    { c: "#67e8f9", t: "بخارُ الماء", n: 2, r: 11 },
    { c: "#64748b", t: "ثاني أكسيدِ الكربون", n: 2, r: 11 },
    { c: "#a16207", t: "غبارٌ وأتربة", n: 4, r: 5 },
  ];
  const k = (i: number) => 0.26 + i * 0.11, J = { x: 750, y: 180, w: 330, h: 330 };
  let id = 0;
  return <g>
    <defs><radialGradient id="g3-air" cx=".5" cy=".5" r=".5"><stop offset=".78" stopColor="#7dd3fc" stopOpacity=".0" /><stop offset=".82" stopColor="#7dd3fc" stopOpacity=".55" /><stop offset="1" stopColor="#e0f2fe" stopOpacity=".1" /></radialGradient></defs>
    <g transform="translate(430 372)" opacity={at(u, 0.02)}>
      <circle r={196} fill="url(#g3-air)" />
      <circle r={190} fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="10 10" strokeDashoffset={-t * 10} />
      <circle r={150} fill={SEA} /><g transform={`rotate(${t * 6})`}>{BLOB.map((d, i) => <path key={i} d={d} fill="#65a30d" />)}</g>
      <circle r={150} fill="none" stroke="#1e3a8a" strokeWidth="4" />
    </g>
    <Lbl x={430} y={150} text="الغلافُ الجوّيّ" fill="#0284c7" fs={22} o={at(u, 0.08)} />
    <Arrow x1={540} y1={168} x2={572} y2={222} c="#0284c7" w={6} o={at(u, 0.1)} />
    {/* a jar of air */}
    <g opacity={at(u, 0.18)}>
      <rect x={J.x} y={J.y} width={J.w} height={J.h} rx="24" fill="#f0f9ff" stroke="#94a3b8" strokeWidth="5" />
      {G.map((g, gi) => Array.from({ length: g.n }, () => {
        const i = id++, x = J.x + 24 + tri(t * (0.18 + rnd(i) * 0.22) + rnd(i, 2) * 2) * (J.w - 48), y = J.y + 24 + tri(t * (0.15 + rnd(i, 3) * 0.2) + rnd(i, 4) * 2) * (J.h - 48);
        return <circle key={i} cx={x} cy={y} r={g.r} fill={g.c} stroke="#fff" strokeWidth="2" opacity={0.15 + 0.85 * at(u, k(gi))} />;
      }))}
      <T x={J.x + J.w / 2} y={J.y + J.h + 30} s={21} c={SLATE} ltr={false}>عيّنةٌ من الهواء</T>
    </g>
    {G.map((g, i) => { const y = 200 + i * 66, o = at(u, k(i));
      return <g key={i} opacity={o}>
        <circle cx={1400} cy={y} r={Math.max(10, g.r)} fill={g.c} stroke="#fff" strokeWidth="2" />
        <T x={1380} y={y} s={22} c={INK} a="start" ltr={false}>{g.t}</T>
      </g>; })}
    <Note text="الغلافُ الجوّيّ: خليطٌ من غازاتٍ يحيطُ بالأرض، معظمُه نيتروجينٌ وأكسجين" fill="#0284c7" y={604} o={at(u, 0.84)} />
  </g>;
}
function Cloud({ u, t }: { u: number; t: number }) {
  const vap = at(u, 0.06), cool = at(u, 0.3), gather = clamp((u - 0.5) / 0.2), move = ease(clamp((u - 0.72) / 0.12)), rain = at(u, 0.8);
  const cx = lerp(900, 470, move), cy = 230;
  return <Clip id="g3-cloud">
    <rect x={170} y={118} width={1260} height={504} fill={SKY} />
    <rect x={170} y={118} width={1260} height={150} fill="#e0f2fe" opacity={cool} />
    <circle cx={1330} cy={190} r={46} fill="#fde047" />
    {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + t * 0.3; return <line key={i} x1={1330 + Math.cos(a) * 58} y1={190 + Math.sin(a) * 58} x2={1330 + Math.cos(a) * 78} y2={190 + Math.sin(a) * 78} stroke="#facc15" strokeWidth="5" strokeLinecap="round" />; })}
    <path d="M170 470 H560 Q620 470 640 500 V622 H170z" fill="#65a30d" />
    <Emo x={300} y={440} s={60}>🌳</Emo><Emo x={440} y={446} s={50}>🏠</Emo>
    <rect x={640} y={500} width={790} height={122} fill="#2563eb" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 220 + Math.sin(t + i) * 10} ${540 + i * 20} q18 -10 36 0 q18 10 36 0`} stroke="#bfdbfe" strokeWidth="3" fill="none" />)}
    {/* vapour rising from the sea */}
    {Array.from({ length: 7 }, (_, i) => { const f = (t * 0.25 + i / 7) % 1, x = 720 + i * 95 + Math.sin(f * 8 + i) * 12, y = lerp(495, 300, f);
      return <path key={i} d={`M${x} ${y} q8 -14 0 -28 q-8 -14 0 -28`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity={vap * (1 - f) * 0.9 * (1 - gather * 0.6)} />; })}
    {/* droplets that gather into a cloud */}
    {Array.from({ length: 22 }, (_, i) => { const x0 = 720 + rnd(i) * 420, y0 = 180 + rnd(i, 2) * 120, x = lerp(x0, cx + (rnd(i, 3) - 0.5) * 220, gather), y = lerp(y0, cy + (rnd(i, 4) - 0.5) * 60, gather);
      return <circle key={i} cx={x} cy={y} r={6} fill="#0ea5e9" stroke="#fff" strokeWidth="2" opacity={cool * (1 - gather)} />; })}
    <g opacity={gather} transform={`translate(${cx} ${cy})`}>
      <ellipse rx={150} ry={54} fill={rain > 0 ? "#94a3b8" : "#f8fafc"} /><ellipse cx={-80} cy={10} rx={86} ry={46} fill={rain > 0 ? "#94a3b8" : "#f8fafc"} /><ellipse cx={90} cy={12} rx={90} ry={44} fill={rain > 0 ? "#94a3b8" : "#f8fafc"} /><ellipse cx={10} cy={-30} rx={80} ry={46} fill={rain > 0 ? "#a3b1c2" : "#fff"} />
    </g>
    {rain > 0 && Array.from({ length: 18 }, (_, i) => { const y = cy + 50 + ((t * 260 + i * 41) % 220); return <line key={i} x1={cx - 160 + i * 18} y1={y} x2={cx - 164 + i * 18} y2={y + 20} stroke="#0284c7" strokeWidth="4" strokeLinecap="round" opacity={rain} />; })}
    <Lbl x={800} y={150} text="يتبخّرُ الماءُ ويصعدُ بخاراً لا نراه" fill="#0369a1" fs={22} o={win(u, 0.06, 0.3)} />
    <Lbl x={800} y={150} text="في الأعلى يبرد، فيتكاثفُ البخارُ قطيراتٍ صغيرة" fill="#0e7490" fs={22} o={win(u, 0.32, 0.52)} />
    <Lbl x={800} y={150} text="تتجمّعُ القطيراتُ فتتكوّنُ الغيوم" fill={SLATE} fs={22} o={win(u, 0.54, 0.76)} />
    <Lbl x={800} y={150} text="تهطلُ الأمطارُ على سطحِ الأرض" fill="#0284c7" fs={22} o={at(u, 0.8)} />
  </Clip>;
}

/* ---------------------------------------------------------------- fossils */
function FishBody({ x, y, s = 1, o = 1, c = ORANGE }: { x: number; y: number; s?: number; o?: number; c?: string }) {
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 Q-20 -40 50 -8 L90 -34 L82 0 L90 34 L50 8 Q-20 40 -70 0z" fill={c} stroke="#9a3412" strokeWidth="3" />
    <circle cx={-44} cy={-6} r={6} fill="#111827" />
  </g>;
}
function Bones({ x, y, s = 1, o = 1, c = "#f5f5f4", k = "#57534e" }: { x: number; y: number; s?: number; o?: number; c?: string; k?: string }) {
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} stroke={k} strokeLinecap="round" fill="none">
    <path d="M-66 0 Q-56 -26 -40 -6 Q-50 18 -66 0z" fill={c} strokeWidth="3" />
    <path d="M-40 0 H58" strokeWidth="5" stroke={c} /><path d="M-40 0 H58" strokeWidth="2" />
    {[-24, -8, 8, 24, 40].map((bx, i) => <g key={i}><path d={`M${bx} 0 q6 -18 2 -26`} strokeWidth="3" /><path d={`M${bx} 0 q6 18 2 26`} strokeWidth="3" /></g>)}
    <path d="M58 0 L86 -26 M58 0 L86 26 M70 -12 L84 -10 M70 12 L84 10" strokeWidth="3" />
  </g>;
}
function Fern({ x, y, s = 1, c = "#15803d", rot = 0, o = 1 }: { x: number; y: number; s?: number; c?: string; rot?: number; o?: number }) {
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 Q10 -90 -6 -180" stroke={c} strokeWidth="5" fill="none" />
    {Array.from({ length: 9 }, (_, i) => { const f = i / 9, py = -12 - f * 160, px = Math.sin(f * 2.4) * 6, L = 46 * (1 - f * 0.7);
      return <g key={i}><ellipse cx={px - L / 2} cy={py} rx={L / 2} ry={7} fill={c} transform={`rotate(-18 ${px} ${py})`} /><ellipse cx={px + L / 2} cy={py} rx={L / 2} ry={7} fill={c} transform={`rotate(18 ${px} ${py})`} /></g>; })}
  </g>;
}
const Steps = ({ items, cur, x = 1250, y0 = 200, dy = 100 }: { items: string[]; cur: number; x?: number; y0?: number; dy?: number }) => <g>
  {items.map((s, i) => { const y = y0 + i * dy, on = i <= cur;
    return <g key={i} opacity={on ? 1 : 0.35}>
      <rect x={x - 168} y={y - 34} width={336} height={68} rx="18" fill={i === cur ? "#fef9c3" : "#fff"} stroke={i === cur ? "#ca8a04" : "#cbd5e1"} strokeWidth="3" />
      <circle cx={x + 136} cy={y} r={22} fill={on ? GREEN : "#94a3b8"} /><T x={x + 136} y={y} s={22} c="#fff">{String(i + 1)}</T>
      <T x={x + 104} y={y} s={21} c={INK} a="start" ltr={false}>{s}</T>
    </g>; })}
</g>;
function FosForm({ u, t }: { u: number; t: number }) {
  const die = clamp((u - 0.14) / 0.12), bury = clamp((u - 0.3) / 0.2), decay = clamp((u - 0.52) / 0.14), rock = clamp((u - 0.68) / 0.14), dig = at(u, 0.86);
  const BED = 470, LH = 40, nl = bury * 4, fx = lerp(620 + Math.sin(t * 0.8) * 120, 600, die), fy = lerp(250 + Math.sin(t * 1.3) * 16, BED - 22, ease(die));
  const cur = u < 0.3 ? 0 : u < 0.52 ? 1 : u < 0.68 ? 2 : 3;
  const LC = ["#d6b98c", "#b98d5a", "#e3c99a", "#a87a4a"], RC = ["#a8a29e", "#78716c", "#d6d3d1", "#8a817c"];
  const mix = (a: string, b: string, f: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], f))).join(",")})`; };
  return <g>
    <defs><clipPath id="g3-ff"><rect x={190} y={130} width={850} height={480} rx="20" /></clipPath></defs>
    <g clipPath="url(#g3-ff)">
      <rect x={190} y={130} width={850} height={480} fill="#38bdf8" opacity={1 - rock} />
      <rect x={190} y={130} width={850} height={480} fill="#e0f2fe" opacity={rock} />
      <rect x={190} y={BED} width={850} height={140} fill={mix("#6b5a4a", "#57534e", rock)} />
      {LC.map((c, i) => { const f = clamp(nl - i); return f > 0 && <rect key={i} x={190} y={BED - (i + 1) * LH + (1 - f) * LH} width={850} height={LH * f + 1} fill={mix(c, RC[i], rock)} stroke="#7c5a3a" strokeOpacity=".25" />; })}
      {rock > 0.5 && <rect x={190} y={BED - 4 * LH - 14} width={850} height={16} fill="#65a30d" opacity={rock} />}
      {bury > 0 && bury < 1 && Array.from({ length: 16 }, (_, i) => { const y = 150 + ((t * 90 + i * 37) % (BED - nl * LH - 150)); return <circle key={i} cx={220 + i * 52} cy={y} r={4} fill="#a87a4a" />; })}
      <Bones x={fx} y={fy} s={1} o={die * (1 - rock) + rock * 0} />
      <Bones x={fx} y={fy} s={1} o={rock} c="#78716c" k="#292524" />
      <FishBody x={fx} y={fy} o={1 - decay} c={die > 0.5 ? "#a8a29e" : ORANGE} />
      {dig > 0 && <g opacity={dig}><circle cx={fx} cy={fy} r={110} fill="none" stroke={YEL} strokeWidth="8" /><Lbl x={fx} y={fy - 140} text="أحفورة!" fill={PURPLE} fs={24} /></g>}
    </g>
    <rect x={190} y={130} width={850} height={480} rx="20" fill="none" stroke="#94a3b8" strokeWidth="4" />
    {rock > 0.1 && rock < 1 && <Lbl x={615} y={170} text="⏳ ملايينُ السنين" fill={SLATE} fs={22} o={rock} />}
    <Steps items={["موتُ كائنٍ حيّ", "دفنُه في الرملِ والطين", "تحلّلُ الأجزاءِ الرخوة", "تكوّنُ الأحفورة"]} cur={u < 0.14 ? -1 : cur} />
  </g>;
}
function Print({ x, y, s = 1, o = 1, c = "#3f2a17" }: { x: number; y: number; s?: number; o?: number; c?: string }) {
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <ellipse cx={8} cy={0} rx={14} ry={11} />
    <path d="M0 -4 L-34 -22 L-30 -14z M-2 0 L-40 0 L-34 6z M0 4 L-34 22 L-30 14z" stroke={c} strokeWidth="7" strokeLinejoin="round" />
  </g>;
}
function FosTrace({ u, t }: { u: number; t: number }) {
  const walk = clamp((u - 0.05) / 0.4), hard = clamp((u - 0.5) / 0.14), worm = clamp((u - 0.4) / 0.3);
  const dx = lerp(1390, 700, walk), N = 8;
  const mud = `rgb(${Math.round(lerp(139, 168, hard))},${Math.round(lerp(107, 162, hard))},${Math.round(lerp(74, 158, hard))})`;
  const T1 = "M230 200 C300 260 260 300 340 330 S450 300 470 380", T2 = "M600 170 C520 220 580 260 500 300 S420 330 400 400";
  return <g>
    <rect x={680} y={150} width={740} height={280} rx="20" fill={mud} />
    {Array.from({ length: N }, (_, i) => { const x = 1340 - i * 86, f = clamp((x - dx) / 40 + 0.0); return dx < x - 10 && <Print key={i} x={x} y={i % 2 ? 330 : 270} s={1.1} o={Math.min(1, f)} c={hard > 0.5 ? "#44403c" : "#3f2a17"} />; })}
    {walk < 1 && <Emo x={dx} y={250 - Math.abs(Math.sin(t * 6)) * 8} s={120}>🦖</Emo>}
    <Lbl x={1050} y={466} text="آثارُ أقدامِ ديناصور" fill="#92400e" fs={23} o={at(u, 0.2)} />
    {hard > 0 && <Lbl x={1050} y={186} text="تصلّبَ الطينُ فصارَ صخراً" fill={SLATE} fs={20} o={hard} />}
    <rect x={190} y={150} width={460} height={280} rx="20" fill={ROCK} />
    {[[260, 190], [560, 380], [330, 400], [600, 230]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6 + i * 2} fill="#78716c" />)}
    {[T1, T2].map((d, i) => <path key={i} d={d} stroke="#57534e" strokeWidth="16" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - worm} />)}
    {worm > 0 && worm < 1 && <Emo x={lerp(230, 470, worm)} y={lerp(200, 380, worm)} s={40}>🪱</Emo>}
    <Lbl x={420} y={466} text="أنفاقٌ حفرَتْها الديدان" fill="#57534e" fs={23} o={at(u, 0.46)} />
    <Note text="الآثارُ الأحفوريّة: تدلُّ على حركةِ كائناتٍ عاشتْ في الماضي وأنشطتِها" fill="#92400e" y={560} o={at(u, 0.78)} />
  </g>;
}
function Slab({ x, y, w = 300, h = 250 }: { x: number; y: number; w?: number; h?: number }) {
  return <g><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="30" fill="#c4b5a5" stroke="#8a7a68" strokeWidth="4" />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={x - w / 2 + 30 + rnd(i + x) * (w - 60)} cy={y - h / 2 + 24 + rnd(i, x) * (h - 48)} r={4 + rnd(i, 3) * 5} fill="#a8a29e" />)}</g>;
}
function FosBody({ u }: { u: number }) {
  const xs = [1170, 800, 430], Y = 300, K = "#57534e";
  const o = (i: number) => at(u, 0.06 + i * 0.24);
  return <g>
    {xs.map((x, i) => <g key={i} opacity={o(i)}><Slab x={x} y={Y} /></g>)}
    <g opacity={o(0)} stroke={K} strokeWidth="5" fill="#e7e5e4">
      {[[-1, -20], [1, 40]].map(([r, dy], i) => <g key={i} transform={`translate(1170 ${Y + dy}) rotate(${r * 22})`}>
        <rect x={-90} y={-11} width={180} height={22} rx="10" /><circle cx={-92} cy={-14} r={16} /><circle cx={-92} cy={14} r={16} /><circle cx={92} cy={-14} r={16} /><circle cx={92} cy={14} r={16} /></g>)}
    </g>
    <g opacity={o(1)} stroke={K} strokeWidth="4" fill="#f5f5f4">
      {[[-80, 10, 1], [0, -20, 1.3], [80, 14, 1]].map(([dx, dy, s], i) => <path key={i} transform={`translate(${800 + dx} ${Y + dy}) scale(${s})`} d="M-30 30 L-4 -46 Q0 -52 4 -46 L30 30 Q0 20 -30 30z M-18 0 l-6 6 M18 0 l6 6 M-12 -18 l-6 5 M12 -18 l6 5" />)}
    </g>
    <g opacity={o(2)} stroke={K} strokeWidth="4" fill="none">
      <g transform={`translate(380 ${Y - 10})`}><path d="M0 0 m0 -6 a6 6 0 1 1 -6 6 a14 14 0 1 1 14 -14 a26 26 0 1 1 -26 26 a42 42 0 1 1 42 -42 a60 60 0 1 1 -60 60" /></g>
      <g transform={`translate(500 ${Y + 60})`}><path d="M0 0 L-46 -54 Q0 -84 46 -54z" fill="#f5f5f4" />{[-30, -15, 0, 15, 30].map((a, i) => <path key={i} d={`M0 0 L${a * 1.4} -66`} />)}</g>
    </g>
    {["عظام", "أسنان", "أصداف"].map((s, i) => <Pill key={i} x={xs[i]} y={466} w={160} h={50} fill="#92400e" fs={27} o={o(i)}>{s}</Pill>)}
    <Note text="الأجزاءُ الصلبةُ بطيئةُ التحلّل، فتتصلّبُ داخلَ الصخورِ وتصبحُ أحافير" fill="#92400e" y={560} o={at(u, 0.76)} />
  </g>;
}
function FosAmber({ u, t }: { u: number; t: number }) {
  const ooze = clamp((u - 0.08) / 0.24), wrap = clamp((u - 0.32) / 0.14), hard = clamp((u - 0.5) / 0.14), fly = ease(clamp((u - 0.62) / 0.16));
  const TX = 1090, IY = 440, dropY = lerp(200, IY, ooze), R = lerp(18, 64, wrap);
  const ax = lerp(TX, 560, fly), ay = lerp(IY, 360, fly), S = lerp(1, 2.6, fly);
  return <Clip id="g3-amb">
    <rect x={170} y={118} width={1260} height={504} fill="#ecfccb" />
    <rect x={TX - 70} y={118} width={140} height={504} fill="#78350f" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${TX - 50 + i * 16} 118 V622`} stroke="#5b2a0c" strokeWidth="4" opacity=".6" />)}
    <Emo x={TX + 150} y={170} s={90}>🌲</Emo>
    {/* the resin runs down the bark */}
    <path d={`M${TX} 200 V${dropY}`} stroke="#f59e0b" strokeWidth="16" strokeLinecap="round" opacity={0.9 * (1 - fly)} />
    {fly < 1 && <Emo x={TX + Math.sin(t * 4) * 3 * (1 - wrap)} y={IY} s={44}>🦟</Emo>}
    {wrap > 0 && <g transform={`translate(${ax} ${ay}) scale(${S})`}>
      <path d={`M${-R} 0 Q${-R} ${-R} 0 ${-R * 1.05} Q${R} ${-R} ${R} 0 Q${R} ${R} 0 ${R} Q${-R} ${R} ${-R} 0z`} fill={hard > 0 ? `rgba(${Math.round(lerp(245, 217, hard))},${Math.round(lerp(158, 119, hard))},11,${lerp(0.55, 0.75, hard)})` : "rgba(245,158,11,0.55)"} stroke={hard > 0.5 ? "#b45309" : "none"} strokeWidth={3 / S} />
      {fly > 0 && <Emo x={0} y={0} s={44}>🦟</Emo>}
      {hard > 0.5 && <ellipse cx={-R * 0.4} cy={-R * 0.45} rx={R * 0.25} ry={R * 0.12} fill="#fff" opacity=".5" />}
    </g>}
    <Lbl x={640} y={160} text="تفرزُ الشجرةُ مادّةً صمغيّة" fill="#b45309" fs={22} o={win(u, 0.06, 0.32)} />
    <Lbl x={640} y={160} text="تسيلُ المادّةُ الصمغيّةُ فتحتجزُ حشرة" fill="#b45309" fs={22} o={win(u, 0.32, 0.5)} />
    <Lbl x={640} y={160} text="تتصلّبُ عبرَ زمنٍ طويل: الكهرمان" fill="#92400e" fs={22} o={win(u, 0.5, 0.66)} />
    <Lbl x={640} y={160} text="أحفورةٌ كاملة: الحشرةُ محفوظةٌ كلُّها" fill={PURPLE} fs={22} o={at(u, 0.68)} />
  </Clip>;
}
function FosLayers({ lab, u }: { lab?: [string, string, string]; u: number }) {
  const L = [{ c: "#a87a4a", y: 470 }, { c: "#cfae7c", y: 350 }, { c: "#e3c99a", y: 230 }], H = 120, X0 = 360, W = 640;
  const k = (i: number) => 0.06 + i * 0.16;
  const fos = [<Bones key="b" x={0} y={0} s={0.9} c="#78716c" k="#292524" />,
    <g key="c" stroke="#292524" strokeWidth="4" fill="#d6d3d1"><path d="M0 26 L-40 -22 Q0 -50 40 -22z" />{[-24, -12, 0, 12, 24].map((a, i) => <path key={i} d={`M0 26 L${a * 1.4} -34`} />)}</g>,
    <Fern key="a" x={0} y={40} s={0.42} rot={-60} c="#57534e" />];
  const names = ["B", "C", "A"], tags = lab ? [lab[2], lab[1], lab[0]] : [];
  return <g>
    {L.map((l, i) => { const o = at(u, k(i)); return <g key={i} opacity={o} transform={`translate(0 ${(1 - o) * -60})`}>
      <rect x={X0} y={l.y} width={W} height={H} fill={l.c} stroke="#7c5a3a" strokeWidth="3" />
      <g transform={`translate(${X0 + 170} ${l.y + H / 2})`}>{fos[i]}</g>
      <circle cx={X0 + 300} cy={l.y + 30} r={22} fill={PURPLE} /><T x={X0 + 300} y={l.y + 30} s={24} c="#fff">{names[i]}</T>
      {tags[i] && <Lbl x={X0 + 480} y={l.y + H / 2} text={tags[i]} fill={i === 1 ? ORANGE : SLATE} fs={21} o={at(u, 0.62 + i * 0.05)} />}
    </g>; })}
    <g opacity={at(u, 0.5)}>
      <Arrow x1={1120} y1={240} x2={1120} y2={580} c={PURPLE} w={10} />
      <Lbl x={1250} y={240} text="الأحدث" fill={GREEN} fs={23} /><Lbl x={1250} y={570} text="الأقدم" fill="#92400e" fs={23} />
      <T x={1250} y={405} s={21} c={INK} ltr={false}>كلّما نزلنا</T><T x={1250} y={437} s={21} c={INK} ltr={false}>زادَ العمر</T>
    </g>
    <Note text="الطبقاتُ السفلى تكوّنتْ أوّلاً، فأحافيرُها أقدم" fill={PURPLE} y={160} o={at(u, 0.4)} />
  </g>;
}
function FosClue({ clue = "fern", u, t }: { clue?: "fern" | "fish"; u: number; t: number }) {
  const back = clamp((u - 0.42) / 0.14), zoom = at(u, 0.14, 0.1);
  const fern = clue === "fern";
  return <Clip id="g3-clue">
    {/* now: the desert */}
    <rect x={170} y={118} width={1260} height={504} fill="#fde68a" />
    <rect x={170} y={118} width={1260} height={250} fill="#fef3c7" />
    <circle cx={1320} cy={190} r={50} fill="#f59e0b" />
    <path d="M170 380 Q400 320 640 380 T1100 370 T1430 380 V622 H170z" fill="#fbbf24" />
    <rect x={640} y={420} width={300} height={150} rx="40" fill={ROCK} stroke="#78716c" strokeWidth="4" />
    {fern ? <Fern x={790} y={560} s={0.6} rot={-70} c="#57534e" /> : <Bones x={790} y={495} s={0.9} c="#78716c" k="#292524" />}
    {zoom > 0 && <g opacity={zoom * (1 - back)}><circle cx={790} cy={495} r={100} fill="none" stroke="#1e293b" strokeWidth="10" /><path d="M862 566 L930 634" stroke="#1e293b" strokeWidth="18" strokeLinecap="round" /></g>}
    <Lbl x={800} y={160} text={fern ? "أحفورةُ نباتِ الخنشارِ في الصحراء" : "أحفورةُ سمكةٍ في الصحراء"} fill="#92400e" fs={23} o={win(u, 0.06, 0.42)} />
    {/* long ago */}
    <g opacity={back}>
      {fern ? <g>
        <rect x={170} y={118} width={1260} height={504} fill="#bbf7d0" />
        <rect x={170} y={118} width={1260} height={504} fill="#f0fdf4" opacity={0.3 + 0.1 * Math.sin(t)} />
        <rect x={170} y={480} width={1260} height={142} fill="#4d7c0f" />
        {[260, 430, 610, 790, 980, 1160, 1340].map((x, i) => <Fern key={i} x={x} y={500} s={1 + rnd(i) * 0.5} rot={(rnd(i, 2) - 0.5) * 30} c={i % 2 ? "#15803d" : "#166534"} />)}
        {Array.from({ length: 20 }, (_, i) => { const y = 130 + ((t * 180 + i * 47) % 360); return <line key={i} x1={190 + i * 62} y1={y} x2={186 + i * 62} y2={y + 16} stroke="#0ea5e9" strokeWidth="3" opacity=".6" />; })}
        <Lbl x={800} y={260} text="كانتِ المنطقةُ دافئةً ورطبة" fill={GREEN} fs={24} o={at(u, 0.6)} />
      </g> : <g>
        <rect x={170} y={118} width={1260} height={504} fill="#1d4ed8" />
        <rect x={170} y={118} width={1260} height={180} fill="#3b82f6" />
        <rect x={170} y={560} width={1260} height={62} fill="#e7c48a" />
        {[0, 1, 2, 3, 4].map((i) => <FishBody key={i} x={300 + i * 250 + Math.sin(t * 0.7 + i) * 40} y={260 + (i % 3) * 90} s={0.8} c={i % 2 ? ORANGE : "#facc15"} />)}
        <Emo x={420} y={560} s={50}>🐚</Emo><Emo x={1100} y={556} s={50}>🪸</Emo>
        <Lbl x={800} y={480} text="كانتِ المنطقةُ مغمورةً بالماء" fill={BLUE} fs={24} o={at(u, 0.6)} />
      </g>}
      <Lbl x={800} y={160} text="⏪ قبلَ ملايينِ السنين" fill={SLATE} fs={23} />
    </g>
    <Note text={fern ? "الخنشارُ يحتاجُ إلى الدفءِ والرطوبةِ لينمو" : "الأسماكُ تعيشُ في الماء"} fill={fern ? GREEN : BLUE} y={600} o={at(u, 0.8)} />
  </Clip>;
}

/* ---------------------------------------------------------------- hazards in a scene */
function Backdrop({ bg, t }: { bg: Scene; t: number }) {
  switch (bg) {
    case "kitchen": return <g>
      <rect x={170} y={118} width={1260} height={504} fill="#fef3c7" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${170 + i * 110} 118 V430`} stroke="#fde68a" strokeWidth="3" />)}
      {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M170 ${200 + i * 80} H1430`} stroke="#fde68a" strokeWidth="3" />)}
      <rect x={1180} y={150} width={200} height={150} rx="10" fill="#bae6fd" stroke="#fff" strokeWidth="10" />
      <rect x={170} y={430} width={1260} height={22} fill="#92400e" /><rect x={170} y={452} width={1260} height={170} fill="#b45309" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={190 + i * 205} y={470} width={185} height={140} rx="8" fill="none" stroke="#92400e" strokeWidth="3" />)}
    </g>;
    case "room": return <g>
      <rect x={170} y={118} width={1260} height={504} fill="#e0e7ff" />
      <rect x={260} y={160} width={220} height={170} rx="10" fill="#bae6fd" stroke="#fff" strokeWidth="10" />
      <rect x={170} y={470} width={1260} height={152} fill="#d6b98c" /><ellipse cx={800} cy={560} rx={330} ry={46} fill="#c084fc" opacity=".5" />
    </g>;
    case "school": return <g>
      <rect x={170} y={118} width={1260} height={504} fill="#ecfccb" />
      <rect x={170} y={520} width={1260} height={102} fill="#cbd5e1" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={700 + i * 60} y={520 - (i + 1) * 46} width={760 - i * 60} height={46} fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />)}
      <path d="M700 430 L1180 60" stroke="#475569" strokeWidth="6" />
      <rect x={260} y={250} width={150} height={270} rx="8" fill="#a16207" /><circle cx={385} cy={390} r={8} fill="#fde047" />
    </g>;
    case "street": return <g>
      <rect x={170} y={118} width={1260} height={504} fill={SKY} />
      {[[200, 160, 150], [380, 210, 120], [1100, 180, 160], [1290, 230, 130]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={390 - y} fill={i % 2 ? "#cbd5e1" : "#e2e8f0"} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={x + 16 + (j % 2) * (w / 2)} y={y + 20 + Math.floor(j / 2) * 50} width={w / 2 - 34} height={30} fill="#93c5fd" />)}</g>)}
      <rect x={170} y={380} width={1260} height={46} fill="#9ca3af" /><rect x={170} y={426} width={1260} height={196} fill="#374151" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={700} y={438 + i * 30} width={180} height={16} fill="#f8fafc" />)}
      {Array.from({ length: 5 }, (_, i) => <rect key={i} x={200 + i * 260 + ((t * 0) % 1)} y={520} width={90} height={8} fill="#facc15" opacity={i === 2 ? 0 : 1} />)}
    </g>;
    case "park": return <g>
      <rect x={170} y={118} width={1260} height={504} fill={SKY} />
      <rect x={170} y={400} width={1260} height={222} fill="#86efac" />
      {[260, 1340].map((x, i) => <g key={i}><rect x={x - 12} y={300} width={24} height={110} fill="#78350f" /><circle cx={x} cy={280} r={70} fill="#16a34a" /></g>)}
      <path d="M520 560 L520 300 L700 300 L700 560 M520 300 L700 300" stroke="#ef4444" strokeWidth="10" fill="none" />
      <path d="M560 300 V470 M660 300 V470" stroke="#475569" strokeWidth="3" /><rect x={545} y={470} width={130} height={12} rx="4" fill="#2563eb" />
    </g>;
    default: return <g>
      <rect x={170} y={118} width={1260} height={504} fill="#fef9c3" />
      <rect x={170} y={380} width={1260} height={242} fill="#d9c27a" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${200 + i * 90} 600 q6 -30 2 -50 M${210 + i * 90} 600 q-6 -26 4 -40`} stroke="#a3a33a" strokeWidth="4" fill="none" />)}
      {[[320, 400], [1180, 420]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={34} fill="#a8a29e" />)}
    </g>;
  }
}
function Hazard({ bg, items, title, u, t }: { bg: Scene; items: HItem[]; title?: string; u: number; t: number }) {
  const n = Math.max(1, items.length), span = 0.84 / n;
  return <Clip id="g3-haz">
    <Backdrop bg={bg} t={t} />
    {items.map((it, i) => <Emo key={i} x={it.x} y={it.y} s={it.s ?? 84}>{it.e}</Emo>)}
    {items.map((it, i) => { const s0 = 0.06 + i * span, o = at(u, s0), r = (it.s ?? 84) * 0.72, cur = u >= s0 && (i === n - 1 || u < s0 + span);
      return <g key={i} opacity={o}>
        <circle cx={it.x} cy={it.y} r={r + (cur ? 6 * Math.sin(t * 6) : 0)} fill="none" stroke={RED} strokeWidth="8" />
        <Emo x={it.x + r * 0.8} y={it.y - r * 0.8} s={36}>⚠️</Emo>
        <Lbl x={it.x} y={it.y + r + 28} text={it.t} fill={RED} fs={20} />
      </g>; })}
    {title && <Lbl x={800} y={150} text={title} fill={INK} fs={23} />}
  </Clip>;
}

/* ---------------------------------------------------------------- signs */
const SIGN: Record<SignKey, [string, string]> = {
  stop: ["قِف", "أتوقّفُ تماماً"], school: ["مدرسة", "انتبه: طلبةُ مدرسة"], cross: ["ممرُّ مشاة", "مكانُ عبورِ المشاة"],
  disabled: ["ذوو الإعاقةِ الحركيّة", "مكانٌ مخصّصٌ لهم"], slip: ["أرضٌ زلقة", "أمشي بحذرٍ كي لا أسقط"], plight: ["إشارةُ المشاة", "أعبرُ عندَ الضوءِ الأخضر"],
};
function Stick({ walk = 0, c = "#111827", s = 1 }: { walk?: number; c?: string; s?: number }) {
  return <g transform={`scale(${s})`} stroke={c} strokeWidth="7" strokeLinecap="round" fill="none">
    <circle cx={0} cy={-34} r={9} fill={c} stroke="none" /><path d="M0 -22 V8" />
    <path d={`M0 -14 L${-12 - walk * 4} ${-2 + walk * 4} M0 -14 L${12 + walk * 4} ${-2}`} /><path d={`M0 8 L${-10 - walk * 8} 34 M0 8 L${10 + walk * 8} 34`} />
  </g>;
}
function Sign({ k, t }: { k: SignKey; t: number }) {
  switch (k) {
    case "stop": { const pts = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + (i * Math.PI) / 4; return `${Math.cos(a) * 84},${Math.sin(a) * 84}`; }).join(" ");
      const ins = Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + (i * Math.PI) / 4; return `${Math.cos(a) * 74},${Math.sin(a) * 74}`; }).join(" ");
      return <g><polygon points={pts} fill={RED} /><polygon points={ins} fill="none" stroke="#fff" strokeWidth="5" /><T x={0} y={4} s={56} c="#fff" ltr={false}>قِف</T></g>; }
    case "school": return <g><path d="M0 -86 L84 66 H-84z" fill="#fff" stroke={RED} strokeWidth="14" strokeLinejoin="round" /><Emo x={0} y={22} s={58}>🚸</Emo></g>;
    case "cross": return <g><rect x={-80} y={-80} width={160} height={160} rx="14" fill={BLUE} /><path d="M0 -64 L64 52 H-64z" fill="#fff" /><g transform="translate(0 16)"><Stick walk={1} s={1} /></g></g>;
    case "disabled": return <g><rect x={-80} y={-80} width={160} height={160} rx="14" fill={BLUE} /><Emo x={0} y={2} s={130}>♿</Emo></g>;
    case "slip": return <g><path d="M0 -86 L84 66 H-84z" fill="#facc15" stroke="#111827" strokeWidth="9" strokeLinejoin="round" />
      <g transform="translate(-4 8) rotate(-35)"><Stick walk={1.4} s={0.9} /></g><path d="M-50 48 q12 -8 24 0 t24 0 t24 0 t24 0" stroke="#111827" strokeWidth="5" fill="none" /></g>;
    default: { const red = Math.sin(t * 1.2) > 0;
      return <g><rect x={-56} y={-92} width={112} height={184} rx="16" fill="#1f2937" />
        <circle cx={0} cy={-44} r={36} fill={red ? "#7f1d1d" : "#3f1d1d"} /><g transform="translate(0 -40)"><Stick c={red ? "#f87171" : "#57534e"} s={0.75} /></g>
        <circle cx={0} cy={44} r={36} fill={!red ? "#14532d" : "#1c2e22"} /><g transform="translate(0 48)"><Stick walk={1} c={!red ? "#4ade80" : "#3f4f44"} s={0.75} /></g></g>; }
  }
}
function Signs({ items, title, u, t }: { items: SignKey[]; title?: string; u: number; t: number }) {
  const n = Math.max(1, items.length), gap = Math.min(300, 1120 / n), x0 = 800 + ((n - 1) * gap) / 2, span = 0.8 / n;
  return <g>
    {title && <Lbl x={800} y={150} text={title} fill={INK} fs={23} />}
    {items.map((k, i) => { const x = x0 - i * gap, o = at(u, 0.05 + i * span), [nm, mean] = SIGN[k];
      return <g key={k} opacity={o}>
        <g transform={`translate(${x} ${title ? 310 : 290}) scale(${0.8 + 0.2 * o})`}><Sign k={k} t={t} /></g>
        <Pill x={x} y={448} w={Math.max(150, nm.length * 14 + 50)} h={48} fill={INK} fs={23}>{nm}</Pill>
        <T x={x} y={504} s={20} c={SLATE} w={800} ltr={false} o={at(u, 0.09 + i * span)}>{mean}</T>
      </g>; })}
  </g>;
}

/* ---------------------------------------------------------------- GPS */
function Sat({ x, y, a = 0 }: { x: number; y: number; a?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-60} y={-12} width={40} height={24} fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2" /><rect x={20} y={-12} width={40} height={24} fill="#1d4ed8" stroke="#93c5fd" strokeWidth="2" />
    <rect x={-20} y={-18} width={40} height={36} rx="6" fill="#e5e7eb" stroke="#64748b" strokeWidth="3" /><path d="M0 18 V30" stroke="#64748b" strokeWidth="3" />
  </g>;
}
function Gps({ u, t }: { u: number; t: number }) {
  const sat = at(u, 0.04), st = at(u, 0.3), rc = at(u, 0.52), pin = at(u, 0.72);
  const S = [0, 1, 2].map((i) => { const a = -2.2 + i * 0.6 + t * 0.03; return [800 + Math.cos(a) * 560, 620 + Math.sin(a) * 400] as const; });
  const R = [1100, 448] as const, ST = [500, 470] as const;
  return <Clip id="g3-gps">
    <rect x={170} y={118} width={1260} height={504} fill="#0f172a" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={180 + rnd(i) * 1240} cy={124 + rnd(i, 2) * 330} r={1.5 + rnd(i, 3) * 1.5} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t + i)} />)}
    <circle cx={800} cy={1350} r={915} fill="#38bdf8" opacity=".25" />
    <circle cx={800} cy={1350} r={900} fill={SEA} />
    <path d="M300 620 Q420 470 620 470 Q760 480 820 520 Q900 470 1060 482 Q1200 500 1300 620z" fill="#65a30d" />
    <g opacity={sat}>{S.map(([x, y], i) => <Sat key={i} x={x} y={y} a={i * 10 - 10} />)}</g>
    {st > 0 && S.map(([x, y], i) => <line key={i} x1={ST[0]} y1={ST[1] - 40} x2={x} y2={y + 26} stroke="#fde047" strokeWidth="3" strokeDasharray="10 10" strokeDashoffset={-t * 40} opacity={st * 0.7} />)}
    {rc > 0 && S.map(([x, y], i) => <line key={i} x1={x} y1={y + 26} x2={R[0]} y2={R[1] - 56} stroke="#4ade80" strokeWidth="4" strokeDasharray="12 10" strokeDashoffset={t * 50} opacity={rc} />)}
    <g opacity={st}>
      <rect x={ST[0] - 8} y={ST[1] - 40} width={16} height={50} fill="#cbd5e1" />
      <path d={`M${ST[0] - 46} ${ST[1] - 70} Q${ST[0]} ${ST[1] - 10} ${ST[0] + 46} ${ST[1] - 70}z`} fill="#e5e7eb" stroke="#64748b" strokeWidth="3" />
      <rect x={ST[0] - 40} y={ST[1] + 8} width={80} height={36} rx="6" fill="#475569" />
    </g>
    <g opacity={rc}>
      <rect x={R[0] - 38} y={R[1] - 64} width={76} height={128} rx="14" fill="#111827" />
      <rect x={R[0] - 31} y={R[1] - 54} width={62} height={104} rx="6" fill={pin > 0 ? "#d1fae5" : "#334155"} />
      {pin > 0 && <g opacity={pin}><path d={`M${R[0] - 31} ${R[1] - 20} H${R[0] + 31} M${R[0] - 31} ${R[1] + 16} H${R[0] + 31} M${R[0] - 8} ${R[1] - 54} V${R[1] + 50}`} stroke="#94a3b8" strokeWidth="3" /><Emo x={R[0]} y={R[1] - 8} s={34}>📍</Emo></g>}
    </g>
    <Lbl x={800} y={146} text="1 أقمارٌ صناعيّةٌ تدورُ حولَ الأرض" fill={BLUE} fs={21} o={sat} />
    <Lbl x={ST[0]} y={ST[1] + 84} text="2 محطّاتُ رصدٍ على الأرض" fill="#ca8a04" fs={21} o={st} />
    <Lbl x={R[0]} y={R[1] + 112} text="3 جهازُ استقبال" fill={GREEN} fs={21} o={rc} />
    <Lbl x={R[0] - 220} y={R[1] - 40} text="أعرفُ موقعي بالضبط" fill={GREEN} fs={21} o={pin} />
  </Clip>;
}

/* ---------------------------------------------------------------- alarms and the purifier */
function Detector({ x, y, on, t }: { x: number; y: number; on: number; t: number }) {
  return <g>
    <rect x={x - 6} y={118} width={12} height={y - 118 - 20} fill="#94a3b8" />
    <ellipse cx={x} cy={y} rx={70} ry={26} fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
    <circle cx={x + 34} cy={y + 2} r={8} fill={on > 0 && Math.sin(t * 12) > 0 ? "#ef4444" : "#7f1d1d"} />
    {on > 0 && [0, 1, 2].map((i) => { const f = (t * 0.9 + i / 3) % 1; return <path key={i} d={`M${x - 60 - f * 120} ${y + 40 + f * 90} A${90 + f * 160} ${90 + f * 160} 0 0 0 ${x + 60 + f * 120} ${y + 40 + f * 90}`} stroke={RED} strokeWidth="5" fill="none" opacity={on * (1 - f)} />; })}
  </g>;
}
function Alarm({ phase, u, t }: { phase: "smoke" | "deaf" | "purifier"; u: number; t: number }) {
  if (phase === "smoke") {
    const smoke = at(u, 0.06), on = at(u, 0.42);
    return <Clip id="g3-alm">
      <rect x={170} y={118} width={1260} height={504} fill="#fef3c7" /><rect x={170} y={118} width={1260} height={24} fill="#e5e7eb" />
      <rect x={170} y={500} width={1260} height={122} fill="#b45309" /><rect x={640} y={470} width={320} height={34} rx="6" fill="#1f2937" />
      <path d="M700 470 h200 v-60 q0 -16 -16 -16 h-168 q-16 0 -16 16z" fill="#64748b" />
      {Array.from({ length: 9 }, (_, i) => { const f = (t * 0.22 + i / 9) % 1, x = 800 + Math.sin(f * 7 + i) * 50 * (1 - f * 0.4), y = lerp(390, 200, f);
        return <circle key={i} cx={x} cy={y} r={22 + f * 30} fill="#57534e" opacity={smoke * (1 - f) * 0.5} />; })}
      <Detector x={800} y={170} on={on} t={t} />
      <Lbl x={460} y={300} text="يتصاعدُ الدخان" fill="#57534e" fs={22} o={win(u, 0.1, 0.42)} />
      <Note text="جهازُ إنذارِ الحريق: يستشعرُ الدخانَ ويُصدرُ صوتاً عالياً" fill={RED} y={604} o={at(u, 0.5)} />
    </Clip>;
  }
  if (phase === "deaf") {
    const snd = at(u, 0.04), hear = clamp((u - 0.2) / 0.1), lit = at(u, 0.34), buzz = at(u, 0.5);
    const shake = buzz > 0 ? Math.sin(t * 60) * 4 * buzz : 0, flash = lit * (0.6 + 0.4 * Math.sin(t * 10));
    return <Clip id="g3-deaf">
      <rect x={170} y={118} width={1260} height={504} fill="#e0e7ff" /><rect x={170} y={118} width={1260} height={24} fill="#cbd5e1" />
      <rect x={170} y={520} width={1260} height={102} fill="#d6b98c" /><rect x={700} y={470} width={380} height={24} rx="6" fill="#92400e" /><rect x={730} y={494} width={20} height={26} fill="#78350f" /><rect x={1030} y={494} width={20} height={26} fill="#78350f" />
      <Detector x={400} y={170} on={snd} t={t} />
      <g transform={`translate(${890 + shake} 420)`}>
        {lit > 0 && Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 70} y1={Math.sin(a) * 70} x2={Math.cos(a) * 130} y2={Math.sin(a) * 130} stroke="#fde047" strokeWidth="8" strokeLinecap="round" opacity={flash} />; })}
        <rect x={-40} y={-62} width={80} height={124} rx="14" fill="#111827" />
        <rect x={-33} y={-52} width={66} height={102} rx="6" fill={lit > 0 ? `rgba(255,255,255,${0.5 + 0.5 * flash})` : hear > 0 ? "#1e3a8a" : "#334155"} />
        {hear > 0 && lit === 0 && <Emo x={0} y={0} s={34}>🔔</Emo>}
        {buzz > 0 && [-1, 1].map((s) => <path key={s} d={`M${s * 52} -30 q${s * 10} 15 0 30 q${-s * 10} 15 0 30`} stroke="#7c3aed" strokeWidth="5" fill="none" />)}
      </g>
      <Emo x={1250} y={420} s={130}>🧏</Emo>
      <Lbl x={640} y={300} text="التطبيقُ يلتقطُ صوتَ الإنذار" fill="#1e3a8a" fs={21} o={win(u, 0.2, 0.36)} />
      <Lbl x={1210} y={220} text="👁️ البصر: ضوءٌ ساطع" fill="#ca8a04" fs={21} o={at(u, 0.4)} />
      <Lbl x={1210} y={284} text="✋ اللمس: اهتزاز" fill={PURPLE} fs={21} o={at(u, 0.56)} />
      <Note text="الهاتفُ يحوّلُ صوتَ الإنذارِ إلى ضوءٍ واهتزاز" fill={PURPLE} y={604} o={at(u, 0.74)} />
    </Clip>;
  }
  const flow = at(u, 0.04), keep = clamp((u - 0.2) / 0.5), clean = at(u, 0.3);
  return <g>
    <rect x={700} y={200} width={220} height={340} rx="30" fill="#f8fafc" stroke="#94a3b8" strokeWidth="5" />
    {[0, 1, 2].map((i) => <rect key={i} x={740 + i * 50} y={250} width={36} height={240} rx="6" fill={["#e5e7eb", "#d1d5db", "#bfdbfe"][i]} stroke="#64748b" strokeWidth="2" />)}
    {Array.from({ length: Math.round(keep * 24) }, (_, i) => <circle key={i} cx={872 + rnd(i) * 30} cy={260 + rnd(i, 2) * 220} r={3 + rnd(i, 3) * 3} fill="#92400e" opacity=".8" />)}
    <circle cx={810} cy={170} r={22} fill="#475569" /><path d={`M810 170 l${Math.cos(t * 9) * 18} ${Math.sin(t * 9) * 18}`} stroke="#fff" strokeWidth="4" />
    {Array.from({ length: 14 }, (_, i) => { const f = (t * 0.3 + i / 14) % 1, x = lerp(1400, 930, f), y = 270 + rnd(i) * 200 + Math.sin(f * 9 + i) * 10;
      return <circle key={i} cx={x} cy={y} r={5 + rnd(i, 2) * 5} fill={i % 3 ? "#a16207" : "#facc15"} opacity={flow * (f < 0.95 ? 1 : 0)} />; })}
    {Array.from({ length: 6 }, (_, i) => { const f = (t * 0.25 + i / 6) % 1, x = lerp(690, 230, f), y = 300 + (i % 3) * 70;
      return <path key={i} d={`M${x} ${y} q-20 -14 -40 0 t-40 0`} stroke="#38bdf8" strokeWidth="6" fill="none" strokeLinecap="round" opacity={clean * (1 - f)} />; })}
    <Lbl x={1180} y={200} text="هواءٌ فيه غبارٌ وموادُّ مسبّبةٌ للحساسيّة" fill="#92400e" fs={20} o={at(u, 0.08)} />
    <Lbl x={810} y={580} text="فلاترُ تحجزُ الغبار" fill={SLATE} fs={22} o={at(u, 0.22)} />
    <Lbl x={430} y={200} text="هواءٌ نقيٌّ نتنفّسُه" fill="#0284c7" fs={22} o={at(u, 0.34)} />
  </g>;
}

export function SciG3Insert2({ p, t, dur }: { p: SciG3Prop2; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  let body: React.ReactElement;
  switch (p.kind) {
    case "land": body = <Land hl={p.hl} ex={p.ex} u={u} t={t} />; break;
    case "waters": body = <Waters u={u} t={t} />; break;
    case "gmap": body = <GMap u={u} t={t} />; break;
    case "atmo": body = p.phase === "cloud" ? <Cloud u={u} t={t} /> : <Gases u={u} t={t} />; break;
    case "fos": body = p.phase === "trace" ? <FosTrace u={u} t={t} /> : p.phase === "body" ? <FosBody u={u} /> : p.phase === "amber" ? <FosAmber u={u} t={t} />
      : p.phase === "layers" ? <FosLayers lab={p.lab} u={u} /> : p.phase === "clue" ? <FosClue clue={p.clue} u={u} t={t} /> : <FosForm u={u} t={t} />; break;
    case "hazard": body = <Hazard bg={p.bg} items={p.items} title={p.title} u={u} t={t} />; break;
    case "signs": body = <Signs items={p.items} title={p.title} u={u} t={t} />; break;
    case "gps": body = <Gps u={u} t={t} />; break;
    default: body = <Alarm phase={p.phase} u={u} t={t} />;
  }
  return <g><Panel />{body}</g>;
}
