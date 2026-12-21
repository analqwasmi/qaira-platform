"use client";
/* Grades 5–8 maths inserts for the documentary lesson films, drawn on the dark studio backdrop with the book's colours
 * (ones period green, thousands pink, millions blue). Everything is animated by the film clock and stays above y ≈ 680.
 *  - pvg:   a place-value chart of any size (ones, thousands, millions, billions). Phases: build (digits fly into their
 *           houses), value (the highlighted digits grow their value), expanded (the expanded form is written), cmp (a
 *           second number under the first, compared house by house from the left), read (the number read period by period).
 *  - colop: column addition or subtraction of whole numbers of any length, worked from the ones place with the
 *           regrouping (carried 1s, or a borrowed ten) written in as it happens.
 *  - nline: a number line with negative numbers on the left (red) and positive on the right (blue), points that light
 *           up in turn with their labels, and hops between numbers.
 *  - tbl:   a table whose rows appear one by one (hl = a row that lights up). */
import type { ReactNode } from "react";

export type G5Prop =
  | { kind: "pvg"; n: number; phase: "build" | "value" | "expanded" | "cmp" | "read"; hl?: number[]; m?: number; words?: string[]; note?: string }
  | { kind: "colop"; a: number; b: number; op: "+" | "-"; note?: string; est?: string }
  | { kind: "nline"; min: number; max: number; pts?: { v: number; t?: string; c?: string }[]; hops?: [number, number][]; note?: string; step?: number }
  | { kind: "tbl"; head: string[]; rows: string[][]; hl?: number; title?: string };
export const G5_KINDS = ["pvg", "colop", "nline", "tbl"];

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
const PERIOD = [
  { t: "دورة الآحاد", c: "#3fb68b", soft: "#123b30" },
  { t: "دورة الألوف", c: "#ec6fa0", soft: "#3d1a2b" },
  { t: "دورة الملايين", c: "#4fa8ff", soft: "#14304d" },
  { t: "دورة البلايين", c: "#f5b041", soft: "#40300f" },
];
const PLACE = ["آحاد", "عشرات", "مئات"];
export const Tx = ({ x, y, s, c = "#f1f5f9", w = 800, children, o = 1, a = "middle", ltr }: { x: number; y: number; s: number; c?: string; w?: number; children: ReactNode; o?: number; a?: "middle" | "start" | "end"; ltr?: boolean }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor={a} dominantBaseline="central" direction={ltr ? "ltr" : undefined} style={{ fontFamily: "inherit", unicodeBidi: ltr ? "isolate" : undefined }}>{children}</text>
);
export const Panel = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <rect x={x} y={y} width={w} height={h} rx="28" fill="#ffffff" fillOpacity=".06" stroke="#ffffff" strokeOpacity=".16" strokeWidth="2" />
);
const fmt = (v: number) => String(v);

/* ---------------------------------------------------------------- the place-value chart */
function Pvg({ p, t, dur }: { p: Extract<G5Prop, { kind: "pvg" }>; t: number; dur: number }) {
  const ds = String(p.n).split("").map(Number);
  const ms = p.m !== undefined ? String(p.m).split("").map(Number) : [];
  const places = Math.max(ds.length, ms.length, 3);
  const N = Math.ceil(places / 3) * 3;               // whole periods
  const per = N / 3;
  const W = Math.min(150, 1360 / N), x0 = 800 - (N * W) / 2;
  const cx = (q: number) => x0 + (N - 1 - q) * W + W / 2;   // q = 0 ones … N-1
  const top = p.phase === "cmp" ? 110 : 140, band = top + 10, head = band + 64, box = head + 58, bh = 104;
  const row2 = box + bh + 14;
  const digit = (num: number[], q: number) => { const i = num.length - 1 - q; return i >= 0 ? num[i] : null; };
  const k = dur * 0.75;
  const build = p.phase === "build" ? (q: number) => ease((t - 0.6 - ((N - 1 - q) / N) * k * 0.7) / 0.5) : () => 1;
  /* compare: a cursor walks from the left until the digits differ */
  let stopAt = -1;
  if (p.phase === "cmp") for (let q = N - 1; q >= 0; q--) { const a = digit(ds, q) ?? 0, b = digit(ms, q) ?? 0; if (a !== b) { stopAt = q; break; } }
  const walk = p.phase === "cmp" ? Math.min(N - 1 - (stopAt < 0 ? 0 : stopAt), Math.floor(Math.max(0, t - 1.2) / 1.1)) : -1;
  const parts = ds.map((d, i) => d * 10 ** (ds.length - 1 - i)).filter((v) => v > 0);
  return (
    <g>
      <Panel x={x0 - 40} y={top - 20} w={N * W + 80} h={(p.phase === "cmp" ? row2 + bh : box + bh) - top + 40 + (p.phase === "value" || p.phase === "expanded" || p.phase === "read" ? 150 : 0)} />
      {Array.from({ length: per }, (_, j) => {
        const P = PERIOD[j];
        const xr = cx(j * 3) + W / 2, xl = cx(j * 3 + 2) - W / 2;
        return (
          <g key={j}>
            <rect x={xl + 4} y={band} width={xr - xl - 8} height={52} rx="14" fill={P.c} opacity=".95" />
            <Tx x={(xl + xr) / 2} y={band + 26} s={30} c="#0b1324">{P.t}</Tx>
          </g>
        );
      })}
      {Array.from({ length: N }, (_, q) => {
        const P = PERIOD[Math.floor(q / 3)];
        const a = digit(ds, q), b = digit(ms, q);
        const on = (p.hl ?? []).includes(q);
        const cmpOn = p.phase === "cmp" && walk >= N - 1 - q;
        const diff = p.phase === "cmp" && q === stopAt && walk >= N - 1 - q;
        const s = build(q);
        return (
          <g key={q}>
            <rect x={cx(q) - W / 2 + 3} y={head} width={W - 6} height={50} rx="10" fill={P.soft} />
            <Tx x={cx(q)} y={head + 25} s={Math.min(26, W * 0.19)} c={P.c}>{PLACE[q % 3]}</Tx>
            <rect x={cx(q) - W / 2 + 3} y={box} width={W - 6} height={bh} rx="14" fill={on || diff ? "#ffd27a" : "#0f1d33"} fillOpacity={on || diff ? 0.25 : 0.9} stroke={on || diff ? "#ffd27a" : cmpOn ? "#7ee0b8" : "#ffffff"} strokeOpacity={on || diff || cmpOn ? 1 : 0.15} strokeWidth={on || diff ? 4 : 2} />
            {a !== null && <g opacity={s} transform={`translate(0 ${(1 - s) * -60})`}><Tx x={cx(q)} y={box + bh / 2} s={70} w={900} c={on || diff ? "#ffd27a" : "#ffffff"} ltr>{a}</Tx></g>}
            {p.phase === "cmp" && (
              <>
                <rect x={cx(q) - W / 2 + 3} y={row2} width={W - 6} height={bh} rx="14" fill={diff ? "#ffd27a" : "#0f1d33"} fillOpacity={diff ? 0.25 : 0.9} stroke={diff ? "#ffd27a" : cmpOn ? "#7ee0b8" : "#ffffff"} strokeOpacity={diff || cmpOn ? 1 : 0.15} strokeWidth={diff ? 4 : 2} />
                {b !== null && <Tx x={cx(q)} y={row2 + bh / 2} s={70} w={900} c={diff ? "#ffd27a" : "#ffffff"} ltr>{b}</Tx>}
                {cmpOn && !diff && <Tx x={cx(q)} y={row2 + bh + 30} s={34} c="#7ee0b8">=</Tx>}
              </>
            )}
            {p.phase === "value" && on && a !== null && (
              <g opacity={ease((t - 1.2) / 0.8)}>
                <line x1={cx(q)} y1={box + bh} x2={cx(q)} y2={box + bh + 50 + (q % 2) * 70} stroke="#ffd27a" strokeWidth="4" />
                <Tx x={cx(q)} y={box + bh + 92 + (q % 2) * 70} s={Math.min(46, (W * 2.1) / String(a * 10 ** q).length)} w={900} c="#ffd27a" ltr>{fmt(a * 10 ** q)}</Tx>
              </g>
            )}
          </g>
        );
      })}
      {p.phase === "cmp" && stopAt >= 0 && walk >= N - 1 - stopAt && (
        <g opacity={ease((t - 1.2 - (N - stopAt) * 1.1) / 0.6)}>
          <Tx x={800} y={row2 + bh + 70} s={44} w={900} c="#ffd27a" ltr>{`${p.n} ${(digit(ds, stopAt) ?? 0) > (digit(ms, stopAt) ?? 0) ? ">" : "<"} ${p.m}`}</Tx>
        </g>
      )}
      {p.phase === "expanded" && (() => {
        // one LTR equation, wrapped at " + " so no term ever collides with another; each term fades in on cue
        const lines: { s: string; i: number }[][] = [[{ s: `${p.n} =`, i: -1 }]];
        let len = String(p.n).length + 2;
        parts.forEach((v, i) => {
          const piece = (i === 0 ? " " : " + ") + fmt(v);
          if (len + piece.length > 30 && i > 0) { lines.push([{ s: "+ " + fmt(v), i }]); len = piece.length; }
          else { lines[lines.length - 1].push({ s: piece, i }); len += piece.length; }
        });
        const size = lines.length > 2 ? 42 : 50;
        return (
          <g>
            {lines.map((ln, r) => (
              <text key={r} x={800} y={box + bh + 72 + r * (size + 22)} fontSize={size} fontWeight={900} fill="#ffd27a" textAnchor="middle" dominantBaseline="central" direction="ltr" style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>
                {ln.map((seg, j) => (
                  <tspan key={j} opacity={seg.i < 0 ? ease((t - 0.6) / 0.5) : ease((t - 1 - seg.i * Math.min(1.1, k / parts.length)) / 0.5)}>{seg.s}</tspan>
                ))}
              </text>
            ))}
          </g>
        );
      })()}
      {p.phase === "read" && p.words && (
        <g>
          {p.words.map((w, i) => (
            <g key={i} opacity={ease((t - 1 - i * 1.6) / 0.5)}>
              <Tx x={cx(Math.min(N - 1, (p.words!.length - 1 - i) * 3 + 1))} y={box + bh + 80} s={34} w={800} c={PERIOD[p.words!.length - 1 - i]?.c ?? "#fff"}>{w}</Tx>
            </g>
          ))}
        </g>
      )}
      {p.note && <Tx x={800} y={660} s={36} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- column addition / subtraction */
function Colop({ p, t, dur }: { p: Extract<G5Prop, { kind: "colop" }>; t: number; dur: number }) {
  const n = Math.max(String(p.a).length, String(p.b).length) + (p.op === "+" ? 1 : 0);
  const res = p.op === "+" ? p.a + p.b : p.a - p.b;
  const W = Math.min(112, 1100 / n), x0 = 800 - (n * W) / 2 + 40;
  const cx = (q: number) => x0 + (n - 1 - q) * W + W / 2;
  const dig = (v: number, q: number) => { const s = String(v); const i = s.length - 1 - q; return i >= 0 ? Number(s[i]) : null; };
  const y1 = 230, y2 = 340, y3 = 480, yc = 150;
  // the working, place by place from the ones: carries (addition) or borrows (subtraction)
  const carry: number[] = [], borrow: { q: number; from: number; to: number }[] = [];
  if (p.op === "+") { let c = 0; for (let q = 0; q < n; q++) { const s = (dig(p.a, q) ?? 0) + (dig(p.b, q) ?? 0) + c; c = s >= 10 ? 1 : 0; carry[q + 1] = c; } }
  const top = String(p.a).split("").reverse().map(Number);   // the top digits as they change while borrowing
  if (p.op === "-") {
    const a = [...top];
    for (let q = 0; q < a.length; q++) {
      const b = dig(p.b, q) ?? 0;
      if (a[q] < b) { let j = q + 1; while (a[j] === 0) j++; for (let i = j; i > q; i--) { borrow.push({ q: i, from: a[i], to: a[i] - 1 + (i < j ? 10 : 0) }); a[i] = a[i] - 1 + (i < j ? 10 : 0); } a[q] += 10; borrow.push({ q, from: a[q] - 10, to: a[q] }); }
    }
  }
  const per = Math.max(0.7, (dur * 0.8 - 1.5) / String(res).length);
  const shownTo = Math.floor((t - 1.5) / per);   // places worked so far
  const resD = String(res).split("").reverse().map(Number);
  return (
    <g>
      <Panel x={x0 - 140} y={70} w={n * W + 220} h={520} />
      {p.est && <Tx x={800} y={110} s={34} c="#7ee0b8">{p.est}</Tx>}
      {Array.from({ length: n }, (_, q) => {
        const a = dig(p.a, q), b = dig(p.b, q);
        const live = q <= shownTo;
        const bs = borrow.filter((x) => x.q === q);
        const changed = p.op === "-" && bs.length && live;
        return (
          <g key={q}>
            {q === Math.max(0, Math.min(shownTo, resD.length - 1)) && t > 1.5 && <rect x={cx(q) - W / 2 + 4} y={y1 - 70} width={W - 8} height={y3 - y1 + 140} rx="16" fill="#ffd27a" opacity=".1" />}
            {p.op === "+" && carry[q] === 1 && q <= shownTo + 1 && q - 1 <= shownTo && <Tx x={cx(q)} y={yc} s={40} w={900} c="#ffd27a" ltr>1</Tx>}
            {a !== null && <Tx x={cx(q)} y={y1} s={74} w={900} c={changed ? "#94a3b8" : "#fff"} ltr>{a}</Tx>}
            {changed && <><line x1={cx(q) - 26} y1={y1 + 26} x2={cx(q) + 26} y2={y1 - 26} stroke="#ef4444" strokeWidth="5" /><Tx x={cx(q)} y={yc} s={40} w={900} c="#ffd27a" ltr>{bs[bs.length - 1].to}</Tx></>}
            {b !== null && <Tx x={cx(q)} y={y2} s={74} w={900} ltr>{b}</Tx>}
            {q < resD.length && live && <g opacity={ease((t - 1.5 - q * per) / 0.4)}><Tx x={cx(q)} y={y3} s={74} w={900} c="#7ee0b8" ltr>{resD[q]}</Tx></g>}
          </g>
        );
      })}
      <Tx x={x0 - 80} y={y2} s={74} w={900} c="#ffd27a">{p.op === "+" ? "+" : "−"}</Tx>
      <line x1={x0 - 120} y1={y2 + 62} x2={x0 + n * W + 20} y2={y2 + 62} stroke="#fff" strokeWidth="5" />
      {p.note && <Tx x={800} y={640} s={34} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- the number line */
function Nline({ p, t, dur }: { p: Extract<G5Prop, { kind: "nline" }>; t: number; dur: number }) {
  const step = p.step ?? 1;
  const xs = (v: number) => 160 + ((v - p.min) / (p.max - p.min)) * 1280;
  const y = 400;
  const ticks: number[] = []; for (let v = p.min; v <= p.max + 1e-9; v += step) ticks.push(Math.round(v * 1000) / 1000);
  const grow = ease((t - 0.2) / 1);
  const pts = p.pts ?? [], hops = p.hops ?? [];
  const each = Math.max(0.8, (dur * 0.75 - 1.2) / Math.max(1, pts.length + hops.length));
  return (
    <g>
      <Panel x={90} y={150} w={1420} h={470} />
      <line x1={800 - 700 * grow} y1={y} x2={800 + 700 * grow} y2={y} stroke="#e2e8f0" strokeWidth="6" />
      <path d={`M${800 + 700 * grow + 26} ${y} l-30 -16 v32z`} fill="#e2e8f0" /><path d={`M${800 - 700 * grow - 26} ${y} l30 -16 v32z`} fill="#e2e8f0" />
      {ticks.map((v) => (
        <g key={v} opacity={grow}>
          <line x1={xs(v)} y1={y - 18} x2={xs(v)} y2={y + 18} stroke="#e2e8f0" strokeWidth="4" />
          <Tx x={xs(v)} y={y + 58} s={ticks.length > 16 ? 26 : 36} w={900} c={p.min >= 0 ? "#e2e8f0" : v < 0 ? "#f87171" : v > 0 ? "#60a5fa" : "#ffffff"} ltr>{v > 0 && p.min < 0 ? `+${v}` : v < 0 ? `−${-v}` : String(v)}</Tx>
        </g>
      ))}
      {p.min < 0 && p.max > 0 && grow > 0.9 && (
        <g opacity={ease((t - 1) / 0.6)}>
          <Tx x={(xs(p.min) + xs(0)) / 2} y={y + 130} s={34} c="#f87171">◄ أعداد سالبة</Tx>
          <Tx x={(xs(0) + xs(p.max)) / 2} y={y + 130} s={34} c="#60a5fa">أعداد موجبة ►</Tx>
        </g>
      )}
      {hops.map(([a, b], i) => {
        const s = ease((t - 1.2 - i * each) / 0.9), x1 = xs(a), x2 = x1 + (xs(b) - x1) * s, h = Math.min(160, Math.abs(xs(b) - x1) * 0.45 + 40);
        return s > 0 && <path key={i} d={`M${x1} ${y - 10} Q${(x1 + x2) / 2} ${y - 10 - h} ${x2} ${y - 10}`} fill="none" stroke="#ffd27a" strokeWidth="5" strokeDasharray="10 8" />;
      })}
      {pts.map((pt, i) => {
        const s = ease((t - 1.2 - (hops.length + i) * each) / 0.6);
        return (
          <g key={i} opacity={s}>
            <circle cx={xs(pt.v)} cy={y} r={16 + 6 * (1 - s)} fill={pt.c ?? (pt.v < 0 ? "#f87171" : pt.v > 0 ? "#60a5fa" : "#ffd27a")} stroke="#0b1324" strokeWidth="4" />
            {pt.t && <><line x1={xs(pt.v)} y1={y - 24} x2={xs(pt.v)} y2={y - 90 - (i % 2) * 60} stroke="#cbd5e1" strokeWidth="2" /><Tx x={xs(pt.v)} y={y - 116 - (i % 2) * 60} s={32} w={800} c="#fff" ltr={!/[\u0600-\u06FF]/.test(pt.t)}>{pt.t}</Tx></>}
          </g>
        );
      })}
      {p.note && <Tx x={800} y={660} s={34} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- a table */
function Tbl({ p, t, dur }: { p: Extract<G5Prop, { kind: "tbl" }>; t: number; dur: number }) {
  const C = p.head.length, R = p.rows.length;
  const W = Math.min(380, 1300 / C), H = Math.min(86, 440 / (R + 1)), x0 = 800 - (C * W) / 2, y0 = p.title ? 180 : 130;
  const each = Math.max(0.5, (dur * 0.6) / Math.max(1, R));
  const xs = (c: number) => x0 + (C - 1 - c) * W;    // first column on the right (Arabic)
  return (
    <g>
      {p.title && <Tx x={800} y={138} s={40} w={900} c="#7ee0b8">{p.title}</Tx>}
      {p.head.map((h, c) => (
        <g key={c}><rect x={xs(c) + 3} y={y0} width={W - 6} height={H - 6} rx="12" fill="#3fb68b" /><Tx x={xs(c) + W / 2} y={y0 + H / 2 - 3} s={Math.min(36, H * 0.45)} c="#06231a" w={900}>{h}</Tx></g>
      ))}
      {p.rows.map((r, i) => (
        <g key={i} opacity={ease((t - 0.6 - i * each) / 0.5)}>
          {r.map((v, c) => (
            <g key={c}>
              <rect x={xs(c) + 3} y={y0 + (i + 1) * H} width={W - 6} height={H - 6} rx="12" fill={p.hl === i ? "#ffd27a" : "#ffffff"} fillOpacity={p.hl === i ? 0.3 : 0.08} stroke={p.hl === i ? "#ffd27a" : "transparent"} strokeWidth="3" />
              <Tx x={xs(c) + W / 2} y={y0 + (i + 1) * H + H / 2 - 3} s={Math.min(38, H * 0.48)} w={800} ltr={/^[\d\s.,+−-]+$/.test(v)}>{v}</Tx>
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export function G5Insert({ p, t, dur }: { p: G5Prop; t: number; dur: number }) {
  if (p.kind === "pvg") return <Pvg p={p} t={t} dur={dur} />;
  if (p.kind === "colop") return <Colop p={p} t={t} dur={dur} />;
  if (p.kind === "nline") return <Nline p={p} t={t} dur={dur} />;
  return <Tbl p={p} t={t} dur={dur} />;
}
