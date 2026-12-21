"use client";
/* Fractions filmed as big inserts of a lesson film, animated by the film clock:
 *   feq:    a fraction bar, then the same bar cut into m times as many parts (rev: regrouped m parts at a time), which
 *           gives an equivalent fraction (n × m)/(d × m) or (n ÷ m)/(d ÷ m);
 *   fadd:   adding (or taking away, op "-") like fractions on one bar: the numerators add up, the denominator stays;
 *   fmix:   pies: a mixed number counted into an improper fraction (dir "toImp") or an improper fraction packed into
 *           wholes (dir "toMix");
 *   fcmp:   two fractions on equal bars compared: same denominator, same numerator, or a common denominator first;
 *   forder: fractions and mixed numbers placed on a number line, then written in order;
 *   fud:    adding or subtracting unlike fractions (G6): two bars, both cut again into the least common denominator,
 *           then the like fractions joined (or the second taken away) on a result bar, and the sum written out.
 * Maths is written left to right as in the book. Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, RED } from "./GeoInsert";

export type Frac = [number, number] | [number, number, number];   // [n, d] or a mixed number [w, n, d]
export type FracProp =
  | { kind: "feq"; n: number; d: number; m: number; rev?: boolean; g3?: boolean }
  | { kind: "fadd"; a: number; b: number; d: number; op?: "+" | "-" }
  | { kind: "fmix"; w: number; n: number; d: number; dir?: "toImp" | "toMix" }
  | { kind: "fcmp"; a: [number, number]; b: [number, number]; g3?: boolean }
  | { kind: "forder"; items: Frac[]; dir?: "asc" | "desc"; tags?: string[] }
  | { kind: "fud"; a: [number, number]; b: [number, number]; op?: "+" | "-" };

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
const CH = 0.6;   // a digit's width for its font size
const hasW = (w?: string | number) => w !== undefined && w !== "" && w !== 0;
const fW = (n: string | number, d: string | number, s: number, w?: string | number) =>
  Math.max(String(n).length, String(d).length) * s * CH + 18 + (hasW(w) ? String(w).length * s * 1.25 * CH + 12 : 0);
export const parts = (d: number) => (d === 2 ? "جزأين" : d <= 10 ? `${d} أجزاء` : `${d} جزءاً`);

/** a stacked fraction centred on x (a mixed number when w is given) */
export function Fr({ x, y, n, d, s = 56, c = INK, w, o = 1 }: { x: number; y: number; n: string | number; d: string | number; s?: number; c?: string; w?: string | number; o?: number }) {
  const fw = Math.max(String(n).length, String(d).length) * s * CH + 18, ww = hasW(w) ? String(w).length * s * 1.25 * CH + 12 : 0, l = x - (fw + ww) / 2;
  return <g opacity={o}>
    {ww > 0 && <T x={l + (ww - 12) / 2} y={y} s={s * 1.25} c={c}>{w}</T>}
    <T x={l + ww + fw / 2} y={y - s * 0.64} s={s} c={c}>{n}</T>
    <line x1={l + ww + 5} x2={l + ww + fw - 5} y1={y} y2={y} stroke={c} strokeWidth={Math.max(3, s * 0.075)} strokeLinecap="round" />
    <T x={l + ww + fw / 2} y={y + s * 0.68} s={s} c={c}>{d}</T>
  </g>;
}
type Tok = { f: [string | number, string | number]; w?: string | number; c?: string; o?: number } | { t: string; c?: string; o?: number };
const tokW = (k: Tok, s: number) => ("f" in k ? fW(k.f[0], k.f[1], s, k.w) : k.t.length * s * CH + 30);
/** a line of maths (fractions and signs) written left to right, centred on cx */
export function Row({ cx, y, s, items }: { cx: number; y: number; s: number; items: Tok[] }) {
  const ws = items.map((k) => tokW(k, s)), tot = ws.reduce((a, b) => a + b, 0);
  let x = cx - tot / 2;
  return <>{items.map((k, i) => {
    const mid = x + ws[i] / 2; x += ws[i];
    return "f" in k ? <Fr key={i} x={mid} y={y} n={k.f[0]} d={k.f[1]} w={k.w} s={s} c={k.c} o={k.o ?? 1} />
      : <T key={i} x={mid} y={y} s={s * 1.05} c={k.c ?? "#64748b"} o={k.o ?? 1}>{k.t}</T>;
  })}</>;
}
const frTok = (f: Frac, c?: string, o?: number): Tok => (f.length === 3 ? { f: [f[1], f[2]], w: f[0], c, o } : { f: [f[0], f[1]], c, o });

type Fill = { from: number; k: number; c: string; p: number };
/** a bar of d equal parts; fills shade parts one after another; m > 1 cuts every part into m (dashed, progress mP);
 *  keep(i) fades the i-th cut line (for regrouping); cross marks parts taken away */
function Bar({ x, y, w, h, d, fills = [], cut = 1, m = 1, mP = 0, keep, cross, o = 1 }: { x: number; y: number; w: number; h: number; d: number; fills?: Fill[]; cut?: number; m?: number; mP?: number; keep?: (i: number) => number; cross?: { from: number; k: number; p: number }; o?: number }) {
  const pw = w / d;
  return <g opacity={o}>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff" />
    {fills.map((f, j) => Array.from({ length: f.k }, (_, i) => {
      const a = clamp(f.p * f.k - i);
      return a > 0 ? <rect key={j + "-" + i} x={x + (f.from + i) * pw} y={y} width={pw} height={h} fill={f.c} opacity={a * 0.92} /> : null;
    }))}
    {cross && Array.from({ length: cross.k }, (_, i) => {
      const a = clamp(cross.p * cross.k - i), x0 = x + (cross.from + i) * pw;
      return a > 0 ? <g key={"x" + i} opacity={a}>
        <rect x={x0} y={y} width={pw} height={h} fill="#fff" opacity=".72" />
        <path d={`M ${x0 + pw * 0.22} ${y + h * 0.22} L ${x0 + pw * 0.78} ${y + h * 0.78} M ${x0 + pw * 0.78} ${y + h * 0.22} L ${x0 + pw * 0.22} ${y + h * 0.78}`} stroke={RED} strokeWidth="7" strokeLinecap="round" />
      </g> : null;
    })}
    {Array.from({ length: d - 1 }, (_, i) => {
      const a = clamp(cut * (d - 1) - i), k = keep ? keep(i + 1) : 1;
      return a > 0 && k > 0 ? <line key={"c" + i} x1={x + (i + 1) * pw} x2={x + (i + 1) * pw} y1={y} y2={y + h * a} stroke={INK} strokeWidth="4" opacity={k} /> : null;
    })}
    {m > 1 && Array.from({ length: d * (m - 1) }, (_, j) => {
      const part = Math.floor(j / (m - 1)), q = (j % (m - 1)) + 1, a = clamp(mP * d - part), xx = x + part * pw + (q * pw) / m;
      return a > 0 ? <line key={"m" + j} x1={xx} x2={xx} y1={y} y2={y + h * a} stroke={TEAL} strokeWidth="4" strokeDasharray="11 7" /> : null;
    })}
    <rect x={x} y={y} width={w} height={h} rx="6" fill="none" stroke={INK} strokeWidth="5" />
  </g>;
}

/* ---------------------------------------------------------------- feq */
function FEq({ n, d, m, rev, g3, u }: { n: number; d: number; m: number; rev?: boolean; g3?: boolean; u: number }) {
  const X = 290, W = 860, H = 96, Y1 = 140, Y2 = 300, LX = 1300;
  const N2 = rev ? n / m : n * m, D2 = rev ? d / m : d * m, op = rev ? "÷" : "×";
  const a1 = ease(u / 0.06), cut1 = clamp((u - 0.03) / 0.1), sh1 = clamp((u - 0.1) / 0.1), l1 = ease((u - 0.18) / 0.05);
  const a2 = ease((u - 0.26) / 0.06), cut2 = clamp((u - 0.33) / 0.16), cnt = clamp((u - 0.5) / 0.12);
  const l2 = g3 ? 0 : ease((u - 0.58) / 0.05) * (1 - ease((u - 0.7) / 0.05)), l2b = ease((u - (g3 ? 0.6 : 0.7)) / 0.05), eq = ease((u - 0.78) / 0.06), rule = ease((u - 0.86) / 0.06);
  const small = W / D2, edge = X + (W * n) / d;
  return <g>
    <Bar x={X} y={Y1} w={W} h={H} d={d} cut={cut1} fills={[{ from: 0, k: n, c: ORANGE, p: sh1 }]} o={a1} />
    <Fr x={LX} y={Y1 + H / 2} n={n} d={d} s={52} c={ORANGE} o={l1} />
    {rev
      ? <Bar x={X} y={Y2} w={W} h={H} d={d} fills={[{ from: 0, k: n, c: TEAL, p: 1 }]} keep={(i) => (i % m === 0 ? 1 : 1 - cut2)} o={a2} />
      : <Bar x={X} y={Y2} w={W} h={H} d={d} m={m} mP={cut2} fills={[{ from: 0, k: n, c: TEAL, p: 1 }]} o={a2} />}
    {small >= 30 && Array.from({ length: N2 }, (_, i) => {
      const a = clamp(cnt * N2 - i);
      return a > 0 ? <T key={i} x={X + small * (i + 0.5)} y={Y2 + H / 2} s={Math.min(34, small * 0.55)} c="#fff" o={a}>{i + 1}</T> : null;
    })}
    <Fr x={LX} y={Y2 + H / 2} n={`${n} ${op} ${m}`} d={`${d} ${op} ${m}`} s={40} c={TEAL} o={l2} />
    <Fr x={LX} y={Y2 + H / 2} n={N2} d={D2} s={52} c={TEAL} o={l2b} />
    <line x1={edge} x2={edge} y1={Y1 - 16} y2={Y2 + H + 16} stroke={GREEN} strokeWidth="5" strokeDasharray="12 9" opacity={eq} />
    <g opacity={eq}>
      <rect x={480} y={440} width={640} height={112} rx="26" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <Row cx={800} y={496} s={46} items={g3 ? [{ f: [n, d], c: ORANGE }, { t: "=" }, { f: [N2, D2], c: TEAL }] : [{ f: [n, d], c: ORANGE }, { t: "=" }, { f: [`${n} ${op} ${m}`, `${d} ${op} ${m}`] }, { t: "=" }, { f: [N2, D2], c: TEAL }]} />
    </g>
    <Pill x={800} y={600} w={700} h={56} fill={GREEN} fs={27} o={rule}>{g3 ? "كسرانِ متكافئان: الكمّيّةُ نفسُها" : `كسرانِ متكافئان: ${rev ? "قسمتُ" : "ضربتُ"} البسطَ والمقامَ ${rev ? "على" : "في"} ${m}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- fadd */
function FAdd({ a, b, d, op = "+", u }: { a: number; b: number; d: number; op?: "+" | "-"; u: number }) {
  const X = 300, W = 1000, H = 110, Y = 130, pw = W / d, sub = op === "-", sign = sub ? "−" : "+";
  const ap = ease(u / 0.06), cut = clamp((u - 0.03) / 0.1), s1 = clamp((u - 0.12) / 0.1), l1 = ease((u - 0.2) / 0.05);
  const s2 = clamp((u - 0.28) / 0.12), l2 = ease((u - 0.38) / 0.05), row = ease((u - 0.46) / 0.06), num = ease((u - 0.56) / 0.06);
  const res = ease((u - 0.66) / 0.06), r = sub ? a - b : a + b, g = gcd(r, d), simp = g > 1 && r > 0 ? ease((u - 0.76) / 0.06) : 0, rule = ease((u - 0.84) / 0.06);
  const fills: Fill[] = sub ? [{ from: 0, k: a, c: ORANGE, p: s1 }] : [{ from: 0, k: a, c: ORANGE, p: s1 }, { from: a, k: b, c: TEAL, p: s2 }];
  const items: Tok[] = [{ f: [a, d], c: ORANGE }, { t: sign }, { f: [b, d], c: sub ? RED : TEAL }, { t: "=", o: num }, { f: [`${a} ${sign} ${b}`, d], o: num }, { t: "=", o: res }, { f: [r, d], c: GREEN, o: res }];
  if (g > 1 && r > 0) items.push({ t: "=", o: simp }, r === d ? { t: "1", c: GREEN, o: simp } : { f: [r / g, d / g], c: GREEN, o: simp });
  return <g>
    <Bar x={X} y={Y} w={W} h={H} d={d} cut={cut} fills={fills} cross={sub ? { from: a - b, k: b, p: s2 } : undefined} o={ap} />
    {sub ? <>
      <path d={`M ${X + 4} ${Y + H + 14} v 12 H ${X + a * pw - 4} v -12`} fill="none" stroke={ORANGE} strokeWidth="4" opacity={l1} />
      <Fr x={X + (a * pw) / 2} y={Y + H + 66} n={a} d={d} s={36} c={ORANGE} o={l1} />
      <path d={`M ${X + (a - b) * pw + 4} ${Y + H + 104} v 12 H ${X + a * pw - 4} v -12`} fill="none" stroke={RED} strokeWidth="4" opacity={l2} />
      <Fr x={X + (a - b / 2) * pw} y={Y + H + 156} n={`−${b}`} d={d} s={36} c={RED} o={l2} />
    </> : <>
      <Fr x={X + (a * pw) / 2} y={Y + H + 64} n={a} d={d} s={42} c={ORANGE} o={l1} />
      <Fr x={X + (a + b / 2) * pw} y={Y + H + 64} n={b} d={d} s={42} c={TEAL} o={l2} />
    </>}
    {sub && <path d={`M ${X + (a - b) * pw + 6} ${Y - 14} H ${X + a * pw - 6}`} stroke={RED} strokeWidth="6" strokeLinecap="round" opacity={l2} />}
    <g opacity={row}>
      <rect x={300} y={sub ? 446 : 420} width={1000} height={sub ? 108 : 120} rx="26" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
      <Row cx={800} y={sub ? 500 : 480} s={sub ? 42 : 46} items={items} />
    </g>
    <Pill x={800} y={600} w={640} h={56} fill={sub ? RED : TEAL} fs={27} o={rule}>{`${sub ? "أطرحُ" : "أجمعُ"} البسطين، ويبقى المقامُ كما هو`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- fmix */
function Pie({ cx, cy, r, d, k, c, p, o = 1, nums, numP = 0, ring }: { cx: number; cy: number; r: number; d: number; k: number; c: string; p: number; o?: number; nums?: number; numP?: number; ring?: string }) {
  const pt = (i: number, rr = r) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / d; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)] as const; };
  const sec = (i: number) => { const [x1, y1] = pt(i), [x2, y2] = pt(i + 1); return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`; };
  return <g opacity={o}>
    <circle cx={cx} cy={cy + 8} r={r + 6} fill="#00000014" />
    <circle cx={cx} cy={cy} r={r} fill="#fff7ea" />
    {Array.from({ length: k }, (_, i) => { const a = clamp(p * k - i); return a > 0 ? <path key={i} d={sec(i)} fill={c} opacity={a * 0.92} /> : null; })}
    {d > 1 && Array.from({ length: d }, (_, i) => { const [x, y] = pt(i); return <line key={"l" + i} x1={cx} y1={cy} x2={x} y2={y} stroke={INK} strokeWidth="3.5" />; })}
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={ring ?? INK} strokeWidth={ring ? 8 : 5} />
    {nums !== undefined && Array.from({ length: k }, (_, i) => {
      const a = clamp(numP * k - i), [x, y] = pt(i + 0.5, r * 0.64);
      return a > 0 ? <T key={"n" + i} x={x} y={y} s={Math.min(30, (r * 2.6) / d + 8)} c="#fff" o={a}>{nums + i + 1}</T> : null;
    })}
  </g>;
}
function FMix({ w, n, d, dir = "toImp", u }: { w: number; n: number; d: number; dir?: "toImp" | "toMix"; u: number }) {
  const P = w + (n > 0 ? 1 : 0), N = w * d + n, mix = dir === "toMix";
  const r = Math.min(112, 470 / P), gap = Math.min(r * 2 + 60, 1100 / P), cx0 = 800 - ((P - 1) * gap) / 2, cy = 240;
  const appear = (i: number) => ease((u - i * (0.18 / P)) / 0.06);
  const fill = mix ? clamp((u - 0.12) / 0.4) : 1, numP = mix ? fill : clamp((u - 0.3) / 0.28);
  const lab = ease((u - (mix ? 0.5 : 0.22)) / 0.06), lab2 = mix ? 0 : ease((u - 0.36) / 0.06);
  const row = ease((u - 0.62) / 0.06), res = ease((u - 0.72) / 0.06), rule = ease((u - 0.84) / 0.06);
  const filled = fill * N;   // parts filled so far (packing into wholes)
  const items: Tok[] = mix ? [{ f: [N, d], c: ORANGE }, { t: "=" }] : [{ f: [n, d], w, c: ORANGE }, { t: "=" }];
  const sum: Tok[] = w <= 3 ? [...Array.from({ length: w }, (_, i): Tok[] => [{ f: [d, d] }, { t: "+" }]).flat(), ...(n > 0 ? [{ f: [n, d] } as Tok] : [])]
    : [{ f: [`${w} × ${d} + ${n}`, d] }];
  if (sum[sum.length - 1] && "t" in sum[sum.length - 1]) sum.pop();
  items.push(...sum.map((k) => ({ ...k, o: res })), { t: "=", o: res }, mix ? { f: [n, d], w, c: GREEN, o: res } : { f: [N, d], c: GREEN, o: res });
  return <g>
    {Array.from({ length: P }, (_, i) => {
      const cx = cx0 + i * gap, k = i < w ? d : n, before = i * d;
      const kk = mix ? Math.min(d, Math.max(0, Math.ceil(filled - before - 1e-9))) : k;
      const full = mix ? filled >= before + d - 1e-9 : i < w, ring = full && (mix ? lab : lab2) > 0.5 ? GREEN : undefined;
      return <g key={i}>
        <Pie cx={cx} cy={cy} r={r} d={d} k={kk} c={ORANGE} p={mix ? 1 : appear(i)} o={appear(i)} nums={before} numP={mix ? 1 : numP} ring={ring} />
        {i < w || (mix && full)
          ? <><T x={cx} y={cy + r + 50} s={46} c={GREEN} o={mix ? lab : lab * (1 - lab2)}>1</T>{!mix && <Fr x={cx} y={cy + r + 56} n={d} d={d} s={34} c={TEAL} o={lab2} />}</>
          : <Fr x={cx} y={cy + r + 56} n={n} d={d} s={34} c={ORANGE} o={lab} />}
      </g>;
    })}
    <g opacity={row}>
      <rect x={260} y={442} width={1080} height={108} rx="26" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
      <Row cx={800} y={496} s={40} items={items} />
    </g>
    <Pill x={800} y={600} w={620} h={56} fill={TEAL} fs={27} o={rule}>{`كلُّ ${parts(d)} تصنعُ واحداً كاملاً`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- fcmp */
function Chips({ y, label, d, upto, hit, o }: { y: number; label: string; d: number; upto: number; hit: number; o: number }) {
  const list = Array.from({ length: Math.min(8, upto / d + 1) }, (_, i) => d * (i + 1));
  return <g opacity={o}>
    <Pill x={1250} y={y} w={210} h={52} fill="#334155" fs={25}>{label}</Pill>
    {list.map((v, i) => {
      const x = 1090 - i * 88, on = v === hit, a = ease(o * (list.length + 1) - i);
      return <g key={v} opacity={a}>
        <rect x={x - 38} y={y - 26} width={76} height={52} rx="14" fill={on ? GREEN : "#fff"} stroke={on ? GREEN : "#cbd5e1"} strokeWidth="3" />
        <T x={x} y={y} s={28} c={on ? "#fff" : INK}>{v}</T>
      </g>;
    })}
  </g>;
}
function FCmp({ a, b, g3, u }: { a: [number, number]; b: [number, number]; g3?: boolean; u: number }) {
  // g3: grade 3 compares on the models only (no common denominator): the two shaded lengths side by side
  const [n1, d1] = a, [n2, d2] = b, sameD = d1 === d2, sameN = n1 === n2, viaL = !sameD && !sameN && !g3, L = viaL ? lcm(d1, d2) : 0;
  const v1 = n1 / d1, v2 = n2 / d2, sym = Math.abs(v1 - v2) < 1e-9 ? "=" : v1 > v2 ? ">" : "<";
  const X = 320, W = 800, H = 80, Y1 = 128, Y2 = 236, LX = 1290;
  const b1 = ease(u / 0.06), c1 = clamp((u - 0.02) / 0.08), s1 = clamp((u - 0.08) / 0.08), b2 = ease((u - 0.14) / 0.06), c2 = clamp((u - 0.16) / 0.08), s2 = clamp((u - 0.22) / 0.08);
  const look = ease((u - 0.32) / 0.06), mult = viaL ? clamp((u - 0.38) / 0.16) : 0, recut = viaL ? clamp((u - 0.56) / 0.1) : 0, relab = viaL ? ease((u - 0.64) / 0.05) : 0;
  const res = ease((u - 0.76) / 0.06), m1 = viaL ? L / d1 : 1, m2 = viaL ? L / d2 : 1;
  const e1 = X + W * v1, e2 = X + W * v2, big = sym === "=" ? 0 : sym === ">" ? 1 : 2;
  const rule = sameD ? "المقامُ نفسُه: أقارنُ البسطين" : sameN ? "البسطُ نفسُه: المقامُ الأصغرُ أجزاؤه أكبر" : "أقارنُ طولَي الجزأين الملوّنين";
  const res1: Tok[] = viaL ? [{ f: [n1, d1], c: ORANGE }, { t: "=" }, { f: [n1 * m1, L], c: ORANGE }, { t: sym, c: GREEN }, { f: [n2 * m2, L], c: BLUE }, { t: "=" }, { f: [n2, d2], c: BLUE }]
    : [{ f: [n1, d1], c: ORANGE }, { t: sym, c: GREEN }, { f: [n2, d2], c: BLUE }];
  return <g>
    <Bar x={X} y={Y1} w={W} h={H} d={d1} cut={c1} m={m1} mP={recut} fills={[{ from: 0, k: n1, c: ORANGE, p: s1 }]} o={b1} />
    <Bar x={X} y={Y2} w={W} h={H} d={d2} cut={c2} m={m2} mP={recut} fills={[{ from: 0, k: n2, c: BLUE, p: s2 }]} o={b2} />
    <Fr x={LX} y={Y1 + H / 2} n={n1} d={d1} s={44} c={ORANGE} o={s1 > 0.9 ? 1 - relab : 0} />
    <Fr x={LX} y={Y2 + H / 2} n={n2} d={d2} s={44} c={BLUE} o={s2 > 0.9 ? 1 - relab : 0} />
    <Fr x={LX} y={Y1 + H / 2} n={n1 * m1} d={L} s={44} c={ORANGE} o={relab} />
    <Fr x={LX} y={Y2 + H / 2} n={n2 * m2} d={L} s={44} c={BLUE} o={relab} />
    <g opacity={look}>
      <line x1={e1} x2={e1} y1={Y1 - 12} y2={Y2 + H + 12} stroke={ORANGE} strokeWidth="5" strokeDasharray="10 8" />
      <line x1={e2} x2={e2} y1={Y1 - 12} y2={Y2 + H + 12} stroke={BLUE} strokeWidth="5" strokeDasharray="10 8" />
      {big > 0 && <rect x={X - 12} y={(big === 1 ? Y1 : Y2) - 10} width={W + 24} height={H + 20} rx="14" fill="none" stroke={GREEN} strokeWidth="6" />}
    </g>
    {viaL
      ? <><Chips y={392} label={`مضاعفاتُ ${d1}`} d={d1} upto={L} hit={L} o={mult} /><Chips y={458} label={`مضاعفاتُ ${d2}`} d={d2} upto={L} hit={L} o={clamp(mult * 1.4 - 0.4)} /></>
      : <Pill x={800} y={420} w={620} h={60} fill={sameD ? ORANGE : sameN ? BLUE : TEAL} fs={28} o={look}>{rule}</Pill>}
    <g opacity={res}>
      <rect x={viaL ? 360 : 560} y={510} width={viaL ? 880 : 480} height={116} rx="26" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <Row cx={800} y={568} s={42} items={res1} />
    </g>
  </g>;
}

/* ---------------------------------------------------------------- forder */
function FOrder({ items, dir = "asc", tags, u }: { items: Frac[]; dir?: "asc" | "desc"; tags?: string[]; u: number }) {
  const val = (f: Frac) => (f.length === 3 ? f[0] + f[1] / f[2] : f[0] / f[1]);
  const vs = items.map(val), lo = Math.floor(Math.min(...vs) + 1e-9), hi = Math.max(lo + 1, Math.ceil(Math.max(...vs) - 1e-9));
  const X0 = 270, X1 = 1330, Y = 384, px = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);
  const order = vs.map((v, i) => [v, i] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const rank = (i: number) => order.indexOf(i);
  const line = ease(u / 0.08), n = items.length, span = 0.4 / n;
  const rule = ease((u - 0.52) / 0.06), row = ease((u - 0.66) / 0.06);
  const mixed = items.some((f) => f.length === 3);
  const seq = dir === "asc" ? order : [...order].reverse(), sign = dir === "asc" ? "<" : ">";
  const COL = [ORANGE, BLUE, TEAL, "#be185d", "#7c3aed"];
  const rowItems: Tok[] = seq.flatMap((i, k) => [...(k ? [{ t: sign, c: GREEN } as Tok] : []), frTok(items[i], COL[i % COL.length])]);
  return <g>
    <g opacity={line}>
      <line x1={X0 - 30} x2={X1 + 30} y1={Y} y2={Y} stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {Array.from({ length: (hi - lo) * 2 + 1 }, (_, i) => {
        const v = lo + i / 2, whole = i % 2 === 0;
        return <g key={i}><line x1={px(v)} x2={px(v)} y1={Y - (whole ? 22 : 12)} y2={Y + (whole ? 22 : 12)} stroke={INK} strokeWidth={whole ? 5 : 3} />
          {whole && <T x={px(v)} y={Y + 50} s={36} c={INK}>{v}</T>}</g>;
      })}
    </g>
    {items.map((f, i) => {
      const a = ease((u - 0.1 - i * span) / (span * 0.8)), x = px(vs[i]), ly = rank(i) % 2 ? 158 : 272, c = COL[i % COL.length], tg = tags?.[i];
      return <g key={i} opacity={a}>
        <line x1={x} x2={x} y1={ly + 52} y2={Y - 6} stroke={c} strokeWidth="4" />
        <circle cx={x} cy={Y - (1 - a) * 60} r="14" fill={c} stroke="#fff" strokeWidth="4" />
        <rect x={x - 64} y={ly - 54} width={128} height={108} rx="18" fill="#fff" stroke={c} strokeWidth="3" />
        <Fr x={x} y={tg ? ly - 14 : ly} n={f.length === 3 ? f[1] : f[0]} d={f.length === 3 ? f[2] : f[1]} w={f.length === 3 ? f[0] : undefined} s={tg ? 26 : 32} c={c} />
        {tg && <T x={x} y={ly + 36} s={22} c={c} ltr={false}>{tg}</T>}
      </g>;
    })}
    <Pill x={800} y={478} w={mixed ? 640 : 600} h={50} fill={TEAL} fs={26} o={rule}>{mixed ? "أقارنُ الأعدادَ الكلّيّةَ أوّلاً، ثمّ الكسور" : "كلّما اتّجهنا يميناً على خطِّ الأعداد كبرَ العدد"}</Pill>
    <g opacity={row}>
      <rect x={250} y={522} width={1100} height={104} rx="26" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <Row cx={800} y={574} s={34} items={rowItems} />
    </g>
  </g>;
}

/* ---------------------------------------------------------------- fud */
function FUd({ a, b, op = "+", u }: { a: [number, number]; b: [number, number]; op?: "+" | "-"; u: number }) {
  const [n1, d1] = a, [n2, d2] = b, L = lcm(d1, d2), m1 = L / d1, m2 = L / d2, A = n1 * m1, Bn = n2 * m2, sub = op === "-", sign = sub ? "−" : "+";
  const R = sub ? A - Bn : A + Bn, g = gcd(R, L), two = !sub && R > L;
  const X = 250, W = 880, H = 78, Y1 = 138, Y2 = 246, Y3 = 372, LX = 1300;
  const a1 = ease(u / 0.05), c1 = clamp((u - 0.02) / 0.08), s1 = clamp((u - 0.07) / 0.08);
  const a2 = ease((u - 0.13) / 0.05), c2 = clamp((u - 0.15) / 0.08), s2 = clamp((u - 0.2) / 0.08);
  const mP = clamp((u - 0.3) / 0.16), lcmPill = ease((u - 0.28) / 0.04) * (1 - ease((u - 0.66) / 0.04)), eqL = ease((u - 0.46) / 0.05);
  const a3 = ease((u - 0.52) / 0.05), f3 = clamp((u - 0.55) / 0.1), f4 = clamp((u - 0.62) / 0.1), row = ease((u - 0.72) / 0.06), rule = ease((u - 0.84) / 0.06);
  const rw = two ? W / 2 - 16 : W;
  const resFills = (k: number): Fill[] => {   // the k-th result bar (two bars when the sum is more than one whole)
    if (sub) return [{ from: 0, k: A, c: ORANGE, p: f3 }];
    const lo = k * L, aK = Math.max(0, Math.min(A, lo + L) - lo), bFrom = Math.max(0, A - lo), bK = Math.max(0, Math.min(A + Bn, lo + L) - Math.max(A, lo));
    return [{ from: 0, k: aK, c: ORANGE, p: f3 }, { from: bFrom, k: bK, c: TEAL, p: f4 }];
  };
  const items: Tok[] = [{ f: [n1, d1], c: ORANGE }, { t: sign }, { f: [n2, d2], c: sub ? RED : TEAL }, { t: "=" }, { f: [A, L], c: ORANGE }, { t: sign }, { f: [Bn, L], c: sub ? RED : TEAL }, { t: "=" }, { f: [R, L], c: GREEN }];
  if (R > 0 && (g > 1 || R >= L)) {
    const rn = R / g, rd = L / g;
    items.push({ t: "=" }, rn % rd === 0 ? { t: String(rn / rd), c: GREEN } : rn > rd ? { f: [rn % rd, rd], w: Math.floor(rn / rd), c: GREEN } : { f: [rn, rd], c: GREEN });
  }
  return <g>
    <Bar x={X} y={Y1} w={W} h={H} d={d1} cut={c1} m={m1} mP={mP} fills={[{ from: 0, k: n1, c: ORANGE, p: s1 }]} o={a1} />
    <Fr x={LX} y={Y1 + H / 2} n={n1} d={d1} s={44} c={ORANGE} o={a1 * (1 - eqL)} />
    <Fr x={LX} y={Y1 + H / 2} n={A} d={L} s={44} c={ORANGE} o={eqL} />
    <Bar x={X} y={Y2} w={W} h={H} d={d2} cut={c2} m={m2} mP={mP} fills={[{ from: 0, k: n2, c: sub ? RED : TEAL, p: s2 }]} o={a2} />
    <Fr x={LX} y={Y2 + H / 2} n={n2} d={d2} s={44} c={sub ? RED : TEAL} o={a2 * (1 - eqL)} />
    <Fr x={LX} y={Y2 + H / 2} n={Bn} d={L} s={44} c={sub ? RED : TEAL} o={eqL} />
    <Pill x={800} y={Y3 + 40} w={760} h={56} fill={TEAL} fs={26} o={lcmPill}>{`أوحّدُ المقامين: المضاعفُ المشتركُ الأصغرُ للعددين ${d1} و${d2} هو ${L}`}</Pill>
    <g opacity={a3}>
      <Bar x={X} y={Y3} w={rw} h={H} d={L} fills={resFills(0)} cross={sub ? { from: A - Bn, k: Bn, p: f4 } : undefined} />
      {two && <Bar x={X + W / 2 + 16} y={Y3} w={rw} h={H} d={L} fills={resFills(1)} />}
    </g>
    <Fr x={LX} y={Y3 + H / 2} n={R} d={L} s={44} c={GREEN} o={ease((u - 0.68) / 0.05)} />
    <g opacity={row}>
      <rect x={160} y={482} width={1280} height={106} rx="26" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
      <Row cx={800} y={535} s={36} items={items} />
    </g>
    <Pill x={800} y={622} w={720} h={50} fill={sub ? RED : TEAL} fs={25} o={rule}>{`أوحّدُ المقامين، ثمّ ${sub ? "أطرحُ" : "أجمعُ"} البسطين، وأكتبُ أبسطَ صورة`}</Pill>
  </g>;
}

export function FracInsert({ p, t, dur }: { p: FracProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "feq" ? <FEq n={p.n} d={p.d} m={p.m} rev={p.rev} g3={p.g3} u={u} /> : p.kind === "fadd" ? <FAdd a={p.a} b={p.b} d={p.d} op={p.op} u={u} />
      : p.kind === "fmix" ? <FMix w={p.w} n={p.n} d={p.d} dir={p.dir} u={u} /> : p.kind === "fcmp" ? <FCmp a={p.a} b={p.b} g3={p.g3} u={u} /> : p.kind === "fud" ? <FUd a={p.a} b={p.b} op={p.op} u={u} />
        : <FOrder items={p.items} dir={p.dir} tags={p.tags} u={u} />
  }</g>;
}
