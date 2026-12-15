/* More G5–8 maths inserts for the documentary films (1600×900 set, content kept between y≈130 and y≈650).
 *  - dbl:   split a number into two easy parts, double or halve each part, then add the results
 *           (the book's doubling/halving diagram: 57 = 50 + 7 → 100 + 14 = 114).
 *  - work: a worked derivation, one line after another: each line an LTR expression with an Arabic note
 *           beside it saying what was done (35 × 16 = 70 × 8 = 560, or 683 × 23 ≈ 700 × 20 = 14000).
 *  - colmul: the multiplication algorithm in columns: one partial product per digit of the multiplier, worked from the
 *           ones, with the carried digits written above and the placeholder zeros in red, then the partial products added.
 *  - lattice: the lattice (grid) method of multiplication: every pair of digits multiplied into a split cell (tens over
 *           the diagonal, ones under it), then the diagonals added from the bottom right, carrying as we go.
 *  - factree: a factor tree: the number splits into two factors, branch after branch, until every leaf is a prime
 *           (circled), then the prime factorisation is written underneath. tree = [n, left, right], a leaf is a number.
 *  - ladder: prime factorisation by repeated division: divide by a prime, write the quotient under the number, until
 *           the quotient is 1; the primes down the side are the factors.
 *  - sqgrid: square numbers as squares of unit tiles (1 × 1, 2 × 2, 3 × 3 …) growing one after another, each with its
 *           sentence n × n = n²; root = true turns it round: from the area back to the side (√n² = n).
 *  - mtable: the multiplication table 1–n with the perfect squares lighting up down its diagonal. */
import { Tx, Panel, ease } from "./G5Insert";
import { Row } from "./FracInsert";

export type G5Prop2 =
  | { kind: "dbl"; n: number; a: number; b: number; op: "×2" | "÷2"; ra: number; rb: number; res: number; cap?: string }
  | { kind: "work"; rows: { e: string; n?: string; hl?: boolean }[]; title?: string }
  | { kind: "colmul"; a: number; b: number; note?: string }
  | { kind: "lattice"; a: number; b: number }
  | { kind: "factree"; tree: FTree; note?: string }
  | { kind: "ladder"; n: number; primes?: number[] }
  | { kind: "sqgrid"; ns: number[]; root?: boolean; unit?: string }
  | { kind: "mtable"; n?: number; diag?: boolean };
export type FTree = number | [number, FTree, FTree];
export const G5_KINDS2 = ["dbl", "work", "colmul", "lattice", "factree", "ladder", "sqgrid", "mtable"];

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


/* a work row with fractions: "2 3/4 = [(4×2)+3|4] = 11/4": a/b and [top|bottom] are stacked, a whole number right
 * before a fraction makes a mixed number, any other piece is a sign or a word */
const FR = /^(\d+)\/(\d+)$|^\[([^|\]]+)\|([^\]]+)\]$/;
const hasFrac = (e: string) => e.split(/\s+/).some((k) => FR.test(k));
type RowTok = Parameters<typeof Row>[0]["items"][number];
function fracToks(e: string, c: string): RowTok[] {
  const ks = e.split(/\s+/).filter(Boolean), out: RowTok[] = [];
  for (let i = 0; i < ks.length; i++) {
    const m = ks[i].match(FR);
    if (m) { out.push({ f: [m[1] ?? m[3], m[2] ?? m[4]], c }); continue; }
    if (/^\d+$/.test(ks[i]) && i + 1 < ks.length && FR.test(ks[i + 1])) {
      const n = ks[i + 1].match(FR)!; out.push({ f: [n[1] ?? n[3], n[2] ?? n[4]], w: ks[i], c }); i++; continue;
    }
    out.push({ t: ks[i], c: /^[0-9]+$/.test(ks[i]) ? c : "#cbd5e1" });
  }
  return out;
}

function Chain({ p, t, dur }: { p: Extract<G5Prop2, { kind: "work" }>; t: number; dur: number }) {
  const R = p.rows.length, top = p.title ? 205 : 170, gap = Math.min(96, 430 / Math.max(1, R));
  const each = Math.max(0.9, (dur * 0.7) / R), big = Math.min(58, gap * 0.62);
  const noted = p.rows.some((r) => r.n);
  const ex = noted ? 560 : 800, hw = noted ? 400 : 420;   // the expression box ends at 960, the notes start at 1440 and stop by 990
  return (
    <g>
      <Panel x={120} y={top - 70} w={1360} h={gap * R + 90} />
      {p.title && <Tx x={800} y={150} s={38} c="#7ee0b8">{p.title}</Tx>}
      {p.rows.map((r, i) => {
        const o = ease((t - 0.5 - i * each) / 0.5), y = top + i * gap + gap / 2 - 10;
        return (
          <g key={i} opacity={o}>
            {r.hl && <rect x={ex - hw} y={y - gap / 2 + 6} width={hw * 2} height={gap - 12} rx="16" fill={GOLD} fillOpacity=".14" stroke={GOLD} strokeOpacity=".7" strokeWidth="3" />}
            {hasFrac(r.e) ? <Row cx={ex} y={y} s={Math.min(46, gap * 0.4)} items={fracToks(r.e, r.hl ? GOLD : "#f1f5f9")} />
              : <Tx x={ex} y={y} s={big} w={900} c={r.hl ? GOLD : "#f1f5f9"} ltr>{r.e}</Tx>}
            {r.n && <Tx x={1440} y={y} s={Math.min(32, big * 0.6, 900 / r.n.length)} c="#7ec8ff" w={700} a="start">{r.n}</Tx>}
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

const isPrime = (n: number) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

function FTreeView({ p, t, dur }: { p: Extract<G5Prop2, { kind: "factree" }>; t: number; dur: number }) {
  // lay the tree out: depth by depth, leaves spread evenly; a node appears when its depth is reached
  type Node = { v: number; d: number; x: number; kids: Node[] };
  let leaf = 0;
  const build = (tr: FTree, d: number): Node => {
    if (typeof tr === "number") return { v: tr, d, x: leaf++, kids: [] };
    const a = build(tr[1], d + 1), b = build(tr[2], d + 1);
    return { v: tr[0], d, x: (a.x + b.x) / 2, kids: [a, b] };
  };
  const root = build(p.tree, 0);
  const all: Node[] = [], walk = (n: Node) => { all.push(n); n.kids.forEach(walk); };
  walk(root);
  const depth = Math.max(...all.map((n) => n.d)), leaves = leaf;
  const gx = Math.min(230, 1100 / Math.max(1, leaves - 1)), gy = Math.min(120, 380 / Math.max(1, depth));
  const X = (n: Node) => 800 + (n.x - (leaves - 1) / 2) * gx, Y = (n: Node) => 175 + n.d * gy;
  const step = Math.max(1.2, (dur * 0.7) / (depth + 1));
  const primes = all.filter((n) => !n.kids.length).map((n) => n.v).sort((a, b) => a - b);
  const endO = ease((t - 1 - (depth + 1) * step) / 0.6);
  return (
    <g>
      <Panel x={160} y={110} w={1280} h={depth * gy + 230 + (p.note ? 40 : 0)} />
      {all.map((n, i) => n.kids.map((k, j) => {
        const o = ease((t - 0.6 - k.d * step) / 0.5);
        return <line key={`${i}-${j}`} x1={X(n)} y1={Y(n) + 34} x2={X(n) + (X(k) - X(n)) * o} y2={Y(n) + 34 + (Y(k) - 34 - Y(n) - 34) * o} stroke="#cbd5e1" strokeWidth="4" opacity={o} />;
      }))}
      {all.map((n, i) => {
        const o = ease((t - 0.6 - n.d * step - 0.3) / 0.5), prime = isPrime(n.v) && !n.kids.length;
        return (
          <g key={i} opacity={n.d === 0 ? 1 : o}>
            {prime
              ? <circle cx={X(n)} cy={Y(n)} r={36} fill="#0f1d33" stroke={RED} strokeWidth="5" />
              : <rect x={X(n) - 52} y={Y(n) - 32} width={104} height={64} rx="16" fill={GREEN} />}
            <Tx x={X(n)} y={Y(n) + 2} s={38} w={900} c={prime ? "#f1f5f9" : "#06231a"} ltr>{n.v}</Tx>
          </g>
        );
      })}
      <Tx x={800} y={175 + depth * gy + 92} s={50} w={900} c={GOLD} o={endO} ltr>{`${root.v} = ${primes.join(" × ")}`}</Tx>
      {p.note && <Tx x={800} y={175 + depth * gy + 150} s={30} c="#7ee0b8" o={endO}>{p.note}</Tx>}
    </g>
  );
}

function Ladder({ p, t, dur }: { p: Extract<G5Prop2, { kind: "ladder" }>; t: number; dur: number }) {
  const rows: { d: number; n: number }[] = [];
  let n = p.n, i = 0;
  const pr = p.primes ? [...p.primes] : [];
  while (n > 1 && i < 12) {
    const d = pr.length ? pr.shift()! : (() => { for (let q = 2; q <= n; q++) if (n % q === 0 && isPrime(q)) return q; return n; })();
    rows.push({ d, n }); n = n / d; i++;
  }
  const R = rows.length, H = Math.min(78, 400 / (R + 1)), x = 800, top = 170;
  const step = Math.max(1, (dur * 0.75) / (R + 1));
  const endO = ease((t - 1 - R * step) / 0.5);
  return (
    <g>
      <Panel x={420} y={top - 50} w={760} h={(R + 1) * H + 150} />
      <line x1={x} y1={top - 20} x2={x} y2={top + (R + 0.5) * H} stroke="#f1f5f9" strokeWidth="4" />
      {rows.map((r, k) => {
        const o = ease((t - 0.6 - k * step) / 0.5);
        return (
          <g key={k}>
            <Tx x={x + 90} y={top + k * H + H / 2 - 10} s={44} w={900} ltr>{r.n}</Tx>
            <g opacity={o}>
              <Tx x={x - 70} y={top + k * H + H / 2 - 10} s={44} w={900} c={RED} ltr>{r.d}</Tx>
              <line x1={x - 140} y1={top + (k + 1) * H - 10} x2={x + 180} y2={top + (k + 1) * H - 10} stroke="#f1f5f9" strokeOpacity=".5" strokeWidth="3" />
              <Tx x={x + 250} y={top + k * H + H - 10} s={30} c={GOLD} ltr>{`÷${r.d}`}</Tx>
            </g>
          </g>
        );
      })}
      <Tx x={x + 90} y={top + R * H + H / 2 - 10} s={44} w={900} o={ease((t - 0.6 - (R - 1) * step - 0.4) / 0.5)} ltr>1</Tx>
      <Tx x={800} y={top + (R + 1) * H + 40} s={48} w={900} c={GOLD} o={endO} ltr>{`${p.n} = ${rows.map((r) => r.d).join(" × ")}`}</Tx>
    </g>
  );
}

function SqGrid({ p, t, dur }: { p: Extract<G5Prop2, { kind: "sqgrid" }>; t: number; dur: number }) {
  const ns = p.ns, max = Math.max(...ns), cell = Math.min(46, 320 / max, 1200 / ns.reduce((a, n) => a + n + 1.6, 0));
  const widths = ns.map((n) => n * cell), gap = Math.min(110, (1300 - widths.reduce((a, b) => a + b, 0)) / Math.max(1, ns.length - 1));
  const total = widths.reduce((a, b) => a + b, 0) + gap * (ns.length - 1);
  const base = 470, step = Math.max(1.2, (dur * 0.8) / ns.length);
  let x = 800 + total / 2;
  const COLS = ["#3fb68b", "#4fa8ff", "#ec6fa0", "#f5b041", "#a78bfa", "#ef6b6b"];
  return (
    <g>
      <Panel x={110} y={130} w={1380} h={500} />
      {ns.map((n, i) => {
        x -= widths[i]; const x0 = x; x -= gap;
        const o = ease((t - 0.5 - i * step) / 0.6), k = Math.floor(clampN((t - 0.5 - i * step) / (step * 0.6)) * n * n);
        const c = COLS[i % COLS.length];
        return (
          <g key={i} opacity={o}>
            {Array.from({ length: n * n }, (_, q) => (
              <rect key={q} x={x0 + (q % n) * cell + 2} y={base - n * cell + Math.floor(q / n) * cell + 2} width={cell - 4} height={cell - 4} rx="4" fill={c} opacity={q < k || p.root ? 0.9 : 0.15} />
            ))}
            <Tx x={x0 + widths[i] / 2} y={base - n * cell - 34} s={34} w={900} c={GOLD} ltr>{p.root ? `${n * n}${p.unit ?? ""}` : `${n * n}`}</Tx>
            <Tx x={x0 + widths[i] / 2} y={base + 46} s={Math.min(34, 60 + widths[i] / 6)} w={800} ltr>{p.root ? `√${n * n} = ${n}` : `${n} × ${n}`}</Tx>
            <Tx x={x0 + widths[i] / 2} y={base + 96} s={30} w={800} c="#7ee0b8" ltr>{p.root ? `${n} × ${n} = ${n * n}` : `${n}² = ${n * n}`}</Tx>
          </g>
        );
      })}
    </g>
  );
}
const clampN = (v: number) => Math.max(0, Math.min(1, v));

function MTable({ p, t, dur }: { p: Extract<G5Prop2, { kind: "mtable" }>; t: number; dur: number }) {
  const n = p.n ?? 10, S = Math.min(44, 470 / (n + 1)), x0 = 800 - ((n + 1) * S) / 2, y0 = 150;
  const step = Math.max(0.4, (dur * 0.7 - 1.5) / n);
  return (
    <g>
      <Panel x={x0 - 30} y={y0 - 25} w={(n + 1) * S + 60} h={(n + 1) * S + 50} />
      {Array.from({ length: (n + 1) * (n + 1) }, (_, q) => {
        const r = Math.floor(q / (n + 1)), c = q % (n + 1);
        const head = r === 0 || c === 0, diag = r === c && r > 0;
        const on = diag && p.diag !== false && t > 1.2 + (r - 1) * step;
        const v = r === 0 && c === 0 ? "×" : r === 0 ? c : c === 0 ? r : r * c;
        return (
          <g key={q}>
            <rect x={x0 + c * S} y={y0 + r * S} width={S - 2} height={S - 2} fill={on ? GOLD : head ? "#1f3b5c" : "#0f1d33"} fillOpacity={on ? 0.9 : 0.9} stroke="#ffffff" strokeOpacity=".12" />
            <Tx x={x0 + c * S + S / 2 - 1} y={y0 + r * S + S / 2} s={S * 0.42} w={head || on ? 900 : 600} c={on ? "#0b1324" : head ? "#7ec8ff" : "#e2e8f0"} ltr>{v}</Tx>
          </g>
        );
      })}
    </g>
  );
}

export function G5Insert2({ p, t, dur }: { p: G5Prop2; t: number; dur: number }) {
  if (p.kind === "sqgrid") return <SqGrid p={p} t={t} dur={dur} />;
  if (p.kind === "mtable") return <MTable p={p} t={t} dur={dur} />;
  if (p.kind === "factree") return <FTreeView p={p} t={t} dur={dur} />;
  if (p.kind === "ladder") return <Ladder p={p} t={t} dur={dur} />;
  if (p.kind === "lattice") return <Lattice p={p} t={t} dur={dur} />;
  if (p.kind === "dbl") return <Tree p={p} t={t} />;
  if (p.kind === "colmul") return <Colmul p={p} t={t} dur={dur} />;
  return <Chain p={p} t={t} dur={dur} />;
}
