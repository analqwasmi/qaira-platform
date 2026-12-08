"use client";
/* Measurement filmed as big inserts of a lesson film, animated by the film clock:
 *   conv:   the unit ladder: a value hops from unit to unit, × going down to a smaller unit, ÷ going up to a bigger one;
 *   ucmp:   comparing two measures in different units: change to one unit first, then a balance tips or two bars grow;
 *   jug:    glasses poured one by one into a measuring jug until it holds a whole litre;
 *   tclock: the hand of a clock going round, 60 minutes (or seconds) a turn;
 *   perim:  a ladybird walks round a rectangle or square, the sides add up, then the rule;
 *   area:   a rectangle or square covered row by row with unit squares, then the rule.
 * Maths is written left to right as in the book. Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE } from "./GeoInsert";

export type MeasProp =
  | { kind: "conv"; v: number; units: string[]; f: number[]; fr: number; to: number; names?: string[] }
  | { kind: "ucmp"; a: [number, string]; b: [number, string]; f: number; look?: "bal" | "bar"; names?: [string, string]; emo?: [string, string] }
  | { kind: "jug"; cup: number; n: number }
  | { kind: "tclock"; n: number; unit?: "h" | "min" }
  | { kind: "perim"; l: number; w: number; u: string; sq?: boolean; g3?: boolean }   // g3: no formula, the sides add up
  | { kind: "area"; l: number; w: number; u: string; sq?: boolean };

/** keeps a maths run left to right inside an Arabic SVG line */
const iso = (m: string) => `⁦${m}⁩`;
const fmt = (x: number) => String(Math.round(x * 1000) / 1000);
const tw = (s: string, fs: number) => s.length * fs * 0.56 + 40;

/* ---------------------------------------------------------------- conv */
function Conv({ v, units, f, from, to, names, u }: { v: number; units: string[]; f: number[]; from: number; to: number; names?: string[]; u: number }) {
  const n = units.length, dx = Math.min(260, 980 / Math.max(1, n - 1)), dy = Math.min(110, 300 / Math.max(1, n - 1)), BW = 140, BH = 84;
  const bx = (i: number) => 800 + (i - (n - 1) / 2) * dx, by = (i: number) => 140 + i * dy;
  const down = to > from, hops = Math.abs(to - from), dir = down ? 1 : -1;
  const ops: string[] = [], vals = [v];
  for (let k = 0; k < hops; k++) { const i = from + dir * k, fac = down ? f[i] : f[i - 1]; ops.push(`${down ? "×" : "÷"} ${fac}`); vals.push(down ? vals[k] * fac : vals[k] / fac); }
  const span = 0.4 / Math.max(1, hops), hopP = (k: number) => clamp((u - 0.28 - k * span) / (span * 0.8)), done = ops.filter((_, k) => hopP(k) >= 1).length;
  const cur = Math.min(hops - 1, Math.max(0, ops.findIndex((_, k) => hopP(k) < 1))), p = hops ? ease(hopP(cur)) : 1;
  const i0 = from + dir * cur, i1 = i0 + dir, tokA = ease((u - 0.22) / 0.05);
  const tx = done >= hops ? bx(to) : bx(i0) + (bx(i1) - bx(i0)) * p, ty = (done >= hops ? by(to) : by(i0) + (by(i1) - by(i0)) * p - Math.sin(Math.PI * p) * 44) - 30;
  const tv = fmt(vals[done]), badge = tw(tv, 34);
  const calc = `${v}${ops.slice(0, done).map((o) => ` ${o}`).join("")}${done ? ` = ${fmt(vals[done])}` : ""}`;
  return <g>
    {units.map((un, i) => <g key={un} opacity={ease((u - i * 0.03) / 0.06)}>
      <rect x={bx(i) - BW / 2} y={by(i)} width={BW} height={BH} rx="16" fill={i === to && done >= hops ? "#dcfce7" : i === from ? "#fff7ed" : "#fff"} stroke={i === to && done >= hops ? GREEN : i === from ? ORANGE : "#cbd5e1"} strokeWidth="4" />
      <T x={bx(i)} y={by(i) + 32} s={Math.min(36, 210 / un.length)} c={INK}>{un}</T>
      {names && <T x={bx(i)} y={by(i) + 66} s={17} c="#64748b" ltr={false}>{names[i]}</T>}
    </g>)}
    {f.map((k, i) => i < n - 1 && <g key={"f" + i} opacity={ease((u - 0.12 - i * 0.02) / 0.06)}>
      <line x1={bx(i) + BW / 2 + 4} y1={by(i) + BH / 2} x2={bx(i + 1) - BW / 2 - 4} y2={by(i + 1) + BH / 2} stroke="#cbd5e1" strokeWidth="3" />
      <T x={(bx(i) + bx(i + 1)) / 2 + 10} y={(by(i) + by(i + 1)) / 2 + BH / 2 - 30} s={24} c={ORANGE}>{`× ${k}`}</T>
      <T x={(bx(i) + bx(i + 1)) / 2 - 10} y={(by(i) + by(i + 1)) / 2 + BH / 2 + 30} s={24} c={BLUE}>{`÷ ${k}`}</T>
    </g>)}
    {hops > 0 && done < hops && hopP(cur) > 0 && <T x={(bx(i0) + bx(i1)) / 2} y={Math.min(by(i0), by(i1)) - 70} s={44} c={down ? ORANGE : BLUE} o={Math.sin(Math.PI * hopP(cur))}>{ops[cur]}</T>}
    <g opacity={tokA}>
      <rect x={tx - badge / 2} y={ty - 26} width={badge} height={52} rx="26" fill={done >= hops ? GREEN : PURPLE} />
      <T x={tx} y={ty} s={34} c="#fff">{tv}</T>
    </g>
    <T x={800} y={548} s={40} c={INK} o={ease((u - 0.3) / 0.05)}>{calc}</T>
    <g opacity={ease((u - 0.74) / 0.06)}>
      <rect x={460} y={574} width={680} height={58} rx="20" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={603} s={40} c={GREEN}>{`${v} ${units[from]} = ${fmt(vals[hops])} ${units[to]}`}</T>
    </g>
    <Pill x={1200} y={136} w={380} h={46} fill={down ? ORANGE : BLUE} fs={22} o={ease((u - 0.82) / 0.06)}>{down ? "إلى وحدةٍ أصغر: أضربُ" : "إلى وحدةٍ أكبر: أقسمُ"}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- ucmp */
function UCmp({ a, b, f, look = "bar", names, emo, u }: { a: [number, string]; b: [number, string]; f: number; look?: "bal" | "bar"; names?: [string, string]; emo?: [string, string]; u: number }) {
  const big = a[0] * f, sg = big > b[0] ? ">" : big < b[0] ? "<" : "=", dir = big > b[0] ? -1 : big < b[0] ? 1 : 0;
  const head = ease(u / 0.06), conv = ease((u - 0.2) / 0.06), show = ease((u - 0.36) / 0.14), res = ease((u - 0.62) / 0.06);
  const lab = (i: 0 | 1) => (i === 0 ? (conv > 0.5 ? `${big} ${b[1]}` : `${a[0]} ${a[1]}`) : `${b[0]} ${b[1]}`);
  const vis = look === "bal" ? (() => {
    const ang = dir * 8 * show * (Math.PI / 180), L = 300, ends = [-1, 1].map((s) => [800 + s * L * Math.cos(ang), 330 + s * L * Math.sin(ang)]);
    return <g>
      <path d="M 800 330 L 755 570 L 845 570 Z" fill="#94a3b8" /><rect x={710} y={566} width={180} height={14} rx="7" fill="#64748b" />
      <line x1={ends[0][0]} y1={ends[0][1]} x2={ends[1][0]} y2={ends[1][1]} stroke="#475569" strokeWidth="16" strokeLinecap="round" />
      <circle cx={800} cy={330} r="16" fill="#1e293b" />
      {ends.map(([x, y], i) => <g key={i}>
        <line x1={x} y1={y} x2={x - 120} y2={y + 120} stroke="#64748b" strokeWidth="3" /><line x1={x} y1={y} x2={x + 120} y2={y + 120} stroke="#64748b" strokeWidth="3" />
        <path d={`M ${x - 160} ${y + 120} Q ${x} ${y + 170} ${x + 160} ${y + 120}`} fill="#cbd5e1" stroke="#64748b" strokeWidth="4" />
        <T x={x} y={y + 88} s={70} ltr={false}>{emo?.[i] ?? "📦"}</T>
        <rect x={x - tw(lab(i as 0 | 1), 28) / 2} y={y + 152} width={tw(lab(i as 0 | 1), 28)} height={44} rx="14" fill={i === 0 ? ORANGE : TEAL} />
        <T x={x} y={y + 174} s={28} c="#fff">{lab(i as 0 | 1)}</T>
      </g>)}
    </g>;
  })() : (() => {
    const mx = Math.max(big, b[0]), W = 860, rows = [[big, ORANGE], [b[0], TEAL]] as const;
    return <g>{rows.map(([val, c], i) => {
      const y = 300 + i * 110, w = (W * val / mx) * show;
      return <g key={i}>
        {names && <T x={250} y={y + 30} s={24} c="#475569" ltr={false} a="start">{names[i]}</T>}
        <rect x={260} y={y} width={Math.max(4, w)} height={60} rx="14" fill={c} />
        <rect x={260} y={y} width={Math.max(4, w)} height={18} rx="9" fill="#ffffff44" />
        <T x={260 + Math.max(4, w) - 14} y={y + 31} s={28} c="#fff" a="end" o={show > 0.5 ? 1 : 0}>{lab(i as 0 | 1)}</T>
      </g>;
    })}</g>;
  })();
  return <g>
    <T x={800} y={150} s={54} c={INK} o={head}>{`${a[0]} ${a[1]} ${res > 0.5 ? sg : "○"} ${b[0]} ${b[1]}`}</T>
    <g opacity={conv}>
      <rect x={430} y={196} width={740} height={56} rx="18" fill="#fff7ed" stroke={ORANGE} strokeWidth="3" />
      <T x={800} y={224} s={32} c={ORANGE}>{`${a[0]} ${a[1]} = ${a[0]} × ${f} = ${big} ${b[1]}`}</T>
    </g>
    {vis}
    <Pill x={800} y={look === "bal" ? 614 : 560} w={600} h={42} fill={GREEN} fs={23} o={res}>{`أحوّلُ إلى الوحدةِ نفسِها، ثمّ أقارن: ${iso(`${big} ${sg} ${b[0]}`)}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- jug */
function Jug({ cup, n, u }: { cup: number; n: number; u: number }) {
  const total = cup * n, cap = Math.max(1000, Math.ceil(total / 1000) * 1000), step = cup % 100 === 0 ? 100 : cup % 50 === 0 ? 50 : 100, JX = 900, JW = 260, JT = 170, JB = 570, lvl = (ml: number) => JB - ((JB - JT) * ml) / cap;
  const span = 0.56 / n, pour = (k: number) => clamp((u - 0.08 - k * span) / (span * 0.9)), poured = Array.from({ length: n }, (_, k) => k).reduce((s, k) => s + cup * clamp((pour(k) - 0.35) / 0.5), 0);
  const cur = Math.min(n - 1, Math.floor(clamp((u - 0.08) / 0.56) * n)), cp = pour(cur), tilt = Math.sin(Math.PI * clamp(cp / 0.95)) * 70, lift = Math.sin(Math.PI * clamp(cp / 0.95));
  const gx = 560 + 200 * lift, gy = 470 - 200 * lift, k = Array.from({ length: n }, (_, j) => j).filter((j) => pour(j) >= 1).length;
  const res = ease((u - 0.7) / 0.06);
  return <g>
    <Pill x={470} y={150} w={340} h={50} fill={TEAL} fs={28} ltr>1 L = 1000 mL</Pill>
    {/* jug */}
    <path d={`M ${JX} ${JT - 20} L ${JX} ${JB} Q ${JX} ${JB + 20} ${JX + 20} ${JB + 20} L ${JX + JW - 20} ${JB + 20} Q ${JX + JW} ${JB + 20} ${JX + JW} ${JB} L ${JX + JW} ${JT - 20}`} fill="#e0f2fe" fillOpacity=".55" stroke="#64748b" strokeWidth="5" />
    <path d={`M ${JX + JW} ${JT + 30} Q ${JX + JW + 80} ${JT + 40} ${JX + JW + 70} ${JT + 150} Q ${JX + JW + 60} ${JT + 220} ${JX + JW} ${JT + 230}`} fill="none" stroke="#64748b" strokeWidth="10" />
    <rect x={JX + 3} y={lvl(poured)} width={JW - 6} height={Math.max(0, JB + 17 - lvl(poured))} rx="12" fill="#fb923c" opacity=".9" />
    <rect x={JX + 3} y={lvl(poured)} width={JW - 6} height={8} fill="#fdba74" />
    {Array.from({ length: cap / step + 1 }, (_, j) => j * step).map((ml) => <g key={ml}>
      <line x1={JX} y1={lvl(ml)} x2={JX + (ml % cup === 0 ? 50 : 24)} y2={lvl(ml)} stroke="#334155" strokeWidth="3" />
      {ml % cup === 0 && ml > 0 && <T x={JX - 16} y={lvl(ml)} s={20} c="#334155" a="end">{ml === cap && cap === 1000 ? "1000 mL = 1 L" : `${ml} mL`}</T>}
    </g>)}
    {/* glass */}
    {k < n && <g transform={`translate(${gx} ${gy}) rotate(${tilt})`}>
      <path d="M -45 -70 L 45 -70 L 36 70 L -36 70 Z" fill="#f1f5f9" fillOpacity=".8" stroke="#64748b" strokeWidth="4" />
      <path d={`M ${-42 + 6 * clamp(cp / 0.5)} ${-50 + 110 * clamp((cp - 0.35) / 0.5)} L ${42 - 6 * clamp(cp / 0.5)} ${-50 + 110 * clamp((cp - 0.35) / 0.5)} L 36 66 L -36 66 Z`} fill="#fb923c" opacity={cp < 0.85 ? 0.9 : 0} />
      <T x={0} y={100} s={22} c="#334155">{`${cup} mL`}</T>
    </g>}
    {cp > 0.35 && cp < 0.85 && <path d={`M ${gx + 60} ${gy - 60} Q ${JX + 60} ${gy - 40} ${JX + 70} ${lvl(poured)}`} fill="none" stroke="#fb923c" strokeWidth="12" strokeLinecap="round" opacity=".9" />}
    <T x={470} y={560} s={30} c={INK} o={ease((u - 0.1) / 0.05) * (1 - res)}>{`${k} × ${cup} mL = ${k * cup} mL`}</T>
    <g opacity={res}>
      <rect x={250} y={500} width={460} height={120} rx="22" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={480} y={536} s={32} c={INK}>{`${n} × ${cup} mL = ${total} mL`}</T>
      <T x={480} y={586} s={40} c={GREEN}>{`${total} mL = ${fmt(total / 1000)} L`}</T>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- tclock */
function TClock({ n, unit = "h", u }: { n: number; unit?: "h" | "min"; u: number }) {
  const big = unit, small = unit === "h" ? "min" : "s", CX = 470, CY = 380, R = 200, turns = n * ease(clamp((u - 0.06) / 0.62) * 1.02);
  const whole = Math.min(n, Math.floor(turns + 1e-6)), cnt = Math.floor(turns * 60 + 1e-6), res = ease((u - 0.74) / 0.06);
  const hand = (deg: number, len: number, w: number, c: string) => <line x1={CX} y1={CY} x2={CX + len * Math.sin((deg * Math.PI) / 180)} y2={CY - len * Math.cos((deg * Math.PI) / 180)} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return <g>
    <circle cx={CX} cy={CY + 8} r={R + 18} fill="#00000018" />
    <circle cx={CX} cy={CY} r={R + 18} fill="#334155" /><circle cx={CX} cy={CY} r={R} fill="#fff" />
    {Array.from({ length: 60 }, (_, i) => { const a = (i * 6 * Math.PI) / 180, r0 = i % 5 ? R - 12 : R - 26; return <line key={i} x1={CX + r0 * Math.sin(a)} y1={CY - r0 * Math.cos(a)} x2={CX + (R - 4) * Math.sin(a)} y2={CY - (R - 4) * Math.cos(a)} stroke="#334155" strokeWidth={i % 5 ? 2 : 5} />; })}
    {Array.from({ length: 12 }, (_, i) => { const a = (((i + 1) * 30) * Math.PI) / 180; return <T key={i} x={CX + (R - 56) * Math.sin(a)} y={CY - (R - 56) * Math.cos(a)} s={30} c={INK}>{i + 1}</T>; })}
    <rect x={CX - 70} y={CY + 64} width={140} height={46} rx="10" fill="#0f172a" />
    <T x={CX} y={CY + 87} s={28} c="#facc15">{`${cnt} ${small}`}</T>
    {unit === "h" ? <>{hand(turns * 30, R * 0.5, 12, INK)}{hand(turns * 360, R * 0.8, 8, ORANGE)}</> : <>{hand(turns * 6, R * 0.75, 9, INK)}{hand(turns * 360, R * 0.86, 4, "#dc2626")}</>}
    <circle cx={CX} cy={CY} r="12" fill={INK} />
    {Array.from({ length: n }, (_, k) => <g key={k} opacity={k < whole ? 1 : 0}>
      <rect x={830} y={150 + k * 66} width={500} height={54} rx="16" fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
      <T x={1080} y={177 + k * 66} s={30} c={k === n - 1 ? GREEN : INK}>{`${k + 1} ${big} = ${(k + 1) * 60} ${small}`}</T>
    </g>)}
    <g opacity={res}>
      <rect x={760} y={470} width={640} height={72} rx="22" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={1080} y={506} s={38} c={GREEN}>{`${n} ${big} = ${n} × 60 = ${n * 60} ${small}`}</T>
    </g>
    <Pill x={1080} y={590} w={520} h={48} fill={TEAL} fs={24} o={ease((u - 0.84) / 0.06)}>{unit === "h" ? "في الساعةِ 60 دقيقة: أضربُ في 60" : "في الدقيقةِ 60 ثانية: أضربُ في 60"}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- perim */
function Perim({ l, w, unit, sq, g3, u }: { l: number; w: number; unit: string; sq?: boolean; g3?: boolean; u: number }) {
  const sc = Math.min(860 / l, 230 / w), RW = l * sc, RH = w * sc, x0 = 800 - RW / 2, y0 = 156 + (230 - RH) / 2, P = 2 * (l + w);
  const sides = [[x0, y0, x0 + RW, y0, l], [x0 + RW, y0, x0 + RW, y0 + RH, w], [x0 + RW, y0 + RH, x0, y0 + RH, l], [x0, y0 + RH, x0, y0, w]] as const;
  const tot = 2 * (RW + RH), walk = clamp((u - 0.08) / 0.44) * tot;
  let acc = 0, bug = [x0, y0], passed = 0;
  sides.forEach(([ax, ay, bx2, by2]) => { const len = Math.hypot(bx2 - ax, by2 - ay); if (walk >= acc) { const t = Math.min(1, (walk - acc) / len); bug = [ax + (bx2 - ax) * t, ay + (by2 - ay) * t]; if (t >= 0.999) passed++; } acc += len; });
  const terms = sides.slice(0, passed).map((s) => String(s[4])), sum = `${terms.join(" + ")}${passed === 4 ? ` = ${P} ${unit}` : ""}`;
  const rule = ease((u - 0.6) / 0.06), pill = ease((u - 0.76) / 0.06);
  const posts = (ax: number, ay: number, bx2: number, by2: number) => { const len = Math.hypot(bx2 - ax, by2 - ay), k = Math.max(2, Math.round(len / 56)); return Array.from({ length: k + 1 }, (_, j) => [ax + ((bx2 - ax) * j) / k, ay + ((by2 - ay) * j) / k]); };
  const labPos = [[x0 + RW / 2, y0 - 26], [x0 + RW + 50, y0 + RH / 2], [x0 + RW / 2, y0 + RH + 30], [x0 - 50, y0 + RH / 2]];
  return <g>
    <rect x={x0} y={y0} width={RW} height={RH} fill="#bbf7d0" />
    {Array.from({ length: Math.floor(RH / 34) }, (_, j) => <line key={j} x1={x0 + 14} y1={y0 + 20 + j * 34} x2={x0 + RW - 14} y2={y0 + 20 + j * 34} stroke="#86efac" strokeWidth="6" strokeDasharray="4 22" strokeLinecap="round" />)}
    {sides.map(([ax, ay, bx2, by2], i) => <g key={i}>
      <line x1={ax} y1={ay} x2={bx2} y2={by2} stroke={i < passed ? ORANGE : "#92400e"} strokeWidth={i < passed ? 9 : 5} strokeLinecap="round" />
      {posts(ax, ay, bx2, by2).map(([px, py], j) => <rect key={j} x={px - 4} y={py - 12} width={8} height={24} rx="2" fill="#78350f" />)}
      <g opacity={i < passed ? 1 : 0}>
        <rect x={labPos[i][0] - tw(`${sides[i][4]} ${unit}`, 26) / 2} y={labPos[i][1] - 20} width={tw(`${sides[i][4]} ${unit}`, 26)} height={40} rx="12" fill={ORANGE} />
        <T x={labPos[i][0]} y={labPos[i][1]} s={26} c="#fff">{`${sides[i][4]} ${unit}`}</T>
      </g>
    </g>)}
    <text x={bug[0]} y={bug[1]} fontSize="44" textAnchor="middle" dominantBaseline="central" opacity={u > 0.06 && u < 0.56 ? 1 : 0}>🐞</text>
    <T x={800} y={490} s={40} c={INK} o={ease((u - 0.1) / 0.05)}>{sum}</T>
    <g opacity={rule}>
      <rect x={340} y={524} width={920} height={60} rx="20" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      {g3 ? <T x={800} y={554} s={36} c={GREEN} ltr={false}>{`طولُ الحدودِ كلِّها: المحيطُ = ${iso(`${P} ${unit}`)}`}</T> : <T x={800} y={554} s={34} c={GREEN}>{sq ? `P = 4 × s = 4 × ${l} = ${P} ${unit}` : `P = (2 × l) + (2 × w) = (2 × ${l}) + (2 × ${w}) = ${P} ${unit}`}</T>}
    </g>
    <Pill x={800} y={614} w={500} h={42} fill={TEAL} fs={22} o={pill}>المحيطُ: مجموعُ أطوالِ أضلاعِ الشكل</Pill>
  </g>;
}

/* ---------------------------------------------------------------- area */
function Area({ l, w, unit, sq, u }: { l: number; w: number; unit: string; sq?: boolean; u: number }) {
  const cell = Math.min(80, 760 / l, 290 / w), GW = l * cell, GH = w * cell, x0 = 800 - GW / 2, y0 = 160 + (290 - GH) / 2, A = l * w, N = l * w;
  const tile = (j: number) => ease((u - 0.08 - (j / N) * 0.42) / 0.03), rowsDone = Math.floor(clamp((u - 0.08) / 0.42) * w + 1e-6);
  const rule = ease((u - 0.58) / 0.06), pill = ease((u - 0.74) / 0.06), lab = ease((u - 0.02) / 0.05);
  return <g>
    <g opacity={lab}>
      <rect x={1270} y={140} width={56} height={56} rx="6" fill="#93c5fd" stroke={BLUE} strokeWidth="3" />
      <T x={1360} y={168} s={26} c={BLUE} a="start">{`1 ${unit}²`}</T>
    </g>
    <rect x={x0} y={y0} width={GW} height={GH} fill="#fff" stroke={INK} strokeWidth="5" />
    {Array.from({ length: N }, (_, j) => { const r = Math.floor(j / l), c = j % l, a = tile(j); return <g key={j} opacity={a}>
      <rect x={x0 + c * cell + 3} y={y0 + r * cell + 3} width={cell - 6} height={cell - 6} rx="5" fill={r % 2 ? "#bfdbfe" : "#93c5fd"} />
      {cell > 34 && <T x={x0 + c * cell + cell / 2} y={y0 + r * cell + cell / 2} s={Math.min(24, cell * 0.38)} c="#1e3a8a">{j + 1}</T>}
    </g>; })}
    <rect x={x0} y={y0} width={GW} height={GH} fill="none" stroke={INK} strokeWidth="5" />
    <g opacity={lab}>
      <T x={x0 + GW / 2} y={y0 - 24} s={28} c={ORANGE}>{`${l} ${unit}`}</T>
      <T x={x0 - 18} y={y0 + GH / 2} s={28} c={ORANGE} a="end">{`${w} ${unit}`}</T>
    </g>
    {Array.from({ length: w }, (_, r) => <T key={r} x={x0 + GW + 20} y={y0 + r * cell + cell / 2} s={Math.min(24, cell * 0.5)} c={TEAL} a="start" o={r < rowsDone ? 1 : 0}>{`${l}`}</T>)}
    <T x={800} y={492} s={38} c={INK} o={ease((u - 0.5) / 0.05)}>{`${w} × ${l} = ${A}`}</T>
    <g opacity={rule}>
      <rect x={420} y={524} width={760} height={60} rx="20" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={554} s={36} c={GREEN}>{sq ? `A = s × s = ${l} × ${l} = ${A} ${unit}²` : `A = l × w = ${l} × ${w} = ${A} ${unit}²`}</T>
    </g>
    <Pill x={800} y={614} w={620} h={42} fill={TEAL} fs={22} o={pill}>المساحةُ: عددُ الوحداتِ المربّعةِ التي تغطّي الشكل</Pill>
  </g>;
}

export function MeasInsert({ p, t, dur }: { p: MeasProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "conv" ? <Conv v={p.v} units={p.units} f={p.f} from={p.fr} to={p.to} names={p.names} u={u} />
      : p.kind === "ucmp" ? <UCmp a={p.a} b={p.b} f={p.f} look={p.look} names={p.names} emo={p.emo} u={u} />
        : p.kind === "jug" ? <Jug cup={p.cup} n={p.n} u={u} />
          : p.kind === "tclock" ? <TClock n={p.n} unit={p.unit} u={u} />
            : p.kind === "perim" ? <Perim l={p.l} w={p.w} unit={p.u} sq={p.sq} g3={p.g3} u={u} /> : <Area l={p.l} w={p.w} unit={p.u} sq={p.sq} u={u} />
  }</g>;
}
