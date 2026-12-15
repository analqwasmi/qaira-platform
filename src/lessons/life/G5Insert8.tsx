"use client";
/* Grades 5–8 statistics shots of a lesson film:
 *   statfig: any teen/Stat.tsx picture (dot plot, bar graph, double line graph, spinner) on a studio panel, with a note;
 *   mlevel:  the mean as levelling: columns of things (cookies, bananas, cubes) side by side, then the extra ones move
 *            to the short columns until every column is as tall as the others; the common height is the mean;
 *   mcross:  the median: the values in a row, then the same values sliding into order, then crossed out in pairs from
 *            both ends until the middle one (or the middle two, and the number half way between them) is left. */
import { StatFig, type StatSpec } from "../teen/Stat";
import { Panel, Tx, ease } from "./G5Insert";

export type G5Prop8 =
  | { kind: "statfig"; fig: StatSpec; note?: string }
  | { kind: "mlevel"; cols: number[]; names?: string[]; icon?: string; note?: string }
  | { kind: "mcross"; vals: number[]; note?: string };
export const G5_KINDS8 = ["statfig", "mlevel", "mcross"];

const GOLD = "#ffd27a";

function Statfig({ p, t }: { p: Extract<G5Prop8, { kind: "statfig" }>; t: number }) {
  const w = 1100, x = 800 - w / 2, h = p.note ? 470 : 530;
  return (
    <g>
      <Panel x={x} y={110} w={w} h={h + 20} />
      <StatFig p={p.fig} x={x + 30} y={120} w={w - 60} h={h} t={t} dark />
      {p.note && <Tx x={800} y={620} s={34} c={GOLD} w={800}>{p.note}</Tx>}
    </g>
  );
}

function Mlevel({ p, t }: { p: Extract<G5Prop8, { kind: "mlevel" }>; t: number }) {
  const n = p.cols.length, tot = p.cols.reduce((a, b) => a + b, 0), m = Math.round(tot / n);
  const U = Math.min(64, 380 / Math.max(...p.cols, m)), W = Math.min(190, 1100 / n), x0 = 800 - (n * W) / 2, base = 560;
  // which icon goes where: the first m of every column stay, the extra ones fill the short columns in order
  const extras: [number, number][] = [], slots: [number, number][] = [];
  p.cols.forEach((c, i) => { for (let j = m; j < c; j++) extras.push([i, j]); for (let j = c; j < m; j++) slots.push([i, j]); });
  const k = ease((t - 2.2) / 1.6);
  const P = (i: number, j: number) => [x0 + W * (i + 0.5), base - U * (j + 0.5)];
  const icons: { from: number[]; to: number[]; move: boolean }[] = [];
  p.cols.forEach((c, i) => { for (let j = 0; j < c; j++) { const e = extras.findIndex(([a, b]) => a === i && b === j); icons.push({ from: P(i, j), to: e >= 0 ? P(...slots[e]) : P(i, j), move: e >= 0 }); } });
  return (
    <g>
      <Panel x={x0 - 40} y={110} w={n * W + 80} h={540} />
      <line x1={x0 - 10} y1={base} x2={x0 + n * W + 10} y2={base} stroke="#e2e8f0" strokeWidth="3" />
      {k > 0.98 && <line x1={x0 - 10} y1={base - U * m} x2={x0 + n * W + 10} y2={base - U * m} stroke={GOLD} strokeWidth="3" strokeDasharray="12 8" />}
      {icons.map((q, i) => {
        const x = q.from[0] + (q.to[0] - q.from[0]) * k, y = q.from[1] + (q.to[1] - q.from[1]) * k - (q.move ? Math.sin(Math.PI * k) * 60 : 0);
        return <g key={i} opacity={ease((t - i * 0.04) / 0.3)}><Tx x={x} y={y} s={U * 0.82}>{p.icon ?? "🟦"}</Tx></g>;
      })}
      {p.names?.map((s, i) => <Tx key={i} x={x0 + W * (i + 0.5)} y={base + 34} s={28} c="#cbd5e1">{s}</Tx>)}
      {p.cols.map((c, i) => <g key={i} opacity={1 - k}><Tx x={x0 + W * (i + 0.5)} y={base - U * c - 26} s={30} c="#93c5fd" ltr>{String(c)}</Tx></g>)}
      {k > 0.98 && <Tx x={800} y={150} s={36} c={GOLD} ltr>{p.note ?? `${p.cols.join(" + ")} = ${tot} → ${tot} ÷ ${n} = ${m}`}</Tx>}
    </g>
  );
}

function Mcross({ p, t }: { p: Extract<G5Prop8, { kind: "mcross" }>; t: number }) {
  const n = p.vals.length, W = Math.min(150, 1240 / n), x0 = 800 - (n * W) / 2, X = (i: number) => x0 + W * (i + 0.5);
  const order = p.vals.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const rank = new Array(n); order.forEach(([, i], r) => { rank[i] = r; });
  const ks = ease((t - 1.4) / 1.2);                 // sorting
  const pairs = Math.floor((n - 1) / 2), tc = 3;    // crossing starts at 3 s, one pair every 0.7 s
  const crossed = (r: number) => { const d = Math.min(r, n - 1 - r); return d < pairs && t > tc + d * 0.7; };
  const done = t > tc + pairs * 0.7 + 0.3;
  const mids = n % 2 ? [(n - 1) / 2] : [n / 2 - 1, n / 2];
  const sorted = order.map(([v]) => v);
  const med = n % 2 ? sorted[mids[0]] : (sorted[mids[0]] + sorted[mids[1]]) / 2;
  return (
    <g>
      <Panel x={x0 - 50} y={170} w={n * W + 100} h={400} />
      <Tx x={800} y={215} s={28} c="#94a3b8">{ks < 0.5 ? "القيمُ كما جُمِعت" : "أرتّبُ القيمَ تصاعديّاً، ثمّ أشطبُ من الطرفين"}</Tx>
      {p.vals.map((v, i) => {
        const r = rank[i], x = X(i) + (X(r) - X(i)) * ks, y = 360 - Math.sin(Math.PI * ks) * 70 * (i % 2 ? 1 : -1);
        const cr = crossed(r), mid = done && mids.includes(r);
        return (
          <g key={i} opacity={ease((t - i * 0.08) / 0.3)}>
            {mid && <circle cx={x} cy={y} r={W * 0.36} fill="none" stroke="#16a34a" strokeWidth="5" />}
            <Tx x={x} y={y} s={Math.min(46, W * 0.36)} c={cr ? "#64748b" : "#f1f5f9"} ltr>{String(v)}</Tx>
            {cr && <line x1={x - W * 0.3} y1={y + 18} x2={x + W * 0.3} y2={y - 18} stroke="#ef4444" strokeWidth="5" />}
          </g>
        );
      })}
      {done && <Tx x={800} y={500} s={38} c={GOLD} ltr>{p.note ?? (n % 2 ? String(med) : `(${sorted[mids[0]]} + ${sorted[mids[1]]}) ÷ 2 = ${med}`)}</Tx>}
    </g>
  );
}

export function G5Insert8({ p, t }: { p: G5Prop8; t: number; dur: number }) {
  return p.kind === "statfig" ? <Statfig p={p} t={t} /> : p.kind === "mlevel" ? <Mlevel p={p} t={t} /> : <Mcross p={p} t={t} />;
}
