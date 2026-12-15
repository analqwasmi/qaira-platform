"use client";
/* Grade 3 data and chance filmed as big inserts of a lesson film («البياناتُ والاحتمالات»), animated by the film clock:
 *   tway: a two-way table: each item comes in, its row property and its column property light up, and it drops into the
 *         box where they meet;
 *   tbar: a bar graph of squares: (from a tally table, one square for every tally mark) the bars build up square by
 *         square; then the most and the least, the difference between two bars, or the total;
 *   bags: drawing without looking from bags (one to three): a few draws from each, then certain, possible or impossible.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (y 100–640); laid out right to left. */
import type React from "react";
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE } from "./GeoInsert";

export type TRow = { e?: string; t: string; n: number };
export type Data3Prop =
  | { kind: "tway"; rh: [string, string]; ch: [string, string]; items: { t: string; r: 0 | 1; c: 0 | 1 }[]; title?: string }
  | { kind: "tbar"; rows: TRow[]; title?: string; tally?: boolean; cmp?: [number, number]; sum?: boolean; horiz?: boolean }
  | { kind: "bags"; bags: { items: string[]; pick: string }[] };
export const DATA3_KINDS = ["tway", "tbar", "bags"];

const COL = [ORANGE, BLUE, TEAL, PURPLE, "#db2777", "#65a30d"];
const RED = "#dc2626";

/* ---------------------------------------------------------------- tway */
function TWay({ rh, ch, items, title, u }: { rh: [string, string]; ch: [string, string]; items: { t: string; r: 0 | 1; c: 0 | 1 }[]; title?: string; u: number }) {
  // right to left: the row names in the right-hand column, the first property column next to it
  const HX = [1060, 1320], CX = [[680, 1060], [300, 680]], RY = [[226, 372], [372, 518]], TOP = 156;
  const N = items.length, span = 0.6 / N, tab = ease(u / 0.06);
  const ph = (k: number) => clamp((u - 0.08 - k * span) / span);
  const cur = items.findIndex((_, k) => ph(k) < 1), per = [[0, 0], [0, 0]];
  const placed = items.map((it) => { const j = per[it.r][it.c]++; return j; });
  const count = (r: number, c: number) => items.filter((it) => it.r === r && it.c === c).length;
  const slot = (r: number, c: number, j: number) => {
    const n = count(r, c), w = CX[c][1] - CX[c][0], x = CX[c][1] - ((j + 0.5) * w) / Math.max(1, n);
    return [x, (RY[r][0] + RY[r][1]) / 2] as const;
  };
  const hiR = cur >= 0 && ph(cur) > 0.15 ? items[cur].r : -1, hiC = cur >= 0 && ph(cur) > 0.35 ? items[cur].c : -1;
  return <g>
    {title && <T x={800} y={124} s={26} c={INK} ltr={false} o={tab}>{title}</T>}
    <g opacity={tab}>
      <rect x={CX[1][0]} y={TOP} width={HX[1] - CX[1][0]} height={RY[1][1] - TOP} rx="14" fill="#fff" stroke="#94a3b8" strokeWidth="3" />
      {[0, 1].map((c) => <g key={"c" + c}>
        <rect x={CX[c][0]} y={TOP} width={CX[c][1] - CX[c][0]} height={RY[0][0] - TOP} fill={hiC === c ? "#fde68a" : "#e0f2fe"} stroke="#94a3b8" strokeWidth="3" />
        <T x={(CX[c][0] + CX[c][1]) / 2} y={(TOP + RY[0][0]) / 2} s={32} c={INK} ltr={false}>{ch[c]}</T>
      </g>)}
      {[0, 1].map((r) => <g key={"r" + r}>
        <rect x={HX[0]} y={RY[r][0]} width={HX[1] - HX[0]} height={RY[r][1] - RY[r][0]} fill={hiR === r ? "#fde68a" : "#fef3c7"} stroke="#94a3b8" strokeWidth="3" />
        <T x={(HX[0] + HX[1]) / 2} y={(RY[r][0] + RY[r][1]) / 2} s={32} c={INK} ltr={false}>{rh[r]}</T>
        {[0, 1].map((c) => <rect key={c} x={CX[c][0]} y={RY[r][0]} width={CX[c][1] - CX[c][0]} height={RY[r][1] - RY[r][0]} fill={hiR === r && hiC === c ? "#fef9c3" : "none"} stroke="#94a3b8" strokeWidth="3" />)}
      </g>)}
    </g>
    {items.map((it, k) => {
      const p = ph(k); if (p <= 0) return null;
      const [ex, ey] = slot(it.r, it.c, placed[k]), sx = 800, sy = 588, f = ease((p - 0.55) / 0.4), x = sx + (ex - sx) * f, y = sy + (ey - sy) * f - Math.sin(Math.PI * f) * 60;
      const [em, ...nm] = it.t.split(" "), many = count(it.r, it.c) > 2;
      return <g key={k} opacity={ease(p / 0.12)}>
        <text x={x} y={y - (nm.length ? (many ? 16 : 20) : 0)} fontSize={many ? 48 : 62} fontWeight={nm.length ? undefined : 900} fill={INK} textAnchor="middle" dominantBaseline="central">{em}</text>
        {nm.length > 0 && <T x={x} y={y + (many ? 32 : 42)} s={many ? 22 : 27} c="#334155" ltr={false}>{nm.join(" ")}</T>}
      </g>;
    })}
    <Pill x={800} y={604} w={680} h={46} fill={TEAL} fs={24} o={ease((u - 0.74) / 0.06)}>كلُّ خانةٍ تجمعُ صفتين: صفةَ الصفِّ وصفةَ العمود</Pill>
  </g>;
}

/* ---------------------------------------------------------------- tally marks */
function Tally({ x, y, n, lit, h = 34 }: { x: number; y: number; n: number; lit: number; h?: number }) {
  // groups of five read right to left: four strokes and a fifth across them
  const out: React.ReactElement[] = [], gw = 70;
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5), k = i % 5, gx = x - g * (gw + 18), on = i < lit, c = on ? ORANGE : INK;
    out.push(k < 4
      ? <line key={i} x1={gx - k * 16} y1={y - h / 2} x2={gx - k * 16} y2={y + h / 2} stroke={c} strokeWidth={on ? 6 : 4} strokeLinecap="round" />
      : <line key={i} x1={gx + 8} y1={y + h / 2 - 2} x2={gx - 3 * 16 - 8} y2={y - h / 2 + 2} stroke={c} strokeWidth={on ? 6 : 4} strokeLinecap="round" />);
  }
  return <g>{out}</g>;
}

/* ---------------------------------------------------------------- tbar */
function TBar({ rows, title, tally, cmp, sum, horiz, u }: { rows: TRow[]; title?: string; tally?: boolean; cmp?: [number, number]; sum?: boolean; horiz?: boolean; u: number }) {
  const m = rows.length, mx = Math.max(...rows.map((r) => r.n)), N = rows.reduce((a, r) => a + r.n, 0);
  const axis = ease((u - 0.01) / 0.06), build = clamp((u - 0.08) / 0.5), shown = Math.floor(build * N + 1e-6);
  const before = rows.map((_, i) => rows.slice(0, i).reduce((a, r) => a + r.n, 0)), lit = (i: number) => Math.max(0, Math.min(rows[i].n, shown - before[i]));
  const done = shown >= N, endA = ease((u - 0.62) / 0.06), endB = ease((u - 0.72) / 0.06);
  const lo = rows.findIndex((r) => r.n === Math.min(...rows.map((q) => q.n))), hi = rows.findIndex((r) => r.n === mx);
  // the graph sits left of the tally table when there is one
  const GL = tally ? 250 : 380, GR = tally ? 900 : 1220;
  const tab = tally ? <g opacity={axis}>
    <rect x={960} y={150} width={460} height={60} rx="12" fill="#e0f2fe" stroke="#94a3b8" strokeWidth="3" />
    <T x={1300} y={180} s={24} c={INK} ltr={false}>{title ?? ""}</T>
    <T x={1080} y={180} s={24} c={INK} ltr={false}>الإشارات</T>
    {rows.map((r, i) => { const y = 240 + i * Math.min(84, 330 / m); return <g key={i}>
      <rect x={960} y={y - 30} width={460} height={60} fill={shown > before[i] && shown <= before[i] + r.n && !done ? "#fef9c3" : "#fff"} stroke="#cbd5e1" strokeWidth="2" />
      <text x={1390} y={y} fontSize="30" textAnchor="middle" dominantBaseline="central">{r.e ?? ""}</text>
      <T x={1290} y={y} s={22} c="#334155" ltr={false}>{r.t}</T>
      <Tally x={1180} y={y} n={r.n} lit={lit(i)} h={30} />
    </g>; })}
  </g> : null;
  if (horiz) {
    const L = GL + 150, Rr = GR, Tp = 170, B = 520, cs = Math.min((Rr - L) / (mx + 1), 90), bh = Math.min((B - Tp) / m - 18, 64), x = (v: number) => L + v * cs;
    return <g>
      {!tally && title && <T x={800} y={132} s={28} c={INK} ltr={false} o={axis}>{title}</T>}
      {tab}
      <g opacity={axis}>
        {Array.from({ length: mx + 1 }, (_, v) => <g key={v}><line x1={x(v)} y1={Tp} x2={x(v)} y2={B} stroke="#e2e8f0" strokeWidth="2" /><T x={x(v)} y={B + 24} s={20} c="#475569">{v}</T></g>)}
        <line x1={L} y1={Tp - 10} x2={L} y2={B} stroke={INK} strokeWidth="4" /><line x1={L} y1={B} x2={x(mx) + 20} y2={B} stroke={INK} strokeWidth="4" />
      </g>
      {rows.map((r, i) => { const cy = Tp + ((i + 0.5) * (B - Tp)) / m; return <g key={i}>
        <text x={L - 110} y={cy} fontSize="32" textAnchor="middle" dominantBaseline="central" opacity={axis}>{r.e ?? ""}</text>
        <T x={L - 50} y={cy} s={20} c="#334155" ltr={false} o={axis}>{r.t}</T>
        {Array.from({ length: lit(i) }, (_, k) => <rect key={k} x={x(k) + 2} y={cy - bh / 2} width={cs - 4} height={bh} rx="5" fill={COL[i % COL.length]} />)}
        <T x={x(r.n) + 26} y={cy} s={26} c={INK} o={lit(i) === r.n ? 1 : 0}>{r.n}</T>
      </g>; })}
      <Pill x={800} y={606} w={560} h={46} fill={TEAL} fs={24} o={endB}>كلُّ إشارةٍ مربّعٌ واحدٌ في العمود</Pill>
    </g>;
  }
  const Tp = 160, B = 486, cs = Math.min((B - Tp) / mx, 62), slotW = (GR - GL) / m, bw = Math.min(slotW * 0.5, 120), cx = (i: number) => GL + (i + 0.5) * slotW, y = (v: number) => B - v * cs;
  const [ca, cb] = cmp ?? [hi, lo], big = rows[ca].n >= rows[cb].n ? ca : cb, small = big === ca ? cb : ca, d = rows[big].n - rows[small].n;
  return <g>
    {!tally && title && <T x={800} y={132} s={28} c={INK} ltr={false} o={axis}>{title}</T>}
    {tab}
    <g opacity={axis}>
      {Array.from({ length: mx + 1 }, (_, v) => <g key={v}><line x1={GL} y1={y(v)} x2={GR} y2={y(v)} stroke="#e2e8f0" strokeWidth="2" /><T x={GL - 16} y={y(v)} s={20} c="#475569" a="end">{v}</T></g>)}
      <line x1={GL} y1={Tp - 14} x2={GL} y2={B} stroke={INK} strokeWidth="4" /><line x1={GL} y1={B} x2={GR} y2={B} stroke={INK} strokeWidth="4" />
    </g>
    {rows.map((r, i) => <g key={i}>
      {Array.from({ length: lit(i) }, (_, k) => { const extra = cmp && i === big && k >= rows[small].n && endA > 0.5; return <rect key={k} x={cx(i) - bw / 2} y={y(k + 1) + 2} width={bw} height={cs - 4} rx="5" fill={extra ? "#facc15" : COL[i % COL.length]} stroke={extra ? "#a16207" : "none"} strokeWidth="3" />; })}
      <T x={cx(i)} y={y(r.n) - 22} s={26} c={INK} o={lit(i) === r.n ? 1 : 0}>{r.n}</T>
      <text x={cx(i)} y={B + 30} fontSize="32" textAnchor="middle" dominantBaseline="central" opacity={axis}>{r.e ?? ""}</text>
      <T x={cx(i)} y={B + 66} s={20} c="#334155" ltr={false} o={axis}>{r.t}</T>
    </g>)}
    {done && cmp && <g opacity={endA}>
      <line x1={Math.min(cx(small), cx(big)) - bw / 2 - 10} y1={y(rows[small].n)} x2={Math.max(cx(small), cx(big)) + bw / 2 + 10} y2={y(rows[small].n)} stroke={INK} strokeWidth="3" strokeDasharray="10 8" />
      <T x={800} y={600} s={34} c="#a16207" o={endB}>{`${rows[big].n} − ${rows[small].n} = ${d}`}</T>
    </g>}
    {done && sum && <T x={800} y={600} s={32} c={GREEN} o={endA}>{`${rows.map((r) => r.n).join(" + ")} = ${N}`}</T>}
    {done && !cmp && !sum && <g opacity={endA}>
      <rect x={cx(hi) - bw / 2 - 8} y={y(rows[hi].n) - 8} width={bw + 16} height={rows[hi].n * cs + 8} rx="10" fill="none" stroke="#facc15" strokeWidth="6" />
      <Pill x={tally ? 575 : 800} y={604} w={tally ? 560 : 640} h={46} fill={TEAL} fs={23} o={endB}>{tally ? "كلُّ إشارةٍ مربّعٌ واحدٌ في العمود" : "العمودُ الأطولُ هو الأكثر، والأقصرُ هو الأقلّ"}</Pill>
    </g>}
  </g>;
}

/* ---------------------------------------------------------------- bags */
function Bags({ bags, u }: { bags: { items: string[]; pick: string }[]; u: number }) {
  const n = bags.length, W = n === 1 ? 520 : n === 2 ? 470 : 380, span = 0.7 / n;
  const cx = (i: number) => 800 + ((n - 1) / 2 - i) * (W + 24);   // the first bag on the right
  return <g>
    {bags.map((b, i) => {
      const p = clamp((u - 0.04 - i * span) / span), has = b.items.filter((e) => e === b.pick).length;
      const v = has === b.items.length ? 0 : has ? 1 : 2, word = ["أكيد", "ممكن", "مستحيل"][v], col = [GREEN, ORANGE, RED][v];
      const draws = [0, 1, 2].map((k) => b.items[(k * 3 + i * 2 + 1) % b.items.length]), x = cx(i), ap = ease(p / 0.12);
      const per = Math.ceil(Math.sqrt(b.items.length * 1.6)), es = Math.min(58, 270 / per);
      return <g key={i} opacity={ap}>
        <T x={x} y={150} s={28} c={INK} ltr={false}>{`اختيارُ ${b.pick}`}</T>
        <path d={`M ${x - 150} 230 Q ${x - 190} 470 ${x - 120} 500 L ${x + 120} 500 Q ${x + 190} 470 ${x + 150} 230 Z`} fill="#d6b48a" stroke="#8b5e34" strokeWidth="5" />
        <path d={`M ${x - 160} 226 Q ${x} 196 ${x + 160} 226`} fill="none" stroke="#8b5e34" strokeWidth="8" strokeLinecap="round" />
        {b.items.map((e, k) => { const r = Math.floor(k / per), c = k % per, rowN = Math.min(per, b.items.length - r * per);
          return <text key={k} x={x + ((rowN - 1) / 2 - c) * (es + 8)} y={290 + r * (es + 10)} fontSize={es} textAnchor="middle" dominantBaseline="central">{e}</text>; })}
        {draws.map((e, k) => { const dp = ease((p - 0.2 - k * 0.16) / 0.12); return <g key={k} opacity={dp}>
          <circle cx={x + (1 - k) * 74} cy={548} r="30" fill="#fff" stroke={e === b.pick ? GREEN : "#cbd5e1"} strokeWidth="4" />
          <text x={x + (1 - k) * 74} y={548} fontSize="34" textAnchor="middle" dominantBaseline="central">{e}</text>
        </g>; })}
        <g opacity={ease((p - 0.74) / 0.12)} transform={`rotate(-8 ${x} 440)`}>
          <rect x={x - 100} y={408} width={200} height={64} rx="14" fill="#fff" stroke={col} strokeWidth="6" />
          <T x={x} y={440} s={36} c={col} ltr={false}>{word}</T>
        </g>
      </g>;
    })}
    <g opacity={ease((u - 0.82) / 0.06)}>
      <Pill x={1200} y={608} w={250} h={42} fill={GREEN} fs={20}>أكيد: كلُّها منه</Pill>
      <Pill x={800} y={608} w={250} h={42} fill={ORANGE} fs={20}>ممكن: بعضُها منه</Pill>
      <Pill x={400} y={608} w={250} h={42} fill={RED} fs={20}>مستحيل: لا شيءَ منه</Pill>
    </g>
  </g>;
}

export function Data3Insert({ p, t, dur }: { p: Data3Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "tway" ? <TWay rh={p.rh} ch={p.ch} items={p.items} title={p.title} u={u} />
      : p.kind === "tbar" ? <TBar rows={p.rows} title={p.title} tally={p.tally} cmp={p.cmp} sum={p.sum} horiz={p.horiz} u={u} />
        : <Bags bags={p.bags} u={u} />
  }</g>;
}

