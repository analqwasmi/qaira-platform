"use client";
/* Science filmed as big inserts of a lesson film, term 2, part three: natural resources (same frame and clock as
 * SciInsert.tsx).
 *   earth: "fossil"   ancient sea life sinks, is buried under layers, heat and pressure make oil and gas, a pump
 *                     brings it up;
 *          "climate"  smoke from cars and factories warms the air (a thermometer rises), dry cracked land and melting
 *                     ice, acid rain on a tree and a wall;
 *          "pie"      a pie of ten equal parts: each sector of `data` colours its share, the biggest is named;
 *          "water"    three quarters of the Earth is water; salty seas against a little fresh water;
 *          "wcycle"   the water cycle over a landscape: evaporation, condensation, wind, rain and snow, run-off and
 *                     ground water;
 *          "minerals" gold, gypsum, quartz and graphite and what we make from each;
 *          "rocks"    a magnifier over granite (three minerals), stones for building, Petra's rose sandstone;
 *          "recycle"  an old computer at the recycling plant: gold, silver, copper and lead from its chips;
 *          "boil"     tap water and salt water boiled dry: salt is left in the second beaker;
 *          "health"   the more polluting gas in the air, the worse the symptoms (a rising staircase). */
import type { ReactElement } from "react";
import { clamp, ease, Panel } from "./MulInsert";
import { GREEN, INK, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl, lerp } from "./SciInsert2";

type Slice = { e: string; t: string; n: number; c: string };
export type Sci4Prop = { kind: "earth"; phase: "fossil" | "climate" | "pie" | "water" | "wcycle" | "minerals" | "rocks" | "recycle" | "boil" | "health"; data?: Slice[]; title?: string };
export const SCI4_KINDS = ["earth"];
const AR = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

/* ---------------------------------------------------------------- fossil fuel */
function Fossil({ u, t }: { u: number; t: number }) {
  const die = clamp((u - 0.18) / 0.14), lay = clamp((u - 0.3) / 0.24), dry = at(u, 0.52, 0.08), cook = clamp((u - 0.56) / 0.16), pump = at(u, 0.74);
  const LAY = ["#d6b98c", "#b98d5a", "#e3c99a", "#a87a4a", "#cfae7c"], H = 52, base = 540, nl = Math.round(lay * 5 * 100) / 100;
  const top = base - Math.min(5, nl) * H;
  return <g>
    <defs>
      <linearGradient id="e4-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#0c4a6e" /></linearGradient>
      <linearGradient id="e4-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bae6fd" /><stop offset="1" stopColor="#f0f9ff" /></linearGradient>
    </defs>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="url(#e4-sky)" />
    <rect x={170} y={118} width={1260} height={base - 118} fill="url(#e4-sea)" opacity={1 - dry} />
    {/* bedrock */}
    <rect x={170} y={base + 46} width={1260} height={622 - base - 46} fill="#6b5a4a" />
    {/* the layer of the dead: turns into oil */}
    <rect x={170} y={base} width={1260} height={46} fill={cook > 0 ? `rgb(${lerp(74, 20, cook)},${lerp(85, 20, cook)},${lerp(46, 25, cook)})` : "#4a552e"} opacity={die} />
    {cook > 0 && Array.from({ length: 24 }, (_, i) => <ellipse key={i} cx={190 + i * 52} cy={base + 22 + Math.sin(i) * 8} rx={14} ry={8} fill="#0b0b0b" opacity={cook} />)}
    {cook > 0.4 && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={240 + i * 150} cy={base + 10 - ((t * 20 + i * 9) % 18)} r={6} fill="#e2e8f0" opacity={0.7 * cook} />)}
    {/* the layers of sand and mud */}
    {LAY.map((c, i) => { const f = clamp(nl - i); return f > 0 && <rect key={i} x={170} y={base - (i + 1) * H + (1 - f) * H} width={1260} height={H * f} fill={c} stroke="#7c5a3a" strokeOpacity=".25" />; })}
    {dry > 0 && <rect x={170} y={top - 14} width={1260} height={16} fill="#65a30d" opacity={dry} />}
    {/* sea life, alive then sinking */}
    {u < 0.62 && Array.from({ length: 16 }, (_, i) => { const x0 = 230 + ((i * 83) % 1150) + Math.sin(t + i) * 14, y0 = 180 + ((i * 59) % 260), y = lerp(y0, base - 6, ease(clamp(die * 1.3 - (i % 4) * 0.08))), o = 1 - lay * 1.6;
      return o > 0 && <g key={i} opacity={o}>{i % 3 === 0 ? <Emo x={x0} y={y} s={34}>🐟</Emo> : i % 3 === 1 ? <circle cx={x0} cy={y} r="10" fill="#4ade80" stroke="#15803d" strokeWidth="3" /> : <Emo x={x0} y={y} s={30}>🐚</Emo>}</g>; })}
    {/* heat and pressure */}
    {cook > 0 && cook < 1 && [400, 800, 1200].map((x) => <Arrow key={x} x1={x} y1={top + 20} x2={x} y2={top + 120} c="#7c2d12" w={9} o={0.8} />)}
    {/* the pump */}
    <g opacity={pump}>
      <line x1={1150} y1={top - 6} x2={1150} y2={base + 20} stroke="#334155" strokeWidth="10" />
      <line x1={1150} y1={top - 6} x2={1150} y2={base + 20} stroke="#111827" strokeWidth="5" strokeDasharray="10 12" strokeDashoffset={t * 40} />
      <path d={`M1100 ${top - 6} L1150 ${top - 110} L1200 ${top - 6}`} stroke="#475569" strokeWidth="8" fill="none" />
      <g transform={`rotate(${Math.sin(t * 2) * 12} 1150 ${top - 110})`}><rect x={1040} y={top - 122} width={230} height={22} rx="6" fill="#f59e0b" /><path d={`M1262 ${top - 122} q22 10 0 40 v-40z`} fill="#f59e0b" /></g>
      <rect x={1000} y={top - 40} width={70} height={36} rx="6" fill="#dc2626" />
    </g>
    <Lbl x={800} y={152} text="قبلَ ملايينِ السنين: نباتاتٌ وحيواناتٌ في البحر" fill="#0369a1" fs={20} o={at(u, 0.02) * (1 - at(u, 0.2))} />
    <Lbl x={800} y={152} text="ماتتْ، وغطّتْها طبقاتُ الرملِ والطين" fill="#92400e" fs={20} o={at(u, 0.22) * (1 - at(u, 0.52))} />
    <Lbl x={700} y={152} text="حرارةٌ وضغطٌ عبرَ ملايينِ السنين: نفطٌ وغازٌ طبيعيّ" fill="#7c2d12" fs={20} o={at(u, 0.56) * (1 - at(u, 0.74))} />
    <Lbl x={640} y={152} text="يستخرجُه الإنسانُ بحفرِ الآبارِ والمضخّات" fill={INK} fs={20} o={at(u, 0.76)} />
    <Lbl x={500} y={604} text="الوقودُ الأحفوريّ: الفحمُ الحجريّ · النفط · الغازُ الطبيعيّ" fill="#111827" fs={18} o={at(u, 0.86)} />
  </g>;
}

/* ---------------------------------------------------------------- climate change */
function Climate({ u, t }: { u: number; t: number }) {
  const sm = at(u, 0.04), haze = clamp((u - 0.2) / 0.2), temp = clamp((u - 0.25) / 0.3), eff = at(u, 0.5), acid = at(u, 0.7), G = 520;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill={`rgb(${lerp(224, 214, haze)},${lerp(242, 211, haze)},${lerp(254, 209, haze)})`} />
    <path d="M170 200 Q800 120 1430 200 L1430 118 L170 118z" fill="#78716c" opacity={haze * 0.45} />
    <rect x={170} y={G} width={1260} height={102} fill="#a3a3a3" /><rect x={170} y={G} width={1260} height={10} fill="#737373" />
    {/* factory and cars */}
    <rect x={240} y={G - 130} width={220} height={130} fill="#57534e" /><rect x={280} y={G - 260} width={34} height={130} fill="#78716c" /><rect x={370} y={G - 230} width={34} height={100} fill="#78716c" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={262 + i * 50} y={G - 96} width={28} height={30} fill="#fde68a" opacity=".8" />)}
    {[[297, G - 260], [387, G - 230], [560, G - 30]].map(([x, y], k) => Array.from({ length: 6 }, (_, i) => { const f = ((t * 0.35 + i / 6) % 1); return <circle key={`${k}-${i}`} cx={x + f * 120 + Math.sin(i + t) * 10} cy={y - f * 220} r={18 + f * 40} fill="#57534e" opacity={sm * (1 - f) * 0.55} />; }))}
    <g transform={`translate(${520 + Math.sin(t * 0.8) * 8} ${G - 10})`}><rect x={0} y={-44} width={130} height={36} rx="10" fill="#2563eb" /><rect x={26} y={-70} width={70} height={30} rx="8" fill="#3b82f6" /><circle cx={30} cy={-6} r={14} fill="#111827" /><circle cx={104} cy={-6} r={14} fill="#111827" /></g>
    <Lbl x={400} y={152} text="حرقُ الوقودِ الأحفوريّ: غازاتٌ تلوّثُ الهواء" fill="#44403c" fs={19} o={sm} />
    {/* thermometer */}
    <g opacity={at(u, 0.24)}>
      <rect x={1330} y={190} width={40} height={280} rx="20" fill="#fff" stroke="#94a3b8" strokeWidth="4" /><circle cx={1350} cy={480} r={34} fill="#dc2626" />
      <rect x={1340} y={470 - lerp(80, 250, temp)} width={20} height={lerp(80, 250, temp)} rx="10" fill="#dc2626" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={1370} y1={240 + i * 60} x2={1384} y2={240 + i * 60} stroke="#64748b" strokeWidth="3" />)}
    </g>
    <Lbl x={1180} y={152} text="ترتفعُ حرارةُ سطحِ الأرض" fill={RED} fs={19} o={at(u, 0.3)} />
    {/* effects: dry land and melting ice */}
    <g opacity={eff}>
      <rect x={1000} y={210} width={260} height={130} rx="14" fill="#d6a76c" /><path d="M1020 250 l40 20 l-10 30 l50 10 M1120 230 l-10 40 l40 30 l30 -20 M1180 300 l40 20" stroke="#78350f" strokeWidth="4" fill="none" />
      <rect x={1000} y={360} width={260} height={130} rx="14" fill="#bae6fd" /><path d={`M1040 ${450 + temp * 10} l40 -60 l60 10 l50 -40 l30 90z`} fill="#f8fafc" stroke="#7dd3fc" strokeWidth="3" />
      {[0, 1, 2].map((i) => <circle key={i} cx={1080 + i * 50} cy={470 + ((t * 30 + i * 7) % 16)} r="5" fill="#0ea5e9" />)}
      <Lbl x={1130} y={510} text="تغيّرُ المناخ: جفافٌ، وذوبانُ الجليد" fill="#b45309" fs={18} />
    </g>
    {/* acid rain */}
    <g opacity={acid}>
      <ellipse cx={810} cy={240} rx={130} ry={50} fill="#57534e" /><ellipse cx={740} cy={250} rx={70} ry={40} fill="#57534e" /><ellipse cx={880} cy={252} rx={70} ry={38} fill="#57534e" />
      {Array.from({ length: 14 }, (_, i) => { const y = 290 + ((t * 260 + i * 37) % 200); return <line key={i} x1={700 + i * 16} y1={y} x2={696 + i * 16} y2={y + 18} stroke="#65a30d" strokeWidth="4" strokeLinecap="round" />; })}
      <rect x={740} y={G - 30} width={16} height={30} fill="#78350f" /><circle cx={748} cy={G - 60} r={40} fill="#a16207" opacity=".8" />
      <rect x={830} y={G - 120} width={110} height={120} fill="#e7e5e4" stroke="#a8a29e" strokeWidth="3" /><path d="M850 400 v40 M880 410 v50 M910 405 v30" stroke="#65a30d" strokeWidth="5" opacity=".6" />
      <Lbl x={820} y={590} text="المطرُ الملوّث: يؤذي الكائناتِ الحيّةَ والمباني" fill="#3f6212" fs={19} />
    </g>
  </g>;
}

/* ---------------------------------------------------------------- pie of ten parts */
function Pie({ u, data, title }: { u: number; data: Slice[]; title?: string }) {
  const cx = 560, cy = 370, r = 200, tot = data.reduce((a, d) => a + d.n, 0) || 10, big = data.reduce((b, d, i) => (d.n > data[b].n ? i : b), 0);
  const pt = (k: number, rr = r) => { const a = -Math.PI / 2 + (k / tot) * Math.PI * 2; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
  const sl = (k: number) => { const [x1, y1] = pt(k), [x2, y2] = pt(k + 1); return `M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}z`; };
  let k0 = 0;
  const owner = data.flatMap((d, i) => Array.from({ length: d.n }, () => i));
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fff" />
    {title && <Lbl x={800} y={152} text={title} fill={INK} fs={21} />}
    {owner.map((i, k) => { const f = clamp((u - 0.12 - k * 0.05) / 0.04); return <path key={k} d={sl(k)} fill={f > 0 ? data[i].c : "#f1f5f9"} opacity={f > 0 ? 0.35 + 0.65 * f : 1} stroke="#fff" strokeWidth="4" />; })}
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth="3" opacity={at(u, 0.02)} />
    {data.map((d, i) => { const s = k0; k0 += d.n; const done = at(u, 0.12 + (s + d.n) * 0.05), y = 230 + i * 86, [mx, my] = pt(s + d.n / 2, r * 0.62);
      return <g key={i} opacity={done}>
        <text x={mx} y={my} fontSize="30" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">{AR(d.n)}</text>
        <rect x={900} y={y - 32} width={460} height={64} rx="18" fill={i === big && u > 0.8 ? "#fef9c3" : "#f8fafc"} stroke={d.c} strokeWidth="4" />
        <rect x={1300} y={y - 18} width={36} height={36} rx="8" fill={d.c} />
        <text x={1286} y={y + 1} fontSize="24" fontWeight="800" fill={INK} textAnchor="start" dominantBaseline="central">{`${d.e} ${d.t}`}</text>
        <text x={1000} y={y + 1} fontSize="24" fontWeight="900" fill={d.c} textAnchor="middle" dominantBaseline="central">{`${AR(d.n)} من ${AR(tot)}`}</text>
      </g>; })}
    <Lbl x={1130} y={590} text={`${data[big].e} ${data[big].t}: الأكثرُ استهلاكاً`} fill={GREEN} fs={20} o={at(u, 0.84)} />
  </g>;
}

/* ---------------------------------------------------------------- water on Earth */
const LAND = ["M-60 -90 q40 -20 70 10 q10 40 -20 60 q-30 10 -40 40 q-30 -20 -20 -60z", "M40 20 q40 -10 50 30 q0 40 -40 50 q-30 -20 -10 -80z", "M-110 30 q20 -10 30 20 q-10 30 -30 20z"];
function Water({ u, t }: { u: number; t: number }) {
  const g = at(u, 0.02), q = at(u, 0.16), s = at(u, 0.42), f = at(u, 0.58), ice = at(u, 0.74);
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f0f9ff" />
    <g opacity={g} transform={`translate(380 330)`}>
      <circle r="150" fill="#2563eb" /><g transform={`rotate(${t * 6})`}>{LAND.map((d, i) => <path key={i} d={d} fill="#65a30d" />)}</g>
      <circle r="150" fill="none" stroke="#1e3a8a" strokeWidth="4" /><ellipse cx={-50} cy={-60} rx={40} ry={20} fill="#fff" opacity=".2" />
    </g>
    <g opacity={q}>{[0, 1, 2, 3].map((i) => <rect key={i} x={260 + i * 62} y={510} width={56} height={56} rx="10" fill={i < 3 ? "#3b82f6" : "#84cc16"} />)}
      <Lbl x={420} y={160} text="الماءُ يغطّي ثلاثةَ أرباعِ سطحِ الأرضِ تقريباً" fill="#1d4ed8" fs={18} /></g>
    {/* salty: a big tank */}
    <g opacity={s}>
      <rect x={640} y={250} width={360} height={300} rx="20" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="5" /><rect x={645} y={290} width={350} height={255} rx="16" fill="#1d4ed8" opacity=".85" />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={670 + ((i * 47) % 300)} y={320 + ((i * 71) % 200)} width="9" height="9" fill="#fff" opacity=".85" transform={`rotate(45 ${674 + ((i * 47) % 300)} ${324 + ((i * 71) % 200)})`} />)}
      <Lbl x={820} y={210} text="مالح: البحارُ والمحيطات" fill="#1e3a8a" fs={19} />
      <Lbl x={820} y={590} text="أملاحٌ كثيرة: لا يصلحُ للشربِ والزراعة" fill={RED} fs={17} />
    </g>
    {/* fresh: a little glass */}
    <g opacity={f}>
      <path d="M1090 360 L1110 550 L1210 550 L1230 360z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="5" /><path d="M1097 420 L1110 545 L1210 545 L1223 420z" fill="#38bdf8" opacity=".8" />
      <Lbl x={1160} y={300} text="عذب: الأنهارُ والبحيرات" fill="#0369a1" fs={19} />
      <Lbl x={1180} y={590} text="صالحٌ للشربِ والزراعة" fill={GREEN} fs={17} />
    </g>
    <g opacity={ice}><path d="M1270 470 l30 -60 l40 20 l30 -40 l20 80z" fill="#f8fafc" stroke="#93c5fd" strokeWidth="3" /><Lbl x={1320} y={392} text="الجليد: عذب" fill="#0e7490" fs={17} /></g>
  </g>;
}

/* ---------------------------------------------------------------- the water cycle */
function WCycle({ u, t }: { u: number; t: number }) {
  const ev = at(u, 0.04), cd = clamp((u - 0.26) / 0.18), wind = clamp((u - 0.44) / 0.16), pr = at(u, 0.6), col = at(u, 0.78), G = 500;
  const cx = lerp(1000, 560, ease(wind)), cs = 0.4 + 0.6 * cd + 0.2 * pr;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
    <g transform="translate(1320 190)"><circle r="56" fill="#fde047" /><circle r="80" fill="#fde047" opacity=".25" /></g>
    {/* land, mountain, sea */}
    <path d={`M170 ${G} L330 ${G - 210} L420 ${G - 150} L520 ${G - 260} L700 ${G} z`} fill="#78716c" /><path d={`M490 ${G - 220} L520 ${G - 260} L552 ${G - 216} q-30 14 -62 0z`} fill="#fff" />
    <rect x={170} y={G} width={760} height={122} fill="#a3794e" /><rect x={170} y={G} width={760} height={14} fill="#65a30d" />
    <rect x={170} y={G + 70} width={760} height={40} fill="#60a5fa" opacity={col * 0.75} />
    <path d={`M930 ${G - 6} Q1180 ${G - 30} 1430 ${G - 6} V622 H930z`} fill="#2563eb" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${960 + i * 80 + ((t * 30) % 30)} ${G + 20 + (i % 2) * 20} q15 -8 30 0`} stroke="#93c5fd" strokeWidth="4" fill="none" />)}
    {/* river */}
    <path d={`M560 ${G - 200} C620 ${G - 120} 640 ${G - 20} 760 ${G + 2} S880 ${G + 4} 940 ${G}`} stroke="#3b82f6" strokeWidth="14" fill="none" opacity={0.35 + 0.65 * col} />
    <path d={`M560 ${G - 200} C620 ${G - 120} 640 ${G - 20} 760 ${G + 2} S880 ${G + 4} 940 ${G}`} stroke="#bfdbfe" strokeWidth="4" fill="none" strokeDasharray="14 22" strokeDashoffset={-t * 60} opacity={col} />
    {/* evaporation */}
    {ev > 0 && u < 0.6 && Array.from({ length: 5 }, (_, i) => { const f = (t * 0.4 + i / 5) % 1; return <path key={i} d={`M${1000 + i * 70} ${G - 20 - f * 200} q-12 -16 0 -32 q12 -16 0 -32`} stroke="#fff" strokeWidth="5" fill="none" opacity={ev * (1 - f)} strokeLinecap="round" />; })}
    {/* the cloud */}
    {cd > 0 && <g transform={`translate(${cx} 238) scale(${cs})`} opacity={cd}>
      <ellipse cx={0} cy={0} rx={120} ry={50} fill={pr > 0 ? "#94a3b8" : "#fff"} /><ellipse cx={-60} cy={-24} rx={60} ry={44} fill={pr > 0 ? "#94a3b8" : "#fff"} /><ellipse cx={50} cy={-30} rx={70} ry={50} fill={pr > 0 ? "#a1a1aa" : "#fff"} />
    </g>}
    {wind > 0 && wind < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${cx + 170} ${210 + i * 30} q-40 -10 -80 0`} stroke="#64748b" strokeWidth="4" fill="none" opacity=".6" />)}
    {pr > 0 && u < 0.92 && Array.from({ length: 16 }, (_, i) => { const y = 290 + ((t * 240 + i * 41) % 160), x = cx - 120 + i * 16; return i % 4 === 0 ? <text key={i} x={x} y={y} fontSize="22" fill="#fff" stroke="#64748b" strokeWidth="1">❄</text> : i % 7 === 3 ? <circle key={i} cx={x} cy={y} r="6" fill="#e2e8f0" stroke="#64748b" /> : <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 18} stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />; })}
    {col > 0 && [300, 430, 560].map((x, i) => <path key={x} d={`M${x} ${G + 16} v${18 + ((t * 30 + i * 9) % 30)}`} stroke="#1d4ed8" strokeWidth="5" strokeDasharray="6 8" opacity={col} />)}
    <Lbl x={1120} y={330} text="التبخّر: حرارةُ الشمسِ تبخّرُ الماء" fill="#b45309" fs={19} o={ev * (1 - at(u, 0.5))} />
    <Lbl x={800} y={140} text="التكاثف: يبردُ البخار، فيصيرُ قطراتٍ تكوّنُ الغيوم" fill="#475569" fs={19} o={at(u, 0.3) * (1 - at(u, 0.6))} />
    <Lbl x={800} y={140} text="الهطل: أمطارٌ أو ثلوجٌ أو بَرَد" fill="#1d4ed8" fs={20} o={pr * (1 - at(u, 0.8))} />
    <Lbl x={860} y={330} text="تحرّكُها الرياح 💨" fill="#334155" fs={19} o={at(u, 0.46) * (1 - at(u, 0.6))} />
    <Lbl x={800} y={140} text="يجري على السطح، ويتسرّبُ جزءٌ إلى باطنِ الأرض" fill="#0f766e" fs={19} o={col} />
    <Lbl x={550} y={598} text="مياهٌ جوفيّة" fill="#1d4ed8" fs={17} o={col} />
    <Lbl x={1180} y={590} text="مياهٌ سطحيّة" fill="#1e3a8a" fs={17} o={col} />
  </g>;
}

/* ---------------------------------------------------------------- minerals */
const Gold = () => <g><path d="M-50 10 q-10 -40 30 -50 q40 -20 60 10 q30 20 10 50 q-30 30 -70 10 q-30 0 -30 -20z" fill="#eab308" stroke="#a16207" strokeWidth="3" /><path d="M-20 -24 q20 -10 34 4" stroke="#fef9c3" strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx={24} cy={10} r={6} fill="#fef08a" /></g>;
const Gypsum = () => <g>{[[-30, 0, -14], [0, -10, 6], [28, 4, 18]].map(([x, y, a], i) => <rect key={i} x={x - 16} y={y - 50} width={32} height={90} rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" transform={`rotate(${a} ${x} ${y})`} opacity=".95" />)}</g>;
const Quartz = () => <g>{[[-28, 8, -16, 80], [0, -4, 0, 110], [28, 10, 18, 70]].map(([x, y, a, h], i) => <g key={i} transform={`rotate(${a} ${x} ${y + 40})`}><path d={`M${x - 15} ${y + 40} V${y + 40 - h + 22} L${x} ${y + 40 - h} L${x + 15} ${y + 40 - h + 22} V${y + 40}z`} fill="#e0f2fe" stroke="#93c5fd" strokeWidth="3" opacity=".9" /><path d={`M${x - 6} ${y + 30} V${y + 40 - h + 26}`} stroke="#fff" strokeWidth="4" /></g>)}</g>;
const Graphite = () => <g><path d="M-55 20 L-35 -30 L20 -40 L55 0 L30 40 L-30 40z" fill="#374151" stroke="#111827" strokeWidth="3" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-40 + i * 10} ${-14 + i * 12} l60 -8`} stroke="#9ca3af" strokeWidth="3" opacity=".7" />)}</g>;
function Minerals({ u }: { u: number }) {
  const M: [string, () => ReactElement, string, string][] = [["الذهب", Gold, "💍", "الحُليُّ والمجوهرات"], ["الجبس", Gypsum, "🏛️", "ديكوراتُ المنازل"], ["الكوارتز", Quartz, "⌚", "زجاجةُ الساعة"], ["الغرافيت", Graphite, "✏️", "قلمُ الرصاص"]];
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#faf5ff" />
    <Lbl x={800} y={152} text="المعدن: موردٌ غيرُ حيويٍّ صلبٌ في الطبيعة" fill={PURPLE} fs={21} o={at(u, 0.02)} />
    {M.map(([n, Sp, e, p], i) => { const x = 1260 - i * 310, o = at(u, 0.08 + i * 0.18), o2 = at(u, 0.16 + i * 0.18); return <g key={n}>
      <g opacity={o}><ellipse cx={x} cy={330} rx={110} ry={20} fill="#e9d5ff" /><g transform={`translate(${x} 280) scale(1.3)`}><Sp /></g>
        <text x={x} y={378} fontSize="26" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">{n}</text></g>
      <Arrow x1={x} y1={400} x2={x} y2={450} c="#a855f7" w={8} o={o2} />
      <g opacity={o2}><Emo x={x} y={500} s={60}>{e}</Emo><Lbl x={x} y={570} text={p} fill="#6b21a8" fs={19} /></g>
    </g>; })}
  </g>;
}

/* ---------------------------------------------------------------- rocks */
/** big angular grains seen through the magnifier: [dx, dy, mineral, path] */
const BIG: [number, number, number, string][] = [[-80, -60, 0, "l44 -14 l22 30 l-18 40 l-46 -6z"], [-20, -82, 1, "l40 6 l10 44 l-34 14 l-24 -30z"], [30, -50, 2, "l30 -20 l26 26 l-16 30 l-34 -4z"],
  [-76, 2, 1, "l36 -8 l20 34 l-30 30 l-30 -20z"], [-30, -18, 0, "l50 4 l16 40 l-30 26 l-40 -24z"], [44, 0, 0, "l40 -6 l8 44 l-36 20 l-20 -30z"], [-60, 44, 2, "l30 -10 l20 24 l-14 26 l-34 -12z"], [0, 40, 1, "l42 -6 l14 36 l-44 12z"], [50, 50, 2, "l26 -4 l14 24 l-26 18 l-20 -16z"]];
function Rocks({ u, t }: { u: number; t: number }) {
  const gr = at(u, 0.02), lens = clamp((u - 0.08) / 0.26), st = at(u, 0.4), pe = at(u, 0.66);
  const lx = lerp(300, 500, ease(lens)), ly = 280 + Math.sin(lens * 6) * 20;
  const GR: [string, string][] = [["#f9a8d4", "فلسبار"], ["#e5e7eb", "كوارتز"], ["#1f2937", "بيوتيت"]];
  const grains = Array.from({ length: 70 }, (_, i) => [240 + ((i * 53) % 330), 200 + ((i * 37) % 170), i % 3] as [number, number, number]);
  const STN: [string, string][] = [["#4b5563", "الصوّان: رماحٌ وسكاكينُ قديماً"], ["#1f2937", "البازلت"], ["#e7e5e4", "الصخرُ الجيريّ"], ["#f9c9a8", "الصخرُ الرمليّ"], ["#f5f5f4", "الرخام"]];
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fafaf9" />
    <defs><clipPath id="e4-lens"><circle cx={lx} cy={ly} r={78} /></clipPath></defs>
    <g opacity={gr}>
      <rect x={230} y={190} width={350} height={190} rx="20" fill="#d4d4d8" />
      {grains.map(([x, y, k], i) => <circle key={i} cx={x} cy={y} r={6 + (i % 3)} fill={GR[k][0]} />)}
      <g clipPath="url(#e4-lens)"><rect x={lx - 80} y={ly - 80} width={160} height={160} fill="#a1a1aa" />{BIG.map(([dx, dy, k, d], i) => <path key={i} d={`M${lx + dx} ${ly + dy} ${d}`} fill={GR[k][0]} stroke="#3f3f46" strokeWidth="1.5" />)}</g>
      {lens > 0 && <g><circle cx={lx} cy={ly} r={80} fill="none" stroke="#334155" strokeWidth="10" /><line x1={lx + 56} y1={ly + 56} x2={lx + 120} y2={ly + 120} stroke="#78350f" strokeWidth="18" strokeLinecap="round" /></g>}
      <Lbl x={405} y={152} text="الغرانيت: صخرٌ من أكثرَ من معدن" fill={INK} fs={19} />
      {GR.map(([c, n], i) => <g key={n} opacity={at(u, 0.2 + i * 0.05)}><rect x={540} y={420 + i * 56} width={40} height={40} rx="8" fill={c} stroke="#52525b" strokeWidth="2" /><text x={526} y={441 + i * 56} fontSize="21" fontWeight="800" fill={INK} textAnchor="start" dominantBaseline="central">{n}</text></g>)}
    </g>
    <g opacity={st}>
      <Lbl x={840} y={170} text="صخورٌ للبناءِ والطرقات" fill="#57534e" fs={19} />
      {STN.map(([c, n], i) => <g key={n} opacity={at(u, 0.42 + i * 0.04)}><rect x={950} y={210 + i * 74} width={50} height={50} rx="10" fill={c} stroke="#a8a29e" strokeWidth="3" /><text x={936} y={236 + i * 74} fontSize="20" fontWeight="800" fill={INK} textAnchor="start" dominantBaseline="central">{n}</text></g>)}
    </g>
    {/* Petra, carved in rose sandstone */}
    <g opacity={pe}>
      <rect x={1040} y={160} width={370} height={420} rx="16" fill="#e8a383" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M1040 ${200 + i * 70} q90 -20 185 0 t185 0`} stroke="#d1846a" strokeWidth="6" fill="none" opacity=".6" />)}
      <rect x={1100} y={380} width={250} height={200} fill="#c96f55" /><path d="M1090 380 L1225 330 L1360 380z" fill="#b85f47" />
      {[1120, 1170, 1280, 1330].map((x) => <rect key={x} x={x - 9} y={390} width={18} height={190} fill="#f0b49a" />)}
      <rect x={1200} y={460} width={50} height={120} fill="#5b2a1e" />
      <rect x={1150} y={220} width={150} height={100} fill="#c96f55" /><path d="M1180 220 q45 -40 90 0z" fill="#b85f47" />{[1165, 1225, 1285].map((x) => <rect key={x} x={x - 7} y={230} width={14} height={90} fill="#f0b49a" />)}
      <Lbl x={1180} y={596} text="البترا: نحتَها الأنباطُ في الصخرِ الرمليّ" fill="#9f1239" fs={18} />
    </g>
  </g>;
}

/* ---------------------------------------------------------------- recycling an old computer */
function Recycle({ u, t }: { u: number; t: number }) {
  const pc = at(u, 0.02), go = ease(clamp((u - 0.16) / 0.2)), chip = at(u, 0.38), mt = (i: number) => clamp((u - 0.5 - i * 0.08) / 0.12);
  const MET: [string, string][] = [["#eab308", "الذهب"], ["#cbd5e1", "الفضّة"], ["#c2410c", "النحاس"], ["#64748b", "الرصاص"]];
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f0fdf4" />
    <g opacity={pc} transform={`translate(${1220 - go * 520} ${360}) scale(${1 - go * 0.4})`}>
      <rect x={-110} y={-120} width={220} height={150} rx="12" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="5" /><rect x={-95} y={-106} width={190} height={122} fill="#1f2937" />
      <path d="M-60 -80 l40 50 M-10 -90 l50 70" stroke="#64748b" strokeWidth="4" /><rect x={-20} y={30} width={40} height={40} fill="#d1d5db" /><rect x={-70} y={70} width={140} height={14} rx="6" fill="#9ca3af" />
    </g>
    <Lbl x={1220} y={170} text="حاسوبٌ قديمٌ لا يصلح" fill="#475569" fs={19} o={pc * (1 - go)} />
    {/* the plant */}
    <g opacity={at(u, 0.12)}>
      <rect x={560} y={250} width={300} height={260} rx="10" fill="#d1fae5" stroke="#10b981" strokeWidth="5" /><path d="M560 250 L640 190 L720 250 L800 190 L860 250" fill="#a7f3d0" stroke="#10b981" strokeWidth="5" />
      <Emo x={710} y={330} s={80}>♻️</Emo><text x={710} y={470} fontSize="24" fontWeight="900" fill="#065f46" textAnchor="middle">مصنعُ إعادةِ التدوير</text>
    </g>
    {/* the chip and its treasures */}
    <g opacity={chip} transform="translate(360 330)">
      <rect x={-130} y={-90} width={260} height={180} rx="12" fill="#15803d" stroke="#14532d" strokeWidth="4" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-120 ${-70 + i * 28} h70 l20 14 h80`} stroke="#eab308" strokeWidth="4" fill="none" />)}
      <rect x={-40} y={-40} width={80} height={80} rx="6" fill="#111827" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={-34 + i * 13} y={-50} width={6} height={10} fill="#d1d5db" />)}
    </g>
    {MET.map(([c, n], i) => { const f = mt(i), x = lerp(360, 280 + i * 160, ease(f)), y = lerp(330, 560, ease(f)); return f > 0 && <g key={n}>
      <ellipse cx={x} cy={y - 10} rx={30} ry={20} fill={c} stroke="#0f172a" strokeOpacity=".3" strokeWidth="2" /><ellipse cx={x - 8} cy={y - 16} rx={10} ry={5} fill="#fff" opacity=".6" />
      <text x={x} y={y + 28} fontSize="20" fontWeight="900" fill={INK} textAnchor="middle" opacity={f}>{n}</text></g>; })}
    <Lbl x={500} y={170} text="رقائقُ الحاسوب: موادُّ ثمينة" fill="#a16207" fs={20} o={at(u, 0.5)} />
    <Lbl x={1150} y={590} text="كنوزٌ مدفونةٌ نعيدُ استخدامَها" fill={GREEN} fs={20} o={at(u, 0.86)} />
  </g>;
}

/* ---------------------------------------------------------------- boiling tap water and salt water */
function Boil({ u, t }: { u: number; t: number }) {
  const lv = 1 - clamp((u - 0.1) / 0.62), res = at(u, 0.74);
  const Beaker = ({ x, salt, name }: { x: number; salt: boolean; name: string }) => <g>
    <rect x={x - 110} y={540} width={220} height={20} rx="6" fill="#475569" />{[0, 1, 2].map((i) => <path key={i} d={`M${x - 40 + i * 40} 540 q-10 -18 0 -30 q10 12 0 30z`} fill="#3b82f6" opacity={lv > 0 ? 0.8 : 0.3} />)}
    <rect x={x - 6} y={560} width={12} height={40} fill="#64748b" />
    <path d={`M${x - 90} 250 L${x - 90} 500 q0 20 20 20 h140 q20 0 20 -20 L${x + 90} 250`} fill="#f0f9ff" fillOpacity=".5" stroke="#94a3b8" strokeWidth="5" />
    <rect x={x - 86} y={510 - 250 * lv} width={172} height={250 * lv} rx="10" fill={salt ? "#7dd3fc" : "#bae6fd"} opacity=".85" />
    {lv > 0.02 && Array.from({ length: 4 }, (_, i) => { const f = (t * 0.5 + i / 4) % 1; return <path key={i} d={`M${x - 50 + i * 34} ${490 - 250 * lv - f * 120} q-10 -14 0 -28 q10 -14 0 -28`} stroke="#94a3b8" strokeWidth="4" fill="none" opacity={(1 - f) * 0.8} />; })}
    {salt && res > 0 && <g opacity={res}><path d={`M${x - 84} 514 q20 -20 40 -6 q20 -18 40 0 q20 -20 40 -4 q20 -12 44 6 v4 h-164z`} fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={x - 76 + i * 16} y={500 - (i % 3) * 5} width="9" height="9" fill="#fff" stroke="#64748b" transform={`rotate(45 ${x - 72 + i * 16} ${504 - (i % 3) * 5})`} />)}</g>}
    <Lbl x={x} y={210} text={name} fill={salt ? "#1d4ed8" : "#0369a1"} fs={19} />
  </g>;
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#f8fafc" />
    <Beaker x={1060} salt={false} name="(أ) ماءُ الصنبور" />
    <Beaker x={540} salt name="(ب) ماءٌ مالح" />
    <Lbl x={800} y={150} text="نسخّنُ الدورقينِ بمساعدةِ المعلّم حتّى يتبخّرَ الماءُ كلُّه" fill={INK} fs={19} o={at(u, 0.04) * (1 - at(u, 0.72))} />
    <Lbl x={540} y={440} text="راسبٌ من الأملاح" fill={RED} fs={19} o={res} />
    <Lbl x={800} y={150} text="ماءُ البحرِ فيه أملاحٌ كثيرة: لا يصلحُ للشرب" fill={RED} fs={19} o={at(u, 0.84)} />
  </g>;
}

/* ---------------------------------------------------------------- polluted air and health */
function Health({ u }: { u: number }) {
  const S: [string, string, string][] = [["👃", "رائحةُ الغاز", "#facc15"], ["🤧", "تخديشُ الأنف", "#fb923c"], ["😮‍💨", "ضيقُ التنفّس", "#f97316"], ["🫁", "أضرارٌ شديدةٌ في الرئة", "#dc2626"]];
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#fff7ed" />
    <Arrow x1={300} y1={560} x2={1380} y2={560} c="#475569" w={8} o={at(u, 0.02)} />
    <Lbl x={840} y={600} text="تركيزُ الغازِ الملوّثِ في الهواء يزداد" fill="#475569" fs={18} o={at(u, 0.04)} />
    {S.map(([e, n, c], i) => { const o = at(u, 0.1 + i * 0.16), h = 75 + i * 75, x = 380 + i * 250; return <g key={n} opacity={o}>
      <rect x={x - 100} y={540 - h * ease(clamp((u - 0.1 - i * 0.16) / 0.1))} width={200} height={h * ease(clamp((u - 0.1 - i * 0.16) / 0.1))} rx="12" fill={c} />
      <Emo x={x} y={540 - h * ease(clamp((u - 0.1 - i * 0.16) / 0.1)) - 38} s={56}>{e}</Emo>
      <text x={x} y={540 - h / 2} fontSize="21" fontWeight="900" fill={i < 2 ? "#1f2937" : "#fff"} textAnchor="middle" dominantBaseline="central">{n}</text>
    </g>; })}
    <Lbl x={800} y={152} text="كلّما زادَ تركيزُ الغاز، ازدادتِ الأعراضُ خطورة" fill={RED} fs={20} o={at(u, 0.8)} />
  </g>;
}

const PIE: Slice[] = [{ e: "🚗", t: "النقل", n: 4, c: "#2563eb" }, { e: "🏭", t: "الصناعة", n: 3, c: "#ea580c" }, { e: "🏠", t: "المنازل", n: 2, c: "#16a34a" }, { e: "🚜", t: "الزراعة", n: 1, c: "#a855f7" }];
export function SciInsert4({ p, t, dur }: { p: Sci4Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.phase) {
      case "fossil": return <Fossil u={u} t={t} />;
      case "climate": return <Climate u={u} t={t} />;
      case "pie": return <Pie u={u} data={p.data ?? PIE} title={p.title} />;
      case "water": return <Water u={u} t={t} />;
      case "wcycle": return <WCycle u={u} t={t} />;
      case "minerals": return <Minerals u={u} />;
      case "rocks": return <Rocks u={u} t={t} />;
      case "recycle": return <Recycle u={u} t={t} />;
      case "boil": return <Boil u={u} t={t} />;
      default: return <Health u={u} />;
    }
  })()}</g>;
}
