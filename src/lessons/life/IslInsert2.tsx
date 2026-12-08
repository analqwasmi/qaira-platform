"use client";
/* Islamic education inserts, part 2 (grade 4, term 2), same frame and clock as IslInsert.tsx.
 * Nothing here voices or draws a prophet, an angel or a companion: stories are told with places, objects and stations.
 *   fork:   a road splits in two: the way of good up to a bright garden, the way of evil down into the thorns;
 *   climb:  the steep mountain path: each good deed is a bend, the flag at the top;
 *   zoom:   from a child in a garden out to the city, the Earth, the solar system, the galaxy and the galaxies;
 *   print:  two fingerprints scanned and compared: no two are alike;
 *   books:  the divine books on a shelf in the order they were sent down, the last one kept;
 *   idcard: an introduction card, row by row;
 *   gift:   a present is chosen, wrapped, tied and given: hearts between the two;
 *   mosque: build (foundation, walls, dome, minaret), parts (dome, minaret, mihrab, minbar), door (in with the right
 *           foot, out with the left), rows (the imam, then the men, the boys and the women; the followers move after him);
 *   x27:    the prayer alone fills one, in congregation twenty-seven; times five prayers;
 *   stairs: read and climb: every ayah one step up;
 *   duha:   the bright forenoon, then the still night;
 *   pact:   the boycott scroll on the Kaaba wall, three years, the termites eat it all but «باسمك اللهم»;
 *   night3: a third, a half, two thirds of the night; those excused;
 *   ages:   the stages of life: mercy for the young, respect for the old;
 *   wealth: coins hoarded in a locked chest / given to the orphan, the needy and the one who asks;
 *   mood:   in hardship he despairs, in plenty he withholds, except those who pray.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (x 170–1430, y 118–622). */
import { clamp, ease, Panel } from "./MulInsert";
import { GREEN, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { at, Lbl, lerp } from "./SciInsert2";
import { AR, Card, DEEP, GOLD, mix, Sky, Star8, Tx, wrap } from "./IslInsert";

type ET = { e: string; t: string; s?: string };
type P2 = [number, number];
export type Isl2Prop =
  | { kind: "fork"; a: string; b: string; items: { e: string; t: string; k: number }[]; title?: string }
  | { kind: "climb"; items: ET[]; top: string; title?: string }
  | { kind: "zoom" }
  | { kind: "print" }
  | { kind: "books" }
  | { kind: "idcard"; title: string; rows: [string, string][]; e?: string }
  | { kind: "gift" }
  | { kind: "mosque"; mode: "build" | "parts" | "door" | "rows" }
  | { kind: "x27" }
  | { kind: "stairs"; n?: number }
  | { kind: "duha" }
  | { kind: "pact" }
  | { kind: "night3" }
  | { kind: "ages" }
  | { kind: "wealth" }
  | { kind: "mood" };
export const ISL2_KINDS = ["fork", "climb", "zoom", "print", "books", "idcard", "gift", "mosque", "x27", "stairs", "duha", "pact", "night3", "ages", "wealth", "mood"];

const bez = (a: P2, c: P2, b: P2, s: number): P2 => [(1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1]];
const Coin = ({ x, y, r = 16, o = 1 }: { x: number; y: number; r?: number; o?: number }) => <g opacity={o}>
  <circle cx={x} cy={y} r={r} fill="#f4c430" stroke="#a16207" strokeWidth="2.5" /><circle cx={x} cy={y} r={r * 0.62} fill="none" stroke="#fde68a" strokeWidth="2" />
  <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.18} fill="#fff7d1" opacity=".9" />
</g>;
const Clip = ({ id }: { id: string }) => <defs><clipPath id={id}><rect x={170} y={118} width={1260} height={504} rx={26} /></clipPath></defs>;
const Road = ({ d, w = 58 }: { d: string; w?: number }) => <>
  <path d={d} stroke="#9c8357" strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d={d} stroke="#e3d2ad" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  <path d={d} stroke="#fff" strokeWidth="4" strokeDasharray="18 16" fill="none" opacity=".75" />
</>;
const Orb = ({ x, y, t }: { x: number; y: number; t: number }) => <g>
  <circle cx={x} cy={y} r={20 + Math.sin(t * 6) * 4} fill="#fbbf24" opacity=".4" /><circle cx={x} cy={y} r={11} fill="#f59e0b" stroke="#fff" strokeWidth="3" />
</g>;

/* ================================================================ two ways */
function Fork({ p, u, t }: { p: Extract<Isl2Prop, { kind: "fork" }>; u: number; t: number }) {
  const S0: P2 = [1420, 430], F: P2 = [1080, 400], CA: P2 = [780, 400], EA: P2 = [300, 214], CB: P2 = [780, 410], EB: P2 = [300, 520];
  const trunk = `M${S0.join(" ")} Q1250 410 ${F.join(" ")}`, da = `M${F.join(" ")} Q${CA.join(" ")} ${EA.join(" ")}`, db = `M${F.join(" ")} Q${CB.join(" ")} ${EB.join(" ")}`;
  const A = p.items.filter((i) => i.k === 0), B = p.items.filter((i) => i.k !== 0);
  const ap = (i: number) => 0.1 + (i * 0.66) / Math.max(1, p.items.length);
  const go = clamp((u - 0.84) / 0.12), walk = clamp(u / 0.08);
  const [ox, oy] = go > 0 ? bez(F, CA, EA, ease(go)) : walk < 1 ? [lerp(S0[0], F[0], ease(walk)), lerp(S0[1], F[1], ease(walk))] : F;
  const sPos = (i: number, n: number) => (n === 1 ? 0.5 : 0.22 + (i * 0.56) / (n - 1));
  // three cards on a branch: narrower cards with the label on two lines, so they never overlap
  const many = Math.max(A.length, B.length) >= 3, cw = many ? 214 : 280, chh = many ? 66 : 58;
  const brk = (s: string) => {
    if (!many || s.length <= 14) return s;
    let k = -1; for (let i = 0; i < s.length; i++) if (s[i] === " " && (k < 0 || Math.abs(i - s.length / 2) < Math.abs(k - s.length / 2))) k = i;
    return k < 0 ? s : `${s.slice(0, k)}\n${s.slice(k + 1)}`;
  };
  const lit = at(u, 0.9, 0.06);
  return <g>
    <Clip id="il2-fork" />
    <g clipPath="url(#il2-fork)">
      <Sky top="#bfe3f7" bottom="#eef6e4" id="il2-fsky" />
      <defs>
        <radialGradient id="il2-good" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff7c2" /><stop offset="1" stopColor="#fff7c2" stopOpacity="0" /></radialGradient>
        <radialGradient id="il2-bad" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#2b2238" /><stop offset="1" stopColor="#2b2238" stopOpacity="0" /></radialGradient>
      </defs>
      <path d="M170 330 Q500 260 820 320 T1430 300 V622 H170Z" fill="#cfe3b4" />
      <circle cx={300} cy={200} r={250 + lit * 40} fill="url(#il2-good)" />
      <ellipse cx={330} cy={560} rx={420} ry={190} fill="url(#il2-bad)" opacity=".85" />
      {/* the garden of good */}
      {[[210, 238, 34], [392, 230, 30], [250, 176, 26], [360, 168, 24]].map(([x, y, r], i) => <g key={i}>
        <rect x={x - 5} y={y} width={10} height={r} fill="#7c4a1e" /><circle cx={x} cy={y} r={r} fill={["#22c55e", "#16a34a", "#4ade80", "#15803d"][i]} />
        <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill={["#f87171", "#fbbf24", "#f472b6", "#fb923c"][i]} /></g>)}
      <path d={`M${EA[0] - 46} ${EA[1] + 24} V${EA[1] - 34} Q${EA[0]} ${EA[1] - 92} ${EA[0] + 46} ${EA[1] - 34} V${EA[1] + 24}`} fill="none" stroke={GOLD} strokeWidth="9" />
      {/* the thorns of evil */}
      {[[200, 500], [260, 560], [380, 590], [420, 520], [200, 600]].map(([x, y], i) => <path key={i} d={`M${x - 40} ${y} l12 -34 l8 22 l10 -40 l9 34 l11 -26 l6 44z`} fill="#3f3a4a" stroke="#1f1b26" strokeWidth="2" />)}
      <Road d={trunk} /><Road d={da} w={52} /><Road d={db} w={52} />
      {/* the signpost */}
      <g opacity={at(u, 0.05)}>
        <rect x={1236} y={250} width={10} height={176} fill="#6b4f2a" />
        <path d="M1241 252 h-176 l-18 20 l18 20 h176z" fill={GREEN} stroke="#14532d" strokeWidth="2" />
        <path d="M1241 300 h-176 l-18 20 l18 20 h176z" fill="#7f1d1d" stroke="#450a0a" strokeWidth="2" />
        <Tx x={1150} y={273} s={16} c="#fff">{`↖ ${p.a}`}</Tx><Tx x={1150} y={321} s={16} c="#fff">{`↙ ${p.b}`}</Tx>
      </g>
      {[A, B].map((list, side) => list.map((it, i) => {
        const g = p.items.indexOf(it), s = sPos(i, list.length), [x, y] = side === 0 ? bez(F, CA, EA, s) : bez(F, CB, EB, s);
        const o = at(u, ap(g), 0.05), cy = side === 0 ? y - 66 : y + 62;
        return o > 0 && <g key={`${side}-${i}`}>
          <line x1={x} y1={y} x2={x} y2={cy} stroke={side === 0 ? GREEN : "#7f1d1d"} strokeWidth="3" opacity={o} />
          <circle cx={x} cy={y} r={8} fill={side === 0 ? GREEN : "#7f1d1d"} opacity={o} />
          <Card x={x - cw / 2} y={cy - chh / 2} w={cw} h={chh} e={it.e} t={brk(it.t)} c={side === 0 ? GREEN : "#991b1b"} o={o} />
        </g>;
      }))}
      {u > 0.06 && u < 0.84 && <g opacity={at(u, 0.08)}><circle cx={F[0]} cy={F[1] - 2} r={24} fill="#fff" stroke="#f59e0b" strokeWidth="4" /><Tx x={F[0]} y={F[1]} s={28} c="#b45309">؟</Tx></g>}
      <Orb x={ox} y={oy} t={t} />
    </g>
    {p.title && <Lbl x={1250} y={160} text={p.title} fill="#334155" fs={20} o={at(u, 0.02)} />}
    <Lbl x={EA[0] + 190} y={150} text={`🌳 ${p.a}`} fill={GREEN} fs={20 + lit * 3} o={at(u, 0.06)} />
    <Lbl x={EB[0] + 40} y={596} text={`⚠️ ${p.b}`} fill="#7f1d1d" fs={18} o={at(u, 0.06)} />
  </g>;
}

/* ================================================================ the steep path */
function Climb({ p, u, t }: { p: Extract<Isl2Prop, { kind: "climb" }>; u: number; t: number }) {
  const n = p.items.length;
  const corners: P2[] = p.items.map((_, i) => [i % 2 === 0 ? 800 + (300 - i * (200 / n)) : 800 - (300 - i * (200 / n)), 566 - (i + 1) * (346 / (n + 1))]);
  const pts: P2[] = [[800, 610], ...corners, [800, 214]];
  const ap = (i: number) => 0.1 + (i * 0.66) / n, top = at(u, 0.82, 0.06);
  const cur = p.items.reduce((k, _, i) => (u >= ap(i) ? i : k), -1);
  const seg = top > 0 ? n + clamp((u - 0.82) / 0.08) : cur < 0 ? 0 : cur + ease((u - ap(cur)) / 0.05);
  const k = Math.floor(seg), f = seg - k, A = pts[Math.min(k, pts.length - 1)], Bp = pts[Math.min(k + 1, pts.length - 1)];
  const [ox, oy] = [lerp(A[0], Bp[0], f), lerp(A[1], Bp[1], f)];
  const d = "M" + pts.map((q) => q.join(" ")).join(" L");
  return <g>
    <Clip id="il2-climb" />
    <g clipPath="url(#il2-climb)">
      <Sky top="#9fd3f5" bottom="#f4ead2" id="il2-csky" />
      <defs><linearGradient id="il2-rock" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b08a5a" /><stop offset="1" stopColor="#6b4f2a" /></linearGradient></defs>
      <path d="M170 622 L170 590 L800 196 L1430 590 L1430 622Z" fill="url(#il2-rock)" />
      <path d="M800 196 L1430 590 L1430 622 L1000 622Z" fill="#5a4022" opacity=".35" />
      {[[420, 520, 28], [1180, 470, 22], [650, 330, 18], [980, 260, 16], [560, 470, 20], [1060, 400, 18]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r * 0.8} fill="#8a6a42" stroke="#4b3621" strokeWidth="2" />)}
      <path d={d} stroke="#4b3621" strokeWidth="34" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="#e3c58f" strokeWidth="24" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="#fff" strokeWidth="3" strokeDasharray="10 10" fill="none" opacity=".7" />
      {/* the flag */}
      <g opacity={at(u, 0.04)}>
        <rect x={796} y={136} width={8} height={80} fill="#4b3621" />
        <path d={`M804 138 q40 ${8 + Math.sin(t * 5) * 6} 80 0 v38 q-40 ${8 + Math.sin(t * 5 + 1) * 6} -80 0z`} fill={top > 0 ? GREEN : "#94a3b8"} />
      </g>
      {corners.map(([x, y], i) => {
        const o = at(u, ap(i), 0.05), right = x > 800, hot = i === cur && top === 0;
        return o > 0 && <g key={i}>
          <circle cx={x} cy={y} r={14} fill={u >= ap(i) + 0.03 ? GREEN : "#fff"} stroke="#14532d" strokeWidth="3" />
          <Card x={right ? x + 30 : x - 310} y={y - 32} w={280} h={64} e={p.items[i].e} t={p.items[i].t} s={p.items[i].s} c={DEEP} o={o} hot={hot} />
        </g>;
      })}
      <Orb x={ox} y={oy} t={t} />
    </g>
    {p.title && <Lbl x={340} y={160} text={p.title} fill="#7c2d12" fs={20} o={at(u, 0.02)} />}
    <Lbl x={1180} y={156} text={p.top} fill={GREEN} fs={21} o={top} />
  </g>;
}

/* ================================================================ zoom out to the galaxies */
const ZL = ["أنا", "مدينتي", "كوكبُ الأرض", "المجموعةُ الشمسيّة", "مجرّتُنا: نجومٌ لا تُحصى", "والكونُ أوسعُ… خلقُ اللهِ العظيم"];
function ZFrame({ k, t }: { k: number; t: number }) {
  switch (k) {
    case 0: return <g>
      <ellipse cx={0} cy={130} rx={430} ry={90} fill="#86c96a" />
      {[[-260, 110], [-180, 140], [200, 120], [280, 150]].map(([x, y], i) => <g key={i}><rect x={x - 2} y={y - 30} width={4} height={30} fill="#15803d" /><circle cx={x} cy={y - 34} r={11} fill={["#f472b6", "#fbbf24", "#f87171", "#a78bfa"][i]} /><circle cx={x} cy={y - 34} r={4} fill="#fff7d1" /></g>)}
      <Emo x={0} y={20} s={170}>🧒</Emo>
      <Emo x={170 + Math.sin(t * 2) * 20} y={-90 + Math.cos(t * 3) * 10} s={46}>🦋</Emo>
    </g>;
    case 1: return <g>
      <rect x={-460} y={110} width={920} height={110} fill="#a3a3a3" />
      {[[-420, 70, 150], [-300, 90, 220], [-180, 80, 120], [140, 90, 180], [260, 70, 240], [380, 80, 140]].map(([x, w, h], i) =>
        <g key={i}><rect x={x} y={110 - h} width={w} height={h} fill={["#e7d3ad", "#d6c4a0", "#f1e4c8", "#e2cfa6", "#d9c49c", "#efe0c0"][i]} stroke="#b08d57" strokeWidth="2" />
          {Array.from({ length: Math.floor(h / 40) * 2 }, (_, j) => <rect key={j} x={x + 12 + (j % 2) * (w / 2 - 6)} y={110 - h + 14 + Math.floor(j / 2) * 40} width={w / 2 - 24} height={20} fill="#9bd1f2" />)}</g>)}
      <rect x={-110} y={-20} width={200} height={130} fill="#f5ecd7" stroke="#b08d57" strokeWidth="2" />
      <path d="M-70 -20 Q-70 -110 -10 -130 Q50 -110 50 -20Z" fill="#0e7490" />
      <rect x={100} y={-150} width={26} height={260} fill="#f5ecd7" stroke="#b08d57" strokeWidth="2" /><path d="M96 -150 L113 -190 L130 -150Z" fill="#0e7490" />
      <Emo x={0} y={88} s={18}>🧒</Emo>
    </g>;
    case 2: return <g>
      <defs><radialGradient id="il2-earth" cx="0.38" cy="0.35" r="0.7"><stop offset="0" stopColor="#5ab4f0" /><stop offset="1" stopColor="#0b3d78" /></radialGradient>
        <clipPath id="il2-eclip"><circle cx={0} cy={0} r={200} /></clipPath></defs>
      <circle cx={0} cy={0} r={214} fill="#7dd3fc" opacity=".25" />
      <circle cx={0} cy={0} r={200} fill="url(#il2-earth)" />
      <g clipPath="url(#il2-eclip)">
        <path d="M-40 -150 q60 -20 90 20 q30 40 -10 70 q-30 30 -10 70 q20 40 -30 60 q-50 -10 -60 -60 q-20 -50 0 -90 q10 -40 20 -70z" fill="#65a30d" />
        <path d="M-180 -60 q40 -30 80 0 q20 40 -20 60 q-40 10 -60 -20z" fill="#84cc16" />
        <path d="M60 -40 q50 -10 70 30 q-10 40 -50 40 q-30 -20 -20 -70z" fill="#a16207" opacity=".8" />
        {[[-120, -120, 70], [40, 60, 90], [-60, 120, 60]].map(([x, y, w], i) => <ellipse key={i} cx={x + Math.sin(t + i) * 6} cy={y} rx={w} ry={14} fill="#fff" opacity=".7" />)}
      </g>
    </g>;
    case 3: return <g>
      {[70, 110, 150, 200, 270, 330, 380, 420].map((r, i) => <ellipse key={i} cx={0} cy={0} rx={r} ry={r * 0.42} fill="none" stroke="#94a3b8" strokeOpacity=".45" strokeWidth="1.5" />)}
      <circle cx={0} cy={0} r={58} fill="#fbbf24" opacity=".3" /><circle cx={0} cy={0} r={42} fill="#f59e0b" />
      {[70, 110, 150, 200, 270, 330, 380, 420].map((r, i) => { const a = t * (0.8 - i * 0.07) + i * 1.7; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.42} r={[5, 8, 9, 7, 20, 17, 12, 12][i]} fill={["#a8a29e", "#fcd34d", "#3b82f6", "#ef4444", "#d6a26b", "#e8c98a", "#67e8f9", "#3b6fd6"][i]} />; })}
    </g>;
    case 4: return <g transform={`rotate(${t * 4})`}>
      <ellipse cx={0} cy={0} rx={70} ry={50} fill="#fff7d1" opacity=".9" /><ellipse cx={0} cy={0} rx={130} ry={90} fill="#fde68a" opacity=".25" />
      {Array.from({ length: 260 }, (_, i) => { const arm = i % 3, s = (i / 260) * 3.2, a = s * 2.2 + (arm * Math.PI * 2) / 3, r = 30 + s * 120, j = Math.sin(i * 12.9898) * 18;
        return <circle key={i} cx={Math.cos(a) * r + j} cy={(Math.sin(a) * r + j) * 0.62} r={i % 7 === 0 ? 3 : 1.7} fill={i % 5 === 0 ? "#bfdbfe" : "#fff"} opacity={0.5 + (i % 4) * 0.12} />; })}
    </g>;
    default: return <g>
      {Array.from({ length: 34 }, (_, i) => { const x = ((i * 397) % 900) - 450, y = ((i * 211) % 440) - 220, r = 8 + (i % 5) * 5;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}><ellipse rx={r * 2.2} ry={r} fill={["#fde68a", "#bfdbfe", "#fbcfe8", "#e9d5ff"][i % 4]} opacity=".25" /><ellipse rx={r} ry={r * 0.45} fill="#fff" opacity=".7" /></g>; })}
    </g>;
  }
}
function Zoom({ u, t }: { u: number; t: number }) {
  const z = [0, 1, 2, 3, 4].reduce((s, k) => s + ease((u - (0.08 + k * 0.155)) / 0.07), 0);
  const space = clamp((z - 1.3) / 0.8);
  const cur = Math.round(z);
  return <g>
    <Clip id="il2-zoom" />
    <g clipPath="url(#il2-zoom)">
      <rect x={170} y={118} width={1260} height={504} fill={mix("#a7d8f5", "#050b1f", space)} />
      {space > 0 && Array.from({ length: 90 }, (_, i) => <circle key={i} cx={180 + ((i * 331) % 1240)} cy={125 + ((i * 173) % 490)} r={i % 6 === 0 ? 2.2 : 1.2} fill="#fff" opacity={space * (0.45 + 0.4 * Math.sin(t * 2 + i))} />)}
      {[5, 4, 3, 2, 1, 0].map((k) => {
        const L = z - k, sc = Math.pow(0.2, L), o = L >= 0 ? 1 - clamp((L - 0.55) / 0.4) : clamp(1 + L * 1.7);
        return o > 0.01 && sc < 9 && <g key={k} opacity={o} transform={`translate(800 380) scale(${sc})`}><ZFrame k={k} t={t} /></g>;
      })}
    </g>
    <Lbl x={800} y={152} text={ZL[cur]} fill={cur >= 2 ? "#1e3a8a" : DEEP} fs={23} o={clamp(1 - Math.abs(z - cur) * 3)} />
    {cur === 5 && <Lbl x={800} y={592} text="سبحانَ اللهِ العظيم" fill={GOLD} fs={22} o={at(u, 0.88)} />}
  </g>;
}

/* ================================================================ fingerprints */
function Print({ x, y, type, scan, o, t }: { x: number; y: number; type: number; scan: number; o: number; t: number }) {
  const id = `il2-fp${type}`;
  const ridge = type === 0
    ? Array.from({ length: 15 }, (_, i) => <ellipse key={i} cx={(i % 3) * 2 - 2} cy={10 + (i % 2) * 3} rx={10 + i * 11} ry={14 + i * 13.5} fill="none" stroke="#3b2f2a" strokeWidth="4.5" strokeDasharray={`${120 + ((i * 53) % 90)} ${7 + (i % 3) * 5}`} transform={`rotate(${i * 9})`} />)
    : Array.from({ length: 15 }, (_, i) => { const w = 14 + i * 11, top = -30 - i * 12;
      return <path key={i} d={`M${-w + 30} 200 C${-w + 20} ${top - 10} ${w + 40} ${top - 10} ${w + 30} 200`} fill="none" stroke="#3b2f2a" strokeWidth="4.5" strokeDasharray={`${150 + ((i * 41) % 80)} ${8 + (i % 2) * 6}`} />; });
  return <g opacity={o} transform={`translate(${x} ${y})`}>
    <defs><clipPath id={id}><ellipse cx={0} cy={0} rx={120} ry={160} /></clipPath></defs>
    <ellipse cx={0} cy={0} rx={128} ry={168} fill="#f6d5b8" stroke="#d6a57c" strokeWidth="4" />
    <g clipPath={`url(#${id})`}>
      {ridge}
      {type === 0 && Array.from({ length: 6 }, (_, i) => <path key={`d${i}`} d={`M-140 ${120 + i * 14} q140 -40 280 0`} fill="none" stroke="#3b2f2a" strokeWidth="4.5" />)}
      {scan > 0 && scan < 1 && <g><rect x={-130} y={-170 + scan * 340 - 14} width={260} height={28} fill="#22c55e" opacity=".25" /><line x1={-130} y1={-170 + scan * 340} x2={130} y2={-170 + scan * 340} stroke="#16a34a" strokeWidth="4" /></g>}
    </g>
    {scan >= 1 && <ellipse cx={0} cy={0} rx={128} ry={168} fill="none" stroke="#16a34a" strokeWidth={4 + Math.sin(t * 5)} strokeDasharray="10 8" />}
  </g>;
}
function Prints({ u, t }: { u: number; t: number }) {
  const sa = clamp((u - 0.08) / 0.18), sb = clamp((u - 0.3) / 0.18), cmp = at(u, 0.52, 0.06);
  return <g>
    <Sky top="#eef2f7" bottom="#dfe7f1" id="il2-psky" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={170} y1={140 + i * 42} x2={1430} y2={140 + i * 42} stroke="#cbd5e1" strokeWidth="1" />)}
    <Print x={1080} y={360} type={0} scan={sa} o={at(u, 0.02)} t={t} />
    <Print x={520} y={360} type={1} scan={sb} o={at(u, 0.26)} t={t} />
    <Lbl x={1080} y={565} text="🔍 بصمةُ سامي" fill="#334155" fs={19} o={at(u, 0.2)} />
    <Lbl x={520} y={565} text="🔍 بصمةُ ليان" fill="#334155" fs={19} o={at(u, 0.44)} />
    {cmp > 0 && <g opacity={cmp}>
      <circle cx={800} cy={360} r={56} fill="#fff" stroke={RED} strokeWidth="5" />
      <Tx x={800} y={358} s={64} c={RED}>≠</Tx>
      <Lbl x={800} y={250} text="✘ لا تتطابقان" fill={RED} fs={21} />
    </g>}
    <Lbl x={800} y={152} text="لكلِّ إنسانٍ بصمةٌ لا تشبهُ بصمةَ غيرِه" fill="#1d4ed8" fs={22} o={at(u, 0.68)} />
    <Lbl x={800} y={470} text="سبحانَ اللهِ العظيم" fill={GREEN} fs={22} o={at(u, 0.84)} />
  </g>;
}

/* ================================================================ the divine books */
const BOOKS: [string, string, string][] = [["صحفُ إبراهيم", "إبراهيمُ عليه السلام", "#a16207"], ["التوراة", "موسى عليه السلام", "#7c2d12"], ["الزبور", "داودُ عليه السلام", "#1e3a8a"], ["الإنجيل", "عيسى عليه السلام", "#6b21a8"], ["القرآنُ الكريم", "محمّدٌ ﷺ", "#14532d"]];
function Books({ u, t }: { u: number; t: number }) {
  const last = at(u, 0.74, 0.06);
  return <g>
    <Sky top="#f7efe0" bottom="#eadbc0" id="il2-bsky" />
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#7c4a1e" opacity=".08" />
    {/* the order arrow */}
    <g opacity={at(u, 0.04)}>
      <line x1={1340} y1={176} x2={290} y2={176} stroke="#8a6d3b" strokeWidth="4" strokeDasharray="12 10" />
      <path d="M270 176 l26 -13 v26z" fill="#8a6d3b" />
      <Lbl x={800} y={176} text="ترتيبُ النزول" fill="#8a6d3b" fs={18} />
    </g>
    {/* the shelf */}
    <rect x={220} y={468} width={1160} height={22} rx={6} fill="#8b5a2b" /><rect x={220} y={486} width={1160} height={10} fill="#5b3a1a" />
    {BOOKS.map(([nm, by, c], i) => {
      const x = 1240 - i * 230, o = at(u, 0.08 + i * 0.13, 0.06), drop = (1 - ease(clamp((u - 0.08 - i * 0.13) / 0.06))) * -60, hot = i === 4 && last > 0;
      if (o <= 0) return null;
      return <g key={i} opacity={o} transform={`translate(0 ${drop})`}>
        {hot && <ellipse cx={x} cy={370} rx={110} ry={130} fill="#fde68a" opacity={0.45 + Math.sin(t * 4) * 0.15} />}
        {i === 0
          ? [-34, 0, 34].map((dx, k) => <g key={k}><rect x={x + dx - 15} y={300 + k * 6} width={30} height={168 - k * 6} rx={6} fill="#f3e2b8" stroke="#a16207" strokeWidth="2" />
            <ellipse cx={x + dx} cy={300 + k * 6} rx={17} ry={8} fill="#d6b16a" /><rect x={x + dx - 16} y={380} width={32} height={8} fill={c} /></g>)
          : <g>
            <rect x={x - 62} y={268} width={124} height={200} rx={8} fill={c} stroke="#00000033" strokeWidth="3" />
            <rect x={x - 54} y={276} width={10} height={184} fill="#ffffff22" />
            <rect x={x - 62} y={300} width={124} height={10} fill={GOLD} opacity=".9" /><rect x={x - 62} y={428} width={124} height={10} fill={GOLD} opacity=".9" />
            {i === 4 ? <><Star8 x={x} y={368} r={26} fill={GOLD} /><Star8 x={x} y={368} r={15} fill="#14532d" /></> : <rect x={x - 30} y={350} width={60} height={34} rx={6} fill="none" stroke={GOLD} strokeWidth="3" />}
          </g>}
        <rect x={x - 96} y={214} width={192} height={36} rx={18} fill="#fff" stroke={c} strokeWidth="2.5" />
        <Tx x={x} y={232} s={17} c={c}>{by}</Tx>
        <rect x={x - 100} y={508} width={200} height={44} rx={22} fill={c} />
        <Tx x={x} y={530} s={20} c="#fff">{nm}</Tx>
      </g>;
    })}
    {last > 0 && <g>
      <Lbl x={340} y={590} text="🛡️ محفوظٌ من التغيير" fill={GREEN} fs={18} o={last} />
      <Lbl x={640} y={590} text="⭐ آخرُ الكتبِ الإلهيّة" fill="#a16207" fs={18} o={at(u, 0.82)} />
      <Lbl x={1000} y={590} text="🌍 للناسِ جميعاً، بالعربيّة" fill="#1d4ed8" fs={18} o={at(u, 0.88)} />
    </g>}
  </g>;
}

/* ================================================================ an introduction card */
function IdCard({ p, u, t }: { p: Extract<Isl2Prop, { kind: "idcard" }>; u: number; t: number }) {
  const n = p.rows.length, rh = Math.min(58, 350 / n), y0 = 236 + (350 - n * rh) / 2;
  const cur = p.rows.reduce((k, _, i) => (u >= 0.12 + (i * 0.7) / n ? i : k), -1);
  return <g>
    <Sky top="#e6efe8" bottom="#f6f1e4" id="il2-isky" />
    <g opacity={at(u, 0, 0.06)}>
      <rect x={292} y={146} width={1016} height={452} rx={30} fill="#0f172a" opacity=".12" transform="translate(8 10)" />
      <rect x={292} y={146} width={1016} height={452} rx={30} fill="#fffdf6" stroke={GOLD} strokeWidth="4" />
      <path d="M292 206 V176 Q292 146 322 146 H1278 Q1308 146 1308 176 V206Z" fill={DEEP} />
      <Tx x={800} y={178} s={28} c="#fff">{p.title}</Tx>
      <Star8 x={340} y={176} r={9} fill={GOLD} /><Star8 x={1260} y={176} r={9} fill={GOLD} />
      <circle cx={450} cy={390} r={104} fill="#ecfdf5" stroke={GOLD} strokeWidth="4" />
      {Array.from({ length: 12 }, (_, i) => <Star8 key={i} x={450 + Math.cos((i * Math.PI) / 6 + t * 0.3) * 122} y={390 + Math.sin((i * Math.PI) / 6 + t * 0.3) * 122} r={5} fill={GOLD} />)}
      <Emo x={450} y={392} s={96}>{p.e ?? "📜"}</Emo>
    </g>
    {p.rows.map(([k, v], i) => {
      const y = y0 + i * rh, o = at(u, 0.12 + (i * 0.7) / n, 0.05), hot = i === cur, vl = wrap(v, 40);
      return o > 0 && <g key={i} opacity={o} transform={`translate(${(1 - o) * 30} 0)`}>
        {hot && <rect x={600} y={y + 3} width={680} height={rh - 6} rx={12} fill="#fde68a" opacity=".55" />}
        <rect x={1100} y={y + 8} width={170} height={rh - 16} rx={(rh - 16) / 2} fill={DEEP} />
        <Tx x={1185} y={y + rh / 2} s={Math.min(20, rh * 0.36)} c="#fff">{k}</Tx>
        {vl.map((l, j) => <Tx key={j} x={1080} y={y + rh / 2 + (j - (vl.length - 1) / 2) * rh * 0.36} s={Math.min(23, rh * (vl.length > 1 ? 0.32 : 0.42))} a="start" w={800}>{l}</Tx>)}
        <line x1={610} y1={y + rh} x2={1270} y2={y + rh} stroke="#e4dcc8" strokeWidth="1.5" />
      </g>;
    })}
  </g>;
}

/* ================================================================ a gift */
function Gift({ u, t }: { u: number; t: number }) {
  const box = at(u, 0.02, 0.06), toy = clamp((u - 0.08) / 0.1), lid = ease(clamp((u - 0.2) / 0.08)), paper = at(u, 0.3, 0.08);
  const ribbon = clamp((u - 0.4) / 0.1), bow = at(u, 0.5, 0.05), give = ease(clamp((u - 0.6) / 0.12)), joy = at(u, 0.72, 0.05);
  const bx = lerp(800, 590, give), by = 440 - Math.sin(give * Math.PI) * 70;
  return <g>
    <Sky top="#fde7ef" bottom="#fff7ed" id="il2-gsky" />
    <defs><pattern id="il2-wrap" width="40" height="40" patternUnits="userSpaceOnUse">
      <rect width="40" height="40" fill="#e11d48" /><circle cx="10" cy="10" r="5" fill="#fecdd3" /><circle cx="30" cy="30" r="5" fill="#fde68a" /><path d="M30 6 l2 5 5 0 -4 3 2 5 -5 -3 -5 3 2 -5 -4 -3 5 0z" fill="#fff" opacity=".8" />
    </pattern></defs>
    <rect x={170} y={520} width={1260} height={102} fill="#f5d0a9" />
    {/* the two friends */}
    <g opacity={at(u, 0.02)}>
      <circle cx={1220} cy={430} r={86} fill="#fff" stroke="#fbcfe8" strokeWidth="5" /><Emo x={1220} y={432} s={110}>🧒</Emo>
      <circle cx={360} cy={430} r={86} fill="#fff" stroke="#fbcfe8" strokeWidth="5" /><Emo x={360} y={432} s={110}>{joy > 0.5 ? "😀" : "🙂"}</Emo>
    </g>
    <g transform={`translate(${bx - 800} ${by - 440})`} opacity={box}>
      {/* the box */}
      <rect x={710} y={400} width={180} height={140} rx={6} fill={paper > 0 ? "url(#il2-wrap)" : "#c08a4b"} stroke="#7c4a1e" strokeWidth="3" />
      {paper < 1 && <rect x={710} y={400} width={180} height={140} rx={6} fill="#c08a4b" opacity={1 - paper} />}
      {lid < 1 && <rect x={714} y={396} width={172} height={20} fill="#7c4a1e" opacity={1 - lid} />}
      {toy > 0 && lid < 1 && <Emo x={800} y={lerp(180, 420, ease(toy))} s={64}>🧸</Emo>}
      <g transform={`translate(0 ${(1 - lid) * -150})`} opacity={lid > 0 ? 1 : 0}>
        <rect x={700} y={380} width={200} height={40} rx={6} fill={paper > 0 ? "url(#il2-wrap)" : "#b07a3b"} stroke="#7c4a1e" strokeWidth="3" />
        {paper < 1 && <rect x={700} y={380} width={200} height={40} rx={6} fill="#b07a3b" opacity={1 - paper} />}
      </g>
      {ribbon > 0 && <g>
        <rect x={790} y={380} width={20} height={160 * ribbon} fill="#fde68a" stroke="#ca8a04" strokeWidth="1.5" />
        <rect x={800 - 100 * ribbon} y={450} width={200 * ribbon} height={20} fill="#fde68a" stroke="#ca8a04" strokeWidth="1.5" />
      </g>}
      {bow > 0 && <g transform={`translate(800 378) scale(${bow})`}>
        <ellipse cx={-30} cy={-14} rx={32} ry={18} fill="#fde68a" stroke="#ca8a04" strokeWidth="3" transform="rotate(-20 -30 -14)" />
        <ellipse cx={30} cy={-14} rx={32} ry={18} fill="#fde68a" stroke="#ca8a04" strokeWidth="3" transform="rotate(20 30 -14)" />
        <circle cx={0} cy={-6} r={12} fill="#facc15" stroke="#ca8a04" strokeWidth="3" />
      </g>}
    </g>
    {joy > 0 && <g opacity={joy}>
      <path d="M440 330 Q790 250 1140 330" stroke="#f472b6" strokeWidth="5" strokeDasharray="12 10" fill="none" />
      {Array.from({ length: 8 }, (_, i) => { const s = ((t * 0.25 + i / 8) % 1); const [x, y] = bez([440, 330], [790, 250], [1140, 330], s); return <Emo key={i} x={x} y={y - 4} s={28}>{i % 2 ? "💗" : "💞"}</Emo>; })}
    </g>}
    <Lbl x={800} y={152} text="«تهادَوا تحابّوا»" fill="#be185d" fs={26} o={joy} />
    {["💗 بمحبّةٍ وابتسامة", "🎯 تناسبُه وفي وقتِها", "👛 على قدرِ استطاعتي", "🤐 بلا منٍّ ولا تذكير"].map((s, i) =>
      <Lbl key={i} x={1250 - i * 290} y={222} text={s} fill={["#be185d", "#0f766e", "#a16207", "#7c3aed"][i]} fs={18} o={at(u, 0.8 + i * 0.04)} />)}
  </g>;
}

/* ================================================================ the mosque */
type MK = { base: number; walls: number; win: number; dome: number; minaret: number; moon: number };
function MosqueBody({ cx, base, k, t }: { cx: number; base: number; k: MK; t: number }) {
  const H = 190, wy = base - H * k.walls, dTop = base - H - 22;
  return <g>
    {k.base > 0 && <rect x={cx - 290} y={base - 4} width={580} height={22 * k.base} fill="#9ca3af" />}
    {k.walls > 0 && <g>
      <rect x={cx - 260} y={wy} width={520} height={base - wy} fill="#f5ecd7" stroke="#c8b58f" strokeWidth="3" />
      {Array.from({ length: Math.floor((base - wy) / 30) }, (_, i) => <line key={i} x1={cx - 260} y1={base - 30 * (i + 1)} x2={cx + 260} y2={base - 30 * (i + 1)} stroke="#e4d6b6" strokeWidth="1.5" />)}
      {k.walls >= 1 && <rect x={cx - 270} y={base - H - 12} width={540} height={14} fill="#e7d3ad" stroke="#c8b58f" strokeWidth="2" />}
    </g>}
    {k.win > 0 && <g opacity={k.win}>
      {[-190, -110, 110, 190].map((dx, i) => <path key={i} d={`M${cx + dx - 22} ${base - 60} V${base - 130} Q${cx + dx} ${base - 168} ${cx + dx + 22} ${base - 130} V${base - 60}Z`} fill={k.moon > 0 ? "#fde68a" : "#7cc3ea"} stroke="#b08d57" strokeWidth="3" />)}
      <path d={`M${cx - 44} ${base} V${base - 100} Q${cx} ${base - 160} ${cx + 44} ${base - 100} V${base}Z`} fill="#7c4a1e" stroke="#4b2e12" strokeWidth="3" />
      <line x1={cx} y1={base - 140} x2={cx} y2={base} stroke="#4b2e12" strokeWidth="3" />
    </g>}
    {k.dome > 0 && <g transform={`translate(${cx} ${dTop + 22}) scale(${k.dome}) translate(${-cx} ${-(dTop + 22)})`}>
      <defs><linearGradient id="il2-dome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#22a3b8" /><stop offset=".55" stopColor="#0e7490" /><stop offset="1" stopColor="#0b4f63" /></linearGradient></defs>
      <rect x={cx - 120} y={dTop} width={240} height={24} fill="#efe1c2" stroke="#c8b58f" strokeWidth="2" />
      <path d={`M${cx - 128} ${dTop} Q${cx - 140} ${dTop - 150} ${cx} ${dTop - 190} Q${cx + 140} ${dTop - 150} ${cx + 128} ${dTop}Z`} fill="url(#il2-dome)" stroke="#0b4f63" strokeWidth="3" />
      <path d={`M${cx - 60} ${dTop - 40} Q${cx - 64} ${dTop - 130} ${cx - 10} ${dTop - 168}`} stroke="#fff" strokeOpacity=".35" strokeWidth="8" fill="none" />
      <rect x={cx - 3} y={dTop - 220} width={6} height={32} fill={GOLD} />
    </g>}
    {k.minaret > 0 && <g>
      <rect x={cx + 300} y={base - 360 * k.minaret} width={46} height={360 * k.minaret} fill="#f5ecd7" stroke="#c8b58f" strokeWidth="3" />
      {k.minaret > 0.7 && <rect x={cx + 290} y={base - 270} width={66} height={14} rx={4} fill="#e7d3ad" stroke="#c8b58f" strokeWidth="2" />}
      {k.minaret >= 1 && <path d={`M${cx + 296} ${base - 360} L${cx + 323} ${base - 420} L${cx + 350} ${base - 360}Z`} fill="#0e7490" stroke="#0b4f63" strokeWidth="2" />}
      {k.minaret >= 1 && <rect x={cx + 314} y={base - 330} width={18} height={30} rx={9} fill="#7cc3ea" />}
    </g>}
    {k.moon > 0 && [[cx, dTop - 236], [cx + 323, base - 440]].map(([x, y], i) => <g key={i} opacity={k.moon}>
      <circle cx={x} cy={y} r={14} fill={GOLD} /><circle cx={x + 7} cy={y - 4} r={12} fill={k.moon > 0 ? "#fdf6e3" : "#fff"} />
    </g>)}
    {k.moon > 0 && <circle cx={cx + 323} cy={base - 440} r={30 + Math.sin(t * 4) * 4} fill="#fde68a" opacity={0.18 * k.moon} />}
  </g>;
}
const FULL: MK = { base: 1, walls: 1, win: 1, dome: 1, minaret: 1, moon: 1 };
function Foot({ x, y, left, rot, c, o = 1 }: { x: number; y: number; left: boolean; rot: number; c: string; o?: number }) {
  const sx = left ? -1 : 1;
  return <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} 1)`}>
    <path d="M-8 -52 Q18 -60 22 -30 Q26 0 16 24 Q10 46 -4 48 Q-22 46 -22 24 Q-24 0 -26 -24 Q-28 -48 -8 -52Z" fill={c} opacity=".85" />
    {[[-18, -66, 9], [-3, -72, 7], [9, -70, 6], [18, -64, 5], [24, -56, 4.5]].map(([fx, fy, r], i) => <circle key={i} cx={fx} cy={fy} r={r} fill={c} opacity=".85" />)}
  </g>;
}
function Mosque({ p, u, t }: { p: Extract<Isl2Prop, { kind: "mosque" }>; u: number; t: number }) {
  if (p.mode === "build") {
    const k: MK = { base: at(u, 0.04, 0.06), walls: ease(clamp((u - 0.12) / 0.2)), win: at(u, 0.34, 0.06), dome: ease(clamp((u - 0.44) / 0.12)), minaret: ease(clamp((u - 0.6) / 0.12)), moon: at(u, 0.74, 0.05) };
    const dusk = at(u, 0.74, 0.12);
    const steps = [["١ الأساس", 0.04], ["٢ الجدران", 0.14], ["٣ القبّة", 0.44], ["٤ المئذنة", 0.6]] as const;
    return <g>
      <Clip id="il2-mb" />
      <g clipPath="url(#il2-mb)">
        <rect x={170} y={118} width={1260} height={504} fill={mix("#a7d8f5", "#f3b27a", dusk)} />
        <rect x={170} y={540} width={1260} height={90} fill="#d6c4a0" />
        <MosqueBody cx={740} base={545} k={k} t={t} />
        {u < 0.74 && <g opacity={1 - at(u, 0.7, 0.04)}>
          <rect x={1260} y={160} width={14} height={385} fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <rect x={980} y={160} width={300} height={14} fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <line x1={1040} y1={174} x2={1040} y2={lerp(380, 250, clamp(u * 3 % 1))} stroke="#334155" strokeWidth="3" />
          <rect x={1020} y={lerp(380, 250, clamp(u * 3 % 1))} width={40} height={26} fill="#b45309" />
        </g>}
        {k.moon > 0 && Array.from({ length: 7 }, (_, i) => { const f = clamp((u - 0.8 - i * 0.02) / 0.12);
          return f > 0 && f < 1 && <circle key={i} cx={lerp(200 + i * 40, 740, f)} cy={540 - (i % 2) * 8} r={9} fill={["#1d4ed8", "#0f766e", "#7c3aed", "#b45309"][i % 4]} />; })}
      </g>
      {steps.map(([s, a], i) => <Lbl key={i} x={1310} y={210 + i * 62} text={s} fill={u > (a as number) + 0.12 ? GREEN : "#64748b"} fs={19} o={at(u, a as number)} />)}
      <Lbl x={470} y={160} text="🕌 بيتُ اللهِ تعالى" fill={DEEP} fs={22} o={at(u, 0.8)} />
    </g>;
  }
  if (p.mode === "parts") {
    const L = [["القبّة", "سقفٌ مستديرٌ فوقَ المسجد", 0.08], ["المئذنة", "يُرفعُ منها الأذان", 0.26], ["المحراب", "مكانُ الإمامِ جهةَ القبلة", 0.46], ["المنبر", "يقفُ عليه الخطيب", 0.64]] as const;
    const hot = L.reduce((k, l, i) => (u >= (l[2] as number) ? i : k), -1);
    return <g>
      <Sky top="#bfe3f7" bottom="#f4ead2" id="il2-psk" />
      {/* the inside: the qibla wall */}
      <rect x={190} y={150} width={600} height={450} rx={18} fill="#f3e6cc" stroke="#c8b58f" strokeWidth="3" />
      <rect x={190} y={470} width={600} height={130} fill="#9f1239" opacity=".85" />
      {[500, 540, 580].map((y) => <line key={y} x1={190} y1={y} x2={790} y2={y} stroke="#fda4af" strokeWidth="2" opacity=".6" />)}
      <rect x={190} y={182} width={600} height={26} fill="#0e7490" opacity=".75" />
      {Array.from({ length: 12 }, (_, i) => <Star8 key={i} x={215 + i * 50} y={195} r={6} fill="#fde68a" />)}
      <g>
        <path d="M410 470 V330 Q410 250 480 226 Q550 250 550 330 V470Z" fill="#e7c98e" stroke={GOLD} strokeWidth="6" />
        <path d="M430 470 V336 Q430 270 480 250 Q530 270 530 336 V470Z" fill="#b98a4b" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${440 + i * 0} ${300 + i * 22} q40 -18 80 0`} stroke="#fde68a" strokeWidth="3" fill="none" opacity=".7" />)}
        {hot === 2 && <path d="M410 470 V330 Q410 250 480 226 Q550 250 550 330 V470Z" fill="none" stroke="#f59e0b" strokeWidth={6 + Math.sin(t * 6) * 3} />}
      </g>
      <g>
        <path d="M760 470 L600 300 L600 270 L640 270 L640 300 L790 470Z" fill="#8b5a2b" opacity="0" />
        <path d="M770 470 H740 L610 330 V470 Z" fill="#7c4a1e" stroke="#4b2e12" strokeWidth="3" />
        {Array.from({ length: 7 }, (_, i) => <line key={i} x1={740 - i * 18.5} y1={470 - i * 20} x2={770 - i * 18.5} y2={470 - i * 20} stroke="#4b2e12" strokeWidth="3" />)}
        <path d="M770 470 L640 330" stroke="#4b2e12" strokeWidth="4" />
        <rect x={590} y={268} width={50} height={64} fill="#7c4a1e" stroke="#4b2e12" strokeWidth="3" />
        <path d="M586 268 Q615 226 644 268Z" fill="#0e7490" stroke="#4b2e12" strokeWidth="2" />
        {hot === 3 && <rect x={584} y={224} width={192} height={250} rx={16} fill="none" stroke="#f59e0b" strokeWidth={6 + Math.sin(t * 6) * 3} />}
      </g>
      <Tx x={490} y={168} s={17} c="#7c2d12" w={700}>داخلَ المسجد: جدارُ القبلة</Tx>
      {/* the outside */}
      <g transform="translate(880 120) scale(0.78)"><MosqueBody cx={430} base={600} k={FULL} t={t} /></g>
      {hot === 0 && <ellipse cx={1215} cy={331} rx={118} ry={100} fill="none" stroke="#f59e0b" strokeWidth={6 + Math.sin(t * 6) * 3} />}
      {hot === 1 && <rect x={1104} y={140} width={64} height={360} rx={20} fill="none" stroke="#f59e0b" strokeWidth={6 + Math.sin(t * 6) * 3} transform="translate(130 0)" />}
      {L.map(([nm, ds, a], i) => {
        const pos: P2[] = [[1060, 214], [1380, 560], [480, 520], [690, 520]], o = at(u, a as number);
        const [x, y] = pos[i];
        return o > 0 && <g key={i} opacity={o}>
          <rect x={x - 118} y={y - 30} width={236} height={60} rx={14} fill={i === hot ? "#fef3c7" : "#fff"} stroke={i === hot ? "#f59e0b" : DEEP} strokeWidth="3" />
          <Tx x={x} y={y - 11} s={21} c={DEEP}>{nm}</Tx><Tx x={x} y={y + 14} s={14} c="#475569" w={600}>{ds}</Tx>
        </g>;
      })}
    </g>;
  }
  if (p.mode === "door") {
    const inF = ease(clamp((u - 0.1) / 0.18)), inside = at(u, 0.38, 0.06), outF = ease(clamp((u - 0.6) / 0.18)), end = at(u, 0.84);
    return <g>
      <Sky top="#bfe3f7" bottom="#f1e4c8" id="il2-dsk" />
      <defs>
        <clipPath id="il2-dar"><path d="M624 600 V336 Q624 222 800 188 Q976 222 976 336 V600Z" /></clipPath>
        <linearGradient id="il2-dst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7eedb" /><stop offset="1" stopColor="#e6d5b0" /></linearGradient>
        <linearGradient id="il2-din" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d6" /><stop offset="1" stopColor="#f2c98a" /></linearGradient>
      </defs>
      {/* stone facade */}
      <rect x={420} y={140} width={760} height={460} fill="url(#il2-dst)" stroke="#c8b58f" strokeWidth="3" />
      {Array.from({ length: 12 }, (_, r) => <g key={r}>
        <line x1={420} y1={182 + r * 36} x2={1180} y2={182 + r * 36} stroke="#d6c39b" strokeWidth="1.6" />
        {Array.from({ length: 9 }, (_, c) => <line key={c} x1={440 + c * 90 + (r % 2) * 45} y1={182 + r * 36} x2={440 + c * 90 + (r % 2) * 45} y2={Math.min(600, 218 + r * 36)} stroke="#d6c39b" strokeWidth="1.4" />)}
      </g>)}
      <rect x={420} y={140} width={760} height={34} fill="#0e7490" />
      {Array.from({ length: 15 }, (_, i) => <Star8 key={i} x={446 + i * 51} y={157} r={8} fill="#fde68a" />)}
      {/* the warm inside, seen through the door */}
      <g clipPath="url(#il2-dar)">
        <rect x={600} y={180} width={400} height={420} fill="url(#il2-din)" />
        <path d="M770 470 V400 Q770 372 800 362 Q830 372 830 400 V470Z" fill="#e7c98e" stroke={GOLD} strokeWidth="3" />
        <rect x={600} y={470} width={400} height={130} fill="#9f1239" />
        {[500, 530, 560].map((y) => <line key={y} x1={600} y1={y} x2={1000} y2={y} stroke="#fda4af" strokeWidth="2" opacity=".55" />)}
        {[700, 800, 900].map((x, i) => <g key={x}><line x1={x} y1={190} x2={x} y2={270 + (i % 2) * 20} stroke="#a16207" strokeWidth="2" />
          <circle cx={x} cy={282 + (i % 2) * 20} r={22} fill="#fde68a" opacity={0.3 + 0.15 * Math.sin(t * 3 + i)} /><path d={`M${x - 11} ${274 + (i % 2) * 20} h22 l-5 18 h-12z`} fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" /></g>)}
        {/* door leaves swing open */}
        {(() => { const op = ease(clamp((u - 0.02) / 0.1)), w = 176 * (1 - op * 0.8);
          return [0, 1].map((d) => { const x = d ? 976 - w : 624;
            return <g key={d}><rect x={x} y={180} width={w} height={420} fill="#7c3f12" stroke="#4a2509" strokeWidth="3" />
              {[0, 1, 2].map((j) => <rect key={j} x={x + w * 0.16} y={250 + j * 110} width={w * 0.68} height={86} rx={6} fill="none" stroke="#a16207" strokeWidth="3" />)}
              <circle cx={d ? x + 14 : x + w - 14} cy={420} r={6} fill="#fde68a" /></g>; }); })()}
      </g>
      <path d="M600 600 V330 Q600 196 800 160 Q1000 196 1000 330 V600 H976 V336 Q976 222 800 188 Q624 222 624 336 V600Z" fill="#c9a227" />
      {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.12 + i * 0.095); return <circle key={i} cx={800 - Math.cos(a) * 188} cy={330 - Math.sin(a) * 150} r={4} fill="#fff7d6" />; })}
      <rect x={560} y={588} width={480} height={22} fill="#a8a29e" />
      {/* in: the right foot */}
      <Foot x={lerp(880, 840, inF)} y={lerp(600, 470, inF)} left={false} rot={0} c={GREEN} o={at(u, 0.08) * (1 - at(u, 0.56, 0.04))} />
      <Foot x={760} y={604} left rot={0} c="#94a3b8" o={at(u, 0.08) * (1 - inF) * 0.7} />
      {/* out: the left foot */}
      <Foot x={lerp(760, 720, outF)} y={lerp(470, 600, outF)} left rot={180} c="#ea580c" o={at(u, 0.6) * (1 - at(u, 0.95, 0.03))} />
      <Lbl x={1272} y={420} text="⬆️ أُقدّمُ رجلي اليمنى" fill={GREEN} fs={17} o={at(u, 0.12) * (1 - at(u, 0.56, 0.04))} />
      <Lbl x={1262} y={230} text="«اللهمَّ افتحْ لي أبوابَ رحمتِك»" fill={DEEP} fs={17} o={at(u, 0.22) * (1 - at(u, 0.56, 0.04))} />
      <Lbl x={800} y={300} text="🧎 ركعتانِ تحيّةَ المسجد" fill="#7c3aed" fs={19} o={inside * (1 - at(u, 0.58, 0.04))} />
      <Lbl x={800} y={360} text="🤫 بهدوءٍ وسكينة" fill="#0f766e" fs={19} o={at(u, 0.46) * (1 - at(u, 0.58, 0.04))} />
      <Lbl x={326} y={420} text="⬇️ أُقدّمُ رجلي اليسرى" fill="#c2410c" fs={17} o={at(u, 0.62)} />
      <Lbl x={336} y={230} text="«اللهمَّ إنّي أسألُك من فضلِك»" fill="#9a3412" fs={17} o={at(u, 0.7)} />
      <Lbl x={800} y={140} text="🚶 بلا تزاحم" fill="#334155" fs={19} o={end} />
    </g>;
  }
  // rows: seen from above
  const ROWS = [[270, "#1d4ed8", 9, 17, 0.16], [324, "#1d4ed8", 9, 17, 0.24], [386, "#38bdf8", 9, 14, 0.34], [452, "#a855f7", 9, 16, 0.44], [506, "#a855f7", 9, 16, 0.5]] as const;
  const fol = clamp((u - 0.62) / 0.3), beat = fol > 0 ? (fol * 3) % 1 : -1;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx={26} fill="#e9dcc0" />
    <rect x={380} y={140} width={840} height={468} rx={14} fill="#9f1239" opacity=".14" stroke="#9f1239" strokeOpacity=".4" strokeWidth="3" />
    {ROWS.map(([y]) => <rect key={y} x={400} y={y - 24} width={800} height={48} rx={8} fill="#9f1239" opacity=".1" />)}
    <rect x={380} y={140} width={840} height={20} fill="#7c4a1e" />
    <path d="M770 160 Q800 196 830 160Z" fill="#7c4a1e" />
    <Tx x={800} y={150} s={14} c="#fff">القبلة</Tx>
    <g>
      <circle cx={800} cy={212} r={22 + (beat >= 0 && beat < 0.25 ? 5 : 0)} fill={GREEN} stroke="#14532d" strokeWidth="3" />
      <Tx x={940} y={212} s={19} c={DEEP}>الإمام</Tx>
    </g>
    {ROWS.map(([y, c, n, r, a], i) => <g key={i}>
      {Array.from({ length: n }, (_, j) => { const o = at(u, (a as number) + j * 0.006, 0.03), lag = beat >= 0 && beat > 0.25 + i * 0.05 && beat < 0.55 + i * 0.05;
        return o > 0 && <circle key={j} cx={800 + (j - (n - 1) / 2) * 76} cy={y} r={(r as number) + (lag ? 4 : 0)} fill={c} opacity={o} stroke="#0f172a" strokeOpacity=".25" strokeWidth="2" />; })}
    </g>)}
    <Lbl x={1320} y={297} text="الرجال" fill="#1d4ed8" fs={19} o={at(u, 0.16)} />
    <Lbl x={1320} y={386} text="الصبيان" fill="#0284c7" fs={19} o={at(u, 0.34)} />
    <Lbl x={1320} y={479} text="النساء" fill="#7e22ce" fs={19} o={at(u, 0.44)} />
    <Lbl x={1320} y={212} text="الإمام" fill={GREEN} fs={19} o={at(u, 0.06)} />
    <Lbl x={280} y={212} text="أقلُّها: ٢" fill="#b45309" fs={19} o={at(u, 0.56)} />
    {fol > 0 && <g>
      <Lbl x={800} y={580} text={beat < 0.25 ? "الإمام: اللهُ أكبر" : "المأمومُ يتابعُه بعدَه"} fill={beat < 0.25 ? GREEN : "#1d4ed8"} fs={19} />
    </g>}
  </g>;
}

/* ================================================================ twenty-seven times */
function X27({ u, t }: { u: number; t: number }) {
  const n27 = Math.round(clamp((u - 0.12) / 0.36) * 27), one = at(u, 0.06, 0.04), five = at(u, 0.6, 0.06);
  const Jar = ({ x, lab, c }: { x: number; lab: string; c: string }) => <g>
    <path d={`M${x - 140} 250 V520 Q${x - 140} 560 ${x - 100} 560 H${x + 100} Q${x + 140} 560 ${x + 140} 520 V250`} fill="#e0f2fe" fillOpacity=".55" stroke="#7dd3fc" strokeWidth="5" />
    <rect x={x - 156} y={232} width={312} height={22} rx={10} fill="#bae6fd" stroke="#7dd3fc" strokeWidth="3" />
    <path d={`M${x - 120} 280 V500`} stroke="#fff" strokeWidth="8" strokeOpacity=".6" strokeLinecap="round" />
    <Lbl x={x} y={190} text={lab} fill={c} fs={21} />
  </g>;
  return <g>
    <Sky top="#f1f5f9" bottom="#e2e8f0" id="il2-xsky" />
    <Jar x={1080} lab="🧍 صلاةُ الفرد" c="#475569" />
    <Jar x={540} lab="👥 صلاةُ الجماعة" c={GREEN} />
    <Coin x={1080} y={lerp(160, 530, ease(one))} r={20} o={one} />
    {Array.from({ length: n27 }, (_, i) => <Coin key={i} x={540 + ((i % 7) - 3) * 36} y={530 - Math.floor(i / 7) * 36} r={16} />)}
    <Tx x={1080} y={330} s={60} c="#475569" o={one}>{AR(1)}</Tx>
    <Tx x={540} y={330} s={60} c={GREEN} o={at(u, 0.14)}>{AR(n27)}</Tx>
    {n27 === 27 && <Lbl x={810} y={420} text="أفضلُ بـ ٢٧ درجة" fill="#a16207" fs={21} o={at(u, 0.5) * (1 - five)} />}
    {five > 0 && <g opacity={five}>
      <Lbl x={810} y={150} text="خمسُ صلواتٍ في اليوم ×٥" fill="#1d4ed8" fs={21} />
      <rect x={950} y={380} width={260} height={66} rx={18} fill="#fff" stroke="#475569" strokeWidth="3" />
      <Tx x={1080} y={413} s={30} c="#475569">٥ × ١ = ٥</Tx>
      <rect x={390} y={380} width={300} height={66} rx={18} fill="#fff" stroke={GREEN} strokeWidth="4" />
      <Tx x={540} y={413} s={30} c={GREEN}>٥ × ٢٧ = ١٣٥</Tx>
      {Array.from({ length: 6 }, (_, i) => <Emo key={i} x={540 + Math.cos(t * 2 + i) * 170} y={413 + Math.sin(t * 2 + i) * 60} s={22} o={at(u, 0.72)}>✨</Emo>)}
    </g>}
  </g>;
}

/* ================================================================ read and climb */
function Stairs({ p, u, t }: { p: Extract<Isl2Prop, { kind: "stairs" }>; u: number; t: number }) {
  const n = p.n ?? 10, sw = 860 / n, sh = 250 / n, x0 = 1350, y0 = 590, top = y0 - n * sh;
  const k = Math.min(n, Math.floor(clamp((u - 0.12) / 0.66) * (n + 0.999)));
  const hop = (clamp((u - 0.12) / 0.66) * (n + 0.999)) % 1;
  const ox = k === 0 ? x0 - sw / 2 + 40 : x0 - (k - 0.5) * sw, oy = (k === 0 ? y0 : y0 - k * sh) - 30 - Math.sin(Math.min(1, hop * 3) * Math.PI) * 26;
  const gate = at(u, 0.8, 0.08), glow = 0.35 + 0.65 * (k / n);
  const gx = 330, gy = top;
  return <g>
    <defs>
      <linearGradient id="il2-sst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffdf5" /><stop offset="1" stopColor="#dfe6ee" /></linearGradient>
      <linearGradient id="il2-sgo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff7d6" /><stop offset="1" stopColor="#f6d98b" /></linearGradient>
      <radialGradient id="il2-sgl"><stop offset="0" stopColor="#fff7cc" stopOpacity="1" /><stop offset=".5" stopColor="#fde68a" stopOpacity=".55" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient>
      <linearGradient id="il2-sin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe6" /><stop offset=".6" stopColor="#d9f99d" /><stop offset="1" stopColor="#86efac" /></linearGradient>
    </defs>
    <Sky top="#1e1b4b" bottom="#7dd3fc" id="il2-ssky" />
    {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={190 + ((i * 337) % 1220)} cy={130 + ((i * 97) % 220)} r={1.3 + (i % 3) * 0.5} fill="#fff" opacity={0.35 + 0.4 * Math.sin(t * 2 + i)} />)}
    {/* light pouring from the gate */}
    <g opacity={0.25 + glow * 0.5}>
      <circle cx={gx} cy={gy - 70} r={230 + gate * 40} fill="url(#il2-sgl)" />
      {Array.from({ length: 9 }, (_, i) => { const a = -0.15 + i * 0.22 + Math.sin(t * 0.6) * 0.03;
        return <path key={i} d={`M${gx} ${gy - 70} L${gx + Math.cos(a) * 900} ${gy - 70 + Math.sin(a) * 900} L${gx + Math.cos(a + 0.07) * 900} ${gy - 70 + Math.sin(a + 0.07) * 900}Z`} fill="#fef3c7" opacity=".16" />; })}
    </g>
    {/* soft clouds under the stairway */}
    {[[1240, 606, 120], [1010, 612, 140], [760, 610, 130], [520, 606, 120], [300, 602, 110]].map(([x, y, r], i) =>
      <g key={i} opacity=".9"><ellipse cx={x + Math.sin(t * 0.5 + i) * 6} cy={y} rx={r} ry={26} fill="#fff" /><ellipse cx={x - r * 0.4} cy={y - 14} rx={r * 0.45} ry={24} fill="#fff" /><ellipse cx={x + r * 0.35} cy={y - 12} rx={r * 0.4} ry={20} fill="#f8fafc" /></g>)}
    {/* marble steps */}
    {Array.from({ length: n }, (_, i) => {
      const x = x0 - (i + 1) * sw, y = y0 - (i + 1) * sh, on = i < k;
      return <g key={i}>
        <rect x={x} y={y} width={sw + 1} height={y0 - y + 14} fill={on ? "url(#il2-sgo)" : "url(#il2-sst)"} stroke={on ? "#d4a017" : "#b8c2cc"} strokeWidth="1.5" />
        <rect x={x} y={y} width={sw + 1} height={9} fill={on ? GOLD : "#f8fafc"} />
        <rect x={x} y={y + 9} width={sw + 1} height={4} fill="#000" opacity=".08" />
        <Tx x={x + sw / 2} y={y + 34} s={Math.min(20, sw * 0.26)} c={on ? "#92400e" : "#64748b"}>{AR(i + 1)}</Tx>
        {on && i === k - 1 && <Star8 x={x + sw / 2} y={y - 16} r={7 + Math.sin(t * 6) * 2} fill="#fde047" />}
      </g>;
    })}
    {/* the gate of the garden, on a cloud landing */}
    <g transform={`translate(${gx} ${gy}) scale(.82) translate(${-gx} ${-gy})`}>
      <ellipse cx={gx + 40} cy={gy + 14} rx={150} ry={22} fill="#fff" /><ellipse cx={gx - 40} cy={gy + 4} rx={70} ry={20} fill="#f8fafc" />
      <path d={`M${gx - 76} ${gy + 2} V${gy - 92} Q${gx - 76} ${gy - 168} ${gx} ${gy - 188} Q${gx + 76} ${gy - 168} ${gx + 76} ${gy - 92} V${gy + 2}`} fill="none" stroke={GOLD} strokeWidth="14" />
      <path d={`M${gx - 64} ${gy} V${gy - 90} Q${gx - 64} ${gy - 156} ${gx} ${gy - 174} Q${gx + 64} ${gy - 156} ${gx + 64} ${gy - 90} V${gy}Z`} fill="url(#il2-sin)" />
      <g opacity={0.3 + gate * 0.7}>
        <path d={`M${gx - 64} ${gy - 20} Q${gx} ${gy - 34} ${gx + 64} ${gy - 18} V${gy} H${gx - 64}Z`} fill="#4ade80" />
        <path d={`M${gx - 50} ${gy - 8} Q${gx} ${gy - 20} ${gx + 50} ${gy - 6}`} stroke="#38bdf8" strokeWidth="5" fill="none" opacity=".8" />
        <Emo x={gx - 34} y={gy - 50} s={34}>🌴</Emo><Emo x={gx + 30} y={gy - 46} s={30}>🌳</Emo><Emo x={gx} y={gy - 96} s={20}>✨</Emo>
      </g>
      {/* two door leaves that swing open */}
      {[-1, 1].map((d) => { const h = gx + d * 64, xi = lerp(gx, h - d * 8, gate);
        return <g key={d} opacity={1 - gate * 0.35}><path d={`M${xi} ${gy} V${gy - 140} Q${(xi + h) / 2} ${gy - 160} ${h} ${gy - 120} V${gy}Z`} fill="#b45309" stroke="#78350f" strokeWidth="3" />
          <circle cx={xi - d * 10} cy={gy - 66} r={4} fill="#fde68a" /></g>; })}
      <Star8 x={gx} y={gy - 206} r={12} fill="#fde047" />
    </g>
    <g transform={`translate(${ox} ${oy})`}><circle r={26 + Math.sin(t * 6) * 3} fill="#fbbf24" opacity=".45" /><circle r={20} fill="#fff" stroke="#f59e0b" strokeWidth="3" /><Emo x={0} y={1} s={24}>📖</Emo></g>
    <Lbl x={1180} y={160} text="«اقرأْ واصعدْ»" fill="#a16207" fs={24} o={at(u, 0.04)} />
    <Lbl x={1180} y={222} text={`بكلِّ آيةٍ درجة: ${AR(k)}`} fill="#1d4ed8" fs={20} o={at(u, 0.14)} />
    <Lbl x={690} y={160} text="منزلتُك عندَ آخرِ آيةٍ تقرؤها" fill={GREEN} fs={20} o={gate} />
  </g>;
}

/* ================================================================ the forenoon and the night */
function Duha({ u, t }: { u: number; t: number }) {
  const rise = ease(clamp(u / 0.28)), fall = clamp((u - 0.36) / 0.22), night = clamp((u - 0.42) / 0.16);
  const sx = lerp(1220, 1040, rise), sy = lerp(560, 230, rise) + fall * 360;
  const top = mix(mix("#f9c58b", "#7cc4f0", rise), "#0b1a3a", night), bot = mix(mix("#fde2b8", "#e0f2fe", rise), "#1e2d55", night);
  const heart = at(u, 0.7, 0.06);
  return <g>
    <Clip id="il2-duha" />
    <g clipPath="url(#il2-duha)">
      <defs><linearGradient id="il2-dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
      <rect x={170} y={118} width={1260} height={504} fill="url(#il2-dsky)" />
      {night > 0 && Array.from({ length: 50 }, (_, i) => <circle key={i} cx={190 + ((i * 337) % 1220)} cy={135 + ((i * 151) % 300)} r={i % 5 === 0 ? 2.4 : 1.3} fill="#fff" opacity={night * (0.5 + 0.45 * Math.sin(t * 2 + i))} />)}
      <circle cx={sx} cy={sy} r={70} fill="#fde68a" opacity={0.35 * (1 - night)} /><circle cx={sx} cy={sy} r={46} fill="#fbbf24" opacity={1 - night * 0.9} />
      {night > 0 && <g opacity={night}><circle cx={420} cy={220} r={36} fill="#fef3c7" /><circle cx={436} cy={208} r={32} fill={top} /></g>}
      {/* sun rays in the forenoon */}
      {rise > 0 && Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.15;
        return <line key={i} x1={sx + Math.cos(a) * 60} y1={sy + Math.sin(a) * 60} x2={sx + Math.cos(a) * 100} y2={sy + Math.sin(a) * 100} stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" opacity={(1 - night) * rise * 0.8} />; })}
      <path d="M170 470 L290 380 L400 440 L540 340 L690 430 L830 360 L990 440 L1130 370 L1280 430 L1430 360 V622 H170Z" fill={mix("#b7793f", "#1b1838", night)} opacity=".75" />
      <path d="M170 520 L300 430 L420 485 L560 400 L700 475 L820 415 L980 485 L1120 420 L1260 478 L1430 412 V622 H170Z" fill={mix("#8f5a26", "#15132e", night)} />
      <path d="M170 566 Q500 530 800 556 T1430 550 V622 H170Z" fill={mix("#e2b77f", "#111530", night)} />
      {/* an old town: flat-roofed houses, a mosque and palms */}
      {(() => { const wall = mix("#f3e3c3", "#242b4f", night), shade = mix("#d9c39a", "#1a2040", night), win = night > 0.3 ? "#fde68a" : "#7c5a32";
        const H = [[250, 60, 52], [320, 80, 70], [420, 66, 48], [700, 70, 58], [790, 90, 76], [900, 64, 50], [1110, 74, 62], [1200, 60, 46], [1290, 86, 66]];
        return <g>
          {H.map(([x, w, h], i) => { const y = 572 - h; return <g key={i}>
            <rect x={x} y={y} width={w} height={h + 20} fill={wall} />
            <rect x={x + w - 12} y={y} width={12} height={h + 20} fill={shade} />
            <rect x={x - 3} y={y - 6} width={w + 6} height={8} fill={shade} />
            <rect x={x + 10} y={y + 14} width={12} height={14} rx={6} fill={win} opacity={night > 0.3 ? night : 0.9} />
            {w > 64 && <rect x={x + 32} y={y + 14} width={12} height={14} rx={6} fill={win} opacity={night > 0.3 ? night : 0.9} />}
            <rect x={x + w / 2 - 9} y={y + h - 10} width={18} height={30} rx={9} fill={mix("#7c4a1e", "#0b0f26", night)} />
          </g>; })}
          {/* mosque */}
          <rect x={530} y={500} width={130} height={92} fill={wall} />
          <path d="M545 500 Q595 420 645 500Z" fill={mix("#0e7490", "#16324a", night)} />
          <line x1={595} y1={440} x2={595} y2={420} stroke={GOLD} strokeWidth="3" /><circle cx={595} cy={416} r={5} fill={GOLD} />
          <rect x={670} y={430} width={20} height={162} fill={wall} /><path d="M666 430 L680 400 L694 430Z" fill={mix("#0e7490", "#16324a", night)} />
          <rect x={664} y={470} width={32} height={8} fill={shade} />
          {[560, 590, 620].map((x) => <rect key={x} x={x} y={530} width={14} height={22} rx={7} fill={win} opacity={night > 0.3 ? night : 0.9} />)}
          {/* palms */}
          {[[1000, 590], [1060, 596], [470, 594]].map(([x, y], i) => <g key={i}>
            <path d={`M${x} ${y} Q${x + 6} ${y - 50} ${x - 2} ${y - 96}`} stroke={mix("#7c4a1e", "#0b0f26", night)} strokeWidth="7" fill="none" />
            {[-2.6, -2, -1.2, -0.5, 0.2].map((a, j) => <path key={j} d={`M${x - 2} ${y - 96} q${Math.cos(a) * 30} ${Math.sin(a) * 30 - 6} ${Math.cos(a) * 56} ${Math.sin(a) * 56 + 18}`} stroke={mix("#15803d", "#0f2a24", night)} strokeWidth="8" strokeLinecap="round" fill="none" />)}
          </g>)}
        </g>; })()}
    </g>
    <Lbl x={1150} y={160} text="☀️ الضُّحى: أوّلُ النهار" fill="#b45309" fs={21} o={at(u, 0.1) * (1 - at(u, 0.4, 0.06))} />
    <Lbl x={760} y={160} text="🌙 الليلُ إذا سجى: أقبلَ بظلامِه وسكونِه" fill="#1e3a8a" fs={21} o={at(u, 0.5)} />
    {heart > 0 && <g opacity={heart}>
      <rect x={560} y={260} width={480} height={160} rx={26} fill="#fff" stroke="#f472b6" strokeWidth="4" />
      <Emo x={800} y={252} s={40}>💗</Emo>
      <Tx x={800} y={310} s={23} c="#9d174d">لم يتركْ اللهُ نبيَّه ﷺ ولم يهجرْه</Tx>
      <Tx x={800} y={370} s={21} c={DEEP} o={at(u, 0.82)}>والآخرةُ خيرٌ له من الدنيا</Tx>
    </g>}
  </g>;
}

/* ================================================================ the boycott scroll */
const CLAUSES = ["ألّا يكلّموهم ولا يجالسوهم", "ألّا يبيعوهم ولا يشتروا منهم", "ألّا يزوّجوهم ولا يتزوّجوا منهم"];
function Pact({ u, t }: { u: number; t: number }) {
  const eat = clamp((u - 0.6) / 0.24), yrs = Math.min(3, Math.floor(clamp((u - 0.42) / 0.16) * 3.999)), saved = at(u, 0.86, 0.05);
  return <g>
    <Sky top="#f3e8d2" bottom="#e7d3ad" id="il2-ksky" />
    {/* the Kaaba */}
    <g opacity={at(u, 0.02)}>
      <path d="M1060 300 L1180 262 L1380 290 L1380 560 L1180 590 L1060 560Z" fill="#111" />
      <path d="M1180 262 L1180 590" stroke="#2a2a2a" strokeWidth="3" />
      <path d="M1060 330 L1180 296 L1380 322 L1380 346 L1180 320 L1060 354Z" fill={GOLD} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${1190 + i * 18} ${300 + i * 2.6} q6 -4 12 0`} stroke="#7c5a10" strokeWidth="2" fill="none" />)}
      <rect x={1260} y={400} width={60} height={110} fill={GOLD} stroke="#7c5a10" strokeWidth="2" />
      <rect x={1000} y={590} width={430} height={32} fill="#e5e7eb" />
    </g>
    <path d="M880 330 Q980 300 1080 400" stroke="#6b4f2a" strokeWidth="3" strokeDasharray="8 8" fill="none" opacity={at(u, 0.3)} />
    <Lbl x={1220} y={210} text="عُلِّقتْ داخلَ الكعبة" fill="#334155" fs={18} o={at(u, 0.3)} />
    {/* the scroll */}
    <g opacity={at(u, 0.04)}>
      <rect x={400} y={190} width={480} height={360} fill="#f3e2b8" stroke="#c9a66b" strokeWidth="2" />
      {[190, 550].map((y) => <g key={y}><rect x={380} y={y - 16} width={520} height={32} rx={16} fill="#b98a4b" /><circle cx={372} cy={y} r={18} fill="#7c4a1e" /><circle cx={908} cy={y} r={18} fill="#7c4a1e" /></g>)}
      <Tx x={640} y={150} s={23} c="#7c2d12" w={900}>صحيفةُ المقاطعة</Tx>
      <Tx x={640} y={250} s={28} c={saved > 0 ? "#15803d" : "#3b2a14"} w={900}>«باسمِك اللهمّ»</Tx>
      {saved > 0 && <rect x={500} y={226} width={280} height={50} rx={25} fill="none" stroke="#16a34a" strokeWidth={4 + Math.sin(t * 6) * 2} />}
      {CLAUSES.map((c, i) => { const o = at(u, 0.14 + i * 0.07, 0.05) * (1 - clamp((eat - i * 0.22) / 0.3));
        return <g key={i}><Tx x={640} y={330 + i * 66} s={23} c="#3b2a14" o={o}>{c}</Tx>
          {eat > i * 0.22 && Array.from({ length: 9 }, (_, j) => <ellipse key={j} cx={440 + j * 50 + (j % 2) * 10} cy={330 + i * 66 + ((j * 7) % 13) - 6} rx={12 + (j % 3) * 4} ry={8} fill="#a07a44" opacity={clamp((eat - i * 0.22) * 2.5) * 0.7} />)}
        </g>; })}
    </g>
    {/* the termites */}
    {eat > 0 && eat < 1 && Array.from({ length: 12 }, (_, i) => { const row = i % 3, ph = clamp((eat - row * 0.22) / 0.5);
      const x = lerp(880, 400, (ph + i * 0.08) % 1), y = 330 + row * 66 + Math.sin(t * 8 + i) * 6;
      return ph > 0 && ph < 1 && <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={9} ry={5} fill="#7c4a1e" /><circle cx={-10} cy={0} r={4} fill="#4b2e12" /><line x1={-12} y1={-2} x2={-18} y2={-6} stroke="#4b2e12" strokeWidth="1.5" /></g>; })}
    {/* three years */}
    <g opacity={at(u, 0.42)}>
      <rect x={196} y={300} width={170} height={150} rx={14} fill="#fff" stroke="#b45309" strokeWidth="3" />
      <rect x={196} y={300} width={170} height={38} rx={14} fill="#b45309" />
      <Tx x={281} y={320} s={17} c="#fff">الحصار</Tx>
      <Tx x={281} y={385} s={44} c="#b45309">{AR(yrs)}</Tx>
      <Tx x={281} y={428} s={17} c="#7c2d12">{yrs > 2 ? "سنوات" : "سنة"}</Tx>
    </g>
    <Lbl x={281} y={490} text="🍃 جوعٌ ومرض" fill="#7f1d1d" fs={17} o={at(u, 0.5)} />
    <Lbl x={640} y={600} text="أكلتِ الأرضةُ الصحيفةَ إلّا ذكرَ الله" fill={GREEN} fs={20} o={saved} />
  </g>;
}

/* ================================================================ parts of the night */
function Night3({ u, t }: { u: number; t: number }) {
  const X0 = 1340, W = 1080, fr = u < 0.3 ? at(u, 0.08, 0.16) / 3 : u < 0.48 ? lerp(1 / 3, 1 / 2, at(u, 0.3, 0.12)) : lerp(1 / 2, 2 / 3, at(u, 0.48, 0.12));
  const ex = X0 - fr * W, ex2 = at(u, 0.66, 0.05);
  return <g>
    <Sky top="#0b1a3a" bottom="#1e3a6e" id="il2-nsky" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={190 + ((i * 337) % 1220)} cy={130 + ((i * 151) % 480)} r={i % 5 === 0 ? 2.2 : 1.2} fill="#fff" opacity={0.3 + 0.35 * Math.sin(t * 2 + i)} />)}
    <rect x={X0 - W} y={270} width={W} height={84} rx={42} fill="#132a55" stroke="#93c5fd" strokeWidth="3" />
    <rect x={ex} y={270} width={X0 - ex} height={84} rx={42} fill="#0d9488" opacity=".8" />
    {[1 / 3, 1 / 2, 2 / 3].map((f, i) => { const x = X0 - f * W, on = fr >= f - 0.001;
      return <g key={i} opacity={at(u, [0.08, 0.3, 0.48][i])}>
        <line x1={x} y1={256} x2={x} y2={368} stroke={on ? "#fde68a" : "#94a3b8"} strokeWidth="4" />
        <Lbl x={x} y={400 + (i % 2) * 0} text={["ثلثُ الليل", "نصفُ الليل", "ثلثا الليل"][i]} fill={on ? "#0f766e" : "#334155"} fs={19} />
      </g>; })}
    <Lbl x={X0 + 10} y={226} text="🌇 المغرب" fill="#b45309" fs={17} />
    <Lbl x={X0 - W - 10} y={226} text="🌅 الفجر" fill="#1d4ed8" fs={17} />
    <g transform={`translate(${ex} 312)`}><circle r={30} fill="#fef3c7" opacity=".25" /><Emo x={0} y={0} s={40}>🤲</Emo></g>
    <Lbl x={800} y={160} text="قيامُ الليل: كم يقومُ المؤمنون؟" fill="#0f766e" fs={21} o={at(u, 0.04) * (1 - ex2)} />
    {ex2 > 0 && <g>
      {[["🤒", "المريض"], ["🧳", "المسافرُ لطلبِ الرزق"], ["🛡️", "المجاهدُ في سبيلِ الله"]].map(([e, s], i) =>
        <Card key={i} x={1040 - i * 360} y={460} w={330} h={76} e={e} t={s} c="#0f766e" o={at(u, 0.66 + i * 0.05)} />)}
      <Lbl x={800} y={160} text="خفّفَ اللهُ عنهم: يقرؤونَ ما تيسّر" fill="#a16207" fs={21} o={at(u, 0.84)} />
    </g>}
  </g>;
}

/* ================================================================ the stages of life */
function Ages({ u, t }: { u: number; t: number }) {
  const ST: [string, number][] = [["👶", 1300], ["🧒", 1110], ["🧑", 900], ["👨", 700], ["👴", 500], ["👵", 320]];
  const y = (x: number) => 420 - 130 * Math.sin(((1360 - x) / 1100) * Math.PI);
  const d = "M" + Array.from({ length: 41 }, (_, i) => { const x = 1360 - i * 27.5; return `${x} ${y(x)}`; }).join(" L");
  const mercy = at(u, 0.56, 0.06), resp = at(u, 0.72, 0.06);
  const G: [string, number, number, string][] = [["الطفولة", 1205, 0.12, "#db2777"], ["الشباب", 800, 0.24, "#1d4ed8"], ["الشيخوخة", 410, 0.36, "#a16207"]];
  return <g>
    <Sky top="#fdf2f8" bottom="#ecfeff" id="il2-asky" />
    <path d={d} stroke="#cbd5e1" strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d={d} stroke="#94a3b8" strokeWidth="3" strokeDasharray="10 10" fill="none" />
    {ST.map(([e, x], i) => { const o = at(u, 0.04 + i * 0.05, 0.04);
      return o > 0 && <g key={i} opacity={o}><circle cx={x} cy={y(x)} r={50} fill="#fff" stroke="#e2e8f0" strokeWidth="4" /><Emo x={x} y={y(x) + 2} s={60}>{e}</Emo></g>; })}
    {G.map(([s, x, a, c], i) => <Lbl key={i} x={x} y={y(x) + 96} text={s} fill={c} fs={20} o={at(u, a)} />)}
    {mercy > 0 && <g opacity={mercy}>
      <path d={`M1370 ${y(1300) - 80} Q1205 ${y(1205) - 190} 1040 ${y(1110) - 80}`} stroke="#ec4899" strokeWidth="5" fill="none" strokeDasharray="10 8" />
      <Lbl x={1205} y={170} text="💗 أرحمُ الصغير" fill="#db2777" fs={22} />
      <Tx x={1205} y={570} s={17} c="#9d174d" w={700}>ألاعبُه، أعطفُ عليه، أوجّهُه بلطف</Tx>
    </g>}
    {resp > 0 && <g opacity={resp}>
      <path d={`M570 ${y(500) - 80} Q410 ${y(410) - 190} 250 ${y(320) - 80}`} stroke="#ca8a04" strokeWidth="5" fill="none" strokeDasharray="10 8" />
      <Lbl x={410} y={170} text="🎖️ أوقّرُ الكبير" fill="#a16207" fs={22} />
      <Tx x={410} y={570} s={17} c="#713f12" w={700}>أوسّعُ له، أقدّمُه في الكلام</Tx>
    </g>}
    <Lbl x={800} y={170} text="يحتاجانِ إلى رعايةٍ أكبر" fill="#0f766e" fs={19} o={at(u, 0.86)} />
  </g>;
}

/* ================================================================ hoarded or given */
function Wealth({ u, t }: { u: number; t: number }) {
  const lock = at(u, 0.34, 0.05), give = clamp((u - 0.5) / 0.3), happy = at(u, 0.82, 0.05);
  const R: [string, string, number][] = [["🧒", "اليتيم", 300], ["👴", "المحتاج", 520], ["🙋", "السائل", 740]];
  return <g>
    <Sky top="#fefce8" bottom="#f1f5f9" id="il2-wsky" />
    <line x1={830} y1={150} x2={830} y2={600} stroke="#cbd5e1" strokeWidth="3" strokeDasharray="10 10" />
    {/* the hoard */}
    <g>
      <rect x={1010} y={420} width={240} height={140} rx={14} fill="#7c4a1e" stroke="#4b2e12" strokeWidth="4" />
      <rect x={1010} y={470} width={240} height={14} fill={GOLD} />
      <g transform={`rotate(${lerp(-38, 0, lock)} 1010 420)`}><rect x={1000} y={380} width={260} height={46} rx={14} fill="#8b5a2b" stroke="#4b2e12" strokeWidth="4" /></g>
      {lock < 1 && Array.from({ length: 10 }, (_, i) => { const f = clamp((u - 0.04 - i * 0.025) / 0.1); return f > 0 && f < 1 && <Coin key={i} x={1060 + (i % 5) * 34} y={lerp(160, 460, ease(f))} />; })}
      {lock > 0 && <g opacity={lock}><rect x={1110} y={440} width={40} height={36} rx={6} fill="#facc15" stroke="#a16207" strokeWidth="3" /><path d="M1118 440 v-14 a12 12 0 0 1 24 0 v14" stroke="#a16207" strokeWidth="5" fill="none" /></g>}
      <Lbl x={1130} y={170} text="🔒 يجمعُ المالَ ويمنعُه" fill={RED} fs={20} o={lock} />
      <Tx x={1130} y={590} s={17} c="#7f1d1d" o={lock} w={700}>«منوعاً»: شديدُ البخل</Tx>
    </g>
    {/* the giving */}
    <g opacity={at(u, 0.46)}>
      <Emo x={520} y={250} s={90}>🤲</Emo>
      {R.map(([e, s, x], i) => <g key={i}>
        <circle cx={x} cy={490} r={50} fill="#fff" stroke="#bbf7d0" strokeWidth="4" /><Emo x={x} y={492} s={58}>{happy > 0 ? (i === 1 ? "😊" : e) : e}</Emo>
        <Tx x={x} y={566} s={18} c={DEEP}>{s}</Tx>
      </g>)}
      {give > 0 && R.map(([, , x], i) => [0, 1].map((j) => { const f = clamp((give - i * 0.2 - j * 0.12) / 0.4);
        return f > 0 && f < 1 && <Coin key={`${i}-${j}`} x={lerp(520, x, f)} y={lerp(290, 440, f) - Math.sin(f * Math.PI) * 60} r={14} />; }))}
      {happy > 0 && R.map(([, , x], i) => <Emo key={i} x={x + 40} y={430 - ((t * 30 + i * 20) % 40)} s={24} o={happy}>💚</Emo>)}
      <Lbl x={520} y={150} text="🤲 يعطي السائلَ والمحروم" fill={GREEN} fs={20} o={at(u, 0.52)} />
    </g>
  </g>;
}

/* ================================================================ except those who pray */
function Mood({ u, t }: { u: number; t: number }) {
  const dim = at(u, 0.44, 0.06);
  const Q4: [string, string][] = [["🕌", "يحافظونَ على صلاتِهم"], ["🤲", "يعطونَ المحتاجَ من مالِهم"], ["📅", "يصدّقونَ بيومِ القيامة"], ["😨", "يخافونَ عذابَ ربِّهم"]];
  return <g>
    <Sky top="#eef2ff" bottom="#f8fafc" id="il2-msky" />
    <g opacity={1 - dim * 0.65}>
      <g opacity={at(u, 0.04)}>
        <rect x={830} y={146} width={560} height={230} rx={22} fill="#e0e7ff" stroke="#6366f1" strokeWidth="3" />
        <g transform={`translate(${1110 + Math.sin(t * 2) * 10} 196)`}><ellipse cx={0} cy={0} rx={80} ry={30} fill="#64748b" /><ellipse cx={-40} cy={8} rx={44} ry={22} fill="#64748b" /><ellipse cx={42} cy={6} rx={46} ry={24} fill="#64748b" />
          {[-40, -10, 20, 50].map((x, i) => <line key={i} x1={x} y1={34 + ((t * 80 + i * 13) % 30)} x2={x - 6} y2={50 + ((t * 80 + i * 13) % 30)} stroke="#60a5fa" strokeWidth="4" />)}</g>
        <Emo x={1110} y={298} s={66}>😫</Emo>
        <Tx x={1110} y={356} s={20} c="#3730a3">إذا أصابَه شرّ: جزوع</Tx>
      </g>
      <g opacity={at(u, 0.2)}>
        <rect x={210} y={146} width={560} height={230} rx={22} fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
        {Array.from({ length: 6 }, (_, i) => <Coin key={i} x={420 + (i % 3) * 30} y={260 - Math.floor(i / 3) * 22} r={15} />)}
        <rect x={540} y={226} width={46} height={40} rx={6} fill="#facc15" stroke="#a16207" strokeWidth="3" /><path d="M549 226 v-14 a14 14 0 0 1 28 0 v14" stroke="#a16207" strokeWidth="5" fill="none" />
        <Emo x={490} y={196} s={56}>😬</Emo>
        <Tx x={490} y={356} s={20} c="#92400e">إذا أصابَه خير: منوع</Tx>
      </g>
    </g>
    <Lbl x={800} y={410} text="✨ إلّا المصلّين" fill={GREEN} fs={26} o={dim} />
    {Q4.map(([e, s], i) => <Card key={i} x={i % 2 === 0 ? 820 : 230} y={448 + Math.floor(i / 2) * 82} w={550} h={70} e={e} t={s} c={GREEN} o={at(u, 0.54 + i * 0.07)} />)}
  </g>;
}

export function IslInsert2({ p, t, dur }: { p: Isl2Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "fork": return <Fork p={p} u={u} t={t} />;
      case "climb": return <Climb p={p} u={u} t={t} />;
      case "zoom": return <Zoom u={u} t={t} />;
      case "print": return <Prints u={u} t={t} />;
      case "books": return <Books u={u} t={t} />;
      case "idcard": return <IdCard p={p} u={u} t={t} />;
      case "gift": return <Gift u={u} t={t} />;
      case "mosque": return <Mosque p={p} u={u} t={t} />;
      case "x27": return <X27 u={u} t={t} />;
      case "stairs": return <Stairs p={p} u={u} t={t} />;
      case "duha": return <Duha u={u} t={t} />;
      case "pact": return <Pact u={u} t={t} />;
      case "night3": return <Night3 u={u} t={t} />;
      case "ages": return <Ages u={u} t={t} />;
      case "wealth": return <Wealth u={u} t={t} />;
      default: return <Mood u={u} t={t} />;
    }
  })()}</g>;
}
