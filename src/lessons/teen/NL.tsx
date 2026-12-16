"use client";
/* The number line of grade 8 inequalities, numbers left to right as in the book:
 *   rays: the solutions of x < a, x ≤ a, x > a, x ≥ a: a dot at a (open ○ when a is not a solution, filled ● when it is)
 *         and a thick arrow to the left (l) or the right (r);
 *   segs: the solutions between two numbers (a < x < b and the like), with an open or filled dot at each end;
 *   pts:  single marked numbers (a value being tested, for example).
 * NLFig draws into a box of an SVG; t (seconds) animates it (dot first, then the arrow growing), or shows it all. */
import type { ReactNode } from "react";

export type NLSpec = {
  kind: "nl"; min: number; max: number; step?: number; title?: string;
  rays?: { v: number; dir: "l" | "r"; closed?: boolean; c?: string; l?: string }[];
  segs?: { a: number; b: number; ca?: boolean; cb?: boolean; c?: string; l?: string }[];
  pts?: { v: number; closed?: boolean; c?: string; l?: string }[];
};

const COLS = ["#3d8bff", "#ff5fa2", "#22b07d", "#f2a91a"];
const cl = (v: number) => Math.max(0, Math.min(1, v));
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100));

function Txt({ x, y, s, c, children, w = 700 }: { x: number; y: number; s: number; c: string; children: ReactNode; w?: number }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor="middle" direction="ltr" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{children}</text>;
}

export function NLFig({ p, x, y, w, h, t, dark }: { p: NLSpec; x: number; y: number; w: number; h: number; t?: number; dark?: boolean }) {
  const T = t ?? 1e9, ink = dark ? "#e2e8f0" : "#0f172a", sub = dark ? "#94a3b8" : "#475569", hole = dark ? "#0b1324" : "#fff";
  const fs = Math.max(16, Math.min(28, w / 34)), n = p.max - p.min;
  const step = p.step ?? (n <= 12 ? 1 : n <= 24 ? 2 : n <= 60 ? 5 : n <= 120 ? 10 : n <= 300 ? 25 : n <= 600 ? 50 : 100);
  const L = x + fs * 2.2, R = x + w - fs * 2.2, u = (R - L) / n, px = (v: number) => L + (v - p.min) * u;
  const head = p.title ? fs * 2.2 : 0, AY = y + head + (h - head) / 2 + fs * 0.4, lift = fs * 1.1, r = Math.max(8, fs * 0.42);
  const ticks: number[] = [];
  for (let v = Math.ceil(p.min / step - 1e-9) * step; v <= p.max + 1e-9; v += step) ticks.push(Math.round(v * 1000) / 1000);
  type Item = { a: number; b: number; ca: boolean; cb: boolean; c: string; l?: string; arrowL?: boolean; arrowR?: boolean; from: number };
  const items: Item[] = [];
  (p.rays ?? []).forEach((q, i) => items.push(q.dir === "r"
    ? { a: q.v, b: p.max + step * 0.6, ca: !!q.closed, cb: false, c: q.c ?? COLS[i % 4], l: q.l, arrowR: true, from: q.v }
    : { a: p.min - step * 0.6, b: q.v, ca: false, cb: !!q.closed, c: q.c ?? COLS[i % 4], l: q.l, arrowL: true, from: q.v }));
  (p.segs ?? []).forEach((q, i) => items.push({ a: q.a, b: q.b, ca: !!q.ca, cb: !!q.cb, c: q.c ?? COLS[(i + (p.rays?.length ?? 0)) % 4], l: q.l, from: q.a }));
  const pxc = (v: number) => Math.max(x + fs * 0.4, Math.min(x + w - fs * 0.4, px(v)));
  return (
    <g>
      {p.title && <Txt x={x + w / 2} y={y + fs} s={fs * 1.05} c={dark ? "#7ee0b8" : "#0f766e"}>{p.title}</Txt>}
      <line x1={x + fs * 0.6} y1={AY} x2={x + w - fs * 0.6} y2={AY} stroke={ink} strokeWidth="3" />
      <path d={`M${x + fs * 0.6} ${AY} l${fs * 0.7} ${-fs * 0.4} M${x + fs * 0.6} ${AY} l${fs * 0.7} ${fs * 0.4} M${x + w - fs * 0.6} ${AY} l${-fs * 0.7} ${-fs * 0.4} M${x + w - fs * 0.6} ${AY} l${-fs * 0.7} ${fs * 0.4}`} stroke={ink} strokeWidth="3" fill="none" />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={px(v)} y1={AY - fs * 0.35} x2={px(v)} y2={AY + fs * 0.35} stroke={ink} strokeWidth="2.5" />
          <Txt x={px(v)} y={AY + fs * 1.15} s={fs * 0.82} c={sub}>{fmt(v).replace("-", "−")}</Txt>
        </g>
      ))}
      {items.map((q, i) => {
        const t0 = 0.6 + i * 1.6, dot = T > t0, grow = cl((T - t0 - 0.4) / 1.1);
        if (!dot) return null;
        const yy = AY - lift * (1 + i * 0.9);
        const startsAtA = q.from === q.a, a = q.a, b = q.b;
        const s = startsAtA ? a : b, e = startsAtA ? a + (b - a) * grow : b - (b - a) * grow;
        const x1 = pxc(Math.min(s, e)), x2 = pxc(Math.max(s, e));
        const tip = q.arrowR ? x2 : q.arrowL ? x1 : 0;
        return (
          <g key={i}>
            {grow > 0 && <line x1={x1} y1={yy} x2={x2} y2={yy} stroke={q.c} strokeWidth={fs * 0.32} strokeLinecap="round" />}
            {grow > 0.98 && (q.arrowR || q.arrowL) && <path d={q.arrowR ? `M${tip + fs * 0.2} ${yy} l${-fs * 0.8} ${-fs * 0.55} l0 ${fs * 1.1} z` : `M${tip - fs * 0.2} ${yy} l${fs * 0.8} ${-fs * 0.55} l0 ${fs * 1.1} z`} fill={q.c} />}
            <line x1={px(q.from)} y1={yy} x2={px(q.from)} y2={AY} stroke={q.c} strokeWidth="1.5" strokeDasharray="4 4" />
            {!q.arrowL && <circle cx={px(a)} cy={yy} r={r} fill={q.ca ? q.c : hole} stroke={q.c} strokeWidth="3.5" />}
            {!q.arrowR && <circle cx={px(b)} cy={yy} r={r} fill={q.cb ? q.c : hole} stroke={q.c} strokeWidth="3.5" />}
            {q.l && grow > 0.98 && <Txt x={(x1 + x2) / 2} y={yy - fs * 0.95} s={fs * 0.85} c={q.c} w={900}>{q.l}</Txt>}
          </g>
        );
      })}
      {(p.pts ?? []).map((q, i) => T > 0.6 + (items.length + i) * 1.2 && (
        <g key={`p${i}`}>
          <circle cx={px(q.v)} cy={AY} r={r} fill={q.closed === false ? hole : q.c ?? "#f26b2a"} stroke={q.c ?? "#f26b2a"} strokeWidth="3.5" />
          {q.l && <Txt x={px(q.v)} y={AY - fs * 1.1} s={fs * 0.85} c={q.c ?? "#f26b2a"} w={900}>{q.l}</Txt>}
        </g>
      ))}
    </g>
  );
}

export const nlH = (p: NLSpec) => 170 + (p.title ? 50 : 0) + Math.max(0, (p.rays?.length ?? 0) + (p.segs?.length ?? 0) - 1) * 26;
