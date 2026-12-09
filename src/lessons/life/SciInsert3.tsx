"use client";
/* Science filmed as big inserts of a lesson film, term 2, part two: electric circuits (same frame and clock as
 * SciInsert.tsx). The circuit is mounted on a light board: a battery (+ on the right), insulated wires, a glass bulb
 * and knife switches, drawn with the lab props of science/props.tsx; when the circuit is closed glowing charges run
 * from the battery's + terminal round the loop back to its − terminal.
 *   circuit: "flow"     static charges sit on a balloon; charges in a wire move one way, like water in a river;
 *            "parts"    the battery, the wires and the bulb come in one by one, the loop closes, the bulb lights;
 *            "dir"      the lit loop: the current leaves the + terminal and comes back to the − terminal;
 *            "switch"   the switch closes and opens, then a cut wire opens the circuit;
 *            "clip"     a home-made switch: a paper clip turns onto two nails on a wooden block;
 *            "steady"   the steady-hand game: the ring touches the wavy wire, the circuit closes, the buzzer sounds;
 *            "gap"      a tester with a gap: each material in `mats` goes in, the bulb lights or not, the table fills;
 *            "wire"     inside a cable: copper conducts, the plastic coat insulates; a plug's pins and body;
 *            "gloves"   the electrician's rubber gloves and plastic-handled tools;
 *            "series"   two switches in one path: both must be closed for the two bulbs to light;
 *            "symbols"  the battery, the bulb, the switch and the wire as symbols, then the circuit drawn with them;
 *            "elabel"   the energy label: two fridges, A+++ against C. */
import type { ReactElement } from "react";
import { clamp, ease, Panel } from "./MulInsert";
import { GREEN, INK, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl } from "./SciInsert2";
import { Battery, Bulb, Switch } from "../science/props";

export type Mat = "copper" | "iron" | "graphite" | "al" | "gold" | "water" | "wood" | "plastic" | "glass" | "rubber";
export type Sci3Prop = { kind: "circuit"; phase: "flow" | "parts" | "dir" | "switch" | "clip" | "steady" | "gap" | "wire" | "gloves" | "series" | "symbols" | "elabel"; mats?: Mat[] };
export const SCI3_KINDS = ["circuit"];

/* ---------------------------------------------------------------- the board and the loop */
const Board = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => <g>
  <defs>
    <linearGradient id="c3-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f5f9" /><stop offset="1" stopColor="#dbe3ec" /></linearGradient>
    <linearGradient id="c3-board" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbeb" /><stop offset="1" stopColor="#f5e7c4" /></linearGradient>
    <linearGradient id="c3-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8955f" /><stop offset="1" stopColor="#8f5f33" /></linearGradient>
  </defs>
  <rect x={170} y={118} width={1260} height={504} rx="26" fill="url(#c3-wall)" />
  <rect x={x1 + 8} y={y1 + 10} width={x2 - x1} height={y2 - y1} rx="18" fill="#000" opacity=".12" />
  <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} rx="18" fill="url(#c3-board)" stroke="#e3cf9c" strokeWidth="4" />
  {[[x1 + 22, y1 + 22], [x2 - 22, y1 + 22], [x1 + 22, y2 - 22], [x2 - 22, y2 - 22]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="8" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" /><path d={`M${x - 5} ${y} h10`} stroke="#64748b" strokeWidth="2" /></g>)}
</g>;

/** an insulated wire along d, drawn up to f of its length */
const W = ({ d, c = "#dc2626", w = 10, f = 1 }: { d: string; c?: string; w?: number; f?: number }) => f <= 0 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round">
  <path d={d} pathLength={1} strokeDasharray={`${f} 2`} stroke="#000" strokeOpacity=".28" strokeWidth={w + 4} />
  <path d={d} pathLength={1} strokeDasharray={`${f} 2`} stroke={c} strokeWidth={w} />
  <path d={d} pathLength={1} strokeDasharray={`${f} 2`} stroke="#fff" strokeOpacity=".35" strokeWidth={w * 0.3} transform={`translate(0 ${-w * 0.22})`} />
</g>;

type Gap = [number, number];
/** A rectangular loop x1..x2 × yT..yB walked clockwise from its top-left corner. Gaps are the places where a part sits:
 *  top gaps and bottom gaps are x ranges, left gaps are y ranges. Returns the wire runs between the parts and a point
 *  finder for the charges. */
function loop(x1: number, x2: number, yT: number, yB: number, top: Gap[], bot: Gap[], left: Gap[] = []) {
  const Wd = x2 - x1, H = yB - yT, P = 2 * (Wd + H);
  const pt = (s0: number): [number, number] => { let s = ((s0 % P) + P) % P; if (s <= Wd) return [x1 + s, yT]; s -= Wd; if (s <= H) return [x2, yT + s]; s -= H; if (s <= Wd) return [x2 - s, yB]; s -= Wd; return [x1, yB - s]; };
  const gaps: Gap[] = [...top.map(([a, b]) => [a - x1, b - x1] as Gap), ...bot.map(([a, b]) => [Wd + H + (x2 - b), Wd + H + (x2 - a)] as Gap),
    ...left.map(([a, b]) => [2 * Wd + H + (yB - b), 2 * Wd + H + (yB - a)] as Gap)].sort((p, q) => p[0] - q[0]);
  const corners = [Wd, Wd + H, 2 * Wd + H, P, P + Wd, P + Wd + H];
  const runs = gaps.map((g, i) => { const s0 = g[1], s1 = i + 1 < gaps.length ? gaps[i + 1][0] : gaps[0][0] + P;
    const pts = [pt(s0), ...corners.filter((c) => c > s0 && c < s1).map(pt), pt(s1)];
    const mid = pt((s0 + s1) / 2);
    return { d: pts.map(([x, y], k) => `${k ? "L" : "M"}${x} ${y}`).join(" "), c: mid[0] >= (x1 + x2) / 2 ? "#dc2626" : "#2563eb" }; });
  const inGap = (s0: number) => { const s = ((s0 % P) + P) % P; return gaps.some(([a, b]) => s > a + 4 && s < b - 4); };
  return { P, pt, runs, inGap, bs: (x: number) => Wd + H + (x2 - x) };
}
/** glowing charges running round the loop from the battery's + end (s+) the short way back to its − end */
const Charges = ({ L, sPlus, t, on, n = 18, v = 0.09 }: { L: ReturnType<typeof loop>; sPlus: number; t: number; on: number; n?: number; v?: number }) => on <= 0 ? null : <g opacity={on}>
  {Array.from({ length: n }, (_, k) => { const s = sPlus - (((k / n + t * v) % 1) * L.P); if (L.inGap(s)) return null; const [x, y] = L.pt(s);
    return <g key={k}><circle cx={x} cy={y} r="13" fill="#fde047" opacity=".35" /><circle cx={x} cy={y} r="6" fill="#fef9c3" stroke="#eab308" strokeWidth="2" /></g>; })}
</g>;
const Bat = ({ x, y, w = 200, o = 1 }: { x: number; y: number; w?: number; o?: number }) => <g opacity={o}><Battery x={x} y={y} w={w} /></g>;
const BulbAt = ({ x, y, s = 2.3, on, o = 1 }: { x: number; y: number; s?: number; on: boolean; o?: number }) => <g opacity={o}><Bulb x={x} y={y - 26 * s} s={s} on={on} /></g>;
const SwitchAt = ({ x, y, s = 2.3, closed }: { x: number; y: number; s?: number; closed: boolean }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Switch x={0} y={-4} closed={closed} /></g>;
const batGap = (x: number, w = 200): Gap => [x - w / 2 - 4, x + w / 2 + w * 0.08];
const bulbGap = (x: number, s = 2.3): Gap => [x - 15 * s, x + 15 * s];
const swGap = (x: number, s = 2.3): Gap => [x - 34 * s, x + 34 * s];
const Hand = ({ x, y, o }: { x: number; y: number; o: number }) => o <= 0 ? null : <Emo x={x} y={y} s={64} o={o}>👆</Emo>;

/* ---------------------------------------------------------------- materials */
const MATS: Record<Mat, { n: string; e: string; ok: boolean; c: string; c2: string }> = {
  copper: { n: "سلكُ النحاس", e: "🟠", ok: true, c: "#c2410c", c2: "#fdba74" },
  iron: { n: "مسمارُ الحديد", e: "🔩", ok: true, c: "#4b5563", c2: "#d1d5db" },
  graphite: { n: "رصاصُ القلم (غرافيت)", e: "✏️", ok: true, c: "#1f2937", c2: "#6b7280" },
  al: { n: "ورقُ الألمنيوم", e: "🥈", ok: true, c: "#94a3b8", c2: "#f8fafc" },
  gold: { n: "خاتمُ الذهب", e: "💍", ok: true, c: "#ca8a04", c2: "#fef08a" },
  water: { n: "ماءُ الصنبور", e: "🚰", ok: true, c: "#60a5fa", c2: "#dbeafe" },
  wood: { n: "ملعقةُ الخشب", e: "🥄", ok: false, c: "#92400e", c2: "#d6a76c" },
  plastic: { n: "مسطرةُ البلاستيك", e: "📏", ok: false, c: "#0284c7", c2: "#7dd3fc" },
  glass: { n: "قضيبُ الزجاج", e: "🥛", ok: false, c: "#7dd3fc", c2: "#f0f9ff" },
  rubber: { n: "ممحاةُ المطّاط", e: "🧽", ok: false, c: "#be185d", c2: "#f9a8d4" },
};
/** the material lying in the tester's gap, centred on (x, y), `w` long */
function Rod({ m, x, y, w }: { m: Mat; x: number; y: number; w: number }) {
  const M = MATS[m], h = m === "al" ? 10 : m === "wood" || m === "plastic" ? 30 : 24;
  if (m === "gold") return <g><ellipse cx={x} cy={y} rx={w / 2} ry={16} fill="none" stroke={M.c} strokeWidth="12" /><ellipse cx={x} cy={y - 3} rx={w / 2 - 2} ry={13} fill="none" stroke={M.c2} strokeWidth="3" opacity=".8" /></g>;
  return <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={m === "glass" ? h / 2 : 5} fill={M.c} opacity={m === "glass" ? 0.55 : 1} stroke="#0f172a" strokeOpacity=".3" strokeWidth="2" />
    <rect x={x - w / 2 + 6} y={y - h / 2 + 3} width={w - 12} height={h * 0.25} rx="3" fill={M.c2} opacity=".7" />
    {m === "wood" && [0.2, 0.45, 0.7].map((k) => <path key={k} d={`M${x - w / 2 + 10} ${y - 6 + k * 14} q${w / 2} -8 ${w - 20} 0`} stroke="#78350f" strokeWidth="2" fill="none" opacity=".6" />)}
    {m === "plastic" && Array.from({ length: 12 }, (_, i) => <line key={i} x1={x - w / 2 + 10 + i * ((w - 20) / 11)} y1={y + h / 2} x2={x - w / 2 + 10 + i * ((w - 20) / 11)} y2={y + h / 2 - (i % 2 ? 7 : 12)} stroke="#0c4a6e" strokeWidth="2" />)}
    {m === "iron" && <rect x={x + w / 2 - 6} y={y - 20} width={12} height={40} rx="3" fill="#374151" />}
  </g>;
}

/* ---------------------------------------------------------------- phases */
function Flow({ u, t }: { u: number; t: number }) {
  const b = at(u, 0.04), r = at(u, 0.32), wv = at(u, 0.56);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f8fafc" />
    <line x1={690} y1={150} x2={690} y2={600} stroke="#cbd5e1" strokeWidth="3" strokeDasharray="10 10" />
    {/* the rubbed balloon: charges sit still */}
    <g opacity={b}>
      <line x1={430} y1={480} x2={430} y2={560} stroke="#475569" strokeWidth="3" />
      <ellipse cx={430} cy={340} rx={120} ry={145} fill="#ef4444" /><ellipse cx={385} cy={285} rx={26} ry={44} fill="#fff" opacity=".4" /><path d="M418 482 h24 l-12 -16z" fill="#b91c1c" />
      {Array.from({ length: 9 }, (_, i) => { const a = i * 0.7, x = 430 + Math.cos(a) * (40 + (i % 3) * 25) + Math.sin(t * 9 + i) * 2, y = 340 + Math.sin(a) * (50 + (i % 3) * 25);
        return <g key={i}><circle cx={x} cy={y} r="15" fill="#fef9c3" /><text x={x} y={y + 1} fontSize="24" fontWeight="900" fill="#1e293b" textAnchor="middle" dominantBaseline="central">−</text></g>; })}
      <Lbl x={430} y={170} text="كهرباءُ ساكنة: الشحناتُ لا تتحرّك" fill={RED} fs={20} />
    </g>
    {/* a river: water flows one way */}
    <g opacity={r}>
      <path d="M720 210 C900 180 1100 250 1410 210 L1410 300 C1100 340 900 270 720 300z" fill="#3b82f6" />
      {Array.from({ length: 7 }, (_, i) => { const x = 1400 - ((t * 120 + i * 100) % 680); return <path key={i} d={`M${x} ${250 + Math.sin(i) * 12} q-20 -8 -40 0`} stroke="#bfdbfe" strokeWidth="5" fill="none" strokeLinecap="round" />; })}
      <Lbl x={1065} y={170} text="الماءُ يجري في النهرِ باتّجاهٍ واحد" fill="#1d4ed8" fs={20} />
    </g>
    {/* a cut-open wire: charges move one way */}
    <g opacity={wv}>
      <rect x={730} y={420} width={670} height={86} rx="43" fill="#dc2626" opacity=".28" stroke="#dc2626" strokeWidth="4" />
      <rect x={730} y={444} width={670} height={38} rx="19" fill="#c2410c" /><rect x={740} y={448} width={650} height={10} rx="5" fill="#fdba74" opacity=".8" />
      {Array.from({ length: 10 }, (_, i) => { const x = 1380 - ((t * 110 + i * 66) % 640); return <g key={i}><circle cx={x} cy={463} r="13" fill="#fde047" opacity=".4" /><circle cx={x} cy={463} r="8" fill="#fef9c3" stroke="#eab308" strokeWidth="2" /></g>; })}
      <Arrow x1={1180} y1={560} x2={950} y2={560} c={GREEN} w={9} />
      <Lbl x={1065} y={380} text="التيّارُ الكهربائيّ: حركةُ الشحناتِ باتّجاهٍ واحد" fill={GREEN} fs={20} />
    </g>
  </g>;
}

/** the simple circuit: battery at the bottom, bulb at the top; `swX` adds a switch, `cut` a broken left wire */
function Simple({ u, t, phase }: { u: number; t: number; phase: string }) {
  const x1 = 460, x2 = 1140, yT = 300, yB = 500, bx = phase === "switch" || phase === "clip" ? 680 : 800, sw = phase === "switch" ? 980 : 0;
  const clip = phase === "clip", cutOn = phase === "switch" && u > 0.8;
  const shut = clip ? ease(clamp((u - 0.24) / 0.06)) - ease(clamp((u - 0.62) / 0.06)) + ease(clamp((u - 0.72) / 0.06)) : 0;
  const closed = phase === "switch" ? (u > 0.18 && u < 0.5) || u > 0.62 : clip ? shut > 0.95 : true;
  const ang = -42 * (1 - shut);
  const parts = phase === "parts", ap = (k: number) => (parts ? at(u, k) : 1), wf = parts ? clamp((u - 0.3) / 0.14) : 1;
  const lit = closed && !cutOn && wf >= 1, on = lit ? (parts ? at(u, 0.46) : 1) : 0;
  const bot: Gap[] = [batGap(bx)];
  if (sw) bot.push(swGap(sw));
  if (clip) bot.push([940, 1060]);
  const L = loop(x1, x2, yT, yB, [bulbGap(800)], bot, cutOn ? [[370, 410]] : []);
  const sPlus = L.bs(batGap(bx)[1]);
  return <g>
    <Board x1={x1 - 90} y1={150} x2={x2 + 90} y2={565} />
    {L.runs.map((r, i) => <W key={i} d={r.d} c={r.c} f={wf} />)}
    {cutOn && <g><circle cx={x1} cy={370} r="6" fill="#c87533" /><circle cx={x1} cy={410} r="6" fill="#c87533" /><Emo x={x1 - 50} y={390} s={46}>✂️</Emo></g>}
    <Bat x={bx} y={yB} o={ap(0.04)} />
    <BulbAt x={800} y={yT} on={on > 0.5} o={ap(0.16)} />
    {sw > 0 && <SwitchAt x={sw} y={yB} closed={closed} />}
    {clip && <g>
      <rect x={910} y={478} width={180} height={46} rx="8" fill="url(#c3-wood)" stroke="#78350f" strokeWidth="2" />
      {[940, 1060].map((x) => <g key={x}><rect x={x - 3} y={468} width={6} height={24} fill="#64748b" /><circle cx={x} cy={492} r="11" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" /></g>)}
      <g transform={`translate(940 488) rotate(${ang})`} fill="none" strokeLinecap="round"><rect x={-10} y={-14} width={146} height={28} rx="14" stroke="#64748b" strokeWidth="5" /><rect x={8} y={-7} width={110} height={14} rx="7" stroke="#94a3b8" strokeWidth="4" /></g>
      <Hand x={1060} y={430} o={(u > 0.2 && u < 0.32) || (u > 0.7 && u < 0.8) ? 1 : 0} />
    </g>}
    {sw > 0 && <Hand x={sw + 40} y={440} o={[0.18, 0.5, 0.62].some((k) => u > k - 0.05 && u < k + 0.03) ? 1 : 0} />}
    <Charges L={L} sPlus={sPlus} t={t} on={on} />
    {/* labels */}
    {parts && <g>
      <Lbl x={800} y={592} text="البطّاريّة: مصدرٌ كهربائيٌّ يوفّرُ الطاقة" fill="#9a3412" fs={20} o={at(u, 0.06) * (1 - at(u, 0.7))} />
      <Lbl x={1125} y={215} text="المصباح: يستهلكُ الطاقة" fill="#a16207" fs={20} o={at(u, 0.18) * (1 - at(u, 0.82))} />
      <Lbl x={1100} y={215} text="أو جرسٌ 🔔 أو مروحةٌ 🌀 بدلَ المصباح" fill={PURPLE} fs={19} o={at(u, 0.84)} />
      <Lbl x={640} y={370} text="الأسلاك: تنقلُ الشحنات" fill="#1d4ed8" fs={20} o={at(u, 0.34)} />
      <Lbl x={800} y={592} text="دارةٌ كهربائيّةٌ بسيطة: مسارٌ مغلقٌ للشحنات" fill={GREEN} fs={20} o={at(u, 0.72)} />
    </g>}
    {phase === "dir" && <g>
      <Arrow x1={x2 + 50} y1={yB - 30} x2={x2 + 50} y2={yT + 30} c={GREEN} w={10} o={at(u, 0.1)} />
      <Lbl x={bx + 150} y={yB - 56} text="الموجب ➕" fill={RED} fs={20} o={at(u, 0.2)} />
      <Lbl x={bx - 150} y={yB - 56} text="السالب ➖" fill="#1d4ed8" fs={20} o={at(u, 0.36)} />
      <Lbl x={800} y={362} text="يسري التيّار: من القطبِ الموجبِ إلى القطبِ السالب" fill={GREEN} fs={20} o={at(u, 0.5)} />
      <Lbl x={800} y={592} text="سلكٌ واحدٌ لا يكفي: نحتاجُ مساراً مغلقاً" fill={INK} fs={20} o={at(u, 0.74)} />
    </g>}
    {phase === "switch" && <g>
      <Lbl x={800} y={592} text={cutOn ? "سلكٌ مقطوع: انقطاعٌ في المسار، فالدارةُ مفتوحة" : closed ? "المفتاحُ مغلق: الدارةُ مغلقة، يسري التيّار" : "المفتاحُ مفتوح: الدارةُ مفتوحة، لا يسري تيّار"} fill={lit ? GREEN : RED} fs={20} />
      <Lbl x={980} y={418} text="المفتاحُ الكهربائيّ" fill={INK} fs={18} o={at(u, 0.04)} />
    </g>}
    {clip && <g>
      <Lbl x={1000} y={580} text="مفتاحي: مشبكُ ورقٍ ومسماران" fill="#92400e" fs={19} o={at(u, 0.06)} />
      <Lbl x={720} y={380} text={closed ? "المشبكُ يلامسُ المسمارين: الدارةُ مغلقة" : "المشبكُ مرفوع: الدارةُ مفتوحة"} fill={closed ? GREEN : RED} fs={19} o={at(u, 0.12)} />
    </g>}
  </g>;
}

function Steady({ u, t }: { u: number; t: number }) {
  const wy = (x: number) => 330 + 70 * Math.sin((x - 320) / 95) * Math.min(1, (x - 300) / 120, (1300 - x) / 120);
  const path = Array.from({ length: 101 }, (_, i) => { const x = 300 + i * 10; return `${i ? "L" : "M"}${x} ${wy(x)}`; }).join(" ");
  const f = clamp((u - 0.06) / 0.84), rx = 340 + 900 * f, touch = u > 0.46 && u < 0.58, ry = wy(rx) + (touch ? 26 : 0), buzz = touch ? 1 : 0;
  const dy = wy(rx + 1) - wy(rx - 1), th = (Math.atan2(dy, 2) * 180) / Math.PI;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#eef2ff" />
    <rect x={240} y={520} width={1120} height={56} rx="12" fill="url(#c3-wood2)" stroke="#78350f" strokeWidth="3" />
    <defs><linearGradient id="c3-wood2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8955f" /><stop offset="1" stopColor="#8f5f33" /></linearGradient></defs>
    <rect x={292} y={330} width={16} height={192} fill="#475569" /><rect x={1292} y={330} width={16} height={192} fill="#475569" />
    <path d={path} stroke="#334155" strokeWidth="11" fill="none" strokeLinecap="round" /><path d={path} stroke="#e2e8f0" strokeWidth="3" fill="none" opacity=".8" transform="translate(0 -3)" />
    {/* the battery and the buzzer on the base, wired to the wavy wire and to the wand */}
    <Battery x={520} y={548} w={140} />
    <g transform="translate(800 548)"><circle r="30" fill="#1f2937" /><circle r="18" fill="#374151" /><circle r="6" fill="#111" />{buzz > 0 && [0, 1, 2].map((i) => <circle key={i} r={40 + i * 16 + ((t * 120) % 16)} fill="none" stroke="#f59e0b" strokeWidth="4" opacity={0.7 - i * 0.2} />)}</g>
    <circle cx={980} cy={548} r="16" fill={buzz ? "#ef4444" : "#7f1d1d"} />{buzz > 0 && <circle cx={980} cy={548} r="34" fill="#fca5a5" opacity=".55" />}
    <W d="M300 520 L300 548 L448 548" c="#2563eb" w={7} /><W d="M604 548 L770 548" c="#dc2626" w={7} /><W d="M830 548 L964 548" c="#dc2626" w={7} />
    <W d={`M996 548 C1140 548 ${rx + 60} 520 ${rx + 4} ${ry + 110}`} c="#dc2626" w={7} />
    {/* the wand and its ring */}
    <g transform={`translate(${rx} ${ry}) rotate(${th})`}>
      <ellipse rx="18" ry="46" fill="none" stroke="#94a3b8" strokeWidth="9" /><ellipse rx="18" ry="46" fill="none" stroke="#f1f5f9" strokeWidth="3" />
    </g>
    <rect x={rx - 6} y={ry + 44} width={12} height={70} rx="4" fill="#94a3b8" /><rect x={rx - 14} y={ry + 100} width={28} height={30} rx="8" fill="#1d4ed8" />
    {touch && <Emo x={rx} y={wy(rx) + 14} s={50}>💥</Emo>}
    {touch && <text x={800} y={470} fontSize="34" fontWeight="900" fill="#b45309" textAnchor="middle">بززززز!</text>}
    <Lbl x={800} y={170} text="لعبةُ دارةِ الثبات" fill={INK} fs={22} o={at(u, 0.02)} />
    <Lbl x={800} y={600} text={touch ? "لامستِ الحلقةُ السلك: الدارةُ مغلقة، فرنَّ الجرس" : "الحلقةُ لا تلامسُ السلك: الدارةُ مفتوحة"} fill={touch ? RED : GREEN} fs={20} o={at(u, 0.1)} />
  </g>;
}

function Tester({ u, t, mats }: { u: number; t: number; mats: Mat[] }) {
  const n = mats.length, span = 0.9 / n, k = Math.min(n - 1, Math.max(0, Math.floor((u - 0.04) / span))), lu = clamp((u - 0.04 - k * span) / span), m = mats[k], M = MATS[m];
  const slide = ease(clamp(lu / 0.22)) * (1 - ease(clamp((lu - 0.9) / 0.1))), lit = M.ok && lu > 0.25 && lu < 0.92, water = m === "water";
  const x1 = 280, x2 = 900, yT = 300, yB = 500, bx = 430, g: Gap = [650, 810];
  const L = loop(x1, x2, yT, yB, [bulbGap(590)], [batGap(bx), g]);
  const done = mats.slice(0, k + (lu > 0.3 ? 1 : 0));
  return <g>
    <Board x1={x1 - 80} y1={150} x2={x2 + 60} y2={565} />
    {L.runs.map((r, i) => <W key={i} d={r.d} c={r.c} />)}
    <Bat x={bx} y={yB} />
    <BulbAt x={590} y={yT} on={lit} />
    {/* the two clips at the gap */}
    {water ? <g opacity={slide}>
      <path d="M690 600 L870 600 L860 470 L700 470z" fill="#e0f2fe" opacity=".7" stroke="#7dd3fc" strokeWidth="4" transform="translate(-50 0) scale(1 1)" />
      <rect x={652} y={520} width={156} height={78} fill="#60a5fa" opacity=".6" />
      <W d={`M${g[0]} ${yB} L${g[0] + 30} ${yB} L${g[0] + 30} 560`} c="#2563eb" w={7} /><W d={`M${g[1]} ${yB} L${g[1] - 30} ${yB} L${g[1] - 30} 560`} c="#dc2626" w={7} />
    </g> : <g transform={`translate(0 ${(1 - slide) * 120})`} opacity={slide}><Rod m={m} x={(g[0] + g[1]) / 2} y={yB} w={g[1] - g[0] + 30} /></g>}
    {g.map((x, i) => <g key={i} transform={`translate(${x} ${yB})`}><path d={i ? "M0 -16 L-26 -6 L-26 6 L0 16z" : "M0 -16 L26 -6 L26 6 L0 16z"} fill="#111827" /><path d={i ? "M-4 -10 L-24 -4" : "M4 -10 L24 -4"} stroke="#9ca3af" strokeWidth="3" /></g>)}
    <Charges L={L} sPlus={L.bs(batGap(bx)[1])} t={t} on={lit ? 1 : 0} n={14} />
    <Lbl x={730} y={430} text={`${M.e} ${M.n}`} fill="#334155" fs={19} o={slide} />
    <Lbl x={590} y={596} text={M.ok ? "أضاءَ المصباح: مادّةٌ موصلة" : "لم يُضئِ المصباح: مادّةٌ عازلة"} fill={M.ok ? GREEN : RED} fs={20} o={lu > 0.3 && lu < 0.92 ? 1 : 0} />
    {/* the table */}
    <rect x={1010} y={150} width={390} height={Math.max(90, 76 + n * 52)} rx="18" fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
    <text x={1205} y={188} fontSize="24" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">جدولُ ملاحظاتي</text>
    <line x1={1030} y1={214} x2={1380} y2={214} stroke="#e2e8f0" strokeWidth="3" />
    {done.map((d, i) => <g key={d}>
      <text x={1380} y={246 + i * 52} fontSize="20" fontWeight="800" fill={INK} textAnchor="start" dominantBaseline="central">{`${MATS[d].e} ${MATS[d].n}`}</text>
      <rect x={1036} y={226 + i * 52} width={108} height={40} rx="20" fill={MATS[d].ok ? "#dcfce7" : "#fee2e2"} />
      <text x={1090} y={247 + i * 52} fontSize="18" fontWeight="800" fill={MATS[d].ok ? GREEN : RED} textAnchor="middle" dominantBaseline="central">{MATS[d].ok ? "💡 موصلة" : "⚫ عازلة"}</text>
    </g>)}
  </g>;
}

function Cable({ u }: { u: number }) {
  const peel = ease(clamp((u - 0.08) / 0.18)), cx = 880 - 200 * peel, plug = at(u, 0.5);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f1f5f9" />
    {/* the cable: plastic jacket, then bare copper strands */}
    <rect x={190} y={270} width={cx - 190} height={86} rx="14" fill="#dc2626" /><rect x={190} y={280} width={cx - 190} height={16} rx="8" fill="#fca5a5" opacity=".7" />
    <ellipse cx={cx} cy={313} rx={16} ry={43} fill="#b91c1c" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${cx - 4} ${290 + i * 5.5} C${cx + 60} ${284 + i * 7} ${880} ${292 + i * 4} ${920 + (i % 3) * 6} ${296 + i * 4.5}`} stroke={i % 2 ? "#ea580c" : "#fb923c"} strokeWidth="5" fill="none" strokeLinecap="round" opacity={peel > 0.05 ? 1 : 0} />)}
    <Lbl x={430} y={210} text="البلاستيك: مادّةٌ عازلة، يحمينا" fill={RED} fs={20} o={at(u, 0.14)} />
    <Lbl x={830} y={410} text="النحاس: مادّةٌ موصلة، يمرُّ فيه التيّار" fill="#c2410c" fs={20} o={at(u, 0.28)} />
    {/* a plug */}
    <g opacity={plug} transform={`translate(${1170 + (1 - plug) * 60} 330) scale(1.35)`}>
      <rect x={-130} y={-12} width={60} height={24} rx="10" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="3" />
      <path d="M-70 -60 h120 q30 0 30 30 v60 q0 30 -30 30 h-120z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
      <rect x={80} y={-40} width={76} height={18} rx="9" fill="#d1d5db" stroke="#6b7280" strokeWidth="3" /><rect x={80} y={22} width={76} height={18} rx="9" fill="#d1d5db" stroke="#6b7280" strokeWidth="3" />
      <rect x={86} y={-37} width={64} height={5} rx="2" fill="#fff" opacity=".8" /><rect x={86} y={25} width={64} height={5} rx="2" fill="#fff" opacity=".8" />
    </g>
    <Lbl x={1250} y={190} text="الدبّوسان: فلزٌّ موصل" fill="#475569" fs={19} o={at(u, 0.58)} />
    <Lbl x={1170} y={478} text="الغلاف: بلاستيكٌ عازل" fill={RED} fs={19} o={at(u, 0.66)} />
    <Lbl x={800} y={580} text="⚠️ لمسُ الأسلاكِ المكشوفةِ يسبّبُ صدمةً كهربائيّةً خطيرة" fill={INK} fs={20} o={at(u, 0.8)} />
  </g>;
}

function Gloves({ u, t }: { u: number; t: number }) {
  const g = at(u, 0.04), s = at(u, 0.3), p = at(u, 0.5), z = at(u, 0.7);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fef9c3" />
    {/* a rubber glove */}
    <g opacity={g} transform="translate(1150 380) rotate(-8)">
      <rect x={-70} y={60} width={140} height={110} rx="20" fill="#f59e0b" /><rect x={-70} y={60} width={140} height={20} rx="8" fill="#d97706" />
      <rect x={-78} y={-60} width={156} height={140} rx="50" fill="#fbbf24" />
      {[-56, -18, 20, 56].map((x, i) => <rect key={i} x={x - 16} y={-150 + Math.abs(i - 1.5) * 18} width={32} height={110} rx="16" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />)}
      <rect x={70} y={-30} width={32} height={92} rx="16" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" transform="rotate(-35 86 16)" />
      <path d="M-60 -20 q40 20 110 0" stroke="#f59e0b" strokeWidth="4" fill="none" opacity=".6" />
    </g>
    <Lbl x={1150} y={175} text="قفّازاتٌ من المطّاط: عازلة" fill="#b45309" fs={20} o={g} />
    {/* a screwdriver */}
    <g opacity={s} transform="translate(800 400) rotate(-30)">
      <rect x={-150} y={-24} width={130} height={48} rx="22" fill="#dc2626" />{[-130, -105, -80, -55].map((x) => <rect key={x} x={x} y={-24} width={6} height={48} fill="#991b1b" opacity=".5" />)}
      <rect x={-24} y={-26} width={26} height={52} rx="8" fill="#facc15" />
      <rect x={2} y={-6} width={190} height={12} fill="#9ca3af" /><rect x={2} y={-6} width={190} height={4} fill="#e5e7eb" /><path d="M192 -6 L212 -3 L212 3 L192 6z" fill="#6b7280" />
    </g>
    <Lbl x={790} y={210} text="مقبضٌ من البلاستيك" fill={RED} fs={19} o={s} />
    {/* pliers */}
    <g opacity={p} transform="translate(420 400)">
      <path d="M-20 -10 L-150 150 L-120 166 L5 15z" fill="#dc2626" /><path d="M20 -10 L150 150 L120 166 L-5 15z" fill="#dc2626" />
      <path d="M-20 -10 L-36 -120 L-6 -126 L8 -10z" fill="#6b7280" /><path d="M20 -10 L36 -120 L6 -126 L-8 -10z" fill="#9ca3af" />
      <circle cx={0} cy={-6} r="14" fill="#4b5563" stroke="#d1d5db" strokeWidth="3" />
    </g>
    <Lbl x={420} y={210} text="ومقابضُ من المطّاط" fill="#b91c1c" fs={19} o={p} />
    {z > 0 && <g opacity={z}><path d="M640 590 l26 -40 h-16 l16 -34" stroke="#facc15" strokeWidth="6" fill="none" strokeLinejoin="round" opacity={0.5 + 0.5 * Math.sin(t * 20)} />
      <Lbl x={850} y={592} text="لا يلمسُ التيّارَ مباشرة، فيتجنّبُ الصدمةَ الكهربائيّة" fill={GREEN} fs={20} /></g>}
  </g>;
}

function Series({ u, t }: { u: number; t: number }) {
  const x1 = 400, x2 = 1200, yT = 300, yB = 500, bx = 800, s1 = 580, s2 = 1020, sc = 2.1;
  const st = u < 0.2 ? [false, false] : u < 0.42 ? [true, false] : u < 0.62 ? [false, true] : [true, true], lit = st[0] && st[1];
  const L = loop(x1, x2, yT, yB, [bulbGap(640, sc), bulbGap(960, sc)], [swGap(s1), batGap(bx), swGap(s2)]);
  const msg = lit ? "المفتاحانِ مغلقان: يسري التيّار، فيضيءُ المصباحان" : st[0] || st[1] ? "أحدُ المفتاحينِ مفتوح: المسارُ منقطع، فلا يضيءُ أيٌّ منهما" : "المفتاحانِ مفتوحان: لا يسري تيّار";
  return <g>
    <Board x1={x1 - 80} y1={150} x2={x2 + 80} y2={565} />
    {L.runs.map((r, i) => <W key={i} d={r.d} c={r.c} />)}
    <Bat x={bx} y={yB} />
    <BulbAt x={640} y={yT} s={sc} on={lit} /><BulbAt x={960} y={yT} s={sc} on={lit} />
    <SwitchAt x={s1} y={yB} closed={st[0]} /><SwitchAt x={s2} y={yB} closed={st[1]} />
    <Charges L={L} sPlus={L.bs(batGap(bx)[1])} t={t} on={lit ? 1 : 0} n={22} />
    {[[s1, "(١)", st[0]], [s2, "(٢)", st[1]]].map(([x, n, c]) => <Lbl key={n as string} x={x as number} y={560} text={`${n} ${c ? "مغلق" : "مفتوح"}`} fill={c ? GREEN : RED} fs={18} />)}
    <Lbl x={800} y={400} text={msg} fill={lit ? GREEN : RED} fs={19} o={at(u, 0.04)} />
  </g>;
}

/** circuit symbols, drawn round (0, 0) */
const SymBat = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`} stroke={INK} strokeLinecap="round"><line x1={-50} y1={0} x2={-9} y2={0} strokeWidth="5" /><line x1={9} y1={0} x2={50} y2={0} strokeWidth="5" /><line x1={-9} y1={-36} x2={-9} y2={36} strokeWidth="6" /><line x1={9} y1={-18} x2={9} y2={18} strokeWidth="11" /></g>;
const SymBulb = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`} stroke={INK} strokeLinecap="round" fill="none"><line x1={-50} y1={0} x2={-28} y2={0} strokeWidth="5" /><line x1={28} y1={0} x2={50} y2={0} strokeWidth="5" /><circle r="28" strokeWidth="5" fill="#fff" /><path d="M-19 -19 L19 19 M19 -19 L-19 19" strokeWidth="5" /></g>;
const SymSw = ({ s = 1 }: { s?: number }) => <g transform={`scale(${s})`} stroke={INK} strokeLinecap="round"><line x1={-50} y1={0} x2={-24} y2={0} strokeWidth="5" /><line x1={24} y1={0} x2={50} y2={0} strokeWidth="5" /><circle cx={-24} r="6" fill={INK} /><circle cx={24} r="6" fill={INK} /><line x1={-24} y1={0} x2={22} y2={-30} strokeWidth="5" /></g>;
function Symbols({ u }: { u: number }) {
  const rows: [string, ReactElement, ReactElement][] = [
    ["البطّاريّة", <Battery key="b" x={0} y={0} w={110} />, <SymBat key="b" />],
    ["المصباح", <Bulb key="l" x={0} y={-10} on={false} s={1.3} />, <SymBulb key="l" />],
    ["المفتاح", <g key="s" transform="scale(1.6)"><Switch x={0} y={0} closed={false} /></g>, <SymSw key="s" />],
    ["السلك", <W key="w" d="M-60 0 L60 0" c="#dc2626" w={9} />, <line key="w" x1={-50} y1={0} x2={50} y2={0} stroke={INK} strokeWidth="5" strokeLinecap="round" />],
  ];
  const dr = clamp((u - 0.56) / 0.26);
  const seg = (a: number) => clamp(dr * 4 - a);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fff" />
    <defs><pattern id="c3-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0 H0 V30" fill="none" stroke="#e0f2fe" strokeWidth="2" /></pattern></defs>
    <rect x={190} y={138} width={600} height={464} rx="18" fill="url(#c3-grid)" stroke="#bae6fd" strokeWidth="3" />
    {rows.map(([n, pic, sym], i) => { const y = 200 + i * 112, o = at(u, 0.04 + i * 0.12), o2 = at(u, 0.1 + i * 0.12); return <g key={n}>
      <g opacity={o}><text x={1400} y={y} fontSize="24" fontWeight="900" fill={INK} textAnchor="start" dominantBaseline="central">{n}</text><g transform={`translate(1190 ${y})`}>{pic}</g></g>
      <Arrow x1={1100} y1={y} x2={1010} y2={y} c="#94a3b8" w={8} o={o2} />
      <g opacity={o2} transform={`translate(920 ${y})`}>{sym}</g>
    </g>; })}
    {/* the circuit drawn with symbols */}
    <Lbl x={490} y={170} text="أرسمُ الدارةَ بالرموز" fill={PURPLE} fs={20} o={at(u, 0.54)} />
    <g opacity={dr > 0 ? 1 : 0}>
      <path d="M300 300 L440 300" stroke={INK} strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray={`${seg(0)} 2`} opacity={seg(0) > 0 ? 1 : 0} />
      <path d="M540 300 L680 300 L680 410" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${seg(0.6)} 2`} opacity={seg(0.6) > 0 ? 1 : 0} />
      <path d="M680 510 L680 540 L300 540 L300 470" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${seg(1.6)} 2`} opacity={seg(1.6) > 0 ? 1 : 0} />
      <path d="M300 370 L300 300" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${seg(2.8)} 2`} opacity={seg(2.8) > 0 ? 1 : 0} />
      <g transform="translate(490 300)" opacity={seg(0.3) > 0 ? 1 : 0}><SymBulb /></g>
      <g transform="translate(680 460) rotate(90)" opacity={seg(1.2) > 0 ? 1 : 0}><SymSw /></g>
      <g transform="translate(300 420) rotate(90)" opacity={seg(2.4) > 0 ? 1 : 0}><SymBat /></g>
    </g>
    <Lbl x={490} y={585} text="البطّاريّة · المصباح · المفتاح · الأسلاك" fill={INK} fs={18} o={at(u, 0.88)} />
  </g>;
}

const GRADES: [string, string][] = [["A+++", "#00843d"], ["A++", "#2e9e47"], ["A+", "#7cc043"], ["A", "#c8d72e"], ["B", "#f4e31b"], ["C", "#f6a21b"], ["D", "#e63b2e"]];
const Fridge = ({ x, g, o }: { x: number; g: number; o: number }) => <g opacity={o} transform={`translate(${x} 0)`}>
  <rect x={-95} y={170} width={190} height={400} rx="18" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
  <line x1={-95} y1={320} x2={95} y2={320} stroke="#94a3b8" strokeWidth="4" />
  <rect x={62} y={210} width={10} height={80} rx="5" fill="#94a3b8" /><rect x={62} y={350} width={10} height={120} rx="5" fill="#94a3b8" />
  <rect x={-70} y={370} width={110} height={70} rx="8" fill={GRADES[g][1]} /><text x={-15} y={406} fontSize="30" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central" direction="ltr">{GRADES[g][0]}</text>
</g>;
function ELabel({ u }: { u: number }) {
  const card = at(u, 0.04), a = at(u, 0.4), b = at(u, 0.6);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#ecfdf5" />
    <g opacity={card}>
      <rect x={640} y={150} width={320} height={430} rx="18" fill="#fff" stroke="#cbd5e1" strokeWidth="4" />
      <text x={800} y={190} fontSize="22" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">⚡ ملصقُ كفاءةِ الطاقة</text>
      {GRADES.map(([g, c], i) => { const w = (110 + i * 22) * ease(clamp((u - 0.08 - i * 0.03) / 0.08)); return <g key={g}>
        <path d={`M670 ${226 + i * 48} h${w} l18 20 l-18 20 h${-w}z`} fill={c} />
        <text x={684} y={246 + i * 48} fontSize="22" fontWeight="900" fill="#fff" textAnchor="start" dominantBaseline="central" direction="ltr" opacity={w > 60 ? 1 : 0}>{g}</text>
      </g>; })}
      <path d={`M948 ${246} l-22 -14 v28z`} fill={GREEN} opacity={a} /><path d={`M948 ${246 + 5 * 48} l-22 -14 v28z`} fill={RED} opacity={b} />
    </g>
    <Fridge x={1210} g={0} o={a} /><Fridge x={390} g={5} o={b} />
    <Lbl x={1210} y={600} text="كفاءةٌ عالية: طاقةٌ أقلّ 💚" fill={GREEN} fs={19} o={a} />
    <Lbl x={390} y={600} text="كفاءةٌ أقلّ: طاقةٌ أكثر 💸" fill={RED} fs={19} o={b} />
    <Lbl x={800} y={600} text="أقارنُ الملصقاتِ قبلَ الشراء" fill={INK} fs={19} o={at(u, 0.8)} />
  </g>;
}

export function SciInsert3({ p, t, dur }: { p: Sci3Prop; t: number; dur: number }) {
  return <g><Panel /><Phase p={p} t={t} u={clamp(t / Math.max(1.5, dur * 0.88))} /></g>;
}
function Phase({ p, t, u }: { p: Sci3Prop; t: number; u: number }) {
  switch (p.phase) {
    case "flow": return <Flow u={u} t={t} />;
    case "steady": return <Steady u={u} t={t} />;
    case "gap": return <Tester u={u} t={t} mats={p.mats ?? ["copper", "iron", "graphite", "wood", "plastic", "glass"]} />;
    case "wire": return <Cable u={u} />;
    case "gloves": return <Gloves u={u} t={t} />;
    case "series": return <Series u={u} t={t} />;
    case "symbols": return <Symbols u={u} />;
    case "elabel": return <ELabel u={u} />;
    default: return <Simple u={u} t={t} phase={p.phase} />;
  }
}
