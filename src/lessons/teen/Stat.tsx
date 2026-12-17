"use client";
/* Grades 5–8 statistics and chance pictures, drawn in SVG like the book (axes left to right), for questions (plot=)
 * and for lesson films (the film kind statfig):
 *   sdot:  a dot plot: a number line from min to max (step), with a column of × marks over each value (counts);
 *   sbar:  a bar graph: one bar per category (each in its own colour, as in the book), with a y scale;
 *   sline: a double line graph: two lines over the same labels, each with its colour and a key;
 *   sspin: a spinner: a circle cut into parts (w = the part's size, equal when left out), with labels and a pointer.
 * t (seconds) animates it (marks, bars and points appear one after another); without t everything is shown. */
import type { ReactNode } from "react";
import { Stat2Fig, S2_KINDS, s2H, type S2Spec } from "./Stat2";

export type StatSpec =
  | { kind: "sdot"; min: number; max: number; step?: number; counts: number[]; title?: string; xl?: string; mark?: string }
  | { kind: "sbar"; cats: string[]; n: number[]; max: number; step: number; title?: string; xl?: string; yl?: string; cs?: string[] }
  | { kind: "sline"; xs: string[]; a: { t: string; n: number[] }; b: { t: string; n: number[] }; max: number; step: number; title?: string; xl?: string; yl?: string }
  | { kind: "sspin"; parts: { c: string; w?: number; l?: string }[]; needle?: number; title?: string }
  | S2Spec;
export const STAT_KINDS = ["sdot", "sbar", "sline", "sspin", ...S2_KINDS];
const isS2 = (p: StatSpec): p is S2Spec => S2_KINDS.includes(p.kind);

const COLS = ["#8bc34a", "#e53935", "#00acc1", "#7e57c2", "#fdd835", "#ff7043", "#5c6bc0", "#26a69a", "#ec407a"];
const BLUE = "#29a3e0", RED = "#e0393e", GREEN = "#16a34a";
const cl = (v: number) => Math.max(0, Math.min(1, v));
const ez = (v: number) => 1 - Math.pow(1 - cl(v), 3);

function Txt({ x, y, s, c, children, a = "middle", w = 700, rot, ar }: { x: number; y: number; s: number; c: string; children: ReactNode; a?: "start" | "middle" | "end"; w?: number; rot?: number; ar?: boolean }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} direction={ar ? "rtl" : "ltr"} dominantBaseline="central" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>{children}</text>;
}

export const statH = (p: StatSpec) => (isS2(p) ? s2H(p) : p.kind === "sdot" ? Math.min(420, 150 + Math.max(...p.counts) * 34) : p.kind === "sspin" ? 340 : 420);

export function StatFig({ p, x, y, w, h, t, dark }: { p: StatSpec; x: number; y: number; w: number; h: number; t?: number; dark?: boolean }) {
  if (isS2(p)) return <Stat2Fig p={p} x={x} y={y} w={w} h={h} t={t} dark={dark} />;
  const T = t ?? 1e9, ink = dark ? "#e2e8f0" : "#0f172a", sub = dark ? "#94a3b8" : "#475569", grid = dark ? "rgba(255,255,255,.16)" : "#cbd5e1";
  const fs = Math.max(15, Math.min(28, h / 16)), head = "title" in p && p.title ? fs * 2 : 0;
  const title = "title" in p && p.title ? <Txt x={x + w / 2} y={y + fs} s={fs * 1.05} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt> : null;

  if (p.kind === "sspin") {
    const cx = x + w / 2, cy = y + head + (h - head) / 2, R = Math.min(w, h - head) * 0.42;
    const tot = p.parts.reduce((s, q) => s + (q.w ?? 1), 0);
    let a0 = -90;
    const k = ez(T / 0.8), nd = p.needle ?? 30;
    return (
      <g>
        {title}
        {p.parts.map((q, i) => {
          const span = ((q.w ?? 1) / tot) * 360, a1 = a0 + span, r1 = (a0 * Math.PI) / 180, r2 = (a1 * Math.PI) / 180, mid = ((a0 + span / 2) * Math.PI) / 180;
          const d = `M${cx} ${cy} L${cx + R * Math.cos(r1)} ${cy + R * Math.sin(r1)} A${R} ${R} 0 ${span > 180 ? 1 : 0} 1 ${cx + R * Math.cos(r2)} ${cy + R * Math.sin(r2)} Z`;
          a0 = a1;
          return (
            <g key={i} opacity={ez((T - i * 0.12) / 0.5)}>
              <path d={d} fill={q.c} stroke="#fff" strokeWidth="3" />
              {q.l && <Txt x={cx + R * 0.66 * Math.cos(mid)} y={cy + R * 0.66 * Math.sin(mid)} s={fs * 1.3} c="#0f172a" w={900}>{q.l}</Txt>}
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={ink} strokeWidth="3" />
        <g transform={`rotate(${nd + (1 - k) * 400} ${cx} ${cy})`}>
          <line x1={cx} y1={cy} x2={cx} y2={cy - R * 0.82} stroke="#111827" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${cx - 12} ${cy - R * 0.72} L${cx} ${cy - R * 0.88} L${cx + 12} ${cy - R * 0.72} Z`} fill="#111827" />
        </g>
        <circle cx={cx} cy={cy} r={9} fill="#111827" />
      </g>
    );
  }

  const L = x + fs * 3.4, R = x + w - fs * 1.2, TOP = y + head + fs * 0.6, BOT = y + h - fs * 3.2;
  const xLab = "xl" in p && p.xl ? <Txt x={(L + R) / 2} y={y + h - fs * 0.8} s={fs * 0.85} c={sub} ar>{p.xl}</Txt> : null;

  if (p.kind === "sdot") {
    const step = p.step ?? 1, n = Math.round((p.max - p.min) / step) + 1, u = (R - L) / n, X = (i: number) => L + u * (i + 0.5);
    const top = Math.max(...p.counts, 1), mh = Math.min(fs * 1.5, (BOT - TOP - fs) / top);
    let k = 0;
    return (
      <g>
        {title}
        <line x1={L - 8} y1={BOT} x2={R + 8} y2={BOT} stroke={ink} strokeWidth="3" />
        <path d={`M${L - 8} ${BOT} l14 -8 v16 Z M${R + 8} ${BOT} l-14 -8 v16 Z`} fill={ink} />
        {[...Array(n)].map((_, i) => (
          <g key={i}>
            <line x1={X(i)} y1={BOT - 8} x2={X(i)} y2={BOT + 8} stroke={ink} strokeWidth="3" />
            <Txt x={X(i)} y={BOT + fs * 1.1} s={fs * 0.95} c={ink}>{String(p.min + i * step)}</Txt>
            {[...Array(p.counts[i] ?? 0)].map((__, j) => { const o = ez((T - 0.3 - (k++) * 0.08) / 0.3); return <Txt key={j} x={X(i)} y={BOT - mh * (j + 0.75)} s={mh * 0.95} c={BLUE} w={800} >{o > 0.05 ? (p.mark ?? "×") : ""}</Txt>; })}
          </g>
        ))}
        {xLab}
      </g>
    );
  }

  const max = p.max, Y = (v: number) => BOT - ((BOT - TOP) * v) / max;
  const yLab = "yl" in p && p.yl ? <Txt x={x + fs * 0.7} y={(TOP + BOT) / 2} s={fs * 0.85} c={sub} rot={-90} ar>{p.yl}</Txt> : null;
  const axes = (
    <g>
      {[...Array(Math.floor(max / p.step) + 1)].map((_, i) => (
        <g key={i}>
          <line x1={L} x2={R} y1={Y(i * p.step)} y2={Y(i * p.step)} stroke={grid} strokeWidth="1.5" />
          <Txt x={L - fs * 0.5} y={Y(i * p.step)} s={fs * 0.8} c={sub} a="end">{String(i * p.step)}</Txt>
        </g>
      ))}
      <line x1={L} y1={TOP - 6} x2={L} y2={BOT} stroke={ink} strokeWidth="3" />
      <line x1={L} y1={BOT} x2={R} y2={BOT} stroke={ink} strokeWidth="3" />
    </g>
  );

  if (p.kind === "sbar") {
    const n = p.cats.length, u = (R - L) / n, bw = Math.min(u * 0.6, 90);
    return (
      <g>
        {title}{axes}
        {p.cats.map((c, i) => {
          const v = p.n[i] * ez((T - 0.3 - i * 0.25) / 0.6), cx = L + u * (i + 0.5);
          return (
            <g key={i}>
              <rect x={cx - bw / 2} y={Y(v)} width={bw} height={BOT - Y(v)} fill={p.cs?.[i] ?? COLS[i % COLS.length]} rx="3" />
              <Txt x={cx} y={BOT + fs * 1} s={fs * 0.8} c={ink} ar>{c}</Txt>
            </g>
          );
        })}
        {xLab}{yLab}
      </g>
    );
  }

  // sline: two lines over the same labels
  const n = p.xs.length, u = (R - L) / n, X = (i: number) => L + u * (i + 0.5);
  const line = (q: { t: string; n: number[] }, c: string, d: number) => {
    const shown = Math.max(0, Math.min(n, Math.floor((T - d) / 0.35) + 1));
    return (
      <g>
        <polyline points={q.n.slice(0, shown).map((v, i) => `${X(i)},${Y(v)}`).join(" ")} fill="none" stroke={c} strokeWidth="4" />
        {q.n.slice(0, shown).map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r={6} fill={c} />)}
      </g>
    );
  };
  return (
    <g>
      {title}{axes}
      {p.xs.map((s, i) => <Txt key={i} x={X(i)} y={BOT + fs} s={fs * 0.8} c={ink}>{s}</Txt>)}
      {line(p.a, GREEN, 0.3)}{line(p.b, RED, 0.6)}
      {/* the key, right to left: colour then its name, as in the book */}
      {[[p.a.t, GREEN], [p.b.t, RED]].map(([t, c], i) => {
        const kx = R - 8 - i * (fs * 0.75 * 0.62 * String(p.a.t).length + fs * 2.6);
        return (
          <g key={i}>
            <rect x={kx - fs * 0.9} y={TOP - fs * 0.12} width={fs * 0.9} height={fs * 0.25} fill={c} />
            <Txt x={kx - fs * 1.2} y={TOP} s={fs * 0.75} c={ink} a="end">{t}</Txt>
          </g>
        );
      })}
      {xLab}{yLab}
    </g>
  );
}
