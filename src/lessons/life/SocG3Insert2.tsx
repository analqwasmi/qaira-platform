"use client";
/* Grade 3 social studies, term 2, filmed as big inserts of a lesson film (same frame and clock as SciInsert.tsx):
 *   thennow: past and present side by side, row by row: the past card in sepia on the right, the present on the left;
 *   barter:  a farmer and an oil seller swap wheat for oil, no money between them;
 *   belt:    a production line: the product rides a conveyor from station to station (`steps`, right to left);
 *   piggy:   saving: coins drop into a jar week by week, the bars of each week grow, the goal comes closer;
 *   landf:   a panorama from the desert to the ocean; each landform of `hl` gets a ring, its name and its meaning
 *            (desert, plateau, mountain, valley, river, plain, lake, island, ocean);
 *   deadsea: "low" a cut through the land: the Dead Sea far below the level of the sea; "float" its salty water, its
 *            mud and its potash;
 *   pollute: a town and its countryside; each harmful behaviour of `items` appears with its damage (smoke, cars,
 *            litter, burning dumps, felled trees, overgrazing, overhunting, rubbish in the sea).
 * Social studies counts in Arabic-Indic digits like the book. Drawn in SVG on the 1600 × 900 set (panel y 100–640). */
import type React from "react";
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl, lerp, YEL } from "./SciInsert2";
import { AR, Clip, COLS, fitw, Kid, Note } from "./SocG3Insert";

type ET = { e: string; t: string; s?: string };
type LKey = "desert" | "plateau" | "mount" | "valley" | "river" | "plain" | "lake" | "island" | "ocean";
type PKey = "smoke" | "car" | "litter" | "burn" | "trees" | "graze" | "hunt" | "sea";
export type SocG3Prop2 =
  | { kind: "thennow"; rows: { a: ET; b: ET }[]; title?: string }
  | { kind: "barter" }
  | { kind: "belt"; steps: ET[]; title?: string }
  | { kind: "piggy"; weeks: number[]; goal: ET; price: number }
  | { kind: "landf"; hl: LKey[] }
  | { kind: "deadsea"; phase: "low" | "float" }
  | { kind: "pollute"; items: { k: PKey; t: string }[] };
export const SOCG3B_KINDS = ["thennow", "barter", "belt", "piggy", "landf", "deadsea", "pollute"];

const win = (u: number, a: number, b?: number) => at(u, a) * (b === undefined ? 1 : 1 - at(u, b));
const Ring = ({ x, y, rx, ry, t, o, c = YEL }: { x: number; y: number; rx: number; ry: number; t: number; o: number; c?: string }) =>
  o > 0 ? <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth="9" strokeDasharray="22 12" strokeDashoffset={-t * 30} opacity={o * (0.65 + 0.35 * Math.sin(t * 5))} /> : null;

/* ---------------------------------------------------------------- past and present */
function ThenNow({ rows, title, u, t }: { rows: { a: ET; b: ET }[]; title?: string; u: number; t: number }) {
  const n = rows.length, top = 214, bottom = title ? 560 : 600, step = Math.min(110, (bottom - top) / Math.max(1, n - 1 || 1)), span = 0.84 / n;
  const y0 = n === 1 ? 380 : top + ((bottom - top) - step * (n - 1)) / 2;
  const card = (x: number, y: number, it: ET, past: boolean, o: number) => o > 0 && <g opacity={o} transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * ease(o)})`}>
    <rect x={-220} y={-40} width={440} height={80} rx="18" fill={past ? "#f3e8d2" : "#fff"} stroke={past ? "#a16207" : GREEN} strokeWidth="4" strokeDasharray={past ? "10 6" : undefined} />
    <g filter={past ? "url(#g3sepia)" : undefined}><Emo x={180} y={0} s={46}>{it.e}</Emo></g>
    <T x={-20} y={it.s ? -12 : 0} s={fitw(it.t, 340, 24)} c={past ? "#5b4636" : INK} ltr={false}>{it.t}</T>
    {it.s && <T x={-20} y={18} s={fitw(it.s, 340, 17)} c="#78716c" w={700} ltr={false}>{it.s}</T>}
  </g>;
  return <g>
    <defs><filter id="g3sepia"><feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0" /></filter></defs>
    <Pill x={1120} y={150} w={180} h={46} fill="#a16207" fs={24}>الماضي</Pill>
    <Pill x={480} y={150} w={180} h={46} fill={GREEN} fs={24}>الحاضر</Pill>
    <g transform={`translate(800 150) rotate(${(t * 90) % 360})`}><Emo x={0} y={0} s={40}>⏳</Emo></g>
    {rows.map((r, i) => { const a0 = 0.05 + i * span, y = y0 + i * step;
      return <g key={i}>
        {card(1120, y, r.a, true, at(u, a0, 0.05))}
        <Arrow x1={890} y1={y} x2={lerp(890, 712, at(u, a0 + span * 0.3, span * 0.2))} y2={y} c={ORANGE} w={9} o={at(u, a0 + span * 0.3, 0.03)} />
        {card(480, y, r.b, false, at(u, a0 + span * 0.5, 0.05))}
      </g>; })}
    {title && <Note text={title} o={at(u, 0.88)} />}
  </g>;
}

/* ---------------------------------------------------------------- barter */
function Barter({ u, t }: { u: number; t: number }) {
  const sw = ease(clamp((u - 0.36) / 0.22)), arc = Math.sin(sw * Math.PI) * 90;
  const wheat = [lerp(1060, 540, sw), 430 - arc], oil = [lerp(540, 1060, sw), 430 + arc * 0.0 - arc];
  const think = win(u, 0.06, 0.34);
  return <Clip id="g3-barter">
    <rect x={170} y={118} width={1260} height={504} fill="#fef3c7" />
    <rect x={170} y={540} width={1260} height={82} fill="#d6b98c" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${600 + i * 70} 118 h70 v40 q-35 18 -70 0z`} fill={i % 2 ? "#fff" : "#b45309"} />)}
    <Kid x={1160} y={560} c="#15803d" bob={0} />
    <Kid x={440} y={560} c="#7c3aed" bob={0} girl />
    <Pill x={1160} y={598} w={170} h={36} fill="#15803d" fs={20}>المزارع</Pill>
    <Pill x={440} y={598} w={190} h={36} fill={PURPLE} fs={20}>بائعُ الزيت</Pill>
    {/* what each one wants */}
    <g opacity={think}>
      <ellipse cx={1250} cy={250} rx={70} ry={50} fill="#fff" stroke="#cbd5e1" strokeWidth="3" /><circle cx={1200} cy={310} r={10} fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
      <Emo x={1250} y={250} s={50}>🫒</Emo>
      <ellipse cx={350} cy={250} rx={70} ry={50} fill="#fff" stroke="#cbd5e1" strokeWidth="3" /><circle cx={400} cy={310} r={10} fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
      <Emo x={350} y={250} s={50}>🌾</Emo>
    </g>
    <Lbl x={800} y={200} text="المزارعُ يريدُ زيتاً، وبائعُ الزيتِ يريدُ قمحاً" fill="#475569" o={think} />
    <Emo x={wheat[0]} y={wheat[1]} s={70}>🌾</Emo>
    <Emo x={oil[0]} y={oil[1]} s={64}>🫙</Emo>
    {sw > 0.05 && sw < 0.95 && <g><Arrow x1={950} y1={330} x2={650} y2={330} c={ORANGE} w={8} o={0.8} /><Arrow x1={650} y1={520} x2={950} y2={520} c={TEAL} w={8} o={0.8} /></g>}
    <g opacity={at(u, 0.62)}><circle cx={800} cy={420} r={46} fill="#fff" stroke={RED} strokeWidth="5" /><Emo x={800} y={420} s={44}>🪙</Emo><line x1={768} y1={452} x2={832} y2={388} stroke={RED} strokeWidth="7" /></g>
    <Lbl x={800} y={490} text="دونَ نقود" fill={RED} o={at(u, 0.64)} />
    <Note text="المقايضة: تبادلُ سلعةٍ بسلعةٍ أخرى دونَ استعمالِ النقود" y={170} fill={ORANGE} o={at(u, 0.74)} />
  </Clip>;
}

/* ---------------------------------------------------------------- a production line */
function Belt({ steps, title, u, t }: { steps: ET[]; title?: string; u: number; t: number }) {
  const n = steps.length, x0 = 1290, x1 = 310, dx = (x0 - x1) / Math.max(1, n - 1), BY = 430;
  const pos = clamp((u - 0.06) / 0.78) * (n - 1), cur = Math.min(n - 1, Math.round(pos));
  const px = x0 - pos * dx, moving = Math.abs(pos - Math.round(pos)) > 0.08 && pos < n - 1;
  return <g>
    {title && <Pill x={800} y={146} w={title.length * 14 + 80} h={44} fill={INK} fs={23}>{title}</Pill>}
    <rect x={220} y={BY + 26} width={1160} height={34} rx="17" fill="#334155" />
    {Array.from({ length: 30 }, (_, i) => { const x = 230 + ((i * 40 - t * 60) % 1200 + 1200) % 1200; return <rect key={i} x={x} y={BY + 30} width={14} height={26} rx="3" fill="#64748b" />; })}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={250 + i * 100} cy={BY + 78} r={14} fill="#475569" stroke="#1e293b" strokeWidth="3" />)}
    {steps.map((s, i) => { const x = x0 - i * dx, o = at(u, 0.02 + i * 0.04), hot = i === cur, done = i < cur || (i === cur && !moving);
      return <g key={i} opacity={o}>
        <rect x={x - 74} y={BY - 190} width={148} height={130} rx="16" fill={hot ? "#fef9c3" : "#fff"} stroke={hot ? YEL : COLS[i % COLS.length]} strokeWidth={hot ? 6 : 4} />
        <Emo x={x} y={BY - 125} s={62}>{s.e}</Emo>
        <rect x={x - 8} y={BY - 60} width={16} height={60} fill="#94a3b8" />
        <circle cx={x + 50} cy={BY - 172} r={14} fill={COLS[i % COLS.length]} /><text x={x + 50} y={BY - 171} fontSize="16" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">{AR(i + 1)}</text>
        <Pill x={x} y={BY + 140} w={Math.min(dx - 10, s.t.length * 13 + 40)} h={40} fill={done ? COLS[i % COLS.length] : "#94a3b8"} fs={fitw(s.t, Math.min(dx - 10, 220) - 20, 20)}>{s.t}</Pill>
      </g>; })}
    <g transform={`translate(${px} ${BY + (moving ? -Math.abs(Math.sin(t * 10)) * 6 : 0)})`} opacity={at(u, 0.04)}>
      <circle r={38} fill="#fff" stroke={ORANGE} strokeWidth="5" /><Emo x={0} y={0} s={46}>{steps[cur].e}</Emo>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- saving */
/** a sum of dinars, counted the Arabic way */
const jd = (n: number) => `${AR(n)} ${n === 1 ? "دينار" : n === 2 ? "ديناران" : n >= 3 && n <= 10 ? "دنانير" : "ديناراً"}`;
function Piggy({ weeks, goal, price, u, t }: { weeks: number[]; goal: ET; price: number; u: number; t: number }) {
  const n = weeks.length, f = clamp((u - 0.06) / 0.7) * n, total = weeks.reduce((a, w, i) => a + w * clamp(f - i), 0), max = Math.max(...weeks);
  const coins = Math.floor(total), fill = clamp(total / price);
  return <g>
    <Pill x={800} y={146} w={560} h={44} fill={TEAL} fs={22}>الادّخار: أحتفظُ بجزءٍ من مالي لأستعملَه في المستقبل</Pill>
    {/* the jar */}
    <path d="M1130 230 h180 q14 0 14 14 v300 q0 40 -40 40 h-142 q-40 0 -40 -40 v-300 q0 -14 14 -14z" fill="#e0f2fe" fillOpacity=".6" stroke="#64748b" strokeWidth="5" />
    <rect x={1150} y={214} width={140} height={22} rx="6" fill="#94a3b8" /><rect x={1194} y={218} width={52} height={10} rx="4" fill="#334155" />
    {Array.from({ length: Math.min(coins, 40) }, (_, i) => <ellipse key={i} cx={1170 + (i % 5) * 26 + (Math.floor(i / 5) % 2) * 13} cy={566 - Math.floor(i / 5) * 18} rx={14} ry={7} fill="#facc15" stroke="#a16207" strokeWidth="2" />)}
    {f > 0 && f < n && <g transform={`translate(1220 ${200 + ((t * 260) % 140)})`}><ellipse rx={14} ry={7} fill="#facc15" stroke="#a16207" strokeWidth="2" /></g>}
    <T x={1220} y={608} s={22} c={INK} ltr={false}>{`في الحصّالة: ${jd(Math.round(total))}`}</T>
    {/* weekly bars */}
    {weeks.map((w, i) => { const g = clamp(f - i), h = (w / max) * 200 * g, x = 960 - i * 120;
      return <g key={i}>
        <rect x={x - 36} y={500 - h} width={72} height={h} rx="8" fill={COLS[i % COLS.length]} />
        {g > 0.6 && <T x={x} y={486 - h} s={20} c={INK} ltr={false}>{AR(w)}</T>}
        <T x={x} y={524} s={17} c="#475569" w={700} ltr={false}>{`الأسبوع ${AR(i + 1)}`}</T>
      </g>; })}
    <line x1={500} y1={500} x2={1010} y2={500} stroke="#94a3b8" strokeWidth="3" />
    {/* the goal */}
    <g opacity={at(u, 0.04)}>
      <rect x={200} y={200} width={250} height={150} rx="18" fill="#fff" stroke={ORANGE} strokeWidth="4" />
      <Emo x={325} y={250} s={56}>{goal.e}</Emo>
      <T x={325} y={302} s={21} c={INK} ltr={false}>{goal.t}</T>
      <T x={325} y={330} s={18} c="#475569" w={700} ltr={false}>{`ثمنُها ${jd(price)}`}</T>
      <rect x={210} y={372} width={230} height={22} rx="11" fill="#e5e7eb" /><rect x={210} y={372} width={230 * fill} height={22} rx="11" fill={fill >= 1 ? GREEN : ORANGE} />
    </g>
    {fill >= 1 && <Note text="وصلتُ إلى هدفي بالادّخار!" y={600} o={at(u, 0.82)} />}
  </g>;
}

/* ---------------------------------------------------------------- landforms of the Earth */
const LF: Record<LKey, { n: string; d: string; x: number; y: number; r: [number, number] }> = {
  desert: { n: "الصحراء", d: "الصحراء: منطقةٌ قليلةُ الأمطار", x: 270, y: 470, r: [110, 70] },
  plateau: { n: "الهضبة", d: "الهضبة: أرضٌ مرتفعةٌ سطحُها مستوٍ", x: 468, y: 330, r: [110, 60] },
  mount: { n: "الجبل", d: "الجبل: منطقةٌ مرتفعةٌ لها قمّةٌ بارزة", x: 640, y: 300, r: [100, 130] },
  valley: { n: "الوادي", d: "الوادي: منطقةٌ منخفضةٌ ضيّقةٌ بينَ جبلين", x: 752, y: 450, r: [56, 50] },
  river: { n: "النهر", d: "النهر: مجرى مائيٌّ يتدفّقُ من المرتفعِ إلى المنخفض", x: 960, y: 560, r: [0, 0] },
  plain: { n: "السهل", d: "السهل: أرضٌ منبسطةٌ ممتدّة", x: 1060, y: 490, r: [120, 46] },
  lake: { n: "البحيرة", d: "البحيرة: مياهٌ تحيطُ بها اليابسةُ من جميعِ الجهات", x: 1000, y: 588, r: [96, 34] },
  island: { n: "الجزيرة", d: "الجزيرة: يابسةٌ يحيطُ بها الماءُ من جميعِ الجهات", x: 1300, y: 500, r: [70, 40] },
  ocean: { n: "المحيط", d: "المحيط: أكبرُ أشكالِ المسطّحاتِ المائيّة", x: 1350, y: 570, r: [100, 60] },
};
function LandF({ hl, u, t }: { hl: LKey[]; u: number; t: number }) {
  const n = hl.length, span = 0.86 / n, cur = Math.min(n - 1, Math.floor(clamp((u - 0.04) / 0.86) * n));
  const k = hl[cur], ko = u > 0.04 ? 1 : 0;
  return <Clip id="g3-landf">
    <defs><linearGradient id="g3lf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc" /><stop offset="1" stopColor="#e0f2fe" /></linearGradient></defs>
    <rect x={170} y={118} width={1260} height={504} fill="url(#g3lf-sky)" />
    <circle cx={1060} cy={200} r={40} fill="#fde047" />
    {[0, 1].map((i) => <ellipse key={i} cx={((360 + i * 520 + t * 12) % 1300) + 150} cy={180 + i * 30} rx={70} ry={20} fill="#fff" opacity=".9" />)}
    {/* desert */}
    <path d="M170 480 Q230 440 290 470 Q340 450 390 480 V622 H170z" fill="#fcd34d" /><path d="M170 520 Q260 490 330 520 Q370 505 400 520 V622 H170z" fill="#f59e0b" opacity=".6" />
    <Emo x={260} y={470} s={46}>🐪</Emo><Emo x={350} y={445} s={36}>🌴</Emo>
    {/* plateau */}
    <path d="M380 482 L420 316 L520 312 L560 482z" fill="#b45309" /><path d="M420 316 L520 312 L512 330 L428 334z" fill="#d6a46b" />
    {/* mountains and the valley between them */}
    <path d="M540 482 L640 196 L752 470 L860 246 L960 482z" fill="#92400e" />
    <path d="M640 196 L612 276 L640 262 L664 282z" fill="#fff" /><path d="M860 246 L838 304 L860 292 L880 306z" fill="#fff" />
    <path d="M730 472 Q752 440 774 472z" fill="#65a30d" />
    {/* plain with the lake */}
    <rect x={940} y={470} width={250} height={152} fill="#86efac" />
    {Array.from({ length: 5 }, (_, i) => <line key={i} x1={960} y1={500 + i * 22} x2={1180} y2={500 + i * 22} stroke="#4ade80" strokeWidth="6" />)}
    <ellipse cx={1000} cy={588} rx={74} ry={22} fill="#38bdf8" stroke="#0ea5e9" strokeWidth="3" />
    {/* the river from the mountains to the ocean */}
    <path d="M752 470 Q820 520 900 520 Q980 520 1040 540 Q1120 566 1200 556" stroke="#0ea5e9" strokeWidth="14" fill="none" strokeLinecap="round" />
    <path d="M752 470 Q820 520 900 520 Q980 520 1040 540 Q1120 566 1200 556" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="14 18" strokeDashoffset={-t * 40} opacity=".8" />
    {/* the coast and the ocean with its island */}
    <rect x={1186} y={466} width={20} height={156} fill="#fde68a" />
    <rect x={1200} y={470} width={230} height={152} fill="#1d4ed8" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${1210 + ((t * 30 + i * 70) % 200)} ${520 + i * 30} q12 -8 24 0 t24 0`} stroke="#93c5fd" strokeWidth="3" fill="none" />)}
    <ellipse cx={1300} cy={496} rx={46} ry={14} fill="#fde68a" /><Emo x={1300} y={470} s={36}>🌴</Emo>
    <Emo x={1390 - ((t * 10) % 60)} y={548} s={40}>🚢</Emo>
    {/* names of what was shown already, ring and meaning of the current one */}
    {hl.map((key, i) => { const L = LF[key], o = i <= cur && u > 0.04 + i * span ? 1 : 0;
      return o > 0 && <Pill key={key} x={L.x} y={key === "river" ? L.y + 40 : L.y - L.r[1] - 16} w={L.n.length * 14 + 40} h={34} fill={i === cur ? ORANGE : "#475569"} fs={19}>{L.n}</Pill>; })}
    {ko > 0 && LF[k].r[0] > 0 && <Ring x={LF[k].x} y={LF[k].y} rx={LF[k].r[0]} ry={LF[k].r[1]} t={t} o={1} />}
    {ko > 0 && <Pill x={800} y={150} w={LF[k].d.length * 13 + 70} h={46} fill={ORANGE} fs={23}>{LF[k].d}</Pill>}
  </Clip>;
}

/* ---------------------------------------------------------------- the Dead Sea */
function DeadSea({ phase, u, t }: { phase: "low" | "float"; u: number; t: number }) {
  if (phase === "low") {
    const lv = at(u, 0.1), drop = at(u, 0.4);
    return <Clip id="g3-dslow">
      <rect x={170} y={118} width={1260} height={504} fill="#e0f2fe" />
      {/* the Mediterranean at sea level, the western heights, the rift, the Jordanian heights */}
      <path d="M170 300 H330 L420 230 L520 200 L600 250 L700 470 L740 520 L960 520 L1000 470 L1100 220 L1220 180 L1330 200 L1430 190 V622 H170z" fill="#c08a4f" />
      <path d="M170 300 H330 L420 230 L520 200 L600 250 L700 470 L740 520 L960 520 L1000 470 L1100 220 L1220 180 L1330 200 L1430 190" stroke="#7c4a1e" strokeWidth="4" fill="none" />
      <rect x={170} y={300} width={170} height={60} fill="#2563eb" /><T x={255} y={330} s={18} c="#fff" ltr={false}>البحرُ المتوسّط</T>
      <path d="M736 520 L964 520 L958 528 L742 528z" fill="#5eead4" /><rect x={742} y={500} width={216} height={22} fill="#2dd4bf" opacity=".9" />
      <line x1={170} y1={300} x2={1430} y2={300} stroke={RED} strokeWidth="4" strokeDasharray="16 10" opacity={lv} />
      <Lbl x={1250} y={272} text="مستوى سطحِ البحر" fill={RED} o={lv} />
      <Arrow x1={850} y1={304} x2={850} y2={lerp(304, 494, drop)} c={ORANGE} w={9} o={drop} />
      <Pill x={850} y={580} w={330} h={44} fill="#0f766e" fs={22} o={at(u, 0.5)}>البحرُ الميّت</Pill>
      <Note text="البحرُ الميّت: أخفضُ بقعةٍ على سطحِ الأرض" y={160} o={at(u, 0.62)} />
      <Emo x={1220} y={150} s={30}>🇯🇴</Emo><Lbl x={1220} y={226} text="الأردنّ" fill="#7c4a1e" o={at(u, 0.04)} />
    </Clip>;
  }
  const tags: [string, string, number, number, number][] = [
    ["🧂", "مياهُه شديدةُ الملوحة", 0.08, 1180, 210],
    ["🐟", "لا تعيشُ فيه كائناتٌ حيّة", 0.3, 1180, 290],
    ["🏺", "طينُه علاجيّ", 0.52, 1180, 370],
    ["🏭", "نستخرجُ منه البوتاس", 0.72, 1180, 450],
  ];
  return <Clip id="g3-dsfloat">
    <rect x={170} y={118} width={1260} height={504} fill="#fde68a" />
    <path d="M170 260 Q400 200 640 250 Q900 300 1430 220 V622 H170z" fill="#d6a46b" />
    <rect x={170} y={360} width={760} height={262} fill="#2dd4bf" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + ((t * 25 + i * 190) % 700)} ${400 + i * 40} q14 -8 28 0 t28 0`} stroke="#ccfbf1" strokeWidth="3" fill="none" />)}
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={210 + i * 80} cy={366} rx={30} ry={8} fill="#fff" opacity=".85" />)}
    {/* someone floating on his back reading */}
    <g transform={`translate(560 ${430 + Math.sin(t * 1.5) * 5})`}>
      <ellipse cx={0} cy={6} rx={110} ry={16} fill="#0d9488" opacity=".35" />
      <rect x={-90} y={-14} width={150} height={26} rx="13" fill="#2563eb" /><rect x={50} y={-12} width={60} height={14} rx="7" fill="#f1c27d" />
      <circle cx={-104} cy={-8} r={22} fill="#f1c27d" /><path d="M-124 -14 Q-110 -34 -88 -22" stroke="#3b2314" strokeWidth="8" fill="none" />
      <g transform="translate(-60 -46) rotate(-8)"><rect x={-34} y={-22} width={68} height={44} rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />{[0, 1, 2].map((k) => <line key={k} x1={-26} y1={-10 + k * 10} x2={26} y2={-10 + k * 10} stroke="#94a3b8" strokeWidth="2" />)}</g>
    </g>
    {tags.map(([e, s, a, x, y], i) => <g key={i} opacity={at(u, a)}>
      <rect x={x - 220} y={y - 32} width={440} height={64} rx="18" fill="#fff" stroke={COLS[i]} strokeWidth="4" />
      <Emo x={x + 180} y={y} s={36}>{e}</Emo><T x={x - 20} y={y} s={fitw(s, 330, 23)} c={INK} ltr={false}>{s}</T>
      {i === 1 && <line x1={x + 160} y1={y + 20} x2={x + 200} y2={y - 20} stroke={RED} strokeWidth="5" />}
    </g>)}
  </Clip>;
}

/* ---------------------------------------------------------------- harmful behaviours */
const PP: Record<PKey, [number, number]> = { smoke: [330, 300], car: [560, 520], litter: [770, 560], burn: [930, 470], trees: [1110, 400], graze: [990, 590], hunt: [1150, 220], sea: [1320, 540] };
function Pollute({ items, u, t }: { items: { k: PKey; t: string }[]; u: number; t: number }) {
  const n = items.length, span = 0.86 / n;
  const shown = (k: PKey) => { const i = items.findIndex((x) => x.k === k); return i < 0 ? 0 : at(u, 0.04 + i * span, 0.06); };
  const dirty = (shown("smoke") + shown("car") + shown("burn")) / 3;
  const sky = `rgb(${Math.round(lerp(186, 148, dirty))},${Math.round(lerp(230, 148, dirty))},${Math.round(lerp(253, 150, dirty))})`;
  const cur = Math.min(n - 1, Math.floor(clamp((u - 0.04) / 0.86) * n));
  const puff = (x: number, y: number, o: number, c = "#57534e") => Array.from({ length: 6 }, (_, i) => { const f = (t * 0.25 + i / 6) % 1;
    return <circle key={i} cx={x + Math.sin(f * 6 + i) * 24 + f * 60} cy={y - f * 170} r={16 + f * 34} fill={c} opacity={o * (1 - f) * 0.55} />; });
  return <Clip id="g3-pollute">
    <rect x={170} y={118} width={1260} height={504} fill={sky} />
    <rect x={170} y={470} width={1050} height={152} fill="#86efac" />
    {/* town */}
    <rect x={190} y={300} width={110} height={170} fill="#cbd5e1" /><rect x={420} y={330} width={90} height={140} fill="#e2e8f0" />
    <rect x={290} y={360} width={140} height={110} fill="#94a3b8" /><rect x={310} y={250} width={26} height={110} fill="#64748b" /><rect x={360} y={270} width={26} height={90} fill="#64748b" />
    {puff(323, 250, shown("smoke"))}{puff(373, 270, shown("smoke"))}
    <rect x={170} y={500} width={560} height={50} fill="#4b5563" />
    <g transform={`translate(${560 + Math.sin(t) * 20} 508)`} opacity={Math.max(0.0001, shown("car"))}><Emo x={0} y={14} s={48}>🚗</Emo>{puff(-40, 20, shown("car"), "#6b7280")}</g>
    {/* litter */}
    <g opacity={shown("litter")}><Emo x={740} y={572} s={30}>🥤</Emo><Emo x={780} y={586} s={30}>🛍️</Emo><Emo x={812} y={566} s={28}>🧃</Emo><Emo x={760} y={600} s={26}>📰</Emo></g>
    {/* burning dump */}
    <g opacity={shown("burn")}><path d="M870 500 L990 500 L960 470 L900 470z" fill="#78716c" /><Emo x={930} y={462} s={46}>🔥</Emo>{puff(930, 440, shown("burn"), "#292524")}</g>
    {/* the forest: trees, and stumps when they are cut */}
    {[0, 1, 2, 3].map((i) => { const x = 1050 + i * 45, cut = shown("trees") > 0 && i % 2 === 0;
      return cut ? <rect key={i} x={x - 10} y={448} width={20} height={22} fill="#92400e" /> : <g key={i}><rect x={x - 6} y={420} width={12} height={50} fill="#92400e" /><circle cx={x} cy={404} r={28} fill="#16a34a" /></g>; })}
    <g opacity={shown("trees")}><Emo x={1160} y={440} s={40}>🪓</Emo></g>
    {/* sheep on bare ground */}
    <g opacity={shown("graze")}><ellipse cx={990} cy={592} rx={110} ry={20} fill="#d6b98c" /><Emo x={950} y={580} s={34}>🐑</Emo><Emo x={1010} y={588} s={34}>🐑</Emo><Emo x={1060} y={578} s={34}>🐑</Emo></g>
    {/* overhunting */}
    <g opacity={shown("hunt")}><Emo x={1100 + Math.sin(t * 3) * 20} y={200} s={30}>🐦</Emo><Emo x={1190 - Math.sin(t * 3) * 20} y={240} s={30}>🐦</Emo><Emo x={1250} y={300} s={40}>🏹</Emo></g>
    {/* the sea */}
    <rect x={1220} y={470} width={210} height={152} fill={shown("sea") > 0 ? "#4b6b5c" : "#2563eb"} />
    <g opacity={shown("sea")}><Emo x={1270} y={520} s={28}>🛢️</Emo><Emo x={1330} y={570} s={28}>🛍️</Emo><Emo x={1380} y={520} s={30}>🐟</Emo><line x1={1365} y1={535} x2={1395} y2={505} stroke={RED} strokeWidth="4" /></g>
    {/* the current behaviour */}
    {u > 0.04 && (() => { const it = items[cur], [x, y] = PP[it.k];
      return <g><Ring x={x} y={y} rx={86} ry={60} t={t} o={1} c={RED} /><Pill x={800} y={152} w={it.t.length * 13 + 70} h={46} fill={RED} fs={23}>{it.t}</Pill></g>; })()}
  </Clip>;
}

export function SocG3Insert2({ p, t, dur }: { p: SocG3Prop2; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  let body: React.ReactElement;
  switch (p.kind) {
    case "thennow": body = <ThenNow rows={p.rows} title={p.title} u={u} t={t} />; break;
    case "barter": body = <Barter u={u} t={t} />; break;
    case "belt": body = <Belt steps={p.steps} title={p.title} u={u} t={t} />; break;
    case "piggy": body = <Piggy weeks={p.weeks} goal={p.goal} price={p.price} u={u} t={t} />; break;
    case "landf": body = <LandF hl={p.hl} u={u} t={t} />; break;
    case "deadsea": body = <DeadSea phase={p.phase} u={u} t={t} />; break;
    default: body = <Pollute items={p.items} u={u} t={t} />;
  }
  return <g><Panel />{body}</g>;
}
