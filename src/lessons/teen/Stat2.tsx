"use client";
/* Grade 8 statistics and probability pictures, drawn like the book, for questions (plot=) and the film kind statfig.
 * They join the kinds of teen/Stat.tsx (StatFig hands these to Stat2Fig):
 *   sbox:   box plots on one number line (one box, or two for a double box plot): whiskers to the least and greatest
 *           values, the box from the lower to the upper quartile, a line at the median, a dot on each of the five
 *           numbers, outliers (out) as × beyond the whiskers; nums writes the five numbers over the box;
 *   shist:  a histogram: touching bars over equal intervals, with a y scale;
 *   sstem:  a stem-and-leaf plot: the stems in a column on the left, the leaves of each stem to its right, the key under it;
 *   spie:   a pie chart: sectors in proportion to v, each with its label and percent, a key beside it;
 *   spict:  a pictograph: one row per category, a run of icons (a half icon for .5), the key under it;
 *           sz scales each row's icons (the misleading picture where the icons are not the same size);
 *   stree:  a tree diagram drawn right to left like the book: the first stage on the right, each branch splitting into
 *           every choice of the next stage, the outcomes listed at the left end; hl rings outcomes by their number;
 *   sgrid:  a possibility diagram: xs along the x axis, ys up the y axis, one mark at every pair (× or the sum or the
 *           product of the two numbers); hl rings cells by [i, j], ring draws a red frame round a run of cells;
 *   stab:   a two-way table of outcomes: rows down the side, cols across the top, each cell the pair; hl shades cells.
 * t (seconds) animates it; without t everything is shown. */
import type { ReactNode } from "react";

export type S2Spec =
  | { kind: "sbox"; min: number; max: number; step: number; boxes: { v: number[]; t?: string; c?: string; out?: number[] }[]; title?: string; xl?: string; nums?: boolean }
  | { kind: "shist"; bins: string[]; n: number[]; max: number; step: number; title?: string; xl?: string; yl?: string }
  | { kind: "sstem"; rows: [string, string[]][]; key: string; title?: string }
  | { kind: "spie"; parts: { l: string; v: number; c?: string }[]; title?: string }
  | { kind: "spict"; cats: string[]; n: number[]; icon: string; key: string; sz?: number[]; title?: string }
  | { kind: "stree"; levels: string[][]; heads?: string[]; hl?: number[]; title?: string }
  | { kind: "sgrid"; xs: string[]; ys: string[]; cell?: "x" | "sum" | "prod"; hl?: number[][]; ring?: number[][]; xl?: string; yl?: string; title?: string }
  | { kind: "stab"; rows: string[]; cols: string[]; rt?: string; ct?: string; hl?: number[][]; title?: string };
export const S2_KINDS = ["sbox", "shist", "sstem", "spie", "spict", "stree", "sgrid", "stab"];

const COLS = ["#fbbf24", "#38bdf8", "#f472b6", "#4ade80", "#a78bfa", "#fb923c", "#2dd4bf", "#f87171"];
const BOXC = ["#f9c6dc", "#a5dcf5"], BOXL = ["#e0508a", "#1f8ccf"];
const RED = "#e0393e";
const cl = (v: number) => Math.max(0, Math.min(1, v));
const ez = (v: number) => 1 - Math.pow(1 - cl(v), 3);

function Txt({ x, y, s, c, children, a = "middle", w = 700, rot, ar }: { x: number; y: number; s: number; c: string; children: ReactNode; a?: "start" | "middle" | "end"; w?: number; rot?: number; ar?: boolean }) {
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} direction={ar ? "rtl" : "ltr"} dominantBaseline="central" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>{children}</text>;
}

export const s2H = (p: S2Spec) =>
  p.kind === "sbox" ? Math.min(440, 190 + p.boxes.length * 100)
  : p.kind === "sstem" ? Math.min(460, 150 + p.rows.length * 50)
  : p.kind === "spict" ? Math.min(460, 150 + p.cats.length * 62)
  : p.kind === "stab" ? Math.min(440, 150 + p.rows.length * 58)
  : p.kind === "spie" ? 380
  : 440;

export function Stat2Fig({ p, x, y, w, h, t, dark }: { p: S2Spec; x: number; y: number; w: number; h: number; t?: number; dark?: boolean }) {
  const T = t ?? 1e9, ink = dark ? "#e2e8f0" : "#0f172a", sub = dark ? "#94a3b8" : "#475569", grid = dark ? "rgba(255,255,255,.16)" : "#cbd5e1";
  const line = dark ? "rgba(255,255,255,.35)" : "#94a3b8", soft = dark ? "rgba(255,255,255,.06)" : "#f8fafc", hlFill = dark ? "rgba(253,224,71,.28)" : "#fef3c7";
  const fs = Math.max(15, Math.min(26, h / 16)), head = p.title ? fs * 2 : 0;
  const title = p.title ? <Txt x={x + w / 2} y={y + fs} s={fs * 1.05} c={dark ? "#7ee0b8" : "#0f766e"} ar>{p.title}</Txt> : null;
  const TOP = y + head + fs * 0.4;

  if (p.kind === "sbox") {
    const labW = p.boxes.some((b) => b.t) ? fs * 5.5 : 0, L = x + fs * 1.6, R = x + w - fs * 1.6 - labW, BOT = y + h - fs * (p.xl ? 3.2 : 2.2), X = (v: number) => L + ((R - L) * (v - p.min)) / (p.max - p.min);
    const nb = p.boxes.length, rowH = (BOT - TOP - fs) / nb;
    const ticks = Math.round((p.max - p.min) / p.step);
    return (
      <g>
        {title}
        <line x1={L - 10} y1={BOT} x2={R + 10} y2={BOT} stroke={ink} strokeWidth="3" />
        <path d={`M${L - 12} ${BOT} l14 -8 v16 Z M${R + 12} ${BOT} l-14 -8 v16 Z`} fill={ink} />
        {[...Array(ticks + 1)].map((_, i) => { const v = p.min + i * p.step, xx = X(v); return <g key={i}><line x1={xx} y1={BOT - 7} x2={xx} y2={BOT + 7} stroke={ink} strokeWidth="2.5" /><Txt x={xx} y={BOT + fs * 1.05} s={fs * 0.85} c={ink}>{String(+v.toFixed(2))}</Txt></g>; })}
        {p.boxes.map((b, i) => {
          const cy = TOP + rowH * (i + 0.5) + fs * 0.4, bh = Math.min(rowH * 0.5, fs * 2.4), [mn, q1, md, q3, mx] = b.v, k = ez((T - 0.3 - i * 0.9) / 0.7), kb = ez((T - 0.7 - i * 0.9) / 0.6);
          const fc = b.c ?? BOXC[i % 2], lc = BOXL[i % 2];
          return (
            <g key={i}>
              {b.t && <Txt x={x + w - 4} y={cy} s={fs * 0.85} c={ink} a="end">{b.t}</Txt>}
              <g opacity={k}>
                <line x1={X(mn)} y1={cy} x2={X(q1)} y2={cy} stroke={lc} strokeWidth="3" />
                <line x1={X(q3)} y1={cy} x2={X(mx)} y2={cy} stroke={lc} strokeWidth="3" />
              </g>
              <g opacity={kb}>
                <rect x={X(q1)} y={cy - bh / 2} width={Math.max(2, X(q3) - X(q1))} height={bh} fill={fc} stroke={lc} strokeWidth="3" />
                <line x1={X(md)} y1={cy - bh / 2} x2={X(md)} y2={cy + bh / 2} stroke={lc} strokeWidth="3" />
              </g>
              {[mn, q1, md, q3, mx].map((v, j) => <circle key={j} cx={X(v)} cy={cy} r={6} fill={lc} opacity={k} />)}
              {(b.out ?? []).map((v, j) => <Txt key={`o${j}`} x={X(v)} y={cy} s={fs * 1.3} c={RED} w={900}>{k > 0.5 ? "×" : ""}</Txt>)}
              {p.nums && [mn, q1, md, q3, mx].map((v, j, a) => { const near = j > 0 && Math.abs(X(v) - X(a[j - 1])) < fs * 2.4; return <Txt key={`n${j}`} x={X(v)} y={near ? cy + bh / 2 + fs * 1.1 : cy - bh / 2 - fs * 0.7} s={fs * 0.8} c={lc}>{kb > 0.5 ? String(v) : ""}</Txt>; })}
            </g>
          );
        })}
        {p.xl && <Txt x={(L + R) / 2} y={y + h - fs * 0.8} s={fs * 0.85} c={sub} ar>{p.xl}</Txt>}
      </g>
    );
  }

  if (p.kind === "shist") {
    const L = x + fs * 3.2, R = x + w - fs * 1, BOT = y + h - fs * 3.2, max = p.max, Y = (v: number) => BOT - ((BOT - TOP - fs * 0.4) * v) / max;
    const n = p.bins.length, u = (R - L) / n;
    return (
      <g>
        {title}
        {[...Array(Math.floor(max / p.step) + 1)].map((_, i) => (
          <g key={i}><line x1={L} x2={R} y1={Y(i * p.step)} y2={Y(i * p.step)} stroke={grid} strokeWidth="1.5" /><Txt x={L - fs * 0.5} y={Y(i * p.step)} s={fs * 0.8} c={sub} a="end">{String(i * p.step)}</Txt></g>
        ))}
        {p.bins.map((b, i) => {
          const v = p.n[i] * ez((T - 0.3 - i * 0.2) / 0.6);
          return (
            <g key={i}>
              <rect x={L + u * i} y={Y(v)} width={u} height={BOT - Y(v)} fill="#fde047" stroke={dark ? "#0f172a" : "#334155"} strokeWidth="2" />
              <Txt x={L + u * (i + 0.5)} y={BOT + fs} s={fs * 0.78} c={ink}>{b}</Txt>
            </g>
          );
        })}
        <line x1={L} y1={TOP - 4} x2={L} y2={BOT} stroke={ink} strokeWidth="3" />
        <line x1={L} y1={BOT} x2={R} y2={BOT} stroke={ink} strokeWidth="3" />
        {p.xl && <Txt x={(L + R) / 2} y={y + h - fs * 0.8} s={fs * 0.85} c={sub} ar>{p.xl}</Txt>}
        {p.yl && <Txt x={x + fs * 0.7} y={(TOP + BOT) / 2} s={fs * 0.85} c={sub} rot={-90} ar>{p.yl}</Txt>}
      </g>
    );
  }

  if (p.kind === "sstem") {
    // as in the book: the stems in a column on the left, each stem's leaves to its right in order
    const n = p.rows.length, maxL = Math.max(...p.rows.map((r) => r[1].length), 1);
    const rh = Math.min(fs * 2, (h - head - fs * 4.4) / (n + 1)), cw = Math.min(fs * 1.5, (w * 0.7) / maxL), sw = fs * 3.2;
    const W = sw + cw * maxL + fs * 1.4, X0 = x + (w - W) / 2, SX = X0 + sw, top = TOP + fs * 0.2;
    let k = 0;
    return (
      <g>
        {title}
        <Txt x={X0 + sw / 2} y={top + rh / 2} s={fs * 0.9} c={sub} ar>السّاق</Txt>
        <Txt x={SX + fs * 0.7 + (cw * maxL) / 2} y={top + rh / 2} s={fs * 0.9} c={sub} ar>الورقة</Txt>
        <line x1={X0} y1={top + rh} x2={X0 + W} y2={top + rh} stroke={ink} strokeWidth="2.5" />
        <line x1={SX} y1={top} x2={SX} y2={top + rh * (n + 1)} stroke={ink} strokeWidth="2.5" />
        {p.rows.map(([s, ls], i) => {
          const cy = top + rh * (i + 1.5);
          return (
            <g key={i}>
              <Txt x={X0 + sw / 2} y={cy} s={fs} c={ink} w={800}>{s}</Txt>
              {ls.map((l, j) => { const o = ez((T - 0.3 - (k++) * 0.06) / 0.3); return <Txt key={j} x={SX + fs * 0.7 + cw * (j + 0.5)} y={cy} s={fs} c={ink}>{o > 0.1 ? l : ""}</Txt>; })}
            </g>
          );
        })}
        <Txt x={x + w / 2} y={top + rh * (n + 1) + fs * 1.4} s={fs * 0.85} c={sub} ar>{`المفتاح: ${p.key}`}</Txt>
      </g>
    );
  }

  if (p.kind === "spie") {
    const tot = p.parts.reduce((s, q) => s + q.v, 0), R = Math.min(w * 0.3, (h - head) * 0.42), cx = x + w * 0.62, cy = TOP + (h - head) / 2;
    let a0 = -90;
    return (
      <g>
        {title}
        {p.parts.map((q, i) => {
          const span = (q.v / tot) * 360, a1 = a0 + span, r1 = (a0 * Math.PI) / 180, r2 = (a1 * Math.PI) / 180, mid = ((a0 + span / 2) * Math.PI) / 180;
          const d = span >= 359.9 ? `M${cx - R} ${cy} a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0` : `M${cx} ${cy} L${cx + R * Math.cos(r1)} ${cy + R * Math.sin(r1)} A${R} ${R} 0 ${span > 180 ? 1 : 0} 1 ${cx + R * Math.cos(r2)} ${cy + R * Math.sin(r2)} Z`;
          a0 = a1;
          const c = q.c ?? COLS[i % COLS.length], o = ez((T - 0.2 - i * 0.25) / 0.5);
          return (
            <g key={i} opacity={o}>
              <path d={d} fill={c} stroke="#fff" strokeWidth="3" />
              {span > 18 && <Txt x={cx + R * 0.62 * Math.cos(mid)} y={cy + R * 0.62 * Math.sin(mid)} s={fs * 0.9} c="#0f172a" w={900}>{`${+((q.v / tot) * 100).toFixed(1)}%`}</Txt>}
              <rect x={x + fs * 0.4} y={TOP + fs * 0.6 + i * fs * 1.7 - fs * 0.45} width={fs * 0.9} height={fs * 0.9} rx="3" fill={c} />
              <Txt x={x + fs * 1.7} y={TOP + fs * 0.6 + i * fs * 1.7} s={fs * 0.85} c={ink} a="start">{q.l}</Txt>
            </g>
          );
        })}
      </g>
    );
  }

  if (p.kind === "spict") {
    const n = p.cats.length, labW = fs * 5.5, rh = Math.min(fs * 2.6, (h - head - fs * 3) / n), maxN = Math.max(...p.n.map((v, i) => v * (p.sz?.[i] ?? 1)), 1);
    const isz = Math.min(rh * 0.85, (w - labW - fs * 2) / Math.ceil(maxN)), RX = x + w - labW;
    let k = 0;
    return (
      <g>
        {title}
        {p.cats.map((c, i) => {
          const cy = TOP + rh * (i + 0.5) + fs * 0.3, sc = p.sz?.[i] ?? 1, s = isz * sc, full = Math.floor(p.n[i]), half = p.n[i] - full >= 0.5;
          return (
            <g key={i}>
              <line x1={x} x2={x + w} y1={cy + rh / 2} y2={cy + rh / 2} stroke={grid} strokeWidth="1.5" />
              <Txt x={RX + labW - fs * 0.3} y={cy} s={fs * 0.85} c={ink} a="end">{c}</Txt>
              {[...Array(full + (half ? 1 : 0))].map((_, j) => {
                const o = ez((T - 0.3 - (k++) * 0.05) / 0.3), cx = RX - fs * 0.5 - s * (j + 0.5), isHalf = half && j === full;
                return (
                  <g key={j} opacity={o}>
                    {isHalf && <clipPath id={`hc${i}-${Math.round(x + y)}`}><rect x={cx} y={cy - s} width={s} height={s * 2} /></clipPath>}
                    <text x={cx} y={cy} fontSize={s * 0.86} textAnchor="middle" dominantBaseline="central" clipPath={isHalf ? `url(#hc${i}-${Math.round(x + y)})` : undefined}>{p.icon}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
        <line x1={RX} x2={RX} y1={TOP} y2={TOP + rh * n + fs * 0.3} stroke={line} strokeWidth="2" />
        <Txt x={x + w / 2} y={y + h - fs * 0.9} s={fs * 0.9} c={sub} ar>{`المفتاح: ${p.icon} = ${p.key}`}</Txt>
      </g>
    );
  }

  if (p.kind === "stree") {
    const lv = p.levels, nl = lv.length, leaves = lv.reduce((s, a) => s * a.length, 1);
    const headH = p.heads ? fs * 1.6 : 0, top = TOP + headH, bot = y + h - fs * 0.4, lh = (bot - top) / leaves;
    const outW = fs * (2.2 + nl * 1.6), colW = (w - outW - fs * 1.5) / nl, rootX = x + w - fs * 0.6;
    const fsz = Math.min(fs * 0.95, lh * 0.9);
    const out: ReactNode[] = [];
    // walk the tree: node at level d (0 = first stage), span of leaves [a, b)
    const walk = (d: number, a: number, b: number, px: number, py: number, path: string[]) => {
      if (d === nl) {
        const idx = a, sel = p.hl?.includes(idx), o = ez((T - 0.5 - nl * 0.5 - idx * 0.05) / 0.4), ox = x + outW / 2;
        out.push(
          <g key={`o${idx}`} opacity={o}>
            {sel && <rect x={ox - outW / 2 + 4} y={py - fsz * 0.65} width={outW - 8} height={fsz * 1.3} rx={fsz * 0.6} fill="#fbcfe8" />}
            <Txt x={ox} y={py} s={fsz * 0.92} c={sel ? "#9d174d" : ink}>{`(${path.join(", ")})`}</Txt>
          </g>,
        );
        return;
      }
      const ch = lv[d], span = (b - a) / ch.length, nx = rootX - colW * (d + 1) + fs * 0.6, o = ez((T - 0.3 - d * 0.5) / 0.5);
      ch.forEach((c, i) => {
        const na = a + span * i, ny = top + lh * (na + span / 2);
        out.push(
          <g key={`${d}-${na}`} opacity={o}>
            <line x1={px} y1={py} x2={nx + fsz * 0.9} y2={ny} stroke={dark ? "#38bdf8" : "#0284c7"} strokeWidth="2.5" />
            <Txt x={nx} y={ny} s={fsz} c={ink} w={800}>{c}</Txt>
          </g>,
        );
        walk(d + 1, na, na + span, nx - fsz * 0.9, ny, [...path, c]);
      });
    };
    walk(0, 0, leaves, rootX, top + (bot - top) / 2, []);
    return (
      <g>
        {title}
        {p.heads?.map((hd, i) => <Txt key={i} x={rootX - colW * (i + 1) + fs * 0.6} y={TOP + fs * 0.5} s={fs * 0.72} c={sub} ar>{hd}</Txt>)}
        {p.heads && <Txt x={x + outW / 2} y={TOP + fs * 0.5} s={fs * 0.8} c={sub} ar>النواتج</Txt>}
        {out}
      </g>
    );
  }

  if (p.kind === "sgrid") {
    const nx = p.xs.length, ny = p.ys.length, L = x + fs * 3.4, BOT = y + h - fs * (p.xl ? 3.2 : 2.2), side = Math.min((x + w - fs - L) / (nx + 0.6), (BOT - TOP) / (ny + 0.6));
    const L2 = L + (x + w - fs - L - side * (nx + 0.6)) / 2, X = (i: number) => L2 + side * (i + 1), Y = (j: number) => BOT - side * (j + 1);
    const val = (i: number, j: number) => { const a = Number(p.xs[i]), b = Number(p.ys[j]); return p.cell === "sum" ? String(a + b) : p.cell === "prod" ? String(a * b) : "×"; };
    const isHl = (i: number, j: number) => p.hl?.some(([a, b]) => a === i && b === j);
    return (
      <g>
        {title}
        {p.xs.map((_, i) => <line key={`gx${i}`} x1={X(i)} x2={X(i)} y1={Y(ny - 1) - side * 0.5} y2={BOT} stroke={grid} strokeWidth="1.5" />)}
        {p.ys.map((_, j) => <line key={`gy${j}`} x1={L2} x2={X(nx - 1) + side * 0.5} y1={Y(j)} y2={Y(j)} stroke={grid} strokeWidth="1.5" />)}
        <line x1={L2} y1={BOT} x2={X(nx - 1) + side * 0.6} y2={BOT} stroke={ink} strokeWidth="3" />
        <line x1={L2} y1={BOT} x2={L2} y2={Y(ny - 1) - side * 0.6} stroke={ink} strokeWidth="3" />
        <Txt x={L2 - fs * 0.5} y={BOT + fs * 0.7} s={fs * 0.8} c={ink}>0</Txt>
        {p.xs.map((s, i) => <Txt key={`lx${i}`} x={X(i)} y={BOT + fs * 0.9} s={fs * 0.85} c={ink}>{s}</Txt>)}
        {p.ys.map((s, j) => <Txt key={`ly${j}`} x={L2 - fs * 0.7} y={Y(j)} s={fs * 0.85} c={ink}>{s}</Txt>)}
        {(p.ring ?? []).map(([i0, j0, i1, j1], r) => {
          const a = Math.min(X(i0), X(i1)) - side * 0.42, b = Math.min(Y(j0), Y(j1)) - side * 0.42, ww = Math.abs(X(i1) - X(i0)) + side * 0.84, hh = Math.abs(Y(j1) - Y(j0)) + side * 0.84;
          return <rect key={`r${r}`} x={a} y={b} width={ww} height={hh} rx={side * 0.42} fill="none" stroke={RED} strokeWidth="3" opacity={ez((T - 1.4 - r * 0.3) / 0.4)} />;
        })}
        {p.xs.map((_, i) => p.ys.map((__, j) => {
          const o = ez((T - 0.3 - (i * ny + j) * 0.02) / 0.3), sel = isHl(i, j);
          return (
            <g key={`c${i}-${j}`} opacity={o}>
              {sel && <rect x={X(i) - side * 0.4} y={Y(j) - side * 0.4} width={side * 0.8} height={side * 0.8} rx={6} fill="none" stroke={RED} strokeWidth="3" />}
              <Txt x={X(i)} y={Y(j)} s={Math.min(fs, side * 0.55)} c={sel ? RED : dark ? "#7dd3fc" : "#1d4ed8"} w={800}>{val(i, j)}</Txt>
            </g>
          );
        }))}
        {p.xl && <Txt x={(L2 + X(nx - 1)) / 2} y={y + h - fs * 0.8} s={fs * 0.85} c={sub} ar>{p.xl}</Txt>}
        {p.yl && <Txt x={x + fs * 0.8} y={(TOP + BOT) / 2} s={fs * 0.85} c={sub} rot={-90} ar>{p.yl}</Txt>}
      </g>
    );
  }

  // stab: a two-way table of outcomes
  const nr = p.rows.length, nc = p.cols.length, sideW = fs * (p.rt ? 4.6 : 2.6), headH = fs * (p.ct ? 3.4 : 1.8);
  const cw = Math.min(fs * 5, (w - sideW) / nc), ch = Math.min(fs * 2.1, (h - head - headH - fs * 0.6) / nr), W = sideW + cw * nc, X0 = x + (w - W) / 2;
  const isHl = (i: number, j: number) => p.hl?.some(([a, b]) => a === i && b === j);
  const top = TOP;
  return (
    <g>
      {title}
      {p.ct && <><rect x={X0 + sideW} y={top} width={cw * nc} height={fs * 1.6} fill={hlFill} stroke={line} strokeWidth="2" /><Txt x={X0 + sideW + (cw * nc) / 2} y={top + fs * 0.8} s={fs * 0.85} c={ink} ar>{p.ct}</Txt></>}
      {p.rt && <><rect x={X0} y={top + headH} width={fs * 2} height={ch * nr} fill={hlFill} stroke={line} strokeWidth="2" /><Txt x={X0 + fs} y={top + headH + (ch * nr) / 2} s={fs * 0.85} c={ink} rot={-90} ar>{p.rt}</Txt></>}
      {p.cols.map((c, j) => <g key={`h${j}`}><rect x={X0 + sideW + cw * j} y={top + headH - fs * 1.8} width={cw} height={fs * 1.8} fill={hlFill} stroke={line} strokeWidth="2" /><Txt x={X0 + sideW + cw * (j + 0.5)} y={top + headH - fs * 0.9} s={fs * 0.9} c={ink} w={800}>{c}</Txt></g>)}
      {p.rows.map((r, i) => (
        <g key={`r${i}`}>
          <rect x={X0 + sideW - fs * 2.6} y={top + headH + ch * i} width={fs * 2.6} height={ch} fill={hlFill} stroke={line} strokeWidth="2" />
          <Txt x={X0 + sideW - fs * 1.3} y={top + headH + ch * (i + 0.5)} s={fs * 0.9} c={ink} w={800}>{r}</Txt>
          {p.cols.map((c, j) => {
            const sel = isHl(i, j), o = ez((T - 0.3 - (i * nc + j) * 0.05) / 0.3);
            return (
              <g key={j} opacity={o}>
                <rect x={X0 + sideW + cw * j} y={top + headH + ch * i} width={cw} height={ch} fill={sel ? (dark ? "rgba(56,189,248,.3)" : "#bae6fd") : soft} stroke={line} strokeWidth="2" />
                <Txt x={X0 + sideW + cw * (j + 0.5)} y={top + headH + ch * (i + 0.5)} s={Math.min(fs * 0.85, cw / 4)} c={ink}>{`${r}, ${c}`}</Txt>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}
