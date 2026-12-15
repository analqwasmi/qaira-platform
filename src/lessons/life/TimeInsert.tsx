"use client";
/* Time filmed as big inserts of a lesson film (grade 3, «الزمن»), animated by the film clock:
 *   tread: reading a clock to the minute: the hour from the short hand, then the long hand sweeps round from 12
 *          counting by fives and then by ones; the digital time (a.m. / p.m.); illa: the minutes left to the next hour;
 *   tspan: an elapsed time on a time line: jumps of whole hours, then of five minutes, then of one, added up;
 *   tday:  the day from midnight to midnight, a.m. before noon and p.m. after it, with activities placed on it;
 *   tcal:  a month's calendar: counting the days from one date to another, or on from a date (by days or weeks).
 * Times and dates read left to right as in the book. Drawn in SVG on the 1600 × 900 set, inside the panel. */
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE } from "./GeoInsert";

// Arabic counting words: 1 ساعة واحدة, 2 ساعتان, 3–10 ساعات, 11+ ساعة (same for دقيقة)
const hrs = (n: number) => n === 1 ? "ساعة واحدة" : n === 2 ? "ساعتان" : n <= 10 ? `${n} ساعات` : `${n} ساعة`;
const mins = (n: number) => n === 1 ? "دقيقة واحدة" : n === 2 ? "دقيقتان" : n <= 10 ? `${n} دقائق` : `${n} دقيقة`;
export type TimeProp =
  | { kind: "tread"; h: number; m: number; ap?: "am" | "pm"; illa?: boolean; read?: string }
  | { kind: "tspan"; a: string; b: string }                                    // "1:20" → "1:43", or "9:30 am" → "11:55 am"
  | { kind: "tday"; items: { t: string; e: string; n?: string }[] }           // t "7:00 am"
  | { kind: "tcal"; title: string; days: number; start: number; a: number; b?: number; add?: number; week?: boolean };
export const TIME_KINDS = ["tread", "tspan", "tday", "tcal"];

const iso = (m: string) => `⁦${m}⁩`;
const pad = (m: number) => String(m).padStart(2, "0");
const AP = { am: "a.m.", pm: "p.m." } as const;
const rad = (d: number) => (d * Math.PI) / 180;
const at = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.sin(rad(deg)), cy - r * Math.cos(rad(deg))] as const;
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

/* ---------------------------------------------------------------- tread */
function Face({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return <>
    <circle cx={cx} cy={cy + 8} r={r + 18} fill="#00000018" />
    <circle cx={cx} cy={cy} r={r + 18} fill="#2f6fde" /><circle cx={cx} cy={cy} r={r} fill="#fff" />
    {Array.from({ length: 60 }, (_, i) => { const [x1, y1] = at(cx, cy, i % 5 ? r - 12 : r - 26, i * 6), [x2, y2] = at(cx, cy, r - 4, i * 6); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#334155" strokeWidth={i % 5 ? 2 : 5} />; })}
    {Array.from({ length: 12 }, (_, i) => { const [x, y] = at(cx, cy, r - 56, (i + 1) * 30); return <T key={i} x={x} y={y} s={32} c={INK}>{i + 1}</T>; })}
  </>;
}
const Hand = ({ cx, cy, deg, len, w, c }: { cx: number; cy: number; deg: number; len: number; w: number; c: string }) => {
  const [x, y] = at(cx, cy, len, deg);
  return <line x1={cx} y1={cy} x2={x} y2={y} stroke={c} strokeWidth={w} strokeLinecap="round" />;
};
function sector(cx: number, cy: number, r: number, a0: number, a1: number) {
  if (a1 - a0 < 0.01) return "";
  const [x0, y0] = at(cx, cy, r, a0), [x1, y1] = at(cx, cy, r, a1);
  return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1} Z`;
}
function TRead({ h, m, ap, illa, read, u }: { h: number; m: number; ap?: "am" | "pm"; illa?: boolean; read?: string; u: number }) {
  const CX = 480, CY = 372, R = 196, H = h % 12 || 12, next = (H % 12) + 1;
  const face = ease(u / 0.06), hourP = ease((u - 0.08) / 0.06), sweep = clamp((u - 0.22) / 0.4), cur = Math.floor(m * sweep + 1e-6);
  const fives = Math.floor(m / 5), dig = ease((u - 0.66) / 0.06), left = 60 - m;
  const back = illa ? clamp((u - 0.72) / 0.12) : 0, rd = ease((u - (illa ? 0.86 : 0.76)) / 0.06);
  const counting = sweep > 0 && sweep < 1 ? (cur < fives * 5 || fives === 0 ? (fives ? "أعدُّ بالخمسات: 5، 10، 15…" : "أعدُّ الدقائقَ واحدةً واحدة") : "ثمّ أعدُّ بالآحاد") : "";
  const hourA = (H % 12 + m / 60) * 30;
  return <g>
    <g opacity={face}>
      <Face cx={CX} cy={CY} r={R} />
      <path d={sector(CX, CY, R - 4, (H % 12) * 30, (H % 12) * 30 + 30)} fill={ORANGE} opacity={0.16 * hourP * (1 - dig * 0.6)} />
      {illa && <path d={sector(CX, CY, R - 4, m * 6, m * 6 + (360 - m * 6) * back)} fill={PURPLE} opacity={0.18} />}
      <Hand cx={CX} cy={CY} deg={hourA} len={R * 0.5} w={14} c={hourP > 0 && dig < 1 ? ORANGE : INK} />
      <Hand cx={CX} cy={CY} deg={m * 6 * sweep} len={R * 0.8} w={8} c={INK} />
      <circle cx={CX} cy={CY} r="13" fill="#ffc61a" stroke={INK} strokeWidth="3" />
      {Array.from({ length: fives }, (_, k) => {
        const v = (k + 1) * 5, [x, y] = at(CX, CY, R + 44, v * 6), on = cur >= v;
        return on && <g key={k}><circle cx={x} cy={y} r="23" fill={TEAL} /><T x={x} y={y} s={22} c="#fff">{v}</T></g>;
      })}
      {Array.from({ length: m - fives * 5 }, (_, k) => {
        const v = fives * 5 + k + 1, [x, y] = at(CX, CY, R + 34, v * 6);
        return cur >= v && <circle key={k} cx={x} cy={y} r="9" fill={ORANGE} />;
      })}
    </g>
    <g opacity={hourP}>
      <rect x={880} y={150} width={440} height={70} rx="20" fill="#fff7ed" stroke={ORANGE} strokeWidth="4" />
      <T x={1100} y={185} s={34} c={ORANGE} ltr={false}>{`الساعة: ${H}`}</T>
    </g>
    <g opacity={ease((u - 0.2) / 0.05)}>
      <rect x={880} y={240} width={440} height={70} rx="20" fill="#f0fdfa" stroke={TEAL} strokeWidth="4" />
      <T x={1100} y={275} s={34} c={TEAL} ltr={false}>{`الدقائق: ${cur}`}</T>
    </g>
    {counting && <T x={1100} y={344} s={24} c="#475569" ltr={false}>{counting}</T>}
    <g opacity={dig}>
      <rect x={900} y={372} width={400} height={104} rx="18" fill="#0f172a" />
      <T x={1100} y={425} s={ap ? 56 : 66} c="#facc15">{`${H}:${pad(m)}${ap ? ` ${AP[ap]}` : ""}`}</T>
    </g>
    {illa && back > 0 && <g opacity={ease(back * 3)}>
      <rect x={880} y={496} width={440} height={56} rx="18" fill="#f5f3ff" stroke={PURPLE} strokeWidth="3" />
      <T x={1100} y={524} s={27} c={PURPLE} ltr={false}>{`إلى ${next}: بقيَ ${mins(Math.round(left * back))}`}</T>
    </g>}
    {read && <Pill x={1100} y={illa ? 596 : 540} w={Math.min(560, read.length * 21 + 70)} h={58} fill={illa ? PURPLE : GREEN} fs={30} o={rd}>{read}</Pill>}
  </g>;
}

/* ---------------------------------------------------------------- tspan */
const parse = (s: string) => {
  const [hm, ap] = s.trim().split(/\s+/), [h, m] = hm.split(":").map(Number);
  return { min: (ap ? (h % 12) + (ap === "pm" ? 12 : 0) : h) * 60 + m, ap: ap as "am" | "pm" | undefined };
};
const show = (min: number, ap?: boolean) => { const h24 = Math.floor(min / 60) % 24, h = ap ? (h24 % 12 || 12) : h24 || 12; return `${h}:${pad(min % 60)}${ap ? ` ${h24 < 12 ? "a.m." : "p.m."}` : ""}`; };
function TSpan({ a, b, u }: { a: string; b: string; u: number }) {
  const A = parse(a), B = parse(b), ap = !!A.ap;
  const jumps: { from: number; d: number }[] = [];
  let c = A.min;
  for (const d of [60, 5, 1]) while (c + d <= B.min) { jumps.push({ from: c, d }); c += d; }
  const W = { 60: 3, 5: 1, 1: 0.5 } as Record<number, number>, tot = jumps.reduce((s, j) => s + W[j.d], 0) || 1;
  const X0 = 250, X1 = 1350, Y = 352, xs = [X0];
  jumps.forEach((j) => xs.push(xs[xs.length - 1] + ((X1 - X0) * W[j.d]) / tot));
  const n = jumps.length, span = 0.56 / Math.max(1, n), jp = (k: number) => clamp((u - 0.12 - k * span) / (span * 0.85));
  const done = jumps.filter((_, k) => jp(k) >= 1);
  const HH = done.filter((j) => j.d === 60).length, MM = done.filter((j) => j.d < 60).reduce((s, j) => s + j.d, 0);
  const allH = jumps.filter((j) => j.d === 60).length, allM = jumps.filter((j) => j.d < 60).reduce((s, j) => s + j.d, 0);
  const res = ease((u - 0.74) / 0.06), line = ease(u / 0.08);
  const labelAt = (k: number) => k === 0 || k === n || jumps[k - 1].d === 60 || (jumps[k - 1].d === 5 && jumps[k]?.d === 1);
  const result = allH ? (allM ? `${hrs(allH)} و${mins(allM)}` : hrs(allH)) : mins(allM);
  return <g>
    <T x={800} y={150} s={32} c={INK} ltr={false} o={line}>{`من ${iso(show(A.min, ap))} إلى ${iso(show(B.min, ap))}`}</T>
    <g opacity={line}>
      <line x1={X0 - 30} x2={X1 + 30} y1={Y} y2={Y} stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <circle cx={X0} cy={Y} r="12" fill={ORANGE} />
      <circle cx={X1} cy={Y} r="12" fill={BLUE} opacity={res > 0 ? 1 : 0.35} />
    </g>
    {jumps.map((j, k) => {
      const p = jp(k), x0 = xs[k], x1 = xs[k + 1], hgt = j.d === 60 ? 120 : j.d === 5 ? 64 : 40, col = j.d === 60 ? PURPLE : j.d === 5 ? TEAL : ORANGE;
      if (p <= 0) return null;
      const mx = (x0 + x1) / 2, path = `M ${x0} ${Y - 6} Q ${mx} ${Y - 6 - hgt * 2} ${x1} ${Y - 6}`;
      return <g key={k}>
        <path d={path} fill="none" stroke={col} strokeWidth={j.d === 1 ? 3 : 5} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
        {p >= 1 && <line x1={x1} y1={Y - 14} x2={x1} y2={Y + 14} stroke={col} strokeWidth="4" />}
        {p >= 1 && j.d !== 1 && (j.d === 60
          ? <T x={mx} y={Y - hgt - 22} s={24} c={col} ltr={false}>1 ساعة</T>
          : <T x={mx} y={Y - hgt - 18} s={20} c={col}>+5</T>)}
      </g>;
    })}
    {jumps.some((j) => j.d === 1) && jp(jumps.findIndex((j) => j.d === 1)) > 0 && (() => {
      const k0 = jumps.findIndex((j) => j.d === 1), k1 = jumps.length - 1;
      return <T x={(xs[k0] + xs[k1 + 1]) / 2} y={Y - 74} s={20} c={ORANGE}>+1</T>;
    })()}
    {xs.map((x, k) => (labelAt(k) && (k === 0 || jp(k - 1) >= 1)) && <T key={k} x={x} y={Y + 42} s={k === 0 || k === n ? 26 : 21} c={k === 0 ? ORANGE : k === n ? BLUE : "#475569"}>{show(A.min + jumps.slice(0, k).reduce((s, j) => s + j.d, 0), ap)}</T>)}
    <g opacity={ease((u - 0.1) / 0.05)}>
      {allH > 0 && <><rect x={420} y={436} width={340} height={66} rx="20" fill="#f5f3ff" stroke={PURPLE} strokeWidth="4" />
        <T x={590} y={469} s={32} c={PURPLE} ltr={false}>{`الساعات: ${HH}`}</T></>}
      <rect x={allH ? 840 : 630} y={436} width={340} height={66} rx="20" fill="#f0fdfa" stroke={TEAL} strokeWidth="4" />
      <T x={allH ? 1010 : 800} y={469} s={32} c={TEAL} ltr={false}>{`الدقائق: ${MM}`}</T>
    </g>
    <g opacity={res}>
      <rect x={480} y={530} width={640} height={80} rx="26" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={570} s={40} c={GREEN} ltr={false}>{result}</T>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- tday */
function TDay({ items, u }: { items: { t: string; e: string; n?: string }[]; u: number }) {
  const X0 = 240, X1 = 1360, Y = 330, BH = 54, px = (min: number) => X0 + ((X1 - X0) * min) / 1440, mid = (X0 + X1) / 2;
  const band = ease(u / 0.08), amG = ease((u - 0.1) / 0.08), pmG = ease((u - 0.26) / 0.08), span = 0.4 / Math.max(1, items.length);
  return <g>
    <g opacity={band}>
      <defs>
        <linearGradient id="tdAm" x1="0" x2="1"><stop offset="0" stopColor="#1e3a8a" /><stop offset=".3" stopColor="#f9a8d4" /><stop offset="1" stopColor="#fde68a" /></linearGradient>
        <linearGradient id="tdPm" x1="0" x2="1"><stop offset="0" stopColor="#fde68a" /><stop offset=".7" stopColor="#fb923c" /><stop offset="1" stopColor="#1e3a8a" /></linearGradient>
      </defs>
      <rect x={X0} y={Y - BH / 2} width={mid - X0} height={BH} rx="12" fill="url(#tdAm)" />
      <rect x={mid} y={Y - BH / 2} width={X1 - mid} height={BH} rx="12" fill="url(#tdPm)" />
      {Array.from({ length: 25 }, (_, i) => <line key={i} x1={px(i * 60)} x2={px(i * 60)} y1={Y + BH / 2} y2={Y + BH / 2 + (i % 3 ? 10 : 18)} stroke={INK} strokeWidth={i % 12 ? 2 : 5} />)}
      {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((hh) => <T key={hh} x={px(hh * 60)} y={Y + BH / 2 + 36} s={hh % 12 ? 22 : 28} c={INK}>{hh % 12 || 12}</T>)}
      <T x={X0} y={Y + BH / 2 + 70} s={20} c="#475569" ltr={false}>منتصفُ الليل</T>
      <T x={mid} y={Y + BH / 2 + 70} s={22} c={ORANGE} ltr={false}>الظهر</T>
      <T x={X1} y={Y + BH / 2 + 70} s={20} c="#475569" ltr={false}>منتصفُ الليل</T>
      <T x={X0 + 4} y={Y - BH / 2 - 26} s={30}>🌙</T><T x={mid} y={Y - BH / 2 - 26} s={34}>☀️</T><T x={X1 - 4} y={Y - BH / 2 - 26} s={30}>🌙</T>
    </g>
    <g opacity={amG}>
      <path d={`M ${X0 + 10} 200 Q ${X0 + 10} 180 ${X0 + 40} 180 L ${mid - 40} 180 Q ${mid - 10} 180 ${mid - 10} 200`} fill="none" stroke={BLUE} strokeWidth="5" />
      <Pill x={(X0 + mid) / 2} y={162} w={300} h={50} fill={BLUE} fs={26}>{`${iso("a.m.")} قبلَ الظهر`}</Pill>
    </g>
    <g opacity={pmG}>
      <path d={`M ${mid + 10} 200 Q ${mid + 10} 180 ${mid + 40} 180 L ${X1 - 40} 180 Q ${X1 - 10} 180 ${X1 - 10} 200`} fill="none" stroke={ORANGE} strokeWidth="5" />
      <Pill x={(mid + X1) / 2} y={162} w={300} h={50} fill={ORANGE} fs={26}>{`${iso("p.m.")} بعدَ الظهر`}</Pill>
    </g>
    {items.map((it, i) => {
      const o = ease((u - 0.42 - i * span) / (span * 0.7)), { min, ap } = parse(it.t), x = px(min), c = ap === "pm" ? ORANGE : BLUE, ly = 488 + (i % 2) * 74;
      return o > 0 && <g key={i} opacity={o}>
        <line x1={x} x2={x} y1={Y + BH / 2} y2={ly - 30} stroke={c} strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={x} cy={Y} r="12" fill="#fff" stroke={c} strokeWidth="5" />
        <rect x={x - 92} y={ly - 30} width={184} height={64} rx="16" fill="#fff" stroke={c} strokeWidth="3" />
        <T x={x - 58} y={ly + 2} s={34}>{it.e}</T>
        <T x={x + 22} y={ly - 8} s={21} c={c}>{show(min, true)}</T>
        {it.n && <T x={x + 22} y={ly + 18} s={16} c="#475569" ltr={false}>{it.n}</T>}
      </g>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- tcal */
function TCal({ title, days, start, a, b, add, week, u }: { title: string; days: number; start: number; a: number; b?: number; add?: number; week?: boolean; u: number }) {
  const CW = 92, CH = 62, X0 = 196, Y0 = 214, end = b ?? a + (add ?? 0), n = end - a;
  const cell = (d: number) => { const i = start + d - 1; return [X0 + (6 - (i % 7)) * CW, Y0 + Math.floor(i / 7) * CH] as const; };   // right to left: الأحد on the right
  const grid = ease(u / 0.08), mark = ease((u - 0.1) / 0.05), cnt = clamp((u - 0.18) / 0.48), res = ease((u - 0.72) / 0.06);
  const steps = week ? Math.round(n / 7) : n, lit = Math.floor(steps * cnt + 1e-6), litDays = week ? lit * 7 : lit;
  const rows = Math.ceil((start + days) / 7);
  return <g>
    <g opacity={grid}>
      <rect x={X0 - 8} y={118} width={7 * CW + 16} height={Y0 - 118 + rows * CH + 10} rx="18" fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
      <rect x={X0} y={126} width={7 * CW} height={44} rx="12" fill="#3d8bff" />
      <T x={X0 + 3.5 * CW} y={148} s={28} c="#fff" ltr={false}>{title}</T>
      {DAYS.map((d, i) => <T key={d} x={X0 + (6 - i) * CW + CW / 2} y={192} s={16} c="#334155" ltr={false}>{d}</T>)}
      {Array.from({ length: days }, (_, k) => {
        const d = k + 1, [x, y] = cell(d), isA = d === a, on = d > a && d <= a + litDays && (!week || (d - a) % 7 === 0), isEnd = d === end && res > 0;
        const fill = isA && mark > 0 ? ORANGE : isEnd ? BLUE : on ? "#bbf7d0" : "#f6f8fb";
        return <g key={d}>
          <rect x={x + 3} y={y + 3} width={CW - 6} height={CH - 6} rx="10" fill={fill} />
          <T x={x + CW / 2} y={y + CH / 2} s={26} c={(isA && mark > 0) || isEnd ? "#fff" : INK}>{d}</T>
          {on && !week && <T x={x + 16} y={y + 14} s={13} c={GREEN}>{d - a}</T>}
        </g>;
      })}
      {week && Array.from({ length: lit }, (_, k) => {
        const [xa, ya] = cell(a + k * 7), [xb, yb] = cell(a + (k + 1) * 7);
        return <g key={k}><path d={`M ${xa + 10} ${ya + CH / 2} Q ${xa - 26} ${(ya + yb) / 2 + CH / 2} ${xb + 10} ${yb + CH / 2}`} fill="none" stroke={PURPLE} strokeWidth="4" />
          <T x={xa - 30} y={(ya + yb) / 2 + CH / 2} s={20} c={PURPLE}>+7</T></g>;
      })}
    </g>
    <g opacity={ease((u - 0.16) / 0.05)}>
      <rect x={1000} y={220} width={380} height={74} rx="20" fill={week ? "#f5f3ff" : "#f0fdf4"} stroke={week ? PURPLE : GREEN} strokeWidth="4" />
      <T x={1190} y={257} s={32} c={week ? PURPLE : GREEN} ltr={false}>{week ? `الأسابيع: ${lit}` : `الأيّام: ${lit}`}</T>
    </g>
    {week && <Pill x={1190} y={330} w={300} h={50} fill={PURPLE} fs={24} o={ease((u - 0.2) / 0.05)}>{`${iso("1")} أسبوع = ${iso("7")} أيّام`}</Pill>}
    <g opacity={res}>
      <rect x={1000} y={392} width={380} height={86} rx="22" fill="#eff6ff" stroke={BLUE} strokeWidth="4" />
      <T x={1190} y={435} s={42} c={BLUE}>{b !== undefined ? `${b} − ${a} = ${n}` : `${a} + ${n} = ${end}`}</T>
    </g>
    <Pill x={1190} y={530} w={340} h={58} fill={b !== undefined ? GREEN : BLUE} fs={30} o={ease((u - 0.8) / 0.06)}>{b !== undefined ? `${n} يوماً` : `${end} ${title}`}</Pill>
  </g>;
}

export function TimeInsert({ p, t, dur }: { p: TimeProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "tread" ? <TRead h={p.h} m={p.m} ap={p.ap} illa={p.illa} read={p.read} u={u} />
      : p.kind === "tspan" ? <TSpan a={p.a} b={p.b} u={u} />
        : p.kind === "tday" ? <TDay items={p.items} u={u} />
          : <TCal title={p.title} days={p.days} start={p.start} a={p.a} b={p.b} add={p.add} week={p.week} u={u} />
  }</g>;
}
