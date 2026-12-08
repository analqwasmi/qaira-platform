"use client";
/* Science filmed as big inserts of a lesson film, term 2 (light, shadows, the moving Earth, forces, energy,
 * circuits, natural resources). Same frame and clock as SciInsert.tsx:
 *   beam:   light in a dark room: "holes" (a candle through holed cards, one moves), "tube" (straight or bent),
 *           "reflect" (smooth mirror or rough surface), "see" (how we see a lamp and a book), "moon" (the moon
 *           shines with the sun's light), "scope" (a periscope's two mirrors);
 *   shade:  "mat" (transparent, translucent, opaque: a star and its shadow), "sun" (a tree's shadow from morning to
 *           evening, or a sundial), "torch" (a torch nearer the toy makes a bigger shadow). */
import { BLUE, clamp, ease, ORANGE, Panel, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";

type ET = { e: string; t: string };
export type Sci2Prop =
  | { kind: "beam"; phase: "holes" | "tube" | "reflect" | "see" | "moon" | "scope" }
  | { kind: "shade"; phase: "mat" | "sun" | "torch"; obj?: "tree" | "dial"; d?: number[] };
export const SCI2_KINDS = ["beam", "shade"];

const YEL = "#fde047", GLOW = "#fef08a";
const at = (u: number, a: number, d = 0.06) => ease((u - a) / d);
const lerp = (a: number, b: number, f: number) => a + (b - a) * f;

/* ---------------------------------------------------------------- shared drawings */
const Dark = ({ x = 170, y = 118, w = 1260, h = 504 }: { x?: number; y?: number; w?: number; h?: number }) => <>
  <defs><radialGradient id="dk-v" cx=".5" cy=".45" r=".75"><stop offset="0" stopColor="#1e293b" /><stop offset="1" stopColor="#0b1120" /></radialGradient></defs>
  <rect x={x} y={y} width={w} height={h} rx="26" fill="url(#dk-v)" />
</>;
const Flame = ({ x, y, t, s = 1 }: { x: number; y: number; t: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <defs><radialGradient id="fl-g"><stop offset="0" stopColor="#fff7c2" stopOpacity=".95" /><stop offset=".4" stopColor="#fde047" stopOpacity=".45" /><stop offset="1" stopColor="#fde047" stopOpacity="0" /></radialGradient></defs>
  <circle r={70 + Math.sin(t * 7) * 4} fill="url(#fl-g)" />
  <path d={`M0 ${-30 - Math.sin(t * 9) * 3} q14 18 10 30 q-4 10 -10 10 q-6 0 -10 -10 q-4 -12 10 -30z`} fill="#f59e0b" />
  <path d="M0 -14 q6 10 4 16 q-2 5 -4 5 q-2 0 -4 -5 q-2 -6 4 -16z" fill="#fff7c2" />
</g>;
const Candle = ({ x, base, t, h = 80 }: { x: number; base: number; t: number; h?: number }) => <g>
  <rect x={x - 17} y={base - h} width={34} height={h} rx="5" fill="#f8fafc" /><rect x={x - 17} y={base - h} width={10} height={h} rx="5" fill="#fff" opacity=".7" />
  <path d={`M${x - 17} ${base - h + 6} q8 10 0 22`} stroke="#e2e8f0" strokeWidth="5" fill="none" />
  <line x1={x} y1={base - h} x2={x} y2={base - h - 10} stroke="#334155" strokeWidth="3" />
  <Flame x={x} y={base - h - 22} t={t} />
</g>;
const Eye = ({ x, y, s = 1, on = 0, flip = false }: { x: number; y: number; s?: number; on?: number; flip?: boolean }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
  <circle r="52" fill={YEL} opacity={on * 0.35} />
  <path d="M-40 0 q40 -36 80 0 q-40 36 -80 0z" fill="#fff" stroke="#334155" strokeWidth="4" />
  <circle cx="6" r="17" fill="#2563eb" /><circle cx="6" r="8" fill="#0f172a" /><circle cx="1" cy="-5" r="4" fill="#fff" />
</g>;
/** a light ray from a to b that grows with f, an arrow at its head */
const Ray = ({ a, b, f, c = YEL, w = 6, o = 1, head = true }: { a: [number, number]; b: [number, number]; f: number; c?: string; w?: number; o?: number; head?: boolean }) => {
  if (f <= 0) return null;
  const x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f), th = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI, mx = lerp(a[0], x, 0.55), my = lerp(a[1], y, 0.55);
  return <g opacity={o}>
    <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={c} strokeWidth={w * 3} strokeLinecap="round" opacity=".18" />
    <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={c} strokeWidth={w} strokeLinecap="round" />
    {head && f > 0.25 && <path d="M10 0 L-10 -9 L-10 9z" fill={c} transform={`translate(${mx} ${my}) rotate(${th})`} />}
  </g>;
};
const Lbl = ({ x, y, text, c = "#fff", fill = "#0f172a", fs = 22, o = 1 }: { x: number; y: number; text: string; c?: string; fill?: string; fs?: number; o?: number }) =>
  <Pill x={x} y={y} w={Math.max(150, text.length * fs * 0.52 + 44)} h={fs * 1.8} fill={fill} c={c} fs={fs} o={o}>{text}</Pill>;

/* ---------------------------------------------------------------- beam */
function Beam({ phase, u, t }: { phase: string; u: number; t: number }) {
  if (phase === "holes") {
    const Y = 380, base = 470, cards = [1150, 1010, 870, 730], moved = at(u, 0.56, 0.07), go = clamp((u - 0.1) / 0.28);
    const stopX = moved > 0.5 ? cards[1] + 8 : 548, reach = lerp(1300, stopX, go), spot = moved > 0.5 ? 1 - moved : clamp((go - 0.95) / 0.05);
    return <g>
      <Dark />
      <rect x={260} y={base} width={1140} height={22} rx="6" fill="#7c5a3a" /><rect x={260} y={base + 22} width={1140} height={10} fill="#5b4129" />
      <rect x={520} y={238} width={28} height={232} rx="4" fill="#e2e8f0" /><text x={534} y={220} fontSize="22" fill="#cbd5e1" textAnchor="middle" fontWeight="800">حاجز</text>
      <ellipse cx={516} cy={Y} rx={18} ry={30} fill={YEL} opacity={spot * 0.95} /><ellipse cx={516} cy={Y} rx={40} ry={60} fill={YEL} opacity={spot * 0.25} />
      {go > 0 && <g><line x1={1300} y1={Y} x2={reach} y2={Y} stroke={YEL} strokeWidth="26" opacity=".14" /><line x1={1300} y1={Y} x2={reach} y2={Y} stroke={GLOW} strokeWidth="7" strokeLinecap="round" /></g>}
      {cards.map((x, i) => { const dy = i === 1 ? -46 * moved : 0; return <g key={i} transform={`translate(0 ${dy})`}>
        <rect x={x - 9} y={base - 190} width={18} height={190} rx="3" fill="#d6b98c" stroke="#a37f50" strokeWidth="2" />
        <circle cx={x} cy={Y} r="7" fill="#0b1120" />
      </g>; })}
      <Candle x={1310} base={base} t={t} h={68} />
      <Lbl x={800} y={162} text="الثقوبُ على خطٍّ مستقيم: الضوءُ يصلُ إلى الحاجز" fill={TEAL} o={at(u, 0.34) * (1 - moved)} />
      <Lbl x={800} y={162} text="حرّكنا بطاقةً واحدة: الضوءُ لا ينحني، فلا يصلُ!" fill={RED} o={moved} />
      <g opacity={at(u, 0.8)}><Ray a={[1150, 580]} b={[700, 580]} f={at(u, 0.8, 0.1)} c="#fbbf24" w={5} />
        <Lbl x={1260} y={580} text="الشعاعُ الضوئيّ" fill="#b45309" fs={21} /><text x={600} y={582} fontSize="21" fill="#fde68a" textAnchor="middle" dominantBaseline="central" fontWeight="700">خطٌّ مستقيمٌ وسهم</text></g>
    </g>;
  }
  if (phase === "tube") {
    const f1 = clamp((u - 0.08) / 0.22), f2 = clamp((u - 0.48) / 0.22), Y = 360, splash = f2 >= 1 ? 1 : 0;
    return <g>
      <Dark />
      <line x1={800} y1={150} x2={800} y2={590} stroke="#334155" strokeWidth="3" strokeDasharray="10 10" />
      {/* straight tube (right half) */}
      <rect x={920} y={Y - 26} width={360} height={52} rx="10" fill="#475569" /><rect x={920} y={Y - 16} width={360} height={32} fill="#1e293b" />
      <rect x={920} y={Y - 26} width={360} height={10} rx="5" fill="#94a3b8" opacity=".6" />
      <Candle x={1340} base={Y + 62} t={t} h={60} />
      <Ray a={[1320, Y]} b={[900, Y]} f={f1} c={GLOW} w={5} />
      <Eye x={862} y={Y} s={0.8} on={f1 >= 1 ? 1 : 0} />
      <Lbl x={1100} y={590} text="أنبوبٌ مستقيم: أرى اللهب ✔" fill={GREEN} o={at(u, 0.3)} />
      {/* bent tube (left half) */}
      <path d={`M700 ${Y} H470 q-50 0 -50 50 V470`} stroke="#475569" strokeWidth="52" fill="none" strokeLinejoin="round" />
      <path d={`M700 ${Y} H470 q-50 0 -50 50 V470`} stroke="#1e293b" strokeWidth="32" fill="none" strokeLinejoin="round" />
      <Candle x={760} base={Y + 62} t={t} h={60} />
      <Ray a={[740, Y]} b={[446, Y]} f={f2} c={GLOW} w={5} head={false} />
      {splash > 0 && <circle cx={446} cy={Y} r={14 + Math.sin(t * 10) * 3} fill={YEL} opacity=".55" />}
      <g transform="translate(420 508) rotate(90)"><Eye x={0} y={0} s={0.7} on={0} /></g>
      <Lbl x={580} y={590} text="أنبوبٌ منحنٍ: لا أرى اللهب ✘" fill={RED} o={at(u, 0.72)} />
      <Lbl x={800} y={162} text="الضوءُ يسيرُ في خطوطٍ مستقيمة، ولا ينعطفُ وحدَه" fill={INK} o={at(u, 0.8)} />
    </g>;
  }
  if (phase === "reflect") {
    const R = 520, fa = clamp((u - 0.06) / 0.16), fb = clamp((u - 0.22) / 0.14), ga = clamp((u - 0.46) / 0.16), gb = clamp((u - 0.62) / 0.14);
    const outs: [number, number][] = [[-170, -230], [-40, -300], [110, -270], [220, -170]];
    return <g>
      <Dark />
      {/* smooth mirror, right */}
      <rect x={960} y={R} width={430} height={18} rx="4" fill="#cbd5e1" /><rect x={960} y={R} width={430} height={6} fill="#f8fafc" />
      <path d={`M960 ${R + 18} h430`} stroke="#64748b" strokeWidth="6" />
      {[0, 1, 2].map((k) => { const hx = 1060 + k * 100; return <g key={k}>
        <Ray a={[hx - 120, 210]} b={[hx, R]} f={fa} c={GLOW} w={5} />
        <Ray a={[hx, R]} b={[hx + 120, 210]} f={fb} c={GLOW} w={5} />
      </g>; })}
      <Lbl x={1175} y={580} text="🪞 سطحٌ أملسُ مصقول: انعكاسٌ منتظم" fill={BLUE} o={at(u, 0.34)} />
      {/* rough surface, left */}
      <path d={`M250 ${R + 18} L250 ${R} ${Array.from({ length: 22 }, (_, i) => `L${270 + i * 18} ${R + (i % 3 === 0 ? -14 : i % 2 ? 6 : -4)}`).join(" ")} L680 ${R} L680 ${R + 18}z`} fill="#8b6b4a" />
      {[0, 1, 2, 3].map((k) => { const hx = 340 + k * 90; return <g key={k}>
        <Ray a={[hx - 120, 210]} b={[hx, R - 4]} f={ga} c={GLOW} w={5} />
        <Ray a={[hx, R - 4]} b={[hx + outs[k][0] * 0.9, R - 4 + outs[k][1] * 0.9]} f={gb} c={GLOW} w={5} />
      </g>; })}
      <Lbl x={465} y={580} text="🪵 سطحٌ خشن: انعكاسٌ غيرُ منتظم" fill={ORANGE} o={at(u, 0.74)} />
      <Lbl x={1175} y={156} text="الأشعّةُ ترتدُّ في اتّجاهٍ واحد" fill="#1e3a8a" o={at(u, 0.38)} fs={20} />
      <Lbl x={465} y={156} text="الأشعّةُ ترتدُّ في اتّجاهاتٍ مختلفة" fill="#9a3412" o={at(u, 0.78)} fs={20} />
    </g>;
  }
  if (phase === "see") {
    const L: [number, number] = [800, 200], E: [number, number] = [1210, 400], B: [number, number] = [470, 470];
    const d1 = clamp((u - 0.08) / 0.18), d2 = clamp((u - 0.44) / 0.14), d3 = clamp((u - 0.6) / 0.16);
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fdf8ee" />
      <rect x={170} y={520} width={1260} height={102} fill="#e9dcc3" />
      <path d="M800 118 V160" stroke="#475569" strokeWidth="4" /><path d="M760 186 q40 -34 80 0z" fill="#334155" />
      <circle cx={800} cy={200} r={22} fill={YEL} /><circle cx={800} cy={200} r={60 + Math.sin(t * 4) * 3} fill={YEL} opacity=".22" />
      <rect x={380} y={500} width={180} height={20} rx="4" fill="#8b5e34" /><rect x={392} y={520} width={12} height={100} fill="#8b5e34" /><rect x={536} y={520} width={12} height={100} fill="#8b5e34" />
      <g transform={`translate(${B[0]} ${B[1]})`}><path d="M-70 18 L0 26 L70 18 L66 -14 L0 -6 L-66 -14z" fill="#fff" stroke="#2563eb" strokeWidth="4" /><path d="M0 -6 V26" stroke="#2563eb" strokeWidth="3" />
        {[-48, -36, -24].map((y, i) => <path key={i} d={`M-56 ${y + 30} l44 4 M12 ${y + 34} l44 -4`} stroke="#94a3b8" strokeWidth="2.5" />)}</g>
      <g transform={`translate(${E[0] + 70} ${E[1] - 10})`}><circle r="92" fill="#f1c9a5" /><path d="M-92 -10 q10 -90 92 -92 q70 2 88 60 q-60 -40 -180 32z" fill="#3f2a1d" /><circle cx="60" cy="40" r="10" fill="#e8a87c" /></g>
      <Eye x={E[0]} y={E[1]} s={0.75} on={Math.max(d1 >= 1 ? 1 : 0, d3 >= 1 ? 1 : 0)} />
      <Ray a={L} b={[E[0] - 26, E[1]]} f={d1} c="#f59e0b" w={5} />
      <Ray a={L} b={[B[0] + 10, B[1] - 14]} f={d2} c="#f59e0b" w={5} />
      <Ray a={[B[0] + 10, B[1] - 14]} b={[E[0] - 28, E[1] + 6]} f={d3} c="#f59e0b" w={5} />
      <Lbl x={1040} y={210} text="١ جسمٌ مضيء: يصلُ ضوؤه إلى عيني مباشرة" fill="#b45309" fs={20} o={at(u, 0.24)} />
      <Lbl x={560} y={330} text="٢ يسقطُ الضوءُ على الكتاب" fill={BLUE} fs={20} o={at(u, 0.56)} />
      <Lbl x={860} y={578} text="٣ ينعكسُ عنه إلى عيني، فأرى الكتاب" fill={GREEN} fs={20} o={at(u, 0.76)} />
    </g>;
  }
  if (phase === "moon") {
    const S: [number, number] = [1290, 300], M: [number, number] = [760, 250], K: [number, number] = [380, 470];
    const r1 = clamp((u - 0.12) / 0.2), r2 = clamp((u - 0.42) / 0.18);
    return <g>
      <Dark />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={190 + ((i * 263) % 1220)} cy={135 + ((i * 97) % 330)} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + 0.3 * Math.sin(t * 2 + i)} />)}
      <circle cx={S[0]} cy={S[1]} r={150} fill="#fbbf24" opacity=".16" /><circle cx={S[0]} cy={S[1]} r={96} fill="#f59e0b" /><circle cx={S[0]} cy={S[1]} r={80} fill="#fbbf24" />
      <Lbl x={S[0]} y={S[1] + 150} text="☀️ الشمس: مصدرٌ طبيعيّ" fill="#b45309" fs={20} />
      <circle cx={M[0]} cy={M[1]} r={62} fill="#334155" /><path d={`M${M[0]} ${M[1] - 62} a62 62 0 0 1 0 124z`} fill="#e5e7eb" />
      {[[-18, -20, 9], [14, 18, 7], [30, -14, 5]].map(([x, y, r], i) => <circle key={i} cx={M[0] + x} cy={M[1] + y} r={r} fill="#9ca3af" opacity={x > 0 ? 0.7 : 0.25} />)}
      <Lbl x={M[0]} y={M[1] - 100} text="🌙 القمر: يعكسُ ضوءَ الشمس" fill={PURPLE} fs={20} o={at(u, 0.6)} />
      <path d={`M190 600 q190 -90 380 -60 q120 20 200 60z`} fill="#1e293b" />
      <g transform={`translate(${K[0]} ${K[1]})`}><circle cx="0" cy="-56" r="22" fill="#f1c9a5" /><path d="M-20 -30 h40 l8 60 h-56z" fill="#16a34a" /><path d="M-14 30 v40 M14 30 v40" stroke="#1e3a8a" strokeWidth="10" /></g>
      <Ray a={[S[0] - 96, S[1] - 10]} b={[M[0] + 64, M[1]]} f={r1} c={GLOW} w={5} />
      <Ray a={[M[0] - 50, M[1] + 36]} b={[K[0] + 18, K[1] - 62]} f={r2} c="#e2e8f0" w={4} />
      <Lbl x={800} y={584} text="القمرُ ليس مصدراً للضوء: نراه مضيئاً لأنّه يعكسُ ضوءَ الشمس" fill={INK} fs={21} o={at(u, 0.72)} />
    </g>;
  }
  /* scope: a periscope sees over a wall: light from the ball → top mirror → down → bottom mirror → eye */
  const X = 640, TOP = 220, BOT = 520, f1 = clamp((u - 0.12) / 0.14), f2 = clamp((u - 0.26) / 0.16), f3 = clamp((u - 0.42) / 0.12);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
    <rect x={170} y={560} width={1260} height={62} fill="#a3c46c" />
    <rect x={840} y={330} width={70} height={232} fill="#b45309" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M840 ${350 + i * 38} h70`} stroke="#92400e" strokeWidth="3" />)}
    <Emo x={1150} y={230} s={90}>⚽</Emo><Emo x={1250} y={510} s={70}>🌳</Emo>
    <rect x={X - 40} y={TOP - 44} width={80} height={BOT - TOP + 88} rx="10" fill="#f59e0b" opacity=".9" />
    <rect x={X + 30} y={TOP - 34} width={22} height={68} fill="#e0f2fe" /><rect x={X - 52} y={BOT - 34} width={22} height={68} fill="#e0f2fe" />
    <line x1={X - 34} y1={TOP + 34} x2={X + 34} y2={TOP - 34} stroke="#0ea5e9" strokeWidth="10" strokeLinecap="round" />
    <line x1={X - 34} y1={BOT + 34} x2={X + 34} y2={BOT - 34} stroke="#0ea5e9" strokeWidth="10" strokeLinecap="round" />
    <Ray a={[1100, TOP]} b={[X, TOP]} f={f1} c="#f59e0b" w={5} />
    <Ray a={[X, TOP]} b={[X, BOT]} f={f2} c="#f59e0b" w={5} />
    <Ray a={[X, BOT]} b={[X - 150, BOT]} f={f3} c="#f59e0b" w={5} />
    <Eye x={X - 190} y={BOT} s={0.7} on={f3 >= 1 ? 1 : 0} />
    <Lbl x={X + 150} y={140} text="مرآةٌ مائلةٌ ٤٥°" fill="#0369a1" fs={20} o={at(u, 0.2)} />
    <Lbl x={X - 170} y={BOT + 70} text="مرآةٌ مائلةٌ ٤٥°" fill="#0369a1" fs={20} o={at(u, 0.4)} />
    <Lbl x={X - 160} y={380} text="أرى ما خلفَ الحاجز!" fill={GREEN} fs={21} o={at(u, 0.6)} />
    <Lbl x={1060} y={600} text="المنظارُ يعملُ بانعكاسِ الضوءِ عن مرآتين" fill={INK} fs={21} o={at(u, 0.72)} />
  </g>;
}

/* ---------------------------------------------------------------- shade */
const STAR = "M0 -46 L13 -14 L46 -14 L19 6 L29 40 L0 20 L-29 40 L-19 6 L-46 -14 L-13 -14z";
const BUNNY = "M-30 70 q-10 -50 10 -70 q-18 -8 -16 -30 q2 -18 18 -22 q-8 -40 2 -54 q12 6 10 50 q6 -2 12 0 q-2 -44 10 -50 q10 14 2 54 q16 4 18 22 q2 22 -16 30 q20 20 10 70z";
function Shade({ phase, obj = "tree", d, u, t }: { phase: string; obj?: string; d?: number[]; u: number; t: number }) {
  if (phase === "mat") {
    const rows: { e: string; t: string; k: string; pass: number; sh: number }[] = [
      { e: "🪟", t: "زجاج", k: "شفّافة: يمرُّ الضوءُ كلُّه تقريباً", pass: 0.95, sh: 0.04 },
      { e: "🕶️", t: "عدسةٌ ملوّنة", k: "شبهُ شفّافة: يمرُّ جزءٌ منه", pass: 0.45, sh: 0.4 },
      { e: "🪵", t: "خشب", k: "معتمة: لا يمرُّ الضوءُ أبداً", pass: 0, sh: 0.92 },
    ];
    return <g>
      <Dark />
      {rows.map((r, i) => {
        const y = 210 + i * 150, s0 = 0.06 + i * 0.27, on = at(u, s0, 0.08), lit = at(u, s0 + 0.08, 0.08), fill = i === 0 ? "#bae6fd" : i === 1 ? "#a78bfa" : "#a16207";
        return <g key={i} opacity={on}>
          <rect x={210} y={y - 64} width={190} height={128} rx="8" fill="#e2e8f0" />
          <path d={`M1250 ${y - 16} L960 ${y - 60} L960 ${y + 60} L1250 ${y + 16}z`} fill={YEL} opacity={0.32 * lit} />
          <path d={`M960 ${y - 60} L400 ${y - 64} L400 ${y + 64} L960 ${y + 60}z`} fill={YEL} opacity={0.3 * lit * (0.15 + 0.85 * r.pass)} />
          <rect x={210} y={y - 64} width={190} height={128} rx="8" fill={YEL} opacity={lit * 0.75} />
          <g transform={`translate(305 ${y}) scale(1.12)`}><path d={STAR} fill="#1e1b4b" opacity={lit * r.sh} /></g>
          <g transform={`translate(960 ${y})`}><path d={STAR} fill={fill} opacity={i === 0 ? 0.35 : i === 1 ? 0.6 : 1} stroke={i === 0 ? "#e0f2fe" : fill} strokeWidth="3" /></g>
          <g transform={`translate(1290 ${y})`}><rect x={-10} y={-18} width={90} height={36} rx="8" fill="#475569" /><rect x={-22} y={-24} width={20} height={48} rx="6" fill="#94a3b8" /><circle cx={-24} cy={0} r={14} fill={YEL} opacity={lit} /></g>
          <Lbl x={1030} y={y - 92 + 30} text={`${r.e} ${r.t}`} fill="#334155" fs={19} />
          <Lbl x={680} y={y + 52} text={r.k} fill={i === 0 ? "#0369a1" : i === 1 ? PURPLE : "#92400e"} fs={19} o={lit} />
        </g>;
      })}
      <text x={305} y={136} fontSize="20" fill="#cbd5e1" textAnchor="middle" fontWeight="800">الحاجز</text>
    </g>;
  }
  if (phase === "sun") {
    const G = 548, X = 800, BASE = G + 22, H = obj === "dial" ? 74 : 200, A = [0.32, Math.PI / 2 - 0.1, Math.PI - 0.32];
    const k = u < 0.32 ? 0 : u < 0.68 ? 1 : 2, local = clamp((u - [0.04, 0.34, 0.7][k]) / 0.12), thp = k ? A[k - 1] : 0.06;
    const th = lerp(thp, A[k], ease(local)), sx = X + 560 * Math.cos(th), sy = G - 30 - 400 * Math.sin(th);
    const elev = Math.atan2(BASE - sy, Math.abs(sx - X) + 1), dir = sx > X ? -1 : 1, L = Math.min(obj === "dial" ? 150 : 540, H / Math.tan(elev));
    const names = ["صباحاً: الشمسُ منخفضة، الظلُّ طويل", "الظهيرة: الشمسُ عالية، الظلُّ قصير", "مساءً: الشمسُ منخفضة، الظلُّ طويل"];
    return <g>
      <defs><linearGradient id="sh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={k === 1 ? "#7dd3fc" : "#fdba74"} /><stop offset="1" stopColor="#fef3c7" /></linearGradient></defs>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="url(#sh-sky)" />
      <rect x={170} y={G} width={1260} height={74} fill="#b9d68a" /><rect x={170} y={G} width={1260} height={8} fill="#8fb35a" />
      <path d={`M240 ${G - 30} A560 400 0 0 1 1360 ${G - 30}`} stroke="#fff" strokeWidth="3" strokeDasharray="8 12" fill="none" opacity=".7" />
      <circle cx={sx} cy={sy} r={58} fill="#fde047" opacity=".35" /><circle cx={sx} cy={sy} r={38} fill="#facc15" />
      {obj === "dial" ? <g>
        <ellipse cx={X} cy={BASE} rx={176} ry={30} fill="#e7e5e4" stroke="#a8a29e" strokeWidth="3" />
        {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / 8); return <line key={i} x1={X + 128 * Math.cos(a)} y1={BASE - 22 * Math.sin(a)} x2={X + 164 * Math.cos(a)} y2={BASE - 27 * Math.sin(a)} stroke="#78716c" strokeWidth="3" />; })}
        <path d={`M${X - 5} ${BASE} L${X - 5} ${BASE - H} L${X + 5} ${BASE - H + 8} L${X + 5} ${BASE}z`} fill="#57534e" />
        <path d={`M${X - 6} ${BASE - 2} L${X + dir * L} ${BASE + 3} L${X + 6} ${BASE + 6}z`} fill="#292524" opacity=".75" /></g>
        : <g>
        <path d={`M${X - 11} ${BASE} L${X + dir * L * 0.62} ${BASE + 3} L${X + 11} ${BASE + 6}z`} fill="#14532d" opacity=".5" />
        <ellipse cx={X + dir * L * 0.8} cy={BASE + 4} rx={30 + L * 0.2} ry={10} fill="#14532d" opacity=".5" />
        <rect x={X - 12} y={BASE - H + 60} width={24} height={H - 60} fill="#7c4a24" /><circle cx={X} cy={BASE - H + 40} r={58} fill="#3f8f3a" /><circle cx={X - 34} cy={BASE - H + 62} r={40} fill="#4aa043" /><circle cx={X + 36} cy={BASE - H + 58} r={42} fill="#358232" /></g>}
      <text x={1380} y={G + 52} fontSize="24" fontWeight="900" fill="#14532d" textAnchor="middle">شرق</text><text x={220} y={G + 52} fontSize="24" fontWeight="900" fill="#14532d" textAnchor="middle">غرب</text>
      <Lbl x={800} y={152} text={names[k]} fill={k === 1 ? BLUE : ORANGE} fs={23} o={at(local, 0.5, 0.3)} />
      {obj === "dial" && <Lbl x={800} y={436} text="المِزْوَلة: ساعةٌ شمسيّةٌ تعرفُ الوقتَ من الظلّ" fill={INK} fs={20} o={at(u, 0.2)} />}
    </g>;
  }
  /* torch: nearer the toy → bigger shadow on the wall */
  const ds = d ?? [45, 30, 15], WALL = 300, TOY = 640, n = ds.length, span = 0.84 / n, cur = Math.min(n - 1, Math.floor(Math.max(0, u - 0.06) / span)), f = ease(((u - 0.06) - cur * span) / (span * 0.3));
  const px = (cm: number) => TOY + cm * 14, prev = cur ? px(ds[cur - 1]) : px(ds[0]) + 120, tx = lerp(prev, px(ds[cur]), f), Y = 400, h = 140;
  const scale = (tx - WALL) / (tx - TOY), sh = h * scale;
  return <g>
    <Dark />
    <rect x={170} y={548} width={1260} height={74} fill="#3b2f25" />
    <path d={`M${WALL - 110} 150 L${WALL} 180 L${WALL} 530 L${WALL - 110} 560z`} fill="#e2e8f0" />
    <path d={`M${tx - 30} ${Y - 14} L${WALL} ${Y - sh * 0.62} L${WALL} ${Y + sh * 0.5} L${tx - 30} ${Y + 14}z`} fill={YEL} opacity=".16" />
    <path d={`M${WALL - 110} ${Y - sh * 0.7 - 40} L${WALL} ${Y - sh * 0.62 - 30} L${WALL} ${Y + sh * 0.5 + 30} L${WALL - 110} ${Y + sh * 0.56 + 40}z`} fill={YEL} opacity=".6" />
    <g transform={`translate(${WALL - 55} ${Y}) scale(${0.45 * scale * 0.6} ${scale * 0.6})`}><path d={BUNNY} fill="#020617" opacity=".85" /></g>
    <line x1={tx - 30} y1={Y} x2={WALL} y2={Y - sh * 0.62} stroke={GLOW} strokeWidth="2" opacity=".6" strokeDasharray="6 6" />
    <g transform={`translate(${TOY} ${Y + 6}) scale(.62)`}><path d={BUNNY} fill="#f9fafb" stroke="#cbd5e1" strokeWidth="4" /><circle cx="-10" cy="-30" r="5" fill="#334155" /><circle cx="12" cy="-30" r="5" fill="#334155" /></g>
    <rect x={TOY - 50} y={Y + 50} width={100} height={98} fill="#64748b" /><rect x={TOY - 70} y={Y + 46} width={140} height={10} rx="4" fill="#94a3b8" />
    <g transform={`translate(${tx} ${Y})`}><rect x={-6} y={-20} width={110} height={40} rx="10" fill="#475569" /><rect x={-26} y={-28} width={26} height={56} rx="8" fill="#94a3b8" /><circle cx={-28} cy={0} r={16} fill={YEL} /></g>
    <path d={`M${TOY} ${Y + 170} H${tx}`} stroke="#fde68a" strokeWidth="3" /><path d={`M${TOY} ${Y + 160} v20 M${tx} ${Y + 160} v20`} stroke="#fde68a" strokeWidth="3" />
    <text x={(TOY + tx) / 2} y={Y + 196} fontSize="24" fontWeight="900" fill="#fde68a" textAnchor="middle" direction="ltr">{`${Math.round((tx - TOY) / 14)} cm`}</text>
    {ds.map((cm, i) => <g key={i} opacity={i <= cur ? at(u, 0.06 + i * span + span * 0.34) : 0}>
      <rect x={1060} y={150 + i * 56} width={350} height={46} rx="12" fill="#fff" opacity=".95" />
      <text x={1235} y={174 + i * 56} fontSize="22" fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="central">{`المصباحُ على بعد ⁦${cm} cm⁩: ظلٌّ ${i === n - 1 ? "كبيرٌ جدّاً" : i ? "أكبر" : "صغير"}`}</text>
    </g>)}
    <Lbl x={680} y={160} text="كلّما اقتربَ المصباحُ من الجسم، كبُرَ ظلُّه" fill={ORANGE} fs={21} o={at(u, 0.86)} />
  </g>;
}

export function SciInsert2({ p, t, dur }: { p: Sci2Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "beam": return <Beam phase={p.phase} u={u} t={t} />;
      case "shade": return <Shade phase={p.phase} obj={p.obj} d={p.d} u={u} t={t} />;
    }
  })()}</g>;
}
export type { ET };
