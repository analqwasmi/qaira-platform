"use client";
/* Science filmed as big inserts of a lesson film, term 2 (light, shadows, the moving Earth, forces, energy,
 * circuits, natural resources). Same frame and clock as SciInsert.tsx:
 *   beam:   light in a dark room: "holes" (a candle through holed cards, one moves), "tube" (straight or bent),
 *           "reflect" (smooth mirror or rough surface), "see" (how we see a lamp and a book), "moon" (the moon
 *           shines with the sun's light), "scope" (a periscope's two mirrors);
 *   shade:  "mat" (transparent, translucent, opaque: a star and its shadow), "sun" (a tree's shadow from morning to
 *           evening, or a sundial), "torch" (a torch nearer the toy makes a bigger shadow);
 *   globe:  "spin" (the Earth seen from above its north pole turns once a day: the half facing the sun has day),
 *           "sky" (the sun seems to cross the sky from east to west over Amman), "orbit" (a year round the sun with a
 *           tilted axis; lab = name the seasons), "rays" (a torch upright or slanted on squared paper), "halves" (the
 *           tilted Earth: a long day in Amman, a short one in Cape Town), "sling" (a ball on a string models the moon);
 *   force:  "push" (push, pull, squeeze), "friction" (smooth tiles or a rough carpet), "tension" (a tow truck's chain),
 *           "gravity" (a dropped ball, a ball thrown up), "magnet" (nails jump to a magnet; poles attract, then repel),
 *           "static" (balloons rubbed with wool repel each other and pull at hair);
 *   energy: "drop" (potential → kinetic, a higher ball sinks deeper in sand), "spring" (a spring car), "hill" (a bike
 *           up and down a hill), "hydro" (a dam's falling water turns a turbine), "wind" (the wind farm);
 *   xform:  energy changes: from → a device → to, each energy with its own colour and icon. */
import { BLUE, clamp, ease, ORANGE, Panel, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";

type ET = { e: string; t: string };
export type Sci2Prop =
  | { kind: "beam"; phase: "holes" | "tube" | "reflect" | "see" | "moon" | "scope" }
  | { kind: "shade"; phase: "mat" | "sun" | "torch"; obj?: "tree" | "dial"; d?: number[] }
  | { kind: "globe"; phase: "spin" | "sky" | "orbit" | "rays" | "halves" | "sling"; lab?: boolean }
  | { kind: "force"; phase: "push" | "friction" | "tension" | "gravity" | "magnet" | "static" }
  | { kind: "energy"; phase: "drop" | "spring" | "hill" | "hydro" | "wind" }
  | { kind: "xform"; rows: { e: string; t: string; a: string; b: string[] }[]; title?: string };
export const SCI2_KINDS = ["beam", "shade", "globe", "force", "energy", "xform"];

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

/* ---------------------------------------------------------------- globe */
const LAND: [number, number, number][] = [[0.55, 0.3, 0.2], [0.35, -1.2, 0.26], [0.7, 2.2, 0.22], [0.25, 1.1, 0.16], [0.62, -2.4, 0.18], [0.8, -0.4, 0.12]];
const Sun = ({ x, y, r = 80, t = 0 }: { x: number; y: number; r?: number; t?: number }) => <g>
  <circle cx={x} cy={y} r={r * 1.9} fill="#fbbf24" opacity=".12" /><circle cx={x} cy={y} r={r * 1.35 + Math.sin(t * 3) * 3} fill="#fbbf24" opacity=".22" />
  <circle cx={x} cy={y} r={r} fill="#f59e0b" /><circle cx={x - r * 0.15} cy={y - r * 0.15} r={r * 0.78} fill="#fbbf24" />
</g>;
const Stars = ({ t, o = 1 }: { t: number; o?: number }) => <g opacity={o}>{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={190 + ((i * 263) % 1220)} cy={135 + ((i * 97) % 470)} r={1.4 + (i % 3) * 0.8} fill="#fff" opacity={0.35 + 0.3 * Math.sin(t * 2 + i)} />)}</g>;
function Globe({ phase, lab, u, t }: { phase: string; lab?: boolean; u: number; t: number }) {
  if (phase === "spin") {
    const C: [number, number] = [700, 390], R = 180, rot = clamp((u - 0.1) / 0.78), ang = -360 * rot, th = ((80 + ang) * Math.PI) / 180;
    const mx = C[0] + R * 0.8 * Math.cos(th), my = C[1] + R * 0.8 * Math.sin(th), day = Math.cos(th) > 0, hrs = Math.round(24 * rot);
    return <g>
      <Dark /><Stars t={t} o={0.6} />
      <Sun x={1330} y={390} r={90} t={t} />
      {[-120, -60, 0, 60, 120].map((dy) => <line key={dy} x1={1220} y1={390 + dy * 0.8} x2={C[0] + R + 30} y2={C[1] + dy} stroke={GLOW} strokeWidth="3" opacity=".35" strokeDasharray="10 10" />)}
      <defs><clipPath id="gl-c"><circle cx={C[0]} cy={C[1]} r={R} /></clipPath></defs>
      <circle cx={C[0]} cy={C[1]} r={R} fill="#1d6fb8" />
      <g clipPath="url(#gl-c)"><g transform={`rotate(${ang} ${C[0]} ${C[1]})`}>
        {LAND.map(([r, a, s], i) => <ellipse key={i} cx={C[0] + R * r * Math.cos(a)} cy={C[1] + R * r * Math.sin(a)} rx={R * s} ry={R * s * 0.7} fill="#4c9a4a" transform={`rotate(${a * 40} ${C[0] + R * r * Math.cos(a)} ${C[1] + R * r * Math.sin(a)})`} />)}
        <circle cx={C[0]} cy={C[1]} r={R * 0.16} fill="#f8fafc" opacity=".9" />
      </g>
        <path d={`M${C[0]} ${C[1] - R} A${R} ${R} 0 0 0 ${C[0]} ${C[1] + R}z`} fill="#020617" opacity=".62" /></g>
      <circle cx={C[0]} cy={C[1]} r={R} fill="none" stroke="#93c5fd" strokeWidth="3" />
      <path d={`M${C[0] - 60} ${C[1] - R - 26} a90 40 0 0 1 120 0`} stroke="#e2e8f0" strokeWidth="4" fill="none" /><path d="M0 0 L-14 -8 L-12 8z" fill="#e2e8f0" transform={`translate(${C[0] - 62} ${C[1] - R - 26}) rotate(110)`} />
      <g transform={`translate(${mx} ${my})`}><circle r="16" fill={day ? "#facc15" : "#64748b"} stroke="#fff" strokeWidth="4" /><text y="1" fontSize="16" textAnchor="middle" dominantBaseline="central">⭐</text></g>
      <Lbl x={C[0]} y={C[1] + R + 40} text={day ? "☀️ الأردنّ يواجهُ الشمس: نهار" : "🌙 الأردنّ في الجهةِ الأخرى: ليل"} fill={day ? "#b45309" : "#1e3a8a"} fs={21} o={at(u, 0.12)} />
      <g transform="translate(300 250)" opacity={at(u, 0.02)}>
        <circle r="62" fill="#1d6fb8" stroke="#93c5fd" strokeWidth="3" /><ellipse rx="62" ry="14" fill="none" stroke="#93c5fd" strokeWidth="2" opacity=".6" transform="rotate(23)" />
        <line x1={-Math.sin(0.41) * -92} y1={-Math.cos(0.41) * 92} x2={Math.sin(0.41) * -92} y2={Math.cos(0.41) * 92} stroke="#fde68a" strokeWidth="4" strokeDasharray="8 6" />
        <text x={46} y={-96} fontSize="18" fill="#fde68a" textAnchor="middle" fontWeight="800">القطبُ الشماليّ</text><text x={-46} y={104} fontSize="18" fill="#fde68a" textAnchor="middle" fontWeight="800">القطبُ الجنوبيّ</text>
        <text x={0} y={136} fontSize="19" fill="#e2e8f0" textAnchor="middle" fontWeight="800">محورٌ وهميٌّ مائل</text>
      </g>
      <g opacity={at(u, 0.14)}><rect x={1090} y={540} width={300} height={56} rx="16" fill="#fff" />
        <text x={1240} y={568} fontSize="24" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">{`⏱️ ⁦${hrs}⁩ ساعة${hrs === 24 ? " = يومٌ كامل" : ""}`}</text></g>
    </g>;
  }
  if (phase === "sky") {
    const f = clamp((u - 0.06) / 0.72), th = Math.PI * f, sx = 800 + 560 * Math.cos(th), sy = 540 - 390 * Math.sin(th), nt = at(u, 0.8, 0.08);
    const k = f < 0.2 ? 0 : f < 0.75 ? 1 : 2, top = ["#fb923c", "#38bdf8", "#f97316"][k], names = ["🌅 تشرقُ الشمسُ من الشرق", "☀️ عاليةٌ وقتَ الظهيرة", "🌇 تغربُ في الغرب"];
    return <g>
      <defs><linearGradient id="sk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor="#fde68a" /></linearGradient></defs>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="url(#sk-g)" />
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#0b1120" opacity={nt * 0.88} /><Stars t={t} o={nt} />
      <path d={`M230 540 A570 395 0 0 1 1370 540`} stroke="#fff" strokeWidth="3" strokeDasharray="8 12" fill="none" opacity=".6" />
      {f < 1 && <Sun x={sx} y={sy} r={40} t={t} />}
      {nt > 0 && <g opacity={nt}><circle cx={1160} cy={220} r={34} fill="#e5e7eb" /><circle cx={1176} cy={210} r={30} fill="#0b1120" /></g>}
      <path d="M170 545 L250 545 L250 470 L300 470 L300 500 L360 500 L360 440 L420 440 L420 505 L470 505 L470 455 L500 430 L530 455 L530 520 L600 520 L600 480 L660 480 L660 545 L740 545 L740 465 L800 465 L800 530 L880 530 L880 450 L905 420 L930 450 L930 540 L1000 540 L1000 490 L1060 490 L1060 520 L1130 520 L1130 470 L1190 470 L1190 545 L1260 545 L1260 500 L1320 500 L1320 545 L1430 545 L1430 622 L170 622z" fill="#334155" />
      {Array.from({ length: 18 }, (_, i) => <rect key={i} x={262 + i * 64} y={482 + (i % 3) * 14} width="12" height="14" fill="#fde68a" opacity={nt * 0.9} />)}
      <text x={1390} y={590} fontSize="26" fontWeight="900" fill="#fff" textAnchor="middle">شرق</text><text x={210} y={590} fontSize="26" fontWeight="900" fill="#fff" textAnchor="middle">غرب</text>
      {nt < 0.5 ? <Lbl x={800} y={156} text={names[k]} fill={k === 1 ? BLUE : ORANGE} fs={22} /> : <Lbl x={800} y={156} text="🌙 يحلُّ الليل" fill="#1e3a8a" fs={22} o={nt} />}
      <Lbl x={800} y={596} text="الشمسُ لا تدورُ حولَ الأرض: الأرضُ تدورُ من الغربِ إلى الشرق" fill={INK} fs={20} o={at(u, 0.86)} />
    </g>;
  }
  if (phase === "orbit") {
    const pr = clamp((u - 0.06) / 0.84), al = Math.PI - 2 * Math.PI * pr, ex = 800 + 470 * Math.cos(al), ey = 372 + 158 * Math.sin(al), tau = 0.41;
    const days = Math.round(365 * pr), toSun = Math.atan2(372 - ey, 800 - ex), behind = Math.sin(al) < 0;
    const spots: [number, number, number, string, string, string][] = [[0, 335, 470, "☀️ الصيف", "مائلٌ نحوَ الشمس: أشعّةٌ عموديّة، نهارٌ طويل", "#b45309"], [0.25, 800, 596, "🍂 الخريف", "", "#9a3412"], [0.5, 1265, 470, "❄️ الشتاء", "مائلٌ بعيداً عنها: أشعّةٌ مائلة، نهارٌ قصير", "#1e40af"], [0.75, 800, 150, "🌸 الربيع", "", "#9d174d"]];
    const earth = <g transform={`translate(${ex} ${ey})`}>
      <circle r="44" fill="#1d6fb8" /><ellipse cx="-8" cy="-10" rx="18" ry="12" fill="#4c9a4a" /><ellipse cx="14" cy="14" rx="12" ry="8" fill="#4c9a4a" />
      <path d={`M${44 * Math.cos(toSun + Math.PI / 2)} ${44 * Math.sin(toSun + Math.PI / 2)} A44 44 0 0 0 ${44 * Math.cos(toSun - Math.PI / 2)} ${44 * Math.sin(toSun - Math.PI / 2)}z`} fill="#020617" opacity=".6" />
      <line x1={-Math.sin(tau) * 70} y1={Math.cos(tau) * 70} x2={Math.sin(tau) * 70} y2={-Math.cos(tau) * 70} stroke="#fde68a" strokeWidth="4" />
      <text x={Math.sin(tau) * 84} y={-Math.cos(tau) * 84} fontSize="18" fontWeight="900" fill="#fde68a" textAnchor="middle" dominantBaseline="central">ش</text>
    </g>;
    return <g>
      <Dark /><Stars t={t} o={0.5} />
      <ellipse cx={800} cy={372} rx={470} ry={158} fill="none" stroke="#94a3b8" strokeWidth="3" strokeDasharray="10 10" />
      {behind && earth}<Sun x={800} y={372} r={72} t={t} />{!behind && earth}
      <Lbl x={800} y={252} text="المدار: مسارُ الأرضِ حولَ الشمس" fill="#334155" fs={19} o={at(u, 0.04) * (lab ? 1 - at(u, 0.7) : 1)} />
      <g opacity={at(u, 0.1)}><rect x={1130} y={134} width={280} height={52} rx="16" fill="#fff" />
        <text x={1270} y={160} fontSize="23" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">{`📅 ⁦${days}⁩ يوماً${days >= 365 ? " = سنة" : ""}`}</text></g>
      {lab && spots.map(([p0, x, y, n, d, c], i) => <g key={i} opacity={at(pr, p0 - 0.02, 0.05)}>
        <Pill x={x} y={y} w={n.length * 14 + 60} h={40} fill={c} fs={21}>{n}</Pill>
        {d && <text x={x} y={y + 38} fontSize="17" fontWeight="800" fill="#e2e8f0" textAnchor="middle" dominantBaseline="central">{d}</text>}
      </g>)}
    </g>;
  }
  if (phase === "rays") {
    const a1 = at(u, 0.08, 0.1), a2 = at(u, 0.44, 0.1), sheet = (cx: number) => <g>
      <path d={`M${cx - 250} 520 L${cx - 190} 400 L${cx + 190} 400 L${cx + 250} 520z`} fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={cx - 250 + i * 50} y1={520} x2={cx - 190 + i * 38} y2={400} stroke="#93c5fd" strokeWidth="1.5" />)}
      {Array.from({ length: 5 }, (_, i) => { const y = 400 + i * 30, w = 190 + (i * 60) / 4; return <line key={`h${i}`} x1={cx - w} y1={y} x2={cx + w} y2={y} stroke="#93c5fd" strokeWidth="1.5" />; })}
    </g>;
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#1e293b" />
      {sheet(1080)}{sheet(520)}
      <g opacity={a1}><path d="M1040 196 L1000 455 L1160 455 L1120 196z" fill={YEL} opacity=".28" />
        <ellipse cx={1080} cy={458} rx={82} ry={26} fill={YEL} opacity=".95" />
        <g transform="translate(1080 170)"><rect x={-22} y={-70} width={44} height={70} rx="8" fill="#475569" /><rect x={-30} y={-6} width={60} height={22} rx="6" fill="#94a3b8" /></g>
        <Lbl x={1080} y={570} text="A عموديّ: ضوءٌ مركّزٌ في مساحةٍ صغيرة، تسخينٌ أشدّ" fill="#b45309" fs={19} /></g>
      <g opacity={a2}><path d="M745 240 L330 470 L700 470 L775 285z" fill={YEL} opacity=".2" />
        <ellipse cx={520} cy={466} rx={190} ry={44} fill={YEL} opacity=".55" />
        <g transform="translate(770 250) rotate(58)"><rect x={-22} y={-70} width={44} height={70} rx="8" fill="#475569" /><rect x={-30} y={-6} width={60} height={22} rx="6" fill="#94a3b8" /></g>
        <Lbl x={520} y={570} text="B مائل: الضوءُ نفسُه ينتشرُ في مساحةٍ أكبر، تسخينٌ أقلّ" fill="#1e40af" fs={19} /></g>
      <Lbl x={800} y={152} text="☀️ الصيف: أشعّةٌ عموديّة  ·  ❄️ الشتاء: أشعّةٌ مائلة" fill={INK} fs={21} o={at(u, 0.8)} />
    </g>;
  }
  if (phase === "halves") {
    const O: [number, number] = [640, 380], R = 200, tau = 0.41, a: [number, number] = [Math.sin(tau), -Math.cos(tau)], pp: [number, number] = [Math.cos(tau), Math.sin(tau)];
    const lat = (ph: number) => { const c: [number, number] = [O[0] + R * Math.sin(ph) * a[0], O[1] + R * Math.sin(ph) * a[1]], hl = R * Math.cos(ph), s0 = clamp((-Math.tan(ph) * Math.tan(tau) + 1) / 2) * 2 - 1;
      const P = (s: number): [number, number] => [c[0] + s * hl * pp[0], c[1] + s * hl * pp[1]], hrs = (24 * Math.acos(Math.max(-1, Math.min(1, -Math.tan(ph) * Math.tan(tau))))) / Math.PI;
      return { P, s0, hrs }; };
    const am = lat(0.56), ct = lat(-0.59), g = at(u, 0.3, 0.12), h = at(u, 0.56, 0.12);
    const band = (L: ReturnType<typeof lat>, o: number) => <g opacity={o}>
      <line x1={L.P(-1)[0]} y1={L.P(-1)[1]} x2={L.P(L.s0)[0]} y2={L.P(L.s0)[1]} stroke="#1e3a8a" strokeWidth="9" strokeLinecap="round" />
      <line x1={L.P(L.s0)[0]} y1={L.P(L.s0)[1]} x2={L.P(1)[0]} y2={L.P(1)[1]} stroke="#facc15" strokeWidth="9" strokeLinecap="round" /></g>;
    return <g>
      <Dark /><Stars t={t} o={0.5} />
      <Sun x={1360} y={380} r={80} t={t} />
      <defs><clipPath id="hv-c"><circle cx={O[0]} cy={O[1]} r={R} /></clipPath></defs>
      <circle cx={O[0]} cy={O[1]} r={R} fill="#1d6fb8" />
      <g clipPath="url(#hv-c)" transform={`rotate(23.5 ${O[0]} ${O[1]})`}>{LAND.slice(0, 4).map(([r, an, s], i) => <ellipse key={i} cx={O[0] + R * r * Math.cos(an)} cy={O[1] + R * r * Math.sin(an) * 0.8} rx={R * s} ry={R * s * 0.6} fill="#4c9a4a" />)}</g>
      <path d={`M${O[0]} ${O[1] - R} A${R} ${R} 0 0 0 ${O[0]} ${O[1] + R}z`} fill="#020617" opacity=".6" />
      <line x1={O[0] - a[0] * (R + 50)} y1={O[1] - a[1] * (R + 50)} x2={O[0] + a[0] * (R + 50)} y2={O[1] + a[1] * (R + 50)} stroke="#fde68a" strokeWidth="4" strokeDasharray="8 6" />
      <line x1={O[0] - R * pp[0]} y1={O[1] - R * pp[1]} x2={O[0] + R * pp[0]} y2={O[1] + R * pp[1]} stroke="#e2e8f0" strokeWidth="2" opacity=".5" />
      {band(am, g)}{band(ct, h)}
      <Lbl x={O[0] + a[0] * (R + 70)} y={O[1] + a[1] * (R + 70) + 6} text="نصفُ الكرةِ الشماليّ مائلٌ نحوَ الشمس" fill="#b45309" fs={18} o={at(u, 0.1)} />
      <g opacity={g}><circle cx={am.P(0.55)[0]} cy={am.P(0.55)[1]} r={11} fill="#ef4444" stroke="#fff" strokeWidth="3" />
        <Lbl x={1040} y={250} text={`عمّان: صيفٌ ونهارٌ طويل (نحو ⁦${Math.round(am.hrs)}⁩ ساعة)`} fill="#b45309" fs={20} /></g>
      <g opacity={h}><circle cx={ct.P(0.55)[0]} cy={ct.P(0.55)[1]} r={11} fill="#ef4444" stroke="#fff" strokeWidth="3" />
        <Lbl x={1040} y={520} text={`كيب تاون: شتاءٌ ونهارٌ قصير (نحو ⁦${Math.round(ct.hrs)}⁩ ساعات)`} fill="#1e40af" fs={20} /></g>
    </g>;
  }
  /* sling: a ball on a string goes round the hand like the moon round the Earth; let go, it flies off */
  const H: [number, number] = [760, 380], r = 190, rel = 0.7, w = 2.4, tr = Math.max(0, Math.min(u, rel)), an = tr * w * 2 * Math.PI * 1.6;
  const bx0 = H[0] + r * Math.cos(an), by0 = H[1] + r * Math.sin(an), fl = Math.max(0, u - rel) * 1400, tx = -Math.sin(an), ty = Math.cos(an);
  const bx = bx0 + tx * fl, by = by0 + ty * fl, gone = u > rel;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#eef2ff" />
    <circle cx={H[0]} cy={H[1]} r={r} fill="none" stroke="#a5b4fc" strokeWidth="3" strokeDasharray="10 10" />
    {!gone && <line x1={H[0]} y1={H[1]} x2={bx} y2={by} stroke="#78716c" strokeWidth="3" />}
    {gone && <path d={`M${H[0]} ${H[1]} q${30} ${60} ${10} ${110}`} stroke="#78716c" strokeWidth="3" fill="none" />}
    <Emo x={H[0]} y={H[1]} s={84}>✊</Emo>
    <g transform={`translate(${Math.max(200, Math.min(1400, bx))} ${Math.max(140, Math.min(600, by))})`}><circle r="26" fill="#f5deb3" stroke="#c8a96e" strokeWidth="3" /><circle cx="-8" cy="-8" r="6" fill="#fff" opacity=".6" /></g>
    <Lbl x={H[0]} y={H[1] + 80} text="يدي: الأرض" fill={BLUE} fs={19} o={at(u, 0.06)} />
    <Lbl x={1150} y={190} text="كرةُ الفلّين: القمر، تدورُ في مدارٍ حولَ يدي" fill={PURPLE} fs={20} o={at(u, 0.12)} />
    <Lbl x={1100} y={560} text="أفلتُّ الخيط: انطلقتِ الكرةُ بعيداً عن مدارِها" fill={RED} fs={20} o={at(u, rel + 0.04)} />
  </g>;
}

/* ---------------------------------------------------------------- force */
const Arrow = ({ x1, y1, x2, y2, c, w = 10, o = 1, label, ly = -34, fs = 20 }: { x1: number; y1: number; x2: number; y2: number; c: string; w?: number; o?: number; label?: string; ly?: number; fs?: number }) => {
  const th = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 4 || o <= 0) return null;
  return <g opacity={o}><g transform={`translate(${x1} ${y1}) rotate(${th})`}><rect x={0} y={-w / 2} width={Math.max(0, L - w * 2.2)} height={w} rx={w / 2} fill={c} /><path d={`M${L} 0 L${L - w * 2.6} ${-w * 1.5} L${L - w * 2.6} ${w * 1.5}z`} fill={c} /></g>
    {label && <Lbl x={(x1 + x2) / 2} y={(y1 + y2) / 2 + ly} text={label} fill={c} fs={fs} />}</g>;
};
const Box = ({ x, y, w = 120, h = 90, c = "#c08a52", e }: { x: number; y: number; w?: number; h?: number; c?: string; e?: string }) => <g>
  <rect x={x - w / 2} y={y - h} width={w} height={h} rx="8" fill={c} stroke="#7c5a3a" strokeWidth="3" /><path d={`M${x - w / 2} ${y - h + 22} h${w}`} stroke="#7c5a3a" strokeWidth="3" opacity=".5" />
  {e && <Emo x={x} y={y - h / 2 + 8} s={h * 0.42}>{e}</Emo>}
</g>;
const Wheel = ({ x, y, r = 22, a = 0 }: { x: number; y: number; r?: number; a?: number }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r={r} fill="#1f2937" /><circle r={r * 0.45} fill="#9ca3af" /><path d={`M${-r * 0.45} 0 H${r * 0.45}`} stroke="#4b5563" strokeWidth="3" /></g>;
const Magnet = ({ x, y, flip = false, w = 180 }: { x: number; y: number; flip?: boolean; w?: number }) => <g transform={`translate(${x} ${y})`}>
  <rect x={-w / 2} y={-26} width={w / 2} height={52} rx="6" fill={flip ? "#2563eb" : "#dc2626"} /><rect x={0} y={-26} width={w / 2} height={52} rx="6" fill={flip ? "#dc2626" : "#2563eb"} />
  <text x={-w / 4} y={2} fontSize="26" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">{flip ? "S" : "N"}</text><text x={w / 4} y={2} fontSize="26" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">{flip ? "N" : "S"}</text>
</g>;
function Force({ phase, u, t }: { phase: string; u: number; t: number }) {
  const bg = <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f1f5f9" />;
  if (phase === "push") {
    const F = 520, p1 = clamp((u - 0.1) / 0.18), m1 = ease(clamp((u - 0.2) / 0.2)), p2 = clamp((u - 0.36) / 0.18), m2 = ease(clamp((u - 0.44) / 0.2)), p3 = ease(clamp((u - 0.64) / 0.16));
    return <g>{bg}
      <rect x={170} y={F} width={1260} height={102} fill="#d6c7ae" />
      {[1100, 760, 420].map((x) => <line key={x} x1={x + 170} y1={170} x2={x + 170} y2={F - 10} stroke="#cbd5e1" strokeWidth="3" strokeDasharray="8 8" />)}
      {/* push */}
      <Box x={1200 - 130 * m1} y={F} e="📚" />
      <Arrow x1={1370 - 130 * m1} y1={F - 46} x2={1270 - 130 * m1} y2={F - 46} c={ORANGE} o={p1 * (1 - m1 * 0.3)} label="دفع" ly={-40} />
      {/* pull */}
      <g transform={`translate(${-120 * m2} 0)`}><rect x={780} y={F - 70} width={150} height={44} rx="8" fill="#ef4444" /><Emo x={855} y={F - 92} s={42}>🧸</Emo><Wheel x={805} y={F - 22} r={20} a={-m2 * 400} /><Wheel x={905} y={F - 22} r={20} a={-m2 * 400} />
        <path d={`M780 ${F - 50} L${700 - 20 * p2} ${F - 90}`} stroke="#92400e" strokeWidth="5" /></g>
      <Arrow x1={760 - 120 * m2} y1={F - 140} x2={640 - 120 * m2} y2={F - 140} c={BLUE} o={p2} label="سحب" ly={-38} />
      {/* squeeze */}
      <ellipse cx={420} cy={F - 60 + 22 * p3} rx={60 + 34 * p3} ry={60 - 36 * p3} fill="#f472b6" stroke="#be185d" strokeWidth="3" />
      <Arrow x1={420} y1={F - 210} x2={420} y2={F - 128 + 30 * p3} c={PURPLE} o={at(u, 0.6)} label="ضغط" ly={0} />
      <Lbl x={1200} y={F + 52} text="يتحرّكُ الساكن" fill="#9a3412" fs={20} o={at(u, 0.3)} />
      <Lbl x={855} y={F + 52} text="يتحرّكُ نحوَ السحب" fill="#1e40af" fs={20} o={at(u, 0.52)} />
      <Lbl x={420} y={F + 52} text="يتغيّرُ الشكل" fill={PURPLE} fs={20} o={at(u, 0.76)} />
      <Lbl x={800} y={150} text="القوّة: دفعٌ أو سحب، تغيّرُ حالةَ الجسمِ الحركيّةَ أو شكلَه" fill={INK} fs={22} o={at(u, 0.84)} />
    </g>;
  }
  if (phase === "friction") {
    const go = clamp((u - 0.12) / 0.6), d1 = 600 * (1 - Math.pow(1 - go, 2)), d2 = 210 * (1 - Math.pow(1 - Math.min(1, go * 2.2), 2)), y1 = 330, y2 = 540;
    const mov1 = go > 0 && go < 1, mov2 = go > 0 && go < 0.45;
    return <g>{bg}
      <rect x={200} y={y1} width={1200} height={30} fill="#e2e8f0" />{Array.from({ length: 12 }, (_, i) => <line key={i} x1={200 + i * 100} y1={y1} x2={200 + i * 100} y2={y1 + 30} stroke="#cbd5e1" strokeWidth="2" />)}
      <rect x={200} y={y1} width={1200} height={6} fill="#fff" opacity=".8" />
      <rect x={200} y={y2} width={1200} height={30} fill="#b91c1c" />{Array.from({ length: 120 }, (_, i) => <line key={i} x1={204 + i * 10} y1={y2} x2={200 + i * 10 + (i % 2 ? 4 : -2)} y2={y2 - 7} stroke="#7f1d1d" strokeWidth="2.5" />)}
      <Box x={1280 - d1} y={y1} w={110} h={80} e="📦" /><Box x={1280 - d2} y={y2} w={110} h={80} e="📦" />
      <Arrow x1={1240 - d1} y1={y1 + 18} x2={1290 - d1 + 30} y2={y1 + 18} c={RED} w={7} o={mov1 ? 0.9 : 0} />
      <Arrow x1={1240 - d2} y1={y2 + 18} x2={1290 - d2 + 60} y2={y2 + 18} c={RED} w={10} o={mov2 ? 0.9 : 0} />
      <Lbl x={520} y={y1 - 120} text="بلاطٌ أملس: احتكاكٌ قليل، ينزلقُ بعيداً" fill={BLUE} fs={21} o={at(u, 0.5)} />
      <Lbl x={760} y={y2 - 120} text="سجّادةٌ خشنة: احتكاكٌ كبير، يتوقّفُ سريعاً" fill={RED} fs={21} o={at(u, 0.4)} />
      <Lbl x={800} y={150} text="قوّةُ الاحتكاك: بين السطوحِ المتلامسة، تعاكسُ الانزلاق" fill={INK} fs={22} o={at(u, 0.72)} />
    </g>;
  }
  if (phase === "tension") {
    const sc = (t * 220) % 120, G = 520, pull = at(u, 0.1);
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#dbeafe" />
      <rect x={170} y={G} width={1260} height={102} fill="#475569" />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={170 + ((i * 120 + sc) % 1320) - 60} y={G + 46} width={60} height={8} fill="#fde047" />)}
      {/* tow truck */}
      <g><rect x={300} y={G - 130} width={250} height={90} rx="10" fill="#f59e0b" /><rect x={300} y={G - 200} width={110} height={74} rx="10" fill="#f59e0b" /><rect x={316} y={G - 188} width={80} height={44} rx="6" fill="#bae6fd" />
        <path d={`M530 ${G - 130} L600 ${G - 230} L630 ${G - 220}`} stroke="#374151" strokeWidth="12" fill="none" strokeLinecap="round" />
        <Wheel x={350} y={G - 34} r={34} a={t * 300} /><Wheel x={500} y={G - 34} r={34} a={t * 300} /></g>
      {/* chain */}
      <path d={`M630 ${G - 220} L${790} ${G - 90}`} stroke="#6b7280" strokeWidth="7" strokeDasharray="12 6" />
      {/* car */}
      <g><path d={`M790 ${G - 40} v-60 q10 -50 70 -56 h150 q60 4 90 50 l50 10 q20 6 20 30 v26z`} fill="#3b82f6" /><rect x={870} y={G - 146} width={60} height={40} rx="6" fill="#bae6fd" /><rect x={946} y={G - 146} width={70} height={40} rx="6" fill="#bae6fd" />
        <Wheel x={850} y={G - 34} r={32} a={t * 300} /><Wheel x={1080} y={G - 34} r={32} a={t * 300} /></g>
      <Arrow x1={760} y1={G - 140} x2={650} y2={G - 230} c={RED} w={9} o={pull} />
      <Lbl x={720} y={G - 300} text="قوّةُ الشدّ في السلسلة" fill={RED} fs={22} o={pull} />
      <Lbl x={800} y={150} text="قوّةُ الشدّ: سحبٌ بوساطةِ حبلٍ أو سلكٍ أو خيطٍ أو سلسلة" fill={INK} fs={21} o={at(u, 0.5)} />
    </g>;
  }
  if (phase === "gravity") {
    const G = 548, rel = 0.18, f = clamp((u - rel) / 0.22), y = 230 + (G - 36 - 230) * f * f, tu = clamp((u - 0.5) / 0.38), bx = 1150 - 260 * tu, by = G - 36 - 4 * 300 * tu * (1 - tu);
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
      <path d={`M170 ${G} Q800 ${G - 30} 1430 ${G} V622 H170z`} fill="#86efac" /><path d={`M170 ${G + 30} Q800 ${G} 1430 ${G + 30} V622 H170z`} fill="#65a30d" opacity=".5" />
      <Emo x={500} y={190} s={70}>{u < rel ? "✊" : "🖐️"}</Emo>
      <g transform={`translate(500 ${y})`}><circle r="34" fill="#f97316" /><path d="M-34 0 q34 -20 68 0 M0 -34 q-16 34 0 68" stroke="#fff" strokeWidth="3" fill="none" /></g>
      <Arrow x1={590} y1={300} x2={590} y2={440} c={RED} o={at(u, rel)} label="الجاذبيّةُ الأرضيّة" ly={0} />
      <text x={410} y={400} fontSize="20" fontWeight="800" fill="#0369a1" textAnchor="middle" opacity={at(u, 0.3)}>بلا تلامس</text>
      <g opacity={at(u, 0.48)}><path d={`M1150 ${G - 36} Q1020 ${G - 36 - 600} 890 ${G - 36}`} stroke="#94a3b8" strokeWidth="3" strokeDasharray="8 8" fill="none" />
        <g transform={`translate(${bx} ${by})`}><circle r="30" fill="#fff" stroke="#111" strokeWidth="3" /><path d="M0 -12 l11 8 -4 13 h-14 l-4 -13z" fill="#111" /></g>
        <Lbl x={1020} y={300} text="⚽ ركلتُها إلى الأعلى… فعادتْ إلى الأرض" fill={PURPLE} fs={20} /></g>
      <Lbl x={800} y={150} text="قوّةُ الجاذبيّةِ الأرضيّة تسحبُ الأجسامَ نحوَ الأرض" fill={INK} fs={22} o={at(u, 0.82)} />
    </g>;
  }
  if (phase === "magnet") {
    const mx = 1250 - 260 * ease(clamp((u - 0.06) / 0.2)), NAILS: [number, number][] = [[760, 330], [820, 250], [700, 280], [880, 320], [650, 230], [930, 260]];
    const a2 = ease(clamp((u - 0.5) / 0.14)), r2 = ease(clamp((u - 0.76) / 0.12)), flip = u > 0.7;
    return <g>{bg}
      <line x1={190} y1={400} x2={1410} y2={400} stroke="#cbd5e1" strokeWidth="3" strokeDasharray="10 10" />
      <Magnet x={mx} y={280} />
      {NAILS.map(([x, y], i) => { const near = (mx - 90) - x < 150 + i * 20, j = near ? ease(clamp((u - 0.2 - i * 0.03) / 0.08)) : 0, tx = mx - 100 - (i % 3) * 8, ty = 262 + (i % 3) * 18;
        return <g key={i} transform={`translate(${lerp(x, tx, j)} ${lerp(y, ty, j)}) rotate(${lerp(i * 50, 90, j)})`}><rect x={-26} y={-4} width={52} height={8} rx="3" fill="#6b7280" /><rect x={-30} y={-8} width={10} height={16} rx="3" fill="#4b5563" /></g>; })}
      <Lbl x={760} y={160} text="🧲 يجذبُ المغناطيسُ المساميرَ الحديديّةَ من دونِ أن يلمسَها" fill={BLUE} fs={20} o={at(u, 0.22)} />
      <g opacity={at(u, 0.46)}>
        <Magnet x={flip ? 960 + 130 * r2 : 1000 - 60 * a2} y={520} />
        <Magnet x={flip ? 640 - 130 * r2 : 600 + 60 * a2} y={520} flip={flip} />
        {!flip && <Lbl x={800} y={452} text="قطبانِ مختلفان: تجاذب" fill={GREEN} fs={20} o={a2} />}
        {flip && <Lbl x={800} y={452} text="قطبانِ متشابهان: تنافر" fill={RED} fs={20} o={r2} />}
      </g>
      <Lbl x={1250} y={590} text="القوّةُ المغناطيسيّة: تأثيرٌ عن بُعد" fill={INK} fs={19} o={at(u, 0.9)} />
    </g>;
  }
  /* static: rubbed balloons push each other apart; a balloon pulls hair */
  const rub = clamp((u - 0.06) / 0.2), sp = ease(clamp((u - 0.28) / 0.14)), hair = ease(clamp((u - 0.62) / 0.14)), PX = 1060, PY = 160;
  return <g>{bg}
    {[-1, 1].map((k) => { const ang = k * (0.05 + 0.32 * sp), bx = PX + Math.sin(ang) * 300, by = PY + Math.cos(ang) * 300; return <g key={k}>
      <line x1={PX} y1={PY} x2={bx} y2={by - 70} stroke="#475569" strokeWidth="2.5" />
      <ellipse cx={bx} cy={by - 140} rx={56} ry={70} fill={k > 0 ? "#ef4444" : "#f59e0b"} /><ellipse cx={bx - 18} cy={by - 166} rx={12} ry={20} fill="#fff" opacity=".45" />
      {sp > 0.2 && [[-14, -150], [14, -126], [0, -104]].map(([dx, dy], i) => <text key={i} x={bx + dx} y={by + dy} fontSize="24" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">−</text>)}
    </g>; })}
    <rect x={PX - 80} y={PY - 12} width={160} height={12} rx="6" fill="#64748b" />
    {rub > 0 && rub < 1 && <Emo x={PX - 40 + Math.sin(t * 18) * 30} y={340} s={70}>🧶</Emo>}
    <Lbl x={PX} y={590} text="بالونانِ دلكناهما بالصوف: شحناتٌ متشابهة، يتنافران" fill={RED} fs={19} o={sp} />
    <g opacity={at(u, 0.56)}>
      <circle cx={400} cy={390} r={80} fill="#f1c9a5" />{Array.from({ length: 11 }, (_, i) => { const x0 = 336 + i * 13, lift = hair * (1 - Math.abs(i - 5) / 8); return <path key={i} d={`M${x0} 330 q${-6 + lift * 40} ${-30 - lift * 50} ${10 + lift * 90} ${-40 - lift * 30}`} stroke="#3f2a1d" strokeWidth="6" fill="none" strokeLinecap="round" />; })}
      <circle cx={376} cy={398} r={7} fill="#1f2937" /><circle cx={424} cy={398} r={7} fill="#1f2937" /><path d="M380 432 q20 14 40 0" stroke="#9a3412" strokeWidth="4" fill="none" />
      <ellipse cx={560} cy={210} rx={50} ry={62} fill="#a855f7" /><text x={560} y={210} fontSize="26" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">−</text>
      <text x={440} y={290} fontSize="24" fontWeight="900" fill="#16a34a" textAnchor="middle">+ +</text>
      <Lbl x={460} y={590} text="شحناتٌ مختلفة: البالونُ يجذبُ الشعر" fill={GREEN} fs={19} o={hair} />
    </g>
    <Lbl x={800} y={150} text="القوّةُ الكهربائيّة: تأثيرٌ عن بُعد" fill={INK} fs={22} o={at(u, 0.84)} />
  </g>;
}

/* ---------------------------------------------------------------- energy */
const Bars = ({ x, y, pe, ke, o = 1 }: { x: number; y: number; pe: number; ke: number; o?: number }) => <g opacity={o}>
  <rect x={x - 130} y={y - 10} width={260} height={150} rx="16" fill="#fff" opacity=".95" />
  {[["طاقةُ الوضع", pe, ORANGE], ["الطاقةُ الحركيّة", ke, GREEN]].map(([n, v, c], i) => <g key={i}>
    <text x={x + 110} y={y + 26 + i * 64} fontSize="19" fontWeight="800" fill={INK} textAnchor="start" dominantBaseline="central">{n as string}</text>
    <rect x={x - 110} y={y + 44 + i * 64} width={220} height={16} rx="8" fill="#e2e8f0" /><rect x={x - 110 + 220 * (1 - (v as number))} y={y + 44 + i * 64} width={220 * (v as number)} height={16} rx="8" fill={c as string} />
  </g>)}
</g>;
function Energy({ phase, u, t }: { phase: string; u: number; t: number }) {
  if (phase === "drop") {
    const G = 540, cols: [number, number, number][] = [[1020, 150, 0.08], [560, 270, 0.5]], A = u < 0.5 ? 0 : 1;
    const fall = (s: number) => clamp((u - s - 0.12) / 0.14), y = (k: number) => { const [, h, s] = cols[k], f = fall(s); return G - 30 - h * (1 - f * f); };
    const f = fall(cols[A][2]), h = cols[A][1] / 270, pe = h * (1 - f * f), ke = h * f * f, bo = 1 - clamp((u - cols[A][2] - 0.34) / 0.06);
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fefce8" />
      {cols.map(([x, hh, s], k) => { const ff = fall(s), dent = ff >= 1 ? (k ? 30 : 15) : 0; return <g key={k} opacity={at(u, s - 0.04)}>
        <rect x={x - 150} y={G} width={300} height={70} rx="8" fill="#e9c46a" /><rect x={x - 150} y={G} width={300} height={70} rx="8" fill="none" stroke="#b08a3a" strokeWidth="3" />
        <ellipse cx={x} cy={G + 4} rx={44} ry={dent * 0.5 + 2} fill="#b08a3a" opacity={dent ? 0.8 : 0} />
        <line x1={x + 120} y1={G} x2={x + 120} y2={G - 30 - hh} stroke="#94a3b8" strokeWidth="3" strokeDasharray="6 6" />
        <text x={x + 140} y={G - 30 - hh / 2} fontSize="20" fontWeight="900" fill="#475569" textAnchor="start" dominantBaseline="central">{k ? "أعلى" : "منخفض"}</text>
        {ff <= 0 && <Emo x={x} y={G - 30 - hh - 40} s={56}>✊</Emo>}
        <g transform={`translate(${x} ${y(k) + dent * 0.4})`}><circle r="28" fill="#6b7280" /><circle cx="-9" cy="-9" r="8" fill="#d1d5db" /></g>
        {ff >= 1 && <Lbl x={x} y={G + 46} text={k ? "غاصتْ أكثر: طاقةُ وضعٍ أكبر" : "غاصتْ قليلاً"} fill={k ? ORANGE : "#475569"} fs={18} />}
      </g>; })}
      <Bars x={1290} y={180} pe={pe} ke={ke} o={bo} />
      <Lbl x={760} y={150} text="الكرةُ المرفوعة: طاقةُ وضع ← تسقط: طاقةٌ حركيّة" fill={INK} fs={21} o={at(u, 0.2)} />
    </g>;
  }
  if (phase === "spring") {
    const G = 520, sq = ease(clamp((u - 0.06) / 0.2)), go = clamp((u - 0.4) / 0.4), ext = go > 0 ? ease(Math.min(1, go * 5)) : 0, cx = 1110 - 640 * (1 - Math.pow(1 - go, 2)) - 70 * sq * (1 - ext) + 0;
    const len = go > 0 ? lerp(60, 170, ext) : lerp(170, 60, sq), x0 = 1330;
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f0fdf4" />
      <rect x={170} y={G} width={1260} height={102} fill="#d6c7ae" /><rect x={x0} y={G - 200} width={40} height={200} fill="#94a3b8" />
      <path d={Array.from({ length: 13 }, (_, i) => `${i ? "L" : "M"}${x0 - (len * i) / 12} ${G - 60 + (i % 2 ? -22 : 22) * (i && i < 12 ? 1 : 0)}`).join(" ")} stroke="#475569" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <g transform={`translate(${Math.min(cx, x0 - len - 70)} 0)`}><rect x={-80} y={G - 100} width={150} height={56} rx="14" fill="#16a34a" /><rect x={-50} y={G - 134} width={80} height={40} rx="10" fill="#22c55e" /><rect x={-40} y={G - 128} width={60} height={26} rx="6" fill="#bae6fd" />
        <Wheel x={-50} y={G - 26} r={22} a={-go * 900} /><Wheel x={40} y={G - 26} r={22} a={-go * 900} /></g>
      {go > 0.05 && go < 0.9 && [0, 1, 2].map((i) => <line key={i} x1={Math.min(cx, x0 - len - 70) + 90 + i * 10} y1={G - 90 + i * 18} x2={Math.min(cx, x0 - len - 70) + 150 + i * 16} y2={G - 90 + i * 18} stroke="#16a34a" strokeWidth="4" opacity=".5" />)}
      <Bars x={360} y={170} pe={go > 0 ? 1 - ext : sq} ke={go > 0 ? ext * (1 - go * 0.8) : 0} />
      <Lbl x={1100} y={190} text="نابضٌ مضغوط: طاقةُ وضعٍ مرونيّة" fill={ORANGE} fs={21} o={at(u, 0.16) * (1 - at(u, 0.5))} />
      <Lbl x={1000} y={190} text="أفلتُّه: تحوّلتْ إلى طاقةٍ حركيّة" fill={GREEN} fs={21} o={at(u, 0.5)} />
      <Lbl x={800} y={590} text="🎯 والشريطُ المطّاطيُّ المشدودُ يختزنُ طاقةَ وضعٍ مرونيّةً أيضاً" fill={INK} fs={19} o={at(u, 0.84)} />
    </g>;
  }
  if (phase === "hill") {
    const hy = (x: number) => 560 - 320 * Math.exp(-Math.pow((x - 800) / 260, 2)), f = clamp((u - 0.06) / 0.84);
    const x = f < 0.55 ? lerp(1360, 800, ease(f / 0.55)) : lerp(800, 240, Math.pow((f - 0.55) / 0.45, 1.6)), y = hy(x), pe = (560 - y) / 320, ke = f < 0.55 ? 0.15 : Math.min(1, 1 - pe + 0.1);
    const th = (Math.atan2(hy(x + 1) - hy(x - 1), 2) * 180) / Math.PI;
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
      <path d={`M170 ${hy(170)} ${Array.from({ length: 64 }, (_, i) => { const xx = 170 + i * 20; return `L${xx} ${hy(xx)}`; }).join(" ")} L1430 622 L170 622z`} fill="#84cc16" />
      <g transform={`translate(${x} ${y - 34}) rotate(${th})`}><Emo x={0} y={0} s={74}>🚴</Emo></g>
      {f > 0.6 && f < 0.98 && [0, 1, 2].map((i) => <line key={i} x1={x + 50 + i * 8} y1={y - 60 + i * 16} x2={x + 110 + i * 14} y2={y - 60 + i * 16} stroke="#0369a1" strokeWidth="4" opacity=".5" />)}
      <Bars x={1250} y={160} pe={pe} ke={ke} />
      <Lbl x={800} y={146} text="عندَ القمّة: طاقةُ الوضعِ أكبرُ ما يمكن" fill={ORANGE} fs={20} o={at(f, 0.5, 0.06)} />
      <Lbl x={440} y={270} text="في النزول: طاقةٌ حركيّة، فتزدادُ السرعة" fill={GREEN} fs={20} o={at(f, 0.7, 0.06)} />
    </g>;
  }
  if (phase === "hydro") {
    const flow = (t * 160) % 40, sp = t * 400, on = at(u, 0.4);
    return <g>
      <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
      <path d="M1180 250 L1430 250 L1430 622 L1160 622z" fill="#3b82f6" opacity=".85" /><path d="M1100 220 L1180 220 L1200 622 L1060 622z" fill="#9ca3af" /><path d="M1100 220 L1180 220 L1186 260 L1096 260z" fill="#6b7280" />
      <path d="M1140 330 C1060 360 1000 420 960 500" stroke="#60a5fa" strokeWidth="34" fill="none" />
      <path d="M1140 330 C1060 360 1000 420 960 500" stroke="#bfdbfe" strokeWidth="8" fill="none" strokeDasharray="14 26" strokeDashoffset={-flow} />
      <g transform={`translate(930 520) rotate(${sp})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0 L44 -12 L44 12z" fill="#f59e0b" transform={`rotate(${a})`} />)}<circle r="14" fill="#78350f" /></g>
      <rect x={720} y={470} width={140} height={100} rx="12" fill="#475569" /><text x={790} y={520} fontSize="40" textAnchor="middle" dominantBaseline="central">⚡</text><path d="M860 520 L900 520" stroke="#475569" strokeWidth="10" />
      <path d="M720 500 C620 440 520 300 440 280 L340 300" stroke="#1f2937" strokeWidth="4" fill="none" /><rect x={634} y={340} width={8} height={170} fill="#374151" /><rect x={436} y={270} width={8} height={240} fill="#374151" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${230 + i * 70} ${470 - (i % 2) * 20})`}><path d="M0 40 L0 0 L30 -26 L60 0 L60 40z" fill="#fde68a" /><rect x={20} y={8} width={18} height={18} fill={on > 0.5 ? "#facc15" : "#334155"} /><circle cx={29} cy={17} r={26} fill="#fde047" opacity={on * 0.35} /></g>)}
      <Lbl x={1240} y={180} text="ماءٌ خلفَ السدّ" fill="#1e40af" fs={19} o={at(u, 0.04)} />
      <Lbl x={1000} y={300} text="ماءٌ ساقط: طاقةٌ حركيّة" fill="#0369a1" fs={19} o={at(u, 0.12)} />
      <Lbl x={930} y={600} text="التوربين يدور" fill="#b45309" fs={19} o={at(u, 0.24)} />
      <Lbl x={790} y={430} text="المولّد ← طاقةٌ كهربائيّة" fill="#334155" fs={19} o={at(u, 0.34)} />
      <Lbl x={330} y={400} text="كهرباءُ البيوت" fill={GREEN} fs={19} o={on} />
      <Lbl x={640} y={160} text="طاقةٌ متجدّدة، بتكاليفَ قليلة، ولا تلوّثُ الهواء" fill={INK} fs={21} o={at(u, 0.7)} />
    </g>;
  }
  /* wind farm */
  const sp = t * 240, on = at(u, 0.4);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${260 + ((t * 120 + i * 200) % 600)} ${200 + i * 40} q40 -14 80 0 t80 0`} stroke="#93c5fd" strokeWidth="4" fill="none" opacity=".8" />)}
    <path d="M170 520 Q420 400 700 470 T1250 430 L1430 460 L1430 622 L170 622z" fill="#d6b98c" /><path d="M170 560 Q600 500 1430 540 L1430 622 L170 622z" fill="#c4a574" />
    {[[900, 450, 1], [1080, 430, 0.85], [1250, 440, 0.95]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-6 0 L-3 -230 L3 -230 L6 0z" fill="#f8fafc" stroke="#cbd5e1" />
      <g transform={`translate(0 -230) rotate(${sp + i * 40})`}>{[0, 120, 240].map((a) => <path key={a} d="M0 -4 L120 -10 L124 0 L0 6z" fill="#f8fafc" stroke="#cbd5e1" transform={`rotate(${a})`} />)}<circle r="10" fill="#e2e8f0" /></g>
    </g>)}
    <path d="M840 420 C700 380 600 400 520 430" stroke="#1f2937" strokeWidth="3" fill="none" />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${260 + i * 64} ${470 - (i % 2) * 16})`}><path d="M0 40 L0 0 L28 -24 L56 0 L56 40z" fill="#fde68a" /><rect x={18} y={8} width={18} height={18} fill={on > 0.5 ? "#facc15" : "#334155"} /></g>)}
    <Lbl x={420} y={180} text="الرياح: طاقةٌ حركيّة" fill="#0369a1" fs={20} o={at(u, 0.06)} />
    <Lbl x={1080} y={150} text="المراوحُ تدور ← طاقةٌ كهربائيّة" fill="#334155" fs={20} o={at(u, 0.24)} />
    <Lbl x={380} y={580} text="كهرباءُ البيوت" fill={GREEN} fs={19} o={on} />
    <Lbl x={1000} y={590} text="مزرعةُ الرياحِ في الطفيلة: طاقةٌ متجدّدة" fill={INK} fs={20} o={at(u, 0.6)} />
  </g>;
}

/* ---------------------------------------------------------------- xform */
const ENER: [string, string, string][] = [["كهربائ", "⚡", "#2563eb"], ["حرار", "🔥", "#dc2626"], ["ضوئ", "💡", "#ca8a04"], ["حرك", "💨", "#16a34a"], ["كيميائ", "🧪", "#7c3aed"], ["صوت", "🔊", "#0d9488"], ["وضع", "⛰️", "#ea580c"]];
const enr = (s: string) => ENER.find(([k]) => s.includes(k)) ?? ["", "✨", "#475569"];
function Xform({ rows, title, u }: { rows: { e: string; t: string; a: string; b: string[] }[]; title?: string; u: number }) {
  const n = rows.length, y0 = title ? 210 : 180, step = (590 - y0) / Math.max(1, n - 1 || 1), span = 0.84 / n;
  const badge = (x: number, y: number, s: string, o: number) => { const [, ic, c] = enr(s), w = Math.max(140, s.length * 12 + 64); return <g opacity={o}>
    <rect x={x - w / 2} y={y - 24} width={w} height={48} rx="24" fill={c} /><text x={x + w / 2 - 26} y={y + 1} fontSize="22" textAnchor="middle" dominantBaseline="central">{ic}</text>
    <text x={x - 12} y={y + 1} fontSize="19" fontWeight="800" fill="#fff" textAnchor="middle" dominantBaseline="central">{s}</text></g>; };
  return <g>
    {title && <T2 x={800} y={140} text={title} />}
    {rows.map((r, i) => { const y = n === 1 ? 380 : y0 + i * Math.min(step, 130), s0 = 0.04 + i * span, a = at(u, s0, span * 0.25), d = at(u, s0 + span * 0.25, span * 0.25), b = at(u, s0 + span * 0.5, span * 0.25);
      return <g key={i}>
        {badge(1230, y, r.a, a)}
        <Arrow x1={1110} y1={y} x2={930} y2={y} c="#94a3b8" w={8} o={d} />
        <g opacity={d}><rect x={690} y={y - 46} width={220} height={92} rx="20" fill="#fff" stroke="#cbd5e1" strokeWidth="3" /><Emo x={860} y={y} s={48}>{r.e}</Emo>
          <text x={760} y={y + 1} fontSize={Math.min(24, 200 / (r.t.length * 0.5 + 1))} fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="central">{r.t}</text></g>
        <Arrow x1={680} y1={y} x2={560} y2={y} c="#94a3b8" w={8} o={b} />
        {r.b.map((x, j) => badge(r.b.length > 1 ? 466 - j * 180 : 440, y, x, b))}
      </g>; })}
  </g>;
}
const T2 = ({ x, y, text }: { x: number; y: number; text: string }) => <text x={x} y={y} fontSize="30" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">{text}</text>;

export function SciInsert2({ p, t, dur }: { p: Sci2Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "beam": return <Beam phase={p.phase} u={u} t={t} />;
      case "shade": return <Shade phase={p.phase} obj={p.obj} d={p.d} u={u} t={t} />;
      case "globe": return <Globe phase={p.phase} lab={p.lab} u={u} t={t} />;
      case "force": return <Force phase={p.phase} u={u} t={t} />;
      case "energy": return <Energy phase={p.phase} u={u} t={t} />;
      case "xform": return <Xform rows={p.rows} title={p.title} u={u} />;
    }
  })()}</g>;
}
export type { ET };
export { Lbl, at, lerp, Arrow, YEL, T2 };
