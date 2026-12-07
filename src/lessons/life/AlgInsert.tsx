"use client";
/* Patterns and early algebra filmed as big inserts of a lesson film, animated by the film clock:
 *   pat:  a number pattern: the terms, the change from each term to the next, the rule, then the hidden terms found;
 *   iom:  the input-output machine: each input drops in, the rule works on it, the output comes out into the table;
 *   spat: a growing shape pattern: figures 1–3 drawn and counted, the table, the rule, then a far figure worked out;
 *   expr: an algebraic expression with a variable (a mystery box), then values put in for the variable one by one;
 *   bal:  an equation on a balance: x + a = b (take a from both pans) or a × x = b (share b into a equal blocks).
 * Maths is written left to right as in the book. Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, clamp, ease, ORANGE, Panel, PINK, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE } from "./GeoInsert";

export type AlgProp =
  | { kind: "pat"; seq: number[]; rule: string; hide?: number[] }
  | { kind: "iom"; rule: string; rows: [number, number][]; head: [string, string] }
  | { kind: "spat"; per: number; add?: number; ask: number; head?: [string, string] }
  | { kind: "expr"; e: string; v?: string; vals: number[]; words?: string }
  | { kind: "bal"; op?: "+" | "×"; a: number; b: number; v?: string };

/** keeps a maths run left to right inside an Arabic SVG line */
const iso = (m: string) => `\u2066${m}\u2069`;
const sign = (r: string) => r.trim()[0].replace("-", "−");
const num = (r: string) => Number(r.replace(/[^0-9.]/g, ""));
export const ruleWords = (r: string) => {
  const s = sign(r), n = num(r);
  return s === "+" ? `أضيفُ ${n}` : s === "−" ? `أطرحُ ${n}` : s === "×" ? `أضربُ في ${n}` : `أقسمُ على ${n}`;
};
const calc = (e: string) => { const js = e.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-"); return /^[0-9.+\-*/() ]+$/.test(js) ? (Function(`"use strict"; return (${js});`)() as number) : NaN; };

/* ---------------------------------------------------------------- pat */
function Pat({ seq, rule, hide = [], u }: { seq: number[]; rule: string; hide?: number[]; u: number }) {
  const n = seq.length, w = Math.min(150, 1120 / n - 26), step = w + 26, x = (i: number) => 800 + (i - (n - 1) / 2) * step, Y = 330;
  const known = seq.map((_, i) => i).filter((i) => !hide.includes(i)), kspan = 0.28 / Math.max(1, known.length);
  const tileA = (i: number) => (hide.includes(i) ? ease((u - 0.3) / 0.05) : ease((u - 0.02 - known.indexOf(i) * kspan) / (kspan * 0.8)));
  const arcA = (i: number) => (hide.includes(i + 1) || hide.includes(i) ? ease((u - 0.6 - hide.indexOf(hide.includes(i + 1) ? i + 1 : i) * (0.26 / Math.max(1, hide.length))) / 0.05) : ease((u - 0.34 - i * (0.14 / n)) / 0.04));
  const reveal = (i: number) => ease((u - 0.62 - hide.indexOf(i) * (0.26 / Math.max(1, hide.length))) / 0.05);
  const ruleA = ease((u - 0.5) / 0.06), lab = `${sign(rule)}${num(rule)}`;
  return <g>
    {seq.map((v, i) => i < n - 1 && <g key={"a" + i} opacity={arcA(i)}>
      <path d={`M ${x(i) + 10} ${Y - 64} Q ${(x(i) + x(i + 1)) / 2} ${Y - 150} ${x(i + 1) - 10} ${Y - 64}`} fill="none" stroke={TEAL} strokeWidth="5" />
      <path d={`M ${x(i + 1) - 26} ${Y - 80} L ${x(i + 1) - 10} ${Y - 64} L ${x(i + 1) - 32} ${Y - 60}`} fill="none" stroke={TEAL} strokeWidth="5" strokeLinecap="round" />
      <rect x={(x(i) + x(i + 1)) / 2 - 46} y={Y - 152} width={92} height={42} rx="14" fill="#fff" stroke={TEAL} strokeWidth="3" />
      <T x={(x(i) + x(i + 1)) / 2} y={Y - 131} s={26} c={TEAL}>{lab}</T>
    </g>)}
    {seq.map((v, i) => {
      const h = hide.includes(i), r = h ? reveal(i) : 1;
      return <g key={i} opacity={tileA(i)}>
        <rect x={x(i) - w / 2} y={Y - 55} width={w} height={110} rx="20" fill={h ? (r > 0.5 ? "#dcfce7" : "#fff7ed") : "#fff"} stroke={h ? (r > 0.5 ? GREEN : ORANGE) : "#cbd5e1"} strokeWidth="4" strokeDasharray={h && r < 0.5 ? "10 8" : undefined} />
        <T x={x(i)} y={Y} s={Math.min(50, w * 0.34)} c={h ? (r > 0.5 ? GREEN : ORANGE) : INK}>{h && r < 0.5 ? "?" : String(v)}</T>
        <T x={x(i)} y={Y + 82} s={20} c="#64748b" ltr={false}>{`الحدّ ${i + 1}`}</T>
      </g>;
    })}
    <Pill x={800} y={500} w={520} h={64} fill={TEAL} fs={32} o={ruleA}>{`قاعدةُ النمط: ${ruleWords(rule)}`}</Pill>
    <Pill x={800} y={584} w={560} h={46} fill="#e2e8f0" c="#334155" fs={22} o={ruleA}>أقارنُ كلَّ حدٍّ بالحدِّ الذي قبلَه مباشرة</Pill>
  </g>;
}

/* ---------------------------------------------------------------- iom */
function Gear({ cx, cy, r, a, c }: { cx: number; cy: number; r: number; a: number; c: string }) {
  return <g transform={`rotate(${a} ${cx} ${cy})`}>
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={cx - r * 0.18} y={cy - r - r * 0.22} width={r * 0.36} height={r * 0.4} rx="3" fill={c} transform={`rotate(${i * 45} ${cx} ${cy})`} />)}
    <circle cx={cx} cy={cy} r={r} fill={c} /><circle cx={cx} cy={cy} r={r * 0.38} fill="#1e293b" />
  </g>;
}
function IOM({ rule, rows, head, u }: { rule: string; rows: [number, number][]; head: [string, string]; u: number }) {
  const n = rows.length, span = 0.66 / n, RH = Math.min(62, 330 / (n + 1)), TX = 1010, TW = 520, ty = (i: number) => 236 + (i + 0.5) * RH;
  const mach = ease(u / 0.05), busy = rows.some((_, i) => { const p = (u - 0.06 - i * span) / span; return p > 0.3 && p < 0.6; });
  const ruleA = ease((u - 0.76) / 0.06);
  return <g>
    <g opacity={mach}>
      <path d="M 370 130 L 470 130 L 440 200 L 400 200 Z" fill="#94a3b8" />
      <rect x={230} y={200} width={380} height={250} rx="28" fill="#334155" />
      <rect x={258} y={226} width={324} height={86} rx="16" fill="#0f172a" />
      <T x={420} y={269} s={56} c="#facc15">{`${sign(rule)} ${num(rule)}`}</T>
      <Gear cx={320} cy={382} r={40} a={u * 1800} c="#f59e0b" />
      <Gear cx={404} cy={392} r={28} a={-u * 2500} c={TEAL} />
      <circle cx={510} cy={380} r="14" fill={busy ? "#22c55e" : "#64748b"} />
      <rect x={610} y={392} width={90} height={44} rx="10" fill="#94a3b8" />
      <T x={420} y={482} s={22} c="#475569" ltr={false}>آلةُ القاعدة</T>
    </g>
    <g opacity={mach}>
      <rect x={TX - TW / 2} y={190} width={TW} height={46} rx="12" fill="#334155" />
      <T x={TX - TW / 4} y={213} s={22} c="#fff" ltr={false}>{head[0]}</T>
      <T x={TX + TW / 4} y={213} s={22} c="#fff" ltr={false}>{head[1]}</T>
      {rows.map((_, i) => <g key={i}>
        <rect x={TX - TW / 2} y={236 + i * RH} width={TW / 2} height={RH} fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x={TX} y={236 + i * RH} width={TW / 2} height={RH} fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
      </g>)}
    </g>
    {rows.map(([a, b], i) => {
      const p = clamp((u - 0.06 - i * span) / span), drop = ease(p / 0.3), out = ease((p - 0.6) / 0.35), inCell = p > 0.2;
      const fs = Math.min(36, RH * 0.6);
      return <g key={i}>
        {p > 0 && p < 0.32 && <T x={420} y={100 + drop * 120} s={44} c={BLUE} o={1 - ease((p - 0.24) / 0.08)}>{a}</T>}
        {p > 0.6 && p < 1 && <T x={700 + (TX + TW / 4 - 700) * out} y={414 + (ty(i) - 414) * out} s={44 - 8 * out} c={ORANGE}>{b}</T>}
        {inCell && <T x={TX - TW / 4} y={ty(i)} s={fs} c={BLUE}>{a}</T>}
        {p >= 1 && <T x={TX + TW / 4} y={ty(i)} s={fs} c={ORANGE}>{b}</T>}
      </g>;
    })}
    <Pill x={800} y={600} w={520} h={58} fill={TEAL} fs={28} o={ruleA}>{`القاعدة: ${ruleWords(rule)}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- spat */
function SPat({ per, add = 0, ask, head = ["رقمُ الشكل", "عددُ المربّعات"], u }: { per: number; add?: number; ask: number; head?: [string, string]; u: number }) {
  const cnt = (k: number) => per * k + add, sq = Math.min(52, 190 / per), base = 400, cxs = [260, 470, 700];
  const fig = (k: number) => ease((u - 0.03 - (k - 1) * 0.1) / 0.08), lab = ease((u - 0.34) / 0.06);
  const rowA = (i: number) => ease((u - 0.42 - i * 0.05) / 0.05), askA = ease((u - 0.6) / 0.05), ruleA = ease((u - 0.68) / 0.05), ans = ease((u - 0.8) / 0.06);
  const TX = 1140, TW = 400, RH = 58;
  const ruleTxt = add === 0 ? `× ${per}` : per === 1 ? `+ ${add}` : `× ${per} + ${add}`;
  return <g>
    {[1, 2, 3].map((k) => {
      const rows = k, cols = per, cx = cxs[k - 1], w = cols * sq;
      return <g key={k} opacity={fig(k)}>
        {Array.from({ length: rows * cols }, (_, j) => <rect key={j} x={cx - w / 2 + (j % cols) * sq} y={base - (Math.floor(j / cols) + 1) * sq} width={sq - 4} height={sq - 4} rx="5" fill={[ORANGE, BLUE, TEAL][k - 1]} />)}
        {Array.from({ length: add }, (_, j) => <rect key={"a" + j} x={cx - (add * sq) / 2 + j * sq} y={base - (rows + 1) * sq} width={sq - 4} height={sq - 4} rx="5" fill={PINK} />)}
        <T x={cx} y={base + 34} s={24} c="#475569" ltr={false}>{`الشكلُ (${k})`}</T>
        <T x={cx} y={base + 76} s={38} c={INK} o={lab}>{cnt(k)}</T>
      </g>;
    })}
    <rect x={TX - TW / 2} y={130} width={TW} height={48} rx="12" fill="#334155" />
    <T x={TX - TW / 4} y={154} s={20} c="#fff" ltr={false}>{head[0]}</T>
    <T x={TX + TW / 4} y={154} s={20} c="#fff" ltr={false}>{head[1]}</T>
    {[1, 2, 3, ask].map((k, i) => {
      const last = i === 3, a = last ? askA : rowA(i), y = 178 + i * RH;
      return <g key={i} opacity={a}>
        <rect x={TX - TW / 2} y={y} width={TW / 2} height={RH} fill={last ? "#fef9c3" : "#fff"} stroke="#cbd5e1" strokeWidth="2" />
        <rect x={TX} y={y} width={TW / 2} height={RH} fill={last ? "#fef9c3" : "#fff"} stroke="#cbd5e1" strokeWidth="2" />
        <T x={TX - TW / 4} y={y + RH / 2} s={32} c={BLUE}>{k}</T>
        <T x={TX + TW / 4} y={y + RH / 2} s={32} c={last && ans < 0.5 ? ORANGE : last ? GREEN : INK}>{last && ans < 0.5 ? "?" : cnt(k)}</T>
      </g>;
    })}
    <Pill x={TX} y={442} w={360} h={56} fill={TEAL} fs={28} o={ruleA}>{`القاعدة: ${iso(ruleTxt)}`}</Pill>
    <g opacity={ans}>
      <rect x={420} y={520} width={760} height={92} rx="24" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={566} s={44} c={GREEN}>{`${ask} ${ruleTxt} = ${cnt(ask)}`}</T>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- expr */
function Expr({ e, v = "x", vals, words, u }: { e: string; v?: string; vals: number[]; words?: string; u: number }) {
  const toks = e.split(" "), fs = 88, cw = fs * 0.62, tw = toks.map((t) => (t === v ? 120 : t.length * cw + 34)), W = tw.reduce((a, b) => a + b, 0);
  const wA = ease(u / 0.06), tA = (i: number) => ease((u - 0.08 - i * 0.05) / 0.05), box = ease((u - 0.28) / 0.06);
  const span = 0.44 / vals.length, rowA = (j: number) => ease((u - 0.4 - j * span) / (span * 0.5)), resA = (j: number) => ease((u - 0.4 - j * span - span * 0.5) / (span * 0.4));
  const rule = ease((u - 0.86) / 0.06);
  let x = 800 - W / 2;
  return <g>
    {words && <Pill x={800} y={150} w={Math.min(1100, words.length * 20 + 80)} h={56} fill="#334155" fs={26} o={wA}>{words}</Pill>}
    {toks.map((t, i) => {
      const x0 = x; x += tw[i]; const cx = x0 + tw[i] / 2, isV = t === v;
      return <g key={i} opacity={tA(i)}>
        {isV && <rect x={cx - 52} y={262 - 56} width={104} height={112} rx="18" fill={PURPLE} opacity={0.15 + 0.85 * box} />}
        <T x={cx} y={264} s={fs} c={isV ? (box > 0.5 ? "#fff" : PURPLE) : INK}>{t}</T>
      </g>;
    })}
    <T x={800} y={352} s={24} c={PURPLE} ltr={false} o={box}>{`المتغيّر ${v}: حرفٌ مكانَ عددٍ مجهول`}</T>
    {vals.map((val, j) => {
      const y = 410 + j * 64, sub = e.split(" ").map((t) => (t === v ? String(val) : t)).join(" "), r = calc(sub);
      return <g key={j} opacity={rowA(j)}>
        <rect x={330} y={y - 28} width={940} height={56} rx="16" fill="#fff8e1" stroke="#f0c75e" strokeWidth="3" />
        <T x={480} y={y} s={34} c={PURPLE}>{`${v} = ${val}`}</T>
        <T x={860} y={y} s={40}>{sub}<tspan fill={GREEN} opacity={resA(j)}>{` = ${r}`}</tspan></T>
      </g>;
    })}
    <Pill x={800} y={612} w={560} h={46} fill={GREEN} fs={23} o={rule}>أعوّضُ قيمةَ المتغيّر، ثمّ أحسبُ</Pill>
  </g>;
}

/* ---------------------------------------------------------------- bal */
function Block({ x, y, w, label, c, o = 1, glow }: { x: number; y: number; w: number; label: string; c: string; o?: number; glow?: boolean }) {
  return <g opacity={o}>
    {glow && <rect x={x - w / 2 - 7} y={y - 87} width={w + 14} height={94} rx="18" fill="none" stroke="#facc15" strokeWidth="6" />}
    <rect x={x - w / 2} y={y - 80} width={w} height={80} rx="14" fill={c} />
    <rect x={x - w / 2} y={y - 80} width={w} height={22} rx="11" fill="#ffffff33" />
    <T x={x} y={y - 38} s={Math.min(40, w * 0.42)} c="#fff">{label}</T>
  </g>;
}
function Bal({ op = "+", a, b, v = "x", u }: { op?: "+" | "×"; a: number; b: number; v?: string; u: number }) {
  const sol = op === "+" ? b - a : b / a, eqTxt = op === "+" ? `${v} + ${a} = ${b}` : `${a} × ${v} = ${b}`;
  const show = ease(u / 0.06), split = ease((u - 0.3) / 0.1), take = ease((u - 0.52) / 0.1), res = ease((u - 0.74) / 0.06), chk = ease((u - 0.86) / 0.06);
  const LX = 500, RX = 1100, PY = 470, BY = 330;
  const leftBlocks = op === "+" ? [{ l: v, c: PURPLE }, { l: String(a), c: ORANGE, k: true }] : Array.from({ length: a }, () => ({ l: v, c: PURPLE }));
  const bw = Math.min(110, 330 / leftBlocks.length - 10), pos = (cx: number, nb: number, i: number, w: number) => cx + (i - (nb - 1) / 2) * (w + 10);
  const rightAfter = op === "+" ? [{ l: String(b - a), c: TEAL }, { l: String(a), c: ORANGE, k: true }] : Array.from({ length: a }, () => ({ l: String(sol), c: TEAL }));
  const rw = Math.min(110, 330 / rightAfter.length - 10);
  return <g>
    <T x={800} y={150} s={70} c={INK} o={show}>{eqTxt}</T>
    <g opacity={show}>
      <path d={`M 800 ${BY} L 760 600 L 840 600 Z`} fill="#94a3b8" />
      <rect x={300} y={BY - 8} width={1000} height={16} rx="8" fill="#475569" />
      <circle cx={800} cy={BY} r="16" fill="#1e293b" />
      {[LX, RX].map((x) => <g key={x}>
        <line x1={x - 150} y1={PY} x2={x} y2={BY} stroke="#64748b" strokeWidth="3" /><line x1={x + 150} y1={PY} x2={x} y2={BY} stroke="#64748b" strokeWidth="3" />
        <path d={`M ${x - 190} ${PY} Q ${x} ${PY + 50} ${x + 190} ${PY}`} fill="#cbd5e1" stroke="#64748b" strokeWidth="4" />
      </g>)}
    </g>
    {leftBlocks.map((bk, i) => <Block key={"l" + i} x={pos(LX, leftBlocks.length, i, bw)} y={PY + 4 - (1 - show) * 60} w={bw} label={bk.l} c={bk.c} o={show * ("k" in bk && bk.k ? 1 - take : 1)} glow={"k" in bk && bk.k && take > 0.05 && take < 0.95} />)}
    <Block x={RX} y={PY + 4} w={140} label={String(b)} c={TEAL} o={show * (1 - split)} />
    {rightAfter.map((bk, i) => <Block key={"r" + i} x={pos(RX, rightAfter.length, i, rw)} y={PY + 4} w={rw} label={bk.l} c={bk.c} o={split * ("k" in bk && bk.k ? 1 - take : 1)} glow={("k" in bk && bk.k && take > 0.05 && take < 0.95) || (op === "×" && take > 0.05 && take < 0.95)} />)}
    <Pill x={800} y={242} w={640} h={52} fill={op === "+" ? ORANGE : BLUE} fs={25} o={split * (1 - res)}>{op === "+" ? `أُزيلُ ${a} من الكفّتين، فتبقى متوازنة` : `أقسمُ ${b} إلى ${a} أجزاءٍ متساوية`}</Pill>
    <g opacity={res}>
      <rect x={560} y={214} width={480} height={68} rx="20" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={248} s={44} c={GREEN}>{`${v} = ${sol}`}</T>
    </g>
    <Pill x={800} y={618} w={420} h={44} fill={GREEN} fs={24} o={chk}>{op === "+" ? `أتحقّق: ${iso(`${sol} + ${a} = ${b}`)} ✓` : `أتحقّق: ${iso(`${a} × ${sol} = ${b}`)} ✓`}</Pill>
  </g>;
}

export function AlgInsert({ p, t, dur }: { p: AlgProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "pat" ? <Pat seq={p.seq} rule={p.rule} hide={p.hide} u={u} /> : p.kind === "iom" ? <IOM rule={p.rule} rows={p.rows} head={p.head} u={u} />
      : p.kind === "spat" ? <SPat per={p.per} add={p.add} ask={p.ask} head={p.head} u={u} /> : p.kind === "expr" ? <Expr e={p.e} v={p.v} vals={p.vals} words={p.words} u={u} />
        : <Bal op={p.op} a={p.a} b={p.b} v={p.v} u={u} />
  }</g>;
}
