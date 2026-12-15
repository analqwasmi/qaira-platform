"use client";
/* Grades 5–8 decimal shots of a lesson film, on the dark studio backdrop:
 *  - tpv:     a decimal place-value chart (tens … thousandths) with the decimal point between ones and tenths. hl = the place
 *            (1 tens, 0 ones, -1 tenths, -2 hundredths, -3 thousandths) whose value is written under the chart; terms = the
 *            expanded form written term by term; m = a second number under the first, compared place by place from the left.
 *  - tcol:   column addition or subtraction of decimals: the points are lined up, missing places are filled with red 0s,
 *            then the columns are worked from the right with the carried 1s or the borrowed ten.
 *  - tround: rounding a decimal: the rounding place is boxed, the digit on its right is compared with 5, the digit is
 *            kept or raised by 1 and every digit on its right becomes 0, then the rounded number.
 *  - pgrid:  a 10 × 10 hundred grid with n squares shaded square by square, column by column, and the per-cent it shows. */
import { Panel, Tx, clamp, ease } from "./G5Insert";

export type G5Prop4 =
  | { kind: "tpv"; n: string; hl?: number; terms?: string[]; m?: string; note?: string }
  | { kind: "tcol"; a: string; b: string; op: "+" | "-"; note?: string; est?: string }
  | { kind: "tround"; n: string; place: number; note?: string }
  | { kind: "pgrid"; n: number; note?: string; c?: string };
export const G5_KINDS4 = ["tpv", "tcol", "tround", "pgrid"];

const NAME: Record<number, string> = { 2: "المئات", 1: "العشرات", 0: "الآحاد", [-1]: "أجزاءُ العشرة", [-2]: "أجزاءُ المئة", [-3]: "أجزاءُ الألف" };
const COL: Record<number, string> = { 2: "#f5b041", 1: "#f5b041", 0: "#3fb68b", [-1]: "#ffd27a", [-2]: "#4fa8ff", [-3]: "#ec6fa0" };

/** the digit of each place of a decimal written as a string ("23.182" → {1:2, 0:3, -1:1, -2:8, -3:2}) */
function places(s: string) {
  const [i, f = ""] = s.split(".");
  const m: Record<number, number> = {};
  i.split("").forEach((d, k) => (m[i.length - 1 - k] = Number(d)));
  f.split("").forEach((d, k) => (m[-1 - k] = Number(d)));
  return { m, hi: i.length - 1, lo: -f.length };
}
const val = (d: number, q: number) => (q >= 0 ? String(d * 10 ** q) : (d / 10 ** -q).toFixed(-q));

/* ---------------------------------------------------------------- the decimal place-value chart */
function Dpv({ p, t, dur }: { p: Extract<G5Prop4, { kind: "tpv" }>; t: number; dur: number }) {
  const a = places(p.n), b = p.m ? places(p.m) : null;
  const hi = Math.max(a.hi, b?.hi ?? 0, 0), lo = Math.min(a.lo, b?.lo ?? 0, -1);
  const qs = Array.from({ length: hi - lo + 1 }, (_, k) => hi - k);
  const W = Math.min(230, 1240 / qs.length), x0 = 800 - (qs.length * W) / 2;
  const cx = (q: number) => x0 + (hi - q) * W + W / 2;
  const y0 = 150, rowA = 285, rowB = 400;
  const hl = p.hl;
  // compare: first place from the left where the two numbers differ
  const diff = b ? qs.find((q) => (a.m[q] ?? 0) !== (b.m[q] ?? 0)) : undefined;
  const cmpT = 2.5, per = 0.9;
  const reached = b ? Math.floor((t - cmpT) / per) : -1;
  const di = diff !== undefined ? qs.indexOf(diff) : qs.length;
  return (
    <g>
      <Panel x={x0 - 40} y={95} w={qs.length * W + 80} h={b ? 420 : 300} />
      {qs.map((q, k) => {
        const on = hl === q && t > 2;
        const lit = b && k <= Math.min(reached, di) && t > cmpT;
        return (
          <g key={q}>
            <rect x={cx(q) - W / 2 + 6} y={y0 - 38} width={W - 12} height={76} rx="14" fill={COL[q]} opacity={on ? 0.55 : 0.22} />
            <Tx x={cx(q)} y={y0} s={Math.min(30, W / 6.2)} w={800}>{NAME[q]}</Tx>
            {(on || lit) && <rect x={cx(q) - W / 2 + 6} y={y0 + 50} width={W - 12} height={b ? 300 : 175} rx="14" fill={k === di && lit ? "#ef4444" : "#ffd27a"} opacity=".14" />}
            {a.m[q] !== undefined && <g opacity={ease((t - 0.3 - k * 0.15) / 0.4)}><Tx x={cx(q)} y={rowA} s={92} w={900} c={on ? COL[q] : "#fff"} ltr>{a.m[q]}</Tx></g>}
            {b && b.m[q] !== undefined && <g opacity={ease((t - 1 - k * 0.15) / 0.4)}><Tx x={cx(q)} y={rowB} s={92} w={900} ltr>{b.m[q]}</Tx></g>}
          </g>
        );
      })}
      {/* the decimal point between ones and tenths */}
      <circle cx={cx(0) + W / 2} cy={rowA + 22} r={11} fill="#ef4444" />
      {b && <circle cx={cx(0) + W / 2} cy={rowB + 22} r={11} fill="#ef4444" />}
      {hl !== undefined && a.m[hl] !== undefined && t > 2.6 && (
        <g opacity={ease((t - 2.6) / 0.6)}>
          <Tx x={800} y={470} s={46} w={800} c={COL[hl]}>{`${NAME[hl]}: ${a.m[hl]}`}</Tx>
          <Tx x={800} y={545} s={64} w={900} c="#fff" ltr>{`${val(a.m[hl], hl)}`}</Tx>
        </g>
      )}
      {p.terms && (
        <g>
          {(() => {
            const shown = Math.max(0, Math.min(p.terms.length, Math.floor((t - 2.5) / Math.max(0.8, (dur * 0.6) / p.terms.length)) + 1));
            return <Tx x={800} y={hl !== undefined ? 620 : 505} s={Math.min(60, 1400 / Math.max(12, p.terms.join(" + ").length * 0.62))} w={900} c="#7ee0b8" ltr>{p.terms.slice(0, t > 2.5 ? shown : 0).join(" + ")}</Tx>;
          })()}
        </g>
      )}
      {b && diff !== undefined && reached >= di && (
        <g opacity={ease((t - cmpT - di * per - 0.5) / 0.5)}>
          <Tx x={800} y={585} s={60} w={900} c="#ffd27a" ltr>{`${p.n} ${(a.m[diff] ?? 0) > (b.m[diff] ?? 0) ? ">" : "<"} ${p.m}`}</Tx>
        </g>
      )}
      {b && diff === undefined && t > cmpT + qs.length * per && <Tx x={800} y={585} s={60} w={900} c="#ffd27a" ltr>{`${p.n} = ${p.m}`}</Tx>}
      {p.note && <Tx x={800} y={650} s={32} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- column addition / subtraction of decimals */
function Dcol({ p, t, dur }: { p: Extract<G5Prop4, { kind: "tcol" }>; t: number; dur: number }) {
  const A = places(p.a), B = places(p.b);
  const lo = Math.min(A.lo, B.lo), F = -lo;
  const sa = Math.round(Number(p.a) * 10 ** F), sb = Math.round(Number(p.b) * 10 ** F);
  const res = p.op === "+" ? sa + sb : sa - sb;
  const rs = (res / 10 ** F).toFixed(F);
  const R = places(rs);
  const hi = Math.max(A.hi, B.hi, R.hi);
  const qs = Array.from({ length: hi - lo + 1 }, (_, k) => hi - k);
  const W = Math.min(110, 1000 / (qs.length + 1)), x0 = 800 - ((qs.length + 0.4) * W) / 2 + 40;
  const cx = (q: number) => x0 + (hi - q) * W + W / 2 + (q < 0 ? W * 0.4 : 0);
  const y1 = 250, y2 = 360, y3 = 495, yc = 175;
  const padT = 1.4, workT = 2.6;
  const per = Math.max(0.6, (dur * 0.85 - workT) / qs.length);
  const worked = Math.floor((t - workT) / per);   // columns worked so far, from the right
  const dg = (s: number, q: number) => Math.floor(s / 10 ** (q + F)) % 10;
  // carries for addition; for subtraction the top digits after borrowing
  const carry: Record<number, number> = {};
  const top: Record<number, number> = {}, crossed: Record<number, boolean> = {};
  qs.forEach((q) => (top[q] = dg(sa, q)));
  if (p.op === "+") { let c = 0; for (let q = lo; q <= hi; q++) { const s = dg(sa, q) + dg(sb, q) + c; c = s >= 10 ? 1 : 0; if (c) carry[q + 1] = 1; } }
  else for (let q = lo; q <= hi; q++) if (top[q] < dg(sb, q)) { let j = q + 1; while (top[j] === 0) { top[j] = 9; crossed[j] = true; j++; } top[j] -= 1; crossed[j] = true; top[q] += 10; crossed[q] = true; }
  const has = (P: ReturnType<typeof places>, q: number) => q <= P.hi && q >= P.lo;
  return (
    <g>
      <Panel x={x0 - 150} y={100} w={(qs.length + 0.4) * W + 230} h={510} />
      {p.est && <Tx x={800} y={575} s={34} c="#7ee0b8">{p.est}</Tx>}
      {qs.map((q, k) => {
        const idx = hi - q, fromRight = qs.length - 1 - idx;
        const live = fromRight <= worked && t > workT;
        const now = fromRight === worked && t > workT;
        const padA = !has(A, q) && q < 0, padB = !has(B, q) && q < 0;
        const showA = has(A, q) || padA, showB = has(B, q) || padB;
        const da = dg(sa, q), db = dg(sb, q);
        return (
          <g key={q}>
            {now && fromRight < qs.length && <rect x={cx(q) - W / 2 + 4} y={y1 - 75} width={W - 8} height={y3 - y1 + 140} rx="16" fill="#ffd27a" opacity=".1" />}
            {p.op === "+" && carry[q] && fromRight - 1 <= worked && t > workT && <Tx x={cx(q)} y={yc} s={38} w={900} c="#ffd27a" ltr>1</Tx>}
            {showA && (!padA || t > padT) && (q <= A.hi || q < 0) && !(q > A.hi) && (
              <g opacity={padA ? ease((t - padT) / 0.4) : 1}>
                <Tx x={cx(q)} y={y1} s={70} w={900} c={padA ? "#ef4444" : p.op === "-" && crossed[q] && live ? "#94a3b8" : "#fff"} ltr>{da}</Tx>
              </g>
            )}
            {p.op === "-" && crossed[q] && live && <><line x1={cx(q) - 24} y1={y1 + 24} x2={cx(q) + 24} y2={y1 - 24} stroke="#ef4444" strokeWidth="5" /><Tx x={cx(q)} y={yc} s={38} w={900} c="#ffd27a" ltr>{top[q]}</Tx></>}
            {showB && !(q > B.hi) && (!padB || t > padT) && (
              <g opacity={padB ? ease((t - padT) / 0.4) : 1}>
                <Tx x={cx(q)} y={y2} s={70} w={900} c={padB ? "#ef4444" : "#fff"} ltr>{db}</Tx>
              </g>
            )}
            {live && q <= R.hi && <g opacity={ease((t - workT - fromRight * per) / 0.4)}><Tx x={cx(q)} y={y3} s={70} w={900} c="#7ee0b8" ltr>{dg(res, q)}</Tx></g>}
          </g>
        );
      })}
      {[y1, y2].map((y) => <circle key={y} cx={cx(0) + W * 0.7} cy={y + 22} r={9} fill="#ef4444" />)}
      {worked >= -lo && t > workT && <circle cx={cx(0) + W * 0.7} cy={y3 + 22} r={9} fill="#ef4444" />}
      <Tx x={x0 - 90} y={y2} s={70} w={900} c="#ffd27a">{p.op === "+" ? "+" : "−"}</Tx>
      <line x1={x0 - 130} y1={y2 + 60} x2={x0 + (qs.length + 0.4) * W + 30} y2={y2 + 60} stroke="#fff" strokeWidth="5" />
      {p.note && <Tx x={800} y={635} s={32} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- rounding a decimal */
function Dround({ p, t, dur }: { p: Extract<G5Prop4, { kind: "tround" }>; t: number; dur: number }) {
  const A = places(p.n), q0 = p.place, F = -A.lo;
  const next = A.m[q0 - 1] ?? 0, up = next >= 5;
  const sc = Math.round(Number(p.n) * 10 ** F), unit = 10 ** (F + q0);
  const rounded = (Math.floor(sc / unit) + (up ? 1 : 0)) * unit;
  const zs = (rounded / 10 ** F).toFixed(F), Z = places(zs);
  const fin = q0 >= 0 ? String(Math.round(rounded / 10 ** F)) : (rounded / 10 ** F).toFixed(-q0);
  const hi = Math.max(A.hi, Z.hi), cols = Array.from({ length: hi - A.lo + 1 }, (_, k) => hi - k);
  const W = Math.min(130, 1000 / (cols.length + 1)), x0 = 800 - ((cols.length + 0.4) * W) / 2;
  const cx = (q: number) => x0 + (hi - q) * W + W / 2 + (q < 0 ? W * 0.4 : 0);
  const y1 = 250, y2 = 450, T1 = 1.4, T2 = 3.0, T3 = 4.6, T4 = Math.min(dur - 1.5, 6.4);
  return (
    <g>
      <Panel x={x0 - 60} y={78} w={(cols.length + 0.4) * W + 120} h={545} />
      {t > T1 && <g opacity={ease((t - T1) / 0.4)}>
        <rect x={cx(q0) - W / 2 + 6} y={y1 - 60} width={W - 12} height={120} rx="16" fill="none" stroke="#4fa8ff" strokeWidth="5" />
        <Tx x={cx(q0)} y={y1 - 82} s={28} c="#4fa8ff" w={800}>{NAME[q0]}</Tx>
      </g>}
      {t > T2 && <g opacity={ease((t - T2) / 0.4)}>
        <rect x={cx(q0 - 1) - W / 2 + 6} y={y1 - 60} width={W - 12} height={120} rx="16" fill="#ef4444" opacity=".18" />
        <Tx x={800} y={118} s={40} w={900} c={up ? "#ef4444" : "#7ee0b8"} ltr>{up ? (next === 5 ? `${next} = 5` : `${next} > 5`) : `${next} < 5`}</Tx>
      </g>}
      {cols.map((q) => (
        <g key={q}>
          {A.m[q] !== undefined && <Tx x={cx(q)} y={y1} s={80} w={900} c={q === q0 ? "#4fa8ff" : q === q0 - 1 && t > T2 ? "#ef4444" : "#fff"} ltr>{A.m[q]}</Tx>}
          {t > T3 && Z.m[q] !== undefined && <g opacity={ease((t - T3 - (hi - q) * 0.12) / 0.4)}>
            {A.m[q] !== undefined && <line x1={cx(q)} y1={y1 + 52} x2={cx(q)} y2={y2 - 56} stroke="#64748b" strokeWidth="4" markerEnd="" />}
            <Tx x={cx(q)} y={y2} s={80} w={900} c={q < q0 ? "#64748b" : q === q0 || (up && q >= q0 && Z.m[q] !== A.m[q]) ? "#7ee0b8" : "#fff"} ltr>{Z.m[q]}</Tx>
          </g>}
        </g>
      ))}
      <circle cx={cx(0) + W * 0.7} cy={y1 + 24} r={10} fill="#ef4444" />
      {t > T3 && <circle cx={cx(0) + W * 0.7} cy={y2 + 24} r={10} fill="#ef4444" />}
      {t > T4 && <g opacity={ease((t - T4) / 0.5)}><Tx x={800} y={565} s={58} w={900} c="#ffd27a" ltr>{`${p.n} ≈ ${fin}`}</Tx></g>}
      {p.note && <Tx x={800} y={650} s={30} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- the hundred grid */
function Pgrid({ p, t, dur }: { p: Extract<G5Prop4, { kind: "pgrid" }>; t: number; dur: number }) {
  const S = 44, x0 = 330, y0 = 130;
  const k = Math.round(p.n * clamp((t - 0.8) / Math.max(1, dur * 0.55)));
  const c = p.c ?? "#3fb68b";
  return (
    <g>
      <Panel x={x0 - 30} y={y0 - 30} w={S * 10 + 60} h={S * 10 + 60} />
      {Array.from({ length: 100 }, (_, i) => {
        const col = Math.floor(i / 10), r = i % 10;   // filled column by column, as in the book
        return <rect key={i} x={x0 + col * S} y={y0 + r * S} width={S - 4} height={S - 4} rx="5" fill={i < k ? c : "#ffffff"} fillOpacity={i < k ? 0.9 : 0.08} />;
      })}
      <Tx x={1130} y={300} s={120} w={900} c={c} ltr>{`${k}%`}</Tx>
      <Tx x={1130} y={420} s={54} w={800} ltr>{`${k}/100 = ${(k / 100).toFixed(2)}`}</Tx>
      {p.note && <Tx x={1130} y={520} s={32} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

export function G5Insert4({ p, t, dur }: { p: G5Prop4; t: number; dur: number }) {
  if (p.kind === "tpv") return <Dpv p={p} t={t} dur={dur} />;
  if (p.kind === "tcol") return <Dcol p={p} t={t} dur={dur} />;
  if (p.kind === "tround") return <Dround p={p} t={t} dur={dur} />;
  return <Pgrid p={p} t={t} dur={dur} />;
}
