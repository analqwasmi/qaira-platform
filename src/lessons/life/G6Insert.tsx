"use client";
/* Grade 6 maths shots of a lesson film:
 *   ctr: integer counters (algebra-tile style): a row of +1 (blue) or −1 (red) counters for a, a second row for b;
 *        opposite counters pair up into zero pairs, get circled and leave, and what is left is the answer.
 *        take = counters crossed out of the first row (subtracting by taking away); groups = copies of b (repeated
 *        addition for multiplication, a = 0). */
import { Tx, ease } from "./G5Insert";

export type G6Prop = { kind: "ctr"; a?: number; b?: number; take?: number; groups?: number; title?: string; eq?: string };
export const G6_KINDS = ["ctr"];

const BLUE = "#2f7de1", RED = "#dc3b3b", GOLD = "#ffd27a";
const sgn = (v: number) => (v < 0 ? "−" + Math.abs(v) : v > 0 ? "+" + v : "0");

function Tile({ x, y, neg, o = 1, s = 1 }: { x: number; y: number; neg: boolean; o?: number; s?: number }) {
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-34} width={68} height={68} rx={12} fill={neg ? RED : BLUE} stroke="#fff" strokeOpacity=".55" strokeWidth="3" />
    <Tx x={0} y={1} s={30} c="#fff" ltr>{neg ? "−1" : "+1"}</Tx>
  </g>;
}

export function G6Insert({ p, t }: { p: G6Prop; t: number; dur: number }) {
  const a = p.a ?? 0, b = p.b ?? 0, take = p.take ?? 0, groups = p.groups ?? 0;
  const top = p.title ? 230 : 190, gap = 86;
  // repeated addition: `groups` boxes of b counters each
  if (groups) {
    const n = Math.abs(b), w = n * 78 + 30, total = groups * w + (groups - 1) * 40, x0 = 800 - total / 2;
    const tEnd = 0.6 + groups * 0.9;
    return <g>
      {p.title && <Tx x={800} y={150} s={38} c={GOLD} ltr={!/[\u0600-\u06FF]/.test(p.title)}>{p.title}</Tx>}
      {Array.from({ length: groups }, (_, g) => {
        const k = ease((t - 0.6 - g * 0.9) / 0.5), gx = x0 + g * (w + 40);
        return <g key={g} opacity={k}>
          <rect x={gx} y={top + 70} width={w} height={130} rx={22} fill="none" stroke="#e2e8f0" strokeOpacity=".7" strokeWidth="3" />
          {Array.from({ length: n }, (_, i) => <Tile key={i} x={gx + 54 + i * 78} y={top + 135} neg={b < 0} s={0.95} />)}
        </g>;
      })}
      <g opacity={ease((t - tEnd) / 0.6)}><Tx x={800} y={top + 300} s={44} c="#fff" ltr>{p.eq ?? `${groups} × (${sgn(b)}) = ${sgn(groups * b)}`}</Tx></g>
    </g>;
  }
  const na = Math.abs(a), nb = Math.abs(b), cols = Math.max(na, nb, 1);
  const x0 = 800 - ((cols - 1) * gap) / 2 + 40, y1 = top + 60, y2 = top + 200;
  const tB = 0.5 + na * 0.12, tP = tB + (nb ? 0.4 + nb * 0.12 : 0);
  const pairs = a * b < 0 ? Math.min(na, nb) : 0;
  const tGone = (i: number) => tP + 0.5 + i * 0.45;
  const tRes = tP + 0.8 + Math.max(pairs, take) * 0.45 + 0.6;
  const result = a + b - (take ? Math.sign(a) * take : 0);
  return (
    <g>
      {p.title && <Tx x={800} y={150} s={38} c={GOLD} ltr={!/[\u0600-\u06FF]/.test(p.title)}>{p.title}</Tx>}
      <g opacity={ease(t / 0.4)}><Tx x={x0 - 110} y={y1} s={40} c={a < 0 ? "#ff8a8a" : "#8cc4ff"} ltr>{sgn(a)}</Tx></g>
      {Array.from({ length: na }, (_, i) => {
        const k = ease((t - 0.3 - i * 0.12) / 0.3);
        const paired = i < pairs, taken = i >= na - take;
        const gone = paired || taken ? ease((t - (paired ? tGone(i) : tGone(i - (na - take))) - 0.5) / 0.4) : 0;
        return <Tile key={i} x={x0 + i * gap} y={y1} neg={a < 0} o={k * (1 - gone)} s={0.6 + 0.4 * k} />;
      })}
      {take > 0 && Array.from({ length: take }, (_, j) => {
        const i = na - take + j, k = ease((t - tGone(j)) / 0.35), gone = ease((t - tGone(j) - 0.5) / 0.4);
        const x = x0 + i * gap;
        return <g key={j} opacity={k * (1 - gone)}><line x1={x - 30} y1={y1 - 30} x2={x + 30} y2={y1 + 30} stroke="#fff" strokeWidth="7" strokeLinecap="round" /><line x1={x + 30} y1={y1 - 30} x2={x - 30} y2={y1 + 30} stroke="#fff" strokeWidth="7" strokeLinecap="round" /></g>;
      })}
      {nb > 0 && <g opacity={ease((t - tB) / 0.4)}><Tx x={x0 - 110} y={y2} s={40} c={b < 0 ? "#ff8a8a" : "#8cc4ff"} ltr>{sgn(b)}</Tx></g>}
      {Array.from({ length: nb }, (_, i) => {
        const k = ease((t - tB - i * 0.12) / 0.3);
        const gone = i < pairs ? ease((t - tGone(i) - 0.5) / 0.4) : 0;
        return <Tile key={i} x={x0 + i * gap} y={y2} neg={b < 0} o={k * (1 - gone)} s={0.6 + 0.4 * k} />;
      })}
      {Array.from({ length: pairs }, (_, i) => {
        const k = ease((t - tGone(i)) / 0.35), gone = ease((t - tGone(i) - 0.5) / 0.4), x = x0 + i * gap;
        return <rect key={i} x={x - 42} y={y1 - 44} width={84} height={y2 - y1 + 88} rx={40} fill="none" stroke={GOLD} strokeWidth="5" opacity={k * (1 - gone)} />;
      })}
      {pairs > 0 && <g opacity={ease((t - tGone(0)) / 0.4) * (1 - ease((t - tRes) / 0.4))}><Tx x={800} y={y2 + 110} s={30} c={GOLD}>أزواجٌ صفريّة: كلُّ زوجٍ قيمتُه صفر</Tx></g>}
      <g opacity={ease((t - tRes) / 0.6)}><Tx x={800} y={y2 + 120} s={46} c="#fff" ltr>{p.eq ?? (take ? `${sgn(a)} − (${sgn(Math.sign(a) * take)}) = ${sgn(result)}` : `${sgn(a)} + (${sgn(b)}) = ${sgn(result)}`)}</Tx></g>
    </g>
  );
}
