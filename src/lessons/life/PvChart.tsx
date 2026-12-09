"use client";
/* The place-value chart filmed as a big insert of the lesson film (grade 4 numbers up to 999 999). It is drawn in SVG
 * on the 1600 × 900 set and animated by the film clock: the houses are built from the ones, the two periods light up,
 * the digits fly into their houses, a digit's value grows out of its house, the expanded form is written digit by digit,
 * a digit can be lifted out to show why the zero must stay, the number is read period by period, and the three forms
 * of the number are written one under the other. Everything stays above y ≈ 650 so the subtitle never covers it. */
import type { ReactNode } from "react";

export type PvPhase = "houses" | "periods" | "digits" | "value" | "expanded" | "drop" | "read" | "forms" | "cmp" | "round";
export type PvProp = {
  kind: "pv"; n: number; phase: PvPhase;
  m?: number;                    // cmp: the second number, written under the first
  hl?: number[];                 // houses to light (0 = ones … 5 = hundred thousands); round: [the house rounded to]
  drop?: number;                 // drop: the house whose digit is lifted out (the zero)
  words?: [string, string];      // read: the thousands part and the ones part, as said; forms: the word form in [0]
  note?: string;                 // a line written under the chart
  four?: boolean;                // grade 3: four houses only (ones … thousands, «ألوف»), no periods
};

const PLACES = ["آحاد", "عشرات", "مئات", "آحاد الألوف", "عشرات الألوف", "مئات الألوف"];
const PLACES4 = ["آحاد", "عشرات", "مئات", "ألوف"];
const TONE = ["#ff6b9a", "#2fb35a", "#3d8bff", "#f39c12", "#16a085", "#8e44ad"];
const X0 = 230, CW = 190;                              // house p sits at x = X0 + (5 - p) * CW (hundred thousands on the left)
const TOP = 100;                                       // the panel's top
const BAND = TOP + 14, HEAD = BAND + 74, BOX = HEAD + 70, BOXH = 150, BELOW = BOX + BOXH;   // rows of the chart
const cx = (p: number) => X0 + (5 - p) * CW + CW / 2;
/** the houses of a chart: six (grade 4) or four (grade 3), centred on the panel */
const houses = (four?: boolean) => {
  const N = four ? 4 : 6, x0 = 800 - (N * CW) / 2;
  return { N, cell: (q: number) => x0 + (N - 1 - q) * CW, mid: (q: number) => x0 + (N - 1 - q) * CW + CW / 2, places: four ? PLACES4 : PLACES, fs: (q: number, big: number, small: number) => (!four && q >= 3 ? small : big) };
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
const T = ({ x, y, s, c = "#1d2b5c", w = 800, children, o = 1, a = "middle", ltr }: { x: number; y: number; s: number; c?: string; w?: number; children: ReactNode; o?: number; a?: "middle" | "start" | "end"; ltr?: boolean }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor={a} dominantBaseline="central" direction={ltr ? "ltr" : undefined} style={{ fontFamily: "inherit", unicodeBidi: ltr ? "isolate" : undefined }}>{children}</text>
);

/** the three forms of the number, written one under the other */
function Forms({ p, u }: { p: PvProp; u: number }) {
  const parts = String(p.n).split("").reverse().map((d, q) => Number(d) * 10 ** q).filter((v) => v > 0).reverse();
  const rows: [string, string, string, boolean][] = [
    ["الصيغةُ القياسيّة", String(p.n), "#3d8bff", true],
    ["الصيغةُ التحليليّة", parts.join(" + "), "#16a085", true],
    ["الصيغةُ اللفظيّة", p.words?.[0] ?? "", "#b45309", false],
  ];
  return (
    <g>
      {rows.map(([label, body, tone, ltr], r) => {
        const v = ease(u * 3.4 - r * 1.05), y0 = TOP + 34 + r * 168;
        const fs = ltr ? (body.length > 26 ? 54 : 64) : body.length > 34 ? 46 : 54;
        return (
          <g key={r} opacity={v} transform={`translate(${(1 - v) * -60} 0)`}>
            <rect x={180} y={y0} width={1240} height={140} rx="22" fill="#fff" stroke={tone} strokeWidth="4" />
            <rect x={1150} y={y0 - 18} width={250} height={50} rx="25" fill={tone} />
            <T x={1275} y={y0 + 7} s={28} c="#fff">{label}</T>
            <T x={800} y={y0 + 82} s={fs} w={900} c="#14213d" ltr={ltr}>{body}</T>
          </g>
        );
      })}
    </g>
  );
}

/** cmp: two numbers in the chart, one under the other; a light runs over the houses from the left (the biggest place)
 *  until two digits differ, then the sign between the numbers appears. More houses wins at once. */
function Cmp({ p, u }: { p: PvProp; u: number }) {
  const a = String(p.n).split("").reverse().map(Number), b = String(p.m ?? 0).split("").reverse().map(Number);
  const top = Math.max(a.length, b.length) - 1;
  let at = -1;                                                     // the place where they first differ (from the left)
  if (a.length === b.length) for (let q = top; q >= 0; q--) if (a[q] !== b[q]) { at = q; break; }
  const longer = a.length !== b.length;
  const sym = p.n === (p.m ?? 0) ? "=" : p.n > (p.m ?? 0) ? ">" : "<";
  const steps = longer ? 1 : (at < 0 ? top + 1 : top - at + 1);   // houses the light visits
  const scan = clamp(u * 1.6) * steps;                               // 0 … steps
  const H0 = TOP + 30, RA = H0 + 74, RH = 116, RB = RA + RH + 40;
  const { N, cell, mid: cx, places, fs } = houses(p.four);
  const out: ReactNode[] = [];
  for (let q = 0; q < N; q++) {
    const used = q <= top, k = top - q;                              // k = visiting order from the left
    const visited = !longer && scan > k, here = !longer && Math.floor(scan) === k && scan < steps, hit = visited && q === at;
    const extra = longer && q > Math.min(a.length, b.length) - 1 && q <= top;
    out.push(<g key={q} opacity={used ? 1 : 0.25}>
      <rect x={cell(q) + 8} y={H0} width={CW - 16} height={56} rx="12" fill={TONE[q]} />
      <T x={cx(q)} y={H0 + 28} s={fs(q, 30, 24)} c="#fff">{places[q]}</T>
      {(here || hit || (extra && u > 0.2)) && <rect x={cell(q) + 4} y={RA - 10} width={CW - 8} height={RB + RH - RA + 20} rx="20" fill={hit || extra ? "#ffb020" : "#7fb2ff"} opacity=".28" />}
      {[RA, RB].map((y, r) => <rect key={r} x={cell(q) + 8} y={y} width={CW - 16} height={RH} rx="16" fill="#fff" stroke={TONE[q]} strokeWidth={hit || (extra && u > 0.2) ? 9 : 4} />)}
      {q < a.length && <T x={cx(q)} y={RA + RH / 2} s={86} w={900} c="#14213d">{a[q]}</T>}
      {q < b.length && <T x={cx(q)} y={RB + RH / 2} s={86} w={900} c="#14213d">{b[q]}</T>}
      {visited && !hit && q < a.length && q < b.length && <T x={cx(q)} y={RA + RH + 20} s={40} w={900} c="#2fb35a">=</T>}
      {hit && <T x={cx(q)} y={RA + RH + 20} s={44} w={900} c="#e8475f">{a[q] > b[q] ? "∨" : "∧"}</T>}
    </g>);
  }
  const done = ease((u - 0.68) * 4);
  return (
    <g>
      {out}
      {N === 6 && <rect x={X0 + 3 * CW - 3} y={H0} width="6" height={RB + RH - H0} fill="#14213d" opacity=".5" />}
      <g opacity={done}>
        <rect x={330} y={RB + RH + 30} width={940} height={96} rx="24" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        <T x={800} y={RB + RH + 78} s={62} w={900} c="#14213d" ltr>{`${p.n}  ${sym}  ${p.m}`}</T>
      </g>
    </g>
  );
}

/** round: the house we round to is underlined, the digit on its right lights up and decides (5 or more: add 1; less
 *  than 5: keep), then the rounded number is written under it with zeros in the houses on the right, and n ≈ r. */
function Rnd({ p, u }: { p: PvProp; u: number }) {
  const at = p.hl?.[0] ?? 3, to = 10 ** at;
  const a = String(p.n).split("").reverse().map(Number);
  const r = Math.round(p.n / to) * to, b = String(r).split("").reverse().map(Number);
  const up = a[at - 1] >= 5, top = Math.max(a.length, b.length) - 1, tone = up ? "#c2410c" : "#2563eb";
  const H0 = TOP + 30, RA = H0 + 74, RH = 104, RB = RA + RH + 92;
  const { N, cell, mid: cx, places, fs } = houses(p.four);
  const line = ease((u - 0.05) * 6), look = ease((u - 0.2) * 5), write = (q: number) => ease((u - 0.42 - (top - q) * 0.035) * 6);
  const out: ReactNode[] = [];
  for (let q = 0; q < N; q++) {
    const used = q <= top, isAt = q === at, isLook = q === at - 1, right = q < at;
    out.push(<g key={q} opacity={used ? 1 : 0.25}>
      <rect x={cell(q) + 8} y={H0} width={CW - 16} height={56} rx="12" fill={TONE[q]} />
      <T x={cx(q)} y={H0 + 28} s={fs(q, 30, 24)} c="#fff">{places[q]}</T>
      {isLook && <rect x={cell(q) + 4} y={RA - 8} width={CW - 8} height={RH + 16} rx="20" fill={tone} opacity={0.3 * look} />}
      {[RA, RB].map((y, k) => <rect key={k} x={cell(q) + 8} y={y} width={CW - 16} height={RH} rx="16" fill="#fff" stroke={TONE[q]} strokeWidth={isAt ? 8 : 4} />)}
      {q < a.length && <T x={cx(q)} y={RA + RH / 2} s={80} w={900} c={isAt ? "#c2410c" : "#14213d"}>{a[q]}</T>}
      {isAt && <rect x={cx(q) - 40} y={RA + RH - 18} width={80 * line} height="8" rx="4" fill="#c2410c" />}
      {q < b.length && <g opacity={write(q)}><T x={cx(q)} y={RB + RH / 2} s={80} w={900} c={right ? "#94a3b8" : isAt && b[q] !== a[q] ? "#e8475f" : "#14213d"}>{b[q]}</T></g>}
    </g>);
  }
  const lx = cx(at - 1), ax = cx(at), mid = (lx + ax) / 2, gy = RA + RH;
  const done = ease((u - 0.72) * 4);
  return (
    <g>
      {out}
      {N === 6 && <rect x={X0 + 3 * CW - 3} y={H0} width="6" height={RB + RH - H0} fill="#14213d" opacity=".5" />}
      <g opacity={look}>
        <path d={`M${lx} ${gy + 6} Q ${mid} ${gy + 40} ${ax} ${gy + 6}`} fill="none" stroke={tone} strokeWidth="6" strokeLinecap="round" />
        <path d={`M${ax} ${gy + 4} l-6 18 l18 -6 z`} fill={tone} />
        <rect x={mid - 130} y={gy + 44} width="260" height="42" rx="21" fill={tone} />
        <T x={mid} y={gy + 65} s={26} c="#fff">{up ? "5 فأكثر: أضيفُ 1" : "أقلُّ من 5: يبقى"}</T>
      </g>
      <g opacity={done}>
        <rect x={330} y={RB + RH + 26} width={940} height={90} rx="24" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        <T x={800} y={RB + RH + 71} s={58} w={900} c="#14213d" ltr>{`${p.n}  ≈  ${r}`}</T>
      </g>
    </g>
  );
}

export function PvChart({ p, t, dur }: { p: PvProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.8));
  const digits = String(p.n).split("").reverse().map(Number);   // digits[0] = ones
  const len = digits.length;
  const hl = new Set(p.hl ?? []);
  const anyHl = hl.size > 0 && (p.phase === "value" || p.phase === "periods");
  const panel = (h: number) => (
    <>
      <rect y="-100" width="1600" height="1100" fill="#0b1220" opacity=".8" />
      <rect x="150" y={TOP} width="1300" height={h} rx="36" fill="#f7f4ec" />
      <rect x="150" y={TOP} width="1300" height={h} rx="36" fill="none" stroke="#e3dccb" strokeWidth="4" />
    </>
  );
  if (p.phase === "forms") return <g>{panel(540)}<Forms p={p} u={u} /></g>;
  if (p.phase === "cmp") return <g>{panel(540)}<Cmp p={p} u={u} /></g>;
  if (p.phase === "round") return <g>{panel(540)}<Rnd p={p} u={u} /></g>;

  /* how far each house has been built (houses: from the ones, one after another) */
  const built = (q: number) => (p.phase === "houses" ? ease(u * 7 - q) : 1);
  /* how far each digit has flown in (digits: from the ones) */
  const landed = (q: number) => (p.phase === "digits" ? ease(u * (len + 1.5) - q) : p.phase === "houses" || p.phase === "periods" ? 0 : 1);
  const period = (q: number) => (q >= 3 ? 1 : 0);
  /* periods: the ones period lights first, then the thousands period; read: the thousands period first */
  const lit = (q: number) => p.phase === "periods" ? (period(q) === 0 ? u > 0.15 && u < 0.6 : u >= 0.6) : p.phase === "read" ? (period(q) === 1 ? u < 0.55 : u >= 0.55) : hl.has(q);
  const dropU = p.phase === "drop" ? clamp((u - 0.25) / 0.5) : 0;
  const { N, cell, mid: cx, places, fs } = houses(p.four);

  const cells: ReactNode[] = [];
  for (let q = 0; q < N; q++) {
    const b = built(q), x = cell(q), on = lit(q), dim = anyHl && !on;
    cells.push(
      <g key={q} opacity={b * (dim ? 0.35 : 1)} transform={`translate(${cx(q)} ${BOX}) scale(${0.6 + 0.4 * b}) translate(${-cx(q)} ${-BOX})`}>
        <rect x={x + 8} y={HEAD} width={CW - 16} height={62} rx="14" fill={TONE[q]} />
        <T x={cx(q)} y={HEAD + 31} s={fs(q, 33, 27)} c="#fff">{places[q]}</T>
        <rect x={x + 8} y={BOX} width={CW - 16} height={BOXH} rx="18" fill="#fff" stroke={TONE[q]} strokeWidth={on ? 10 : 5} />
        {on && <rect x={x + 8} y={BOX} width={CW - 16} height={BOXH} rx="18" fill={TONE[q]} opacity=".12" />}
      </g>,
    );
  }
  /* the period bands over the houses */
  const band = (q0: number, label: string, tone: string, bg: string) => {
    const x1 = X0 + (5 - (q0 + 2)) * CW + 6, on = p.phase === "periods" || p.phase === "read" ? lit(q0) : false;
    const o = p.phase === "houses" ? clamp(u * 7 - (q0 + 2.5)) : 1;
    return (
      <g opacity={o}>
        <rect x={x1} y={BAND} width={CW * 3 - 12} height={62} rx="16" fill={on ? tone : bg} />
        <T x={x1 + (CW * 3 - 12) / 2} y={BAND + 31} s={34} c={on ? "#fff" : tone}>{label}</T>
      </g>
    );
  };
  /* the digits */
  const ds: ReactNode[] = [];
  digits.forEach((d, q) => {
    const l = landed(q);
    if (l <= 0) return;
    let x = cx(q), y = BOX + BOXH / 2;
    if (p.phase === "digits") { x = cx(q) + (1 - l) * 260; y += (1 - l) * 380; }
    let o = 1, s = 1;
    if (p.phase === "drop") {
      if (q === p.drop) { y -= dropU * 230; o = 1 - dropU; s = 1 + dropU * 0.3; }
      else if (q > (p.drop ?? 9)) x = cx(q) + dropU * CW;      // the digits on its left slide into its house
    }
    const dim = anyHl && !hl.has(q) && p.phase === "value";
    ds.push(<g key={q} opacity={o * (dim ? 0.3 : 1)} transform={`translate(${x} ${y}) scale(${s * (p.phase === "digits" ? 0.7 + 0.3 * l : 1)})`}>
      <T x={0} y={0} s={108} w={900} c={p.drop === q && p.phase === "drop" ? "#e8475f" : "#14213d"}>{d}</T>
    </g>);
  });
  /* value: the value of each lit digit grows down out of its house (narrow boxes when neighbours are lit too) */
  const values: ReactNode[] = [];
  const many = hl.size > 1;
  if (p.phase === "value") [...hl].forEach((q, j) => {
    const v = ease(u * 2.2 - 0.25 - j * (many ? 0.3 : 0.35)); if (v <= 0 || q >= len) return;
    const val = digits[q] * 10 ** q, w = many ? CW - 14 : 300, fs = many ? (String(val).length > 5 ? 38 : 46) : 52;
    values.push(<g key={q} opacity={v} transform={`translate(${cx(q)} ${BELOW + 22 + 18 * v})`}>
      <path d="M0 -22 V0" stroke={TONE[q]} strokeWidth="6" />
      <rect x={-w / 2} y={0} width={w} height={74} rx="18" fill={TONE[q]} />
      <T x={0} y={37} s={fs} c="#fff" ltr>{val}</T>
      {val > 0 && <T x={0} y={104} s={many ? 26 : 32} c="#5b6475" w={700} ltr>{`${digits[q]} × ${10 ** q}`}</T>}
    </g>);
  });
  /* expanded: the values of the digits written one after another */
  let expanded: ReactNode = null;
  if (p.phase === "expanded") {
    const parts = digits.map((d, q) => ({ q, v: d * 10 ** q })).filter((x) => x.v > 0).reverse();
    const shown = Math.min(parts.length, Math.floor(u * (parts.length + 1.2)));
    const txt = parts.slice(0, shown).map((x) => x.v).join(" + ");
    expanded = (
      <g>
        {parts.slice(0, shown).map((x) => <circle key={x.q} cx={cx(x.q)} cy={BELOW + 18} r="11" fill={TONE[x.q]} />)}
        <rect x={180} y={BELOW + 40} width={1240} height={112} rx="24" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        <T x={800} y={BELOW + 96} s={58} w={900} c="#14213d" ltr>{`${p.n} = ${txt}${shown < parts.length ? " + …" : ""}`}</T>
      </g>
    );
  }
  /* read: the thousands period is said, then the ones period */
  let read: ReactNode = null;
  if (p.phase === "read" && p.words) {
    const a = ease(u * 2.2), b = ease((u - 0.55) * 2.6);
    const long = (p.words[0] + p.words[1]).length > 36;
    read = (
      <g>
        <rect x={180} y={BELOW + 40} width={1240} height={112} rx="24" fill="#eef6ff" stroke="#7fb2ff" strokeWidth="4" />
        <T x={800} y={BELOW + 96} s={long ? 46 : 54} w={900} c="#14213d">
          <tspan opacity={a} fill="#b45309">{p.words[0]}</tspan>
          <tspan opacity={b} fill="#1d4ed8">{p.words[1] ? ` و${p.words[1].replace(/^و/, "")}` : ""}</tspan>
        </T>
      </g>
    );
  }
  const short = p.phase === "houses" || p.phase === "periods" || p.phase === "digits";
  return (
    <g transform={short ? "translate(0 90)" : undefined}>
      {panel(short ? BELOW - TOP + 34 + (p.note ? 70 : 0) : 540)}
      {N === 6 && band(3, "دورةُ الألوف", "#b45309", "#fff3df")}
      {N === 6 && band(0, "دورةُ الآحاد", "#1d4ed8", "#e7f0ff")}
      {N === 6 && <rect x={X0 + 3 * CW - 3} y={BAND} width="6" height={BELOW - BAND} fill="#14213d" opacity={built(3)} />}
      {cells}
      {ds}
      {values}
      {expanded}
      {read}
      {p.phase === "drop" && <g opacity={clamp((u - 0.7) / 0.2)}><T x={800} y={BELOW + 96} s={62} w={900} c="#e8475f" ltr>{`${String(p.n).replace("0", "")} ≠ ${p.n}`}</T></g>}
      {p.note && <T x={800} y={short ? BELOW + 60 : BELOW + 210} s={34} w={700} c="#5b6475" o={ease(u * 3 - 1.5)}>{p.note}</T>}
    </g>
  );
}
