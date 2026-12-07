"use client";
/* Number properties filmed as big inserts of a lesson film, animated by the film clock:
 *   dvt:   the divisibility tests on one number: the ones digit lights up for 2, 5 and 10, then the digits are added for
 *          3; each test card turns green or red in turn;
 *   fact:  the factors of a number: every rectangle its tiles can make (1 × 12, 2 × 6, 3 × 4) built tile by tile, then
 *          the factors in order joined pair by pair under a «rainbow»; a prime number makes a single rectangle;
 *   sieve: the primes up to 30 or 50: 1 is struck out, then the multiples of 2, 3, 5 and 7 are crossed out in their
 *          colours, and the numbers left are ringed.
 * Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, clamp, ease, ORANGE, Panel, PINK, T, TEAL } from "./MulInsert";

export type NumProp = { kind: "dvt"; n: number; tests?: number[] } | { kind: "fact"; n: number; rects?: boolean } | { kind: "sieve"; n: number };

const INK = "#14213d", GREY = "#94a3b8", GREEN = "#16a34a", RED = "#dc2626";
const Pill = ({ x, y, w, h = 50, fill, children, fs = 26, c = "#fff", ltr = false }: { x: number; y: number; w: number; h?: number; fill: string; children: string; fs?: number; c?: string; ltr?: boolean }) => (
  <><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} /><T x={x} y={y} s={fs} c={c} ltr={ltr}>{children}</T></>
);

/* ---------------------------------------------------------------- dvt */
const RULE: Record<number, string> = { 2: "آحادُه زوجيّ", 5: "آحادُه 0 أو 5", 10: "آحادُه 0", 3: "مجموعُ أرقامِه" };
function Dvt({ n, tests = [2, 5, 10, 3], u }: { n: number; tests?: number[]; u: number }) {
  const D = String(n).split(""), last = Number(D[D.length - 1]), sum = D.reduce((a, d) => a + Number(d), 0);
  const ok = (t: number) => (t === 3 ? sum % 3 === 0 : n % t === 0);
  const k = tests.length, span = 0.8 / k, CW = 92;
  const at = (i: number) => 0.08 + i * span, on = (i: number) => ease((u - at(i)) / (span * 0.3));
  const cur = tests.findIndex((_, i) => u >= at(i) && u < at(i) + span);
  const ones = cur >= 0 && tests[cur] !== 3, all = cur >= 0 && tests[cur] === 3;
  const x0 = 800 - ((D.length - 1) * CW) / 2;
  const W = 1180 / k, cx = (i: number) => 1390 - W / 2 - i * W + 10;
  return (
    <g>
      {D.map((d, i) => {
        const glow = (ones && i === D.length - 1) || all;
        return <g key={i}>
          {glow && <rect x={x0 + i * CW - 44} y={118} width={88} height={112} rx="20" fill={all ? "#ede9fe" : "#fff1e6"} stroke={all ? "#7c3aed" : ORANGE} strokeWidth="4" />}
          <T x={x0 + i * CW} y={176} s={110} c={i === D.length - 1 && ones ? ORANGE : INK}>{d}</T>
        </g>;
      })}
      {tests.map((t, i) => {
        const show = on(i), res = ease((u - at(i) - span * 0.55) * 6), good = ok(t), col = res > 0.5 ? (good ? GREEN : RED) : t === 3 ? "#7c3aed" : ORANGE;
        return <g key={t} opacity={0.25 + 0.75 * clamp(show)}>
          <rect x={cx(i) - W / 2 + 12} y={262} width={W - 24} height={330} rx="28" fill="#fff" stroke={col} strokeWidth={res > 0.5 ? 7 : 4} />
          <T x={cx(i)} y={318} s={58} c={col}>{`÷ ${t}`}</T>
          <T x={cx(i)} y={384} s={Math.min(30, W * 0.1)} c="#475569" ltr={false}>{RULE[t]}</T>
          <g opacity={clamp(show)}>
            {t === 3
              ? <T x={cx(i)} y={452} s={Math.min(40, (W - 40) / (D.length * 2.4 + 3))} c="#7c3aed">{`${D.join(" + ")} = ${sum}`}</T>
              : <T x={cx(i)} y={452} s={40} c={ORANGE} ltr={false}>{`الآحاد: ${last}`}</T>}
          </g>
          <g opacity={res}>
            <circle cx={cx(i)} cy={530} r="34" fill={good ? GREEN : RED} />
            <T x={cx(i)} y={532} s={40} c="#fff">{good ? "✓" : "✗"}</T>
          </g>
        </g>;
      })}
      <g opacity={ease((u - 0.9) * 8)}>
        <Pill x={800} y={622} w={760} h={48} fill="#fff8e1" c={INK} fs={26}>{(() => { const y = tests.filter(ok); return y.length ? `${n} يقبلُ القسمةَ على ${y.join(" و ")}` : `${n} لا يقبلُ القسمةَ على ${tests.join(" ولا ")}`; })()}</Pill>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- fact */
export const factors = (n: number) => [...Array(n)].map((_, i) => i + 1).filter((d) => n % d === 0);
function Fact({ n, rects = true, u }: { n: number; rects?: boolean; u: number }) {
  const fs = factors(n), pairs = fs.filter((a) => a * a <= n).map((a) => [a, n / a] as const);
  const prime = fs.length === 2, sumB = pairs.reduce((s, [, b]) => s + b, 0), maxA = Math.max(...pairs.map(([a]) => a));
  const gap = 46, cell = Math.min(46, (1160 - gap * (pairs.length - 1)) / sumB, 230 / maxA);
  const totalW = sumB * cell + gap * (pairs.length - 1);
  const rectEnd = rects ? 0.58 : 0.05, per = rectEnd / Math.max(1, pairs.length);
  let x = 800 + totalW / 2;   // right to left: 1 × n first, on the right
  const COLS = [ORANGE, BLUE, TEAL, PINK, "#7c3aed", "#ca8a04"];
  const R = rects ? pairs.map(([a, b], i) => { const w = b * cell; x -= w; const r = { a, b, x, i }; x -= gap; return r; }) : [];
  const chipY = rects ? 488 : 300, CH = Math.min(118, 1180 / fs.length), cx = (j: number) => 800 + ((fs.length - 1) / 2 - j) * CH;   // right to left
  const chips = ease((u - rectEnd - 0.04) * 6), arcs = ease((u - rectEnd - 0.14) * 5), fin = ease((u - 0.86) * 7);
  return (
    <g>
      {R.map(({ a, b, x: rx, i }) => {
        const p = ease((u - 0.04 - i * per) / (per * 0.8)), shown = Math.round(p * a * b), top = 300 - (a * cell) / 2;
        return <g key={i} opacity={p > 0 ? 1 : 0}>
          {[...Array(a * b)].map((_, k) => { const r = Math.floor(k / b), c = k % b; return k < shown ? <rect key={k} x={rx + (b - 1 - c) * cell + 1.5} y={top + r * cell + 1.5} width={cell - 3} height={cell - 3} rx={cell * 0.18} fill={COLS[i % COLS.length]} opacity=".85" /> : null; })}
          <g opacity={ease((p - 0.8) * 5)}><T x={rx + (b * cell) / 2} y={Math.max(top + a * cell, 300 + 20) + 44} s={38} c={COLS[i % COLS.length]}>{`${a} × ${b}`}</T></g>
        </g>;
      })}
      <g opacity={chips}>
        {fs.map((f, j) => {
          const pi = pairs.findIndex(([a, b]) => a === f || b === f);
          return <g key={f}>
            <circle cx={cx(j)} cy={chipY} r={Math.min(44, CH * 0.4)} fill="#fff" stroke={COLS[pi % COLS.length]} strokeWidth="6" />
            <T x={cx(j)} y={chipY + 1} s={Math.min(40, CH * 0.36)} c={INK}>{f}</T>
          </g>;
        })}
      </g>
      <g opacity={arcs}>
        {pairs.map(([a, b], i) => {
          const ja = fs.indexOf(a), jb = fs.indexOf(b), r0 = Math.min(44, CH * 0.4), y = chipY + r0 + 4;
          if (a === b) return <circle key={i} cx={cx(ja)} cy={y + 30} r="26" fill="none" stroke={COLS[i % COLS.length]} strokeWidth="6" />;
          const x1 = cx(ja), x2 = cx(jb), d = Math.min(130, 30 + Math.abs(x1 - x2) * 0.22);
          return <path key={i} d={`M ${x1} ${y} C ${x1} ${y + d}, ${x2} ${y + d}, ${x2} ${y}`} fill="none" stroke={COLS[i % COLS.length]} strokeWidth="6" strokeLinecap="round" />;
        })}
      </g>
      <g opacity={fin}>
        <Pill x={800} y={rects ? 626 : 560} w={prime ? 640 : 720} h={50} fill={prime ? GREEN : "#fff8e1"} c={prime ? "#fff" : INK} fs={27}>
          {prime ? `${n} عددٌ أوّليّ: له عاملان فقط` : `عواملُ ${n}: ${fs.length} عوامل`}
        </Pill>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- sieve */
function Sieve({ n, u }: { n: number; u: number }) {
  const rows = Math.ceil(n / 10), C = Math.min(78, 440 / rows), x0 = 800 - 5 * C + C / 2 + 160, y0 = 150 + C / 2;
  const P = [2, 3, 5, 7], COL: Record<number, string> = { 2: BLUE, 3: ORANGE, 5: PINK, 7: TEAL };
  const by: Record<number, number> = {};   // the prime that strikes each number out first
  P.forEach((p) => { for (let m = p * 2; m <= n; m += p) if (!(m in by)) by[m] = p; });
  const one = ease((u - 0.04) * 10), step = (i: number) => 0.1 + i * 0.17, fin = ease((u - 0.8) * 6);
  const pos = (v: number) => ({ x: x0 + ((v - 1) % 10) * C, y: y0 + Math.floor((v - 1) / 10) * C });
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const v = i + 1, { x, y } = pos(v), p = by[v], k = p ? P.indexOf(p) : -1;
        const hit = p ? ease((u - step(k) - 0.03 - (v / n) * 0.12) * 12) : 0, ring = P.includes(v) ? ease((u - step(P.indexOf(v))) * 10) : !p && v > 1 ? fin : 0;
        return <g key={v}>
          <rect x={x - C / 2 + 3} y={y - C / 2 + 3} width={C - 6} height={C - 6} rx="12" fill={hit > 0.5 ? "#f1f5f9" : "#fff"} stroke="#e2e8f0" strokeWidth="2" />
          <T x={x} y={y + 1} s={C * 0.44} c={v === 1 && one > 0.5 ? GREY : hit > 0.5 ? "#cbd5e1" : INK}>{v}</T>
          {p && <line x1={x - C * 0.3} y1={y + C * 0.3} x2={x - C * 0.3 + C * 0.6 * hit} y2={y + C * 0.3 - C * 0.6 * hit} stroke={COL[p]} strokeWidth="5" strokeLinecap="round" opacity={hit > 0 ? 1 : 0} />}
          {v === 1 && <line x1={x - C * 0.3} y1={y + C * 0.3} x2={x - C * 0.3 + C * 0.6 * one} y2={y + C * 0.3 - C * 0.6 * one} stroke={GREY} strokeWidth="5" strokeLinecap="round" opacity={one > 0 ? 1 : 0} />}
          {ring > 0 && <circle cx={x} cy={y} r={C * 0.38} fill="none" stroke={GREEN} strokeWidth="5" opacity={ring} />}
        </g>;
      })}
      {/* the key, on the left */}
      <g opacity={one}><Pill x={330} y={190} w={300} h={50} fill="#e2e8f0" c="#475569" fs={25}>1 ليس أوّليّاً</Pill></g>
      {P.map((p, i) => <g key={p} opacity={ease((u - step(i)) * 10)}><Pill x={330} y={258 + i * 66} w={300} h={50} fill={COL[p]} fs={25}>{`أشطبُ مضاعفاتِ ${p}`}</Pill></g>)}
      <g opacity={fin}><Pill x={330} y={258 + 4 * 66 + 10} w={300} h={54} fill={GREEN} fs={26}>{`الأوّليّة: ${[...Array(n)].filter((_, i) => i > 0 && !by[i + 1]).length} عدداً`}</Pill></g>
    </g>
  );
}

export function NumInsert({ p, t, dur }: { p: NumProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.85));
  return <g><Panel />{p.kind === "dvt" ? <Dvt n={p.n} tests={p.tests} u={u} /> : p.kind === "fact" ? <Fact n={p.n} rects={p.rects ?? true} u={u} /> : <Sieve n={p.n} u={u} />}</g>;
}
