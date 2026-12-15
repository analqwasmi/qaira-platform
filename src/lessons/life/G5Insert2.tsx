/* More G5–8 maths inserts for the documentary films (1600×900 set, content kept between y≈130 and y≈650).
 *  - dbl:   split a number into two easy parts, double or halve each part, then add the results
 *           (the book's doubling/halving diagram: 57 = 50 + 7 → 100 + 14 = 114).
 *  - work: a worked derivation, one line after another: each line an LTR expression with an Arabic note
 *           beside it saying what was done (35 × 16 = 70 × 8 = 560, or 683 × 23 ≈ 700 × 20 = 14000).
 *  - colmul: the multiplication algorithm in columns: one partial product per digit of the multiplier, worked from the
 *           ones, with the carried digits written above and the placeholder zeros in red, then the partial products added.
 *  - lattice: the lattice (grid) method of multiplication: every pair of digits multiplied into a split cell (tens over
 *           the diagonal, ones under it), then the diagonals added from the bottom right, carrying as we go. */
import { Tx, Panel, ease } from "./G5Insert";

export type G5Prop2 =
  | { kind: "dbl"; n: number; a: number; b: number; op: "×2" | "÷2"; ra: number; rb: number; res: number; cap?: string }
  | { kind: "work"; rows: { e: string; n?: string; hl?: boolean }[]; title?: string }
  | { kind: "colmul"; a: number; b: number; note?: string }
  | { kind: "lattice"; a: number; b: number };
export const G5_KINDS2 = ["dbl", "work", "colmul", "lattice"];

const GREEN = "#3fb68b", RED = "#ef6b6b", GOLD = "#ffd27a";

function Arrow({ x1, y1, x2, y2, c, o }: { x1: number; y1: number; x2: number; y2: number; c: string; o: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 16;
  return (
    <g opacity={o} stroke={c} strokeWidth="5" strokeLinecap="round" fill="none">
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * o} y2={y1 + (y2 - y1) * o} />
      {o > 0.95 && <path d={`M${x2 - h * Math.cos(a - 0.5)} ${y2 - h * Math.sin(a - 0.5)} L${x2} ${y2} L${x2 - h * Math.cos(a + 0.5)} ${y2 - h * Math.sin(a + 0.5)}`} />}
    </g>
  );
}

function Tree({ p, t }: { p: Extract<G5Prop2, { kind: "dbl" }>; t: number }) {
  const dbl = p.op === "×2", word = dbl ? "ضعفُ" : "نصفُ";
  const s1 = ease((t - 0.4) / 0.6), s2 = ease((t - 2) / 0.8), s3 = ease((t - 3.6) / 0.8), s4 = ease((t - 5.2) / 0.6);
  const xa = 1060, xb = 540; // first part on the right (read first in Arabic), second on the left
  return (
    <g>
      <Panel x={300} y={130} w={1000} h={510} />
      <text x={800} y={200} fontSize={64} fontWeight={900} textAnchor="middle" dominantBaseline="central" direction="ltr" opacity={s1} fill="#f1f5f9" style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>
        <tspan>{p.n} = </tspan><tspan fill={GREEN}>{p.a}</tspan><tspan> + </tspan><tspan fill={RED}>{p.b}</tspan>
      </text>
      <Arrow x1={760} y1={240} x2={xa} y2={315} c={GREEN} o={s2} />
      <Arrow x1={840} y1={240} x2={xb} y2={315} c={RED} o={s2} />
      <g opacity={s2}>
        <Tx x={xa} y={350} s={32} c={GREEN}>{`${word}العدد ${p.a}`}</Tx>
        <Tx x={xa} y={405} s={56} w={900} ltr>{p.ra}</Tx>
        <Tx x={xb} y={350} s={32} c={RED}>{`${word}العدد ${p.b}`}</Tx>
        <Tx x={xb} y={405} s={56} w={900} ltr>{p.rb}</Tx>
      </g>
      <Arrow x1={xa} y1={445} x2={850} y2={505} c={GREEN} o={s3} />
      <Arrow x1={xb} y1={445} x2={750} y2={505} c={RED} o={s3} />
      <text x={800} y={545} fontSize={58} fontWeight={900} textAnchor="middle" dominantBaseline="central" direction="ltr" opacity={s3} fill="#f1f5f9" style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>
        <tspan fill={GREEN}>{p.ra}</tspan><tspan> + </tspan><tspan fill={RED}>{p.rb}</tspan><tspan> = </tspan><tspan fill={GOLD}>{p.res}</tspan>
      </text>
      {p.cap && <Tx x={800} y={605} s={34} c={GOLD} o={s4}>{p.cap}</Tx>}
    </g>
  );
}

function Chain({ p, t, dur }: { p: Extract<G5Prop2, { kind: "work" }>; t: number; dur: number }) {
  const R = p.rows.length, top = p.title ? 205 : 170, gap = Math.min(96, 430 / Math.max(1, R));
  const each = Math.max(0.9, (dur * 0.7) / R), big = Math.min(58, gap * 0.62);
  const noted = p.rows.some((r) => r.n);
  const ex = noted ? 590 : 800;
  return (
    <g>
      <Panel x={120} y={top - 70} w={1360} h={gap * R + 90} />
      {p.title && <Tx x={800} y={150} s={38} c="#7ee0b8">{p.title}</Tx>}
      {p.rows.map((r, i) => {
        const o = ease((t - 0.5 - i * each) / 0.5), y = top + i * gap + gap / 2 - 10;
        return (
          <g key={i} opacity={o}>
            {r.hl && <rect x={ex - 420} y={y - gap / 2 + 6} width={840} height={gap - 12} rx="16" fill={GOLD} fillOpacity=".14" stroke={GOLD} strokeOpacity=".7" strokeWidth="3" />}
            <Tx x={ex} y={y} s={big} w={900} c={r.hl ? GOLD : "#f1f5f9"} ltr>{r.e}</Tx>
            {r.n && <Tx x={1440} y={y} s={Math.min(32, big * 0.6)} c="#7ec8ff" w={700} a="start">{r.n}</Tx>}
          </g>
        );
      })}
    </g>
  );
}

function Colmul({ p, t, dur }: { p: Extract<G5Prop2, { kind: "colmul" }>; t: number; dur: number }) {
  const A = String(p.a), Bs = String(p.b), nb = Bs.length;
  const rows = Array.from({ length: nb }, (_, j) => String(p.a * Number(Bs[nb - 1 - j])) + "0".repeat(j));
  const total = String(p.a * p.b);
  const wide = Math.max(A.length, Bs.length, total.length, ...rows.map((r) => r.length)) + 1;   // one column more for the sign
  const W = Math.min(74, 760 / (wide + 1)), fs = W * 0.95, R = 800 + (wide * W) / 2 - W / 2;
  const x = (c: number) => R - c * W;
  // the clock: one beat per written digit of every partial product, then one per digit of the sum
  const beats = rows.reduce((n, r) => n + r.length, 0) + (nb > 1 ? total.length : 0);
  const beat = Math.max(0.35, (dur * 0.8 - 1) / Math.max(1, beats));
  let start = 1;
  const yA = nb > 1 ? 190 : 260, yB = yA + 82, line1 = yB + 44, yP = (j: number) => line1 + 54 + j * 76;
  const line2 = yP(nb - 1) + 44, yS = line2 + 54;
  const parts = rows.map((r, j) => {
    const t0 = start; start += r.length * beat;
    const d = Number(Bs[nb - 1 - j]);
    // carries over the digits of a while this row is written
    const carries: { c: number; v: number; at: number }[] = [];
    let carry = 0;
    for (let i = 0; i < A.length; i++) {
      const v = Number(A[A.length - 1 - i]) * d + carry;
      carry = Math.floor(v / 10);
      if (carry && i < A.length - 1) carries.push({ c: i + 1, v: carry, at: t0 + (j + i + 1) * beat });
    }
    return { r, j, t0, carries, end: start };
  });
  const sumT0 = start;
  const cur = parts.find((q) => t >= q.t0 - 0.2 && t < q.end + 0.4) ?? (t >= sumT0 ? null : parts[0]);
  return (
    <g>
      <Panel x={800 - (wide * W) / 2 - 90} y={yA - 110} w={wide * W + 180} h={(nb > 1 ? yS : yP(0)) - yA + 170} />
      {cur && cur.carries.map((k, i) => <Tx key={`${cur.j}-${i}`} x={x(k.c)} y={yA - 64} s={fs * 0.5} c={GOLD} o={ease((t - k.at) / 0.3)} ltr>{k.v}</Tx>)}
      {A.split("").map((ch, i) => <Tx key={`a${i}`} x={x(A.length - 1 - i)} y={yA} s={fs} w={800} ltr>{ch}</Tx>)}
      {Bs.split("").map((ch, i) => <Tx key={`b${i}`} x={x(nb - 1 - i)} y={yB} s={fs} w={800} c={cur && nb - 1 - i === cur.j ? GOLD : "#f1f5f9"} ltr>{ch}</Tx>)}
      <Tx x={x(wide - 1) - W * 0.2} y={yB} s={fs} w={800} ltr>×</Tx>
      <line x1={x(wide - 1) - W * 0.8} x2={R + W * 0.6} y1={line1} y2={line1} stroke="#f1f5f9" strokeWidth="4" />
      {parts.map(({ r, j, t0 }) => r.split("").map((ch, i) => {
        const c = r.length - 1 - i, o = ease((t - t0 - c * beat) / 0.3);
        return <Tx key={`p${j}-${i}`} x={x(c)} y={yP(j)} s={fs} w={800} o={o} c={c < j ? RED : nb > 1 ? "#7ec8ff" : GOLD} ltr>{ch}</Tx>;
      }))}
      {nb > 1 && (
        <g>
          <Tx x={x(wide - 1) - W * 0.2} y={yP(nb - 1)} s={fs} w={800} o={ease((t - sumT0 + 0.4) / 0.3)} ltr>+</Tx>
          <line x1={x(wide - 1) - W * 0.8} x2={R + W * 0.6} y1={line2} y2={line2} stroke="#f1f5f9" strokeWidth="4" opacity={ease((t - sumT0 + 0.4) / 0.3)} />
          {total.split("").map((ch, i) => {
            const c = total.length - 1 - i;
            return <Tx key={`s${i}`} x={x(c)} y={yS} s={fs} w={900} c={GOLD} o={ease((t - sumT0 - c * beat) / 0.3)} ltr>{ch}</Tx>;
          })}
        </g>
      )}
      {p.note && <Tx x={800} y={(nb > 1 ? yS : yP(0)) + 74} s={32} c="#7ee0b8" o={ease((t - start) / 0.5)}>{p.note}</Tx>}
    </g>
  );
}

function Lattice({ p, t, dur }: { p: Extract<G5Prop2, { kind: "lattice" }>; t: number; dur: number }) {
  const A = String(p.a).split("").map(Number), Bd = String(p.b).split("").map(Number);
  const nc = A.length, nr = Bd.length, S = Math.min(150, 330 / nr, 760 / nc);
  const x0 = 800 - (nc * S) / 2 + 30, y0 = 215;
  const cells = Bd.flatMap((bd, r) => A.map((ad, c) => ({ r, c, v: ad * bd })));
  const fillEnd = 1 + cells.length * 0.5;
  // diagonal sums, from the bottom right (k = 0) to the top left
  const K = nc + nr, sums: number[] = Array(K).fill(0);
  cells.forEach(({ r, c, v }) => { const k = nc - 1 - c + (nr - 1 - r); sums[k] += v % 10; sums[k + 1] += Math.floor(v / 10); });
  const digits: { d: number; carry: number }[] = [];
  let carry = 0;
  for (let k = 0; k < K; k++) { const v = sums[k] + carry; digits.push({ d: v % 10, carry }); carry = Math.floor(v / 10); }
  const step = Math.max(0.6, (dur * 0.85 - fillEnd) / K);
  const at = (k: number) => fillEnd + k * step;
  const active = Math.floor((t - fillEnd) / step);
  const pos = (k: number) => (k < nc ? { x: x0 + (nc - 1 - k) * S + S * 0.22, y: y0 + nr * S + 44 } : { x: x0 - 44, y: y0 + (nr - 1 - (k - nc)) * S + S * 0.78 });
  const res = String(p.a * p.b);
  return (
    <g>
      <Panel x={x0 - 120} y={y0 - 90} w={nc * S + 230} h={nr * S + 250} />
      {A.map((d, c) => <Tx key={`a${c}`} x={x0 + c * S + S / 2} y={y0 - 40} s={46} w={900} c="#7ec8ff" ltr>{d}</Tx>)}
      {Bd.map((d, r) => <Tx key={`b${r}`} x={x0 + nc * S + 44} y={y0 + r * S + S / 2} s={46} w={900} c="#7ec8ff" ltr>{d}</Tx>)}
      {cells.map(({ r, c, v }, i) => {
        const x = x0 + c * S, y = y0 + r * S, o = ease((t - 1 - i * 0.5) / 0.4);
        const k = nc - 1 - c + (nr - 1 - r), hiOnes = active === k, hiTens = active === k + 1;
        return (
          <g key={i}>
            <rect x={x} y={y} width={S} height={S} fill="#0f1d33" fillOpacity=".85" stroke="#f1f5f9" strokeOpacity=".5" strokeWidth="2" />
            <line x1={x + S} y1={y} x2={x} y2={y + S} stroke="#f1f5f9" strokeOpacity=".35" strokeWidth="2" />
            <Tx x={x + S * 0.3} y={y + S * 0.32} s={S * 0.3} w={800} o={o} c={hiTens ? GOLD : "#f1f5f9"} ltr>{Math.floor(v / 10)}</Tx>
            <Tx x={x + S * 0.7} y={y + S * 0.7} s={S * 0.3} w={800} o={o} c={hiOnes ? GOLD : "#f1f5f9"} ltr>{v % 10}</Tx>
          </g>
        );
      })}
      {digits.map(({ d, carry: cr }, k) => {
        const q = pos(k), o = ease((t - at(k) - step * 0.5) / 0.3);
        if (k === K - 1 && d === 0) return null;
        return (
          <g key={k} opacity={o}>
            <Tx x={q.x} y={q.y} s={44} w={900} c={GOLD} ltr>{d}</Tx>
            {cr > 0 && <Tx x={q.x - 26} y={q.y - 30} s={22} c={RED} ltr>{`+${cr}`}</Tx>}
          </g>
        );
      })}
      <Tx x={800} y={y0 + nr * S + 108} s={48} w={900} c={GOLD} o={ease((t - at(K)) / 0.5)} ltr>{`${p.a} × ${p.b} = ${res}`}</Tx>
    </g>
  );
}

export function G5Insert2({ p, t, dur }: { p: G5Prop2; t: number; dur: number }) {
  if (p.kind === "lattice") return <Lattice p={p} t={t} dur={dur} />;
  if (p.kind === "dbl") return <Tree p={p} t={t} />;
  if (p.kind === "colmul") return <Colmul p={p} t={t} dur={dur} />;
  return <Chain p={p} t={t} dur={dur} />;
}
