"use client";
/* Data and chance filmed as big inserts of a lesson film, animated by the film clock:
 *   dotp:   a dot plot: answers arrive one by one and stack as dots over a number line, then the most common value and the total;
 *   bars:   a bar graph (vertical or horizontal): the scale, then each bar grows to its value, then the biggest is picked out;
 *   venn:   a Venn diagram: each item flies into its circle, the overlap, or outside both;
 *   vennq:  a Venn problem: the shared number first, then each circle minus the shared part, then the whole and a check;
 *   chance: a spinner spins and stops, its outcomes are listed, and events drop into certain, possible and impossible.
 * Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";

export type DataRow = { e?: string; t: string; n: number };
export type DataProp =
  | { kind: "dotp"; xs: string[]; n: number[]; label: string; title?: string }
  | { kind: "bars"; rows: DataRow[]; step: number; horiz?: boolean; title?: string }
  | { kind: "venn"; a: string; b: string; items: { t: string; r: 0 | 1 | 2 | 3 }[] }
  | { kind: "vennq"; a: string; b: string; A: number; B: number; both: number }
  | { kind: "chance"; parts: { c: string; t: string }[]; land: number; events: [string, 0 | 1 | 2][] };

/** keeps a maths run left to right inside an Arabic SVG line */
const iso = (m: string) => `⁦${m}⁩`;
const tw = (s: string, fs: number) => s.length * fs * 0.56 + 36;

/* ---------------------------------------------------------------- dotp */
function DotP({ xs, n, label, title, u }: { xs: string[]; n: number[]; label: string; title?: string; u: number }) {
  const k = xs.length, X0 = 330, X1 = 1270, x = (i: number) => X0 + ((i + 0.5) * (X1 - X0)) / k, AY = 476, R = 18, GAP = 42;
  const N = n.reduce((a, b) => a + b, 0), hi = n.indexOf(Math.max(...n));
  // the answers come in a mixed order, as in a real survey
  const order: number[] = []; const left = [...n]; let s = 7;
  while (order.length < N) { s = (s * 37 + 11) % 101; let i = s % k; while (!left[i]) i = (i + 1) % k; left[i]--; order.push(i); }
  const seen = xs.map(() => 0), span = 0.46 / N;
  const lab = ease((u - 0.5) / 0.05), res = ease((u - 0.66) / 0.06);
  return <g>
    {title && <T x={800} y={140} s={30} c={INK} ltr={false} o={ease(u / 0.05)}>{title}</T>}
    <line x1={X0 - 20} y1={AY} x2={X1 + 20} y2={AY} stroke={INK} strokeWidth="5" strokeLinecap="round" />
    {xs.map((t, i) => <g key={i}>
      <line x1={x(i)} y1={AY - 10} x2={x(i)} y2={AY + 10} stroke={INK} strokeWidth="4" />
      <T x={x(i)} y={AY + 36} s={30} c={INK}>{t}</T>
    </g>)}
    <T x={800} y={AY + 82} s={24} c="#475569" ltr={false}>{label}</T>
    <rect x={x(hi) - 36} y={AY - 24 - n[hi] * GAP} width={72} height={n[hi] * GAP + 12} rx="22" fill="none" stroke={GREEN} strokeWidth="5" opacity={res} />
    {order.map((i, j) => {
      const h = seen[i]++, a = ease((u - 0.04 - j * span) / (span * 1.6)), y = AY - 26 - h * GAP;
      return <circle key={j} cx={x(i)} cy={150 + (y - 150) * a} r={R} fill={i === hi && res > 0.5 ? GREEN : BLUE} opacity={Math.min(1, a * 3)} />;
    })}
    <Pill x={800} y={612} w={500} h={44} fill={TEAL} fs={23} o={lab * (1 - res)}>كلُّ نقطةٍ تمثّلُ مشاهدةً واحدة</Pill>
    <Pill x={800} y={612} w={620} h={44} fill={GREEN} fs={23} o={res}>{`الأكثرُ تكراراً: ${iso(xs[hi])}، وعددُ المشاهداتِ كلِّها ${N}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- bars */
function Bars({ rows, step, horiz, title, u }: { rows: DataRow[]; step: number; horiz?: boolean; title?: string; u: number }) {
  const mx = Math.ceil(Math.max(...rows.map((r) => r.n)) / step) * step, ticks = Array.from({ length: mx / step + 1 }, (_, i) => i * step);
  const hi = rows.findIndex((r) => r.n === Math.max(...rows.map((q) => q.n))), m = rows.length, span = 0.42 / m;
  const grow = (i: number) => ease((u - 0.14 - i * span) / (span * 0.9)), axis = ease((u - 0.02) / 0.08), res = ease((u - 0.66) / 0.06), note = ease((u - 0.56) / 0.05);
  const COL = [ORANGE, BLUE, TEAL, PURPLE, "#db2777", "#65a30d"];
  return <g>
    {title && <T x={800} y={138} s={28} c={INK} ltr={false} o={axis}>{title}</T>}
    {!horiz ? (() => {
      const L = 400, Rr = 1260, B = 470, Tp = 180, y = (v: number) => B - ((B - Tp) * v) / mx, bw = Math.min(130, (Rr - L) / m - 40);
      return <g>
        {ticks.map((v) => <g key={v} opacity={axis}>
          <line x1={L} y1={y(v)} x2={Rr} y2={y(v)} stroke="#e2e8f0" strokeWidth="2" />
          <T x={L - 16} y={y(v)} s={22} c="#475569" a="end">{v}</T>
        </g>)}
        <line x1={L} y1={Tp - 10} x2={L} y2={B} stroke={INK} strokeWidth="4" /><line x1={L} y1={B} x2={Rr} y2={B} stroke={INK} strokeWidth="4" />
        {rows.map((r, i) => {
          const cx = L + ((i + 0.5) * (Rr - L)) / m, g = grow(i), top = y(r.n * g);
          return <g key={i}>
            {i === hi && <rect x={cx - bw / 2 - 8} y={y(r.n) - 8} width={bw + 16} height={B - y(r.n) + 8} rx="12" fill="none" stroke="#facc15" strokeWidth="6" opacity={res} />}
            <rect x={cx - bw / 2} y={top} width={bw} height={B - top} rx="8" fill={COL[i % COL.length]} />
            <rect x={cx - bw / 2} y={top} width={bw * 0.25} height={B - top} rx="6" fill="#ffffff33" />
            <T x={cx} y={top - 20} s={26} c={INK} o={g > 0.95 ? 1 : 0}>{r.n}</T>
            <T x={cx} y={B + 32} s={30} ltr={false} o={axis}>{r.e ?? ""}</T>
            <T x={cx} y={B + 70} s={22} c="#334155" ltr={false} o={axis}>{r.t}</T>
          </g>;
        })}
      </g>;
    })() : (() => {
      const L = 520, Rr = 1300, Tp = 180, B = 520, x = (v: number) => L + ((Rr - L) * v) / mx, bh = Math.min(64, (B - Tp) / m - 22);
      return <g>
        {ticks.map((v) => <g key={v} opacity={axis}>
          <line x1={x(v)} y1={Tp} x2={x(v)} y2={B} stroke="#e2e8f0" strokeWidth="2" />
          <T x={x(v)} y={B + 26} s={22} c="#475569">{v}</T>
        </g>)}
        <line x1={L} y1={Tp} x2={L} y2={B} stroke={INK} strokeWidth="4" /><line x1={L} y1={B} x2={Rr + 10} y2={B} stroke={INK} strokeWidth="4" />
        {rows.map((r, i) => {
          const cy = Tp + ((i + 0.5) * (B - Tp)) / m, g = grow(i), end = x(r.n * g);
          return <g key={i}>
            {i === hi && <rect x={L} y={cy - bh / 2 - 8} width={x(r.n) - L + 8} height={bh + 16} rx="12" fill="none" stroke="#facc15" strokeWidth="6" opacity={res} />}
            <rect x={L} y={cy - bh / 2} width={end - L} height={bh} rx="8" fill={COL[i % COL.length]} />
            <T x={end + 30} y={cy} s={26} c={INK} o={g > 0.95 ? 1 : 0}>{r.n}</T>
            <T x={L - 22} y={cy} s={24} c="#334155" a="start" ltr={false} o={axis}>{`${r.e ?? ""} ${r.t}`}</T>
          </g>;
        })}
      </g>;
    })()}
    <Pill x={800} y={616} w={480} h={42} fill={TEAL} fs={22} o={note * (1 - res)}>طولُ العمودِ يدلُّ على العدد</Pill>
    <Pill x={800} y={616} w={480} h={42} fill={GREEN} fs={22} o={res}>{`الأكثر: ${rows[hi].t} (${rows[hi].n})`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- venn */
const VC = { r: 200, ra: 920, rb: 680, cy: 375 };
function Circles({ a, b, o, la = a, lb = b }: { a: string; b: string; o: number; la?: string; lb?: string }) {
  return <g opacity={o}>
    <circle cx={VC.ra} cy={VC.cy} r={VC.r} fill={ORANGE} fillOpacity=".12" stroke={ORANGE} strokeWidth="6" />
    <circle cx={VC.rb} cy={VC.cy} r={VC.r} fill={BLUE} fillOpacity=".12" stroke={BLUE} strokeWidth="6" />
    <T x={VC.ra + 150} y={VC.cy - VC.r - 18} s={28} c={ORANGE} ltr={false}>{la}</T>
    <T x={VC.rb - 150} y={VC.cy - VC.r - 18} s={28} c={BLUE} ltr={false}>{lb}</T>
  </g>;
}
function Venn({ a, b, items, u }: { a: string; b: string; items: { t: string; r: 0 | 1 | 2 | 3 }[]; u: number }) {
  const cx = [VC.ra + 105, 800, VC.rb - 105], cnt = [0, 0, 0, 0], span = 0.56 / items.length, out = [[360, 560], [1240, 560], [360, 200], [1240, 200]];
  const box = ease(u / 0.06), res = ease((u - 0.72) / 0.06);
  const pos = items.map((it) => { const k = cnt[it.r]++; return it.r === 3 ? out[k % 4] : [cx[it.r], VC.cy - 110 + k * 64]; });
  return <g>
    <rect x={250} y={120} width={1100} height={500} rx="24" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeDasharray="12 10" opacity={box} />
    <Circles a={a} b={b} o={box} />
    <ellipse cx={800} cy={VC.cy} rx={80} ry={170} fill={PURPLE} fillOpacity={0.16 * res} stroke={PURPLE} strokeWidth="4" strokeDasharray="10 8" opacity={res} />
    {items.map((it, i) => {
      const p = ease((u - 0.08 - i * span) / (span * 0.85)), [tx, ty] = pos[i], x = 800 + (tx - 800) * p, y = 640 + (ty - 640) * p, w = tw(it.t, 24);
      return <g key={i} opacity={Math.min(1, p * 4)}>
        <rect x={x - w / 2} y={y - 24} width={w} height={48} rx="24" fill="#fff" stroke={it.r === 1 ? PURPLE : it.r === 0 ? ORANGE : it.r === 2 ? BLUE : "#94a3b8"} strokeWidth="3" />
        <T x={x} y={y} s={24} c={INK} ltr={false}>{it.t}</T>
      </g>;
    })}
    <Pill x={800} y={612} w={560} h={42} fill={PURPLE} fs={22} o={res}>الجزءُ المتداخل: ما يشتركُ في المجموعتينِ معاً</Pill>
  </g>;
}

/* ---------------------------------------------------------------- vennq */
function VennQ({ a, b, A, B, both, u }: { a: string; b: string; A: number; B: number; both: number; u: number }) {
  const onlyA = A - both, onlyB = B - both, tot = onlyA + both + onlyB;
  const s0 = ease(u / 0.06), s1 = ease((u - 0.14) / 0.06), s2 = ease((u - 0.32) / 0.06), s3 = ease((u - 0.48) / 0.06), s4 = ease((u - 0.64) / 0.06), s5 = ease((u - 0.8) / 0.06);
  const step = s5 > 0.5 ? "④ أتحقّقُ من الحلّ" : s4 > 0.5 ? "③ أجمعُ الأجزاءَ الثلاثة" : s2 > 0.5 ? "② أطرحُ المشتركَ من كلِّ مجموعة" : "① أبدأُ بالجزءِ المشترك";
  return <g>
    <Circles a={a} b={b} o={s0} la={`${a} (${A})`} lb={`${b} (${B})`} />
    <Pill x={800} y={124} w={380} h={42} fill={INK} fs={21} o={s1}>{step}</Pill>
    <g opacity={s1}><T x={800} y={VC.cy} s={64} c={PURPLE}>{both}</T></g>
    <g opacity={s2}>
      <T x={VC.ra + 110} y={VC.cy - 20} s={64} c={ORANGE}>{onlyA}</T>
      <T x={VC.ra + 110} y={VC.cy + 50} s={26} c={ORANGE}>{`${A} − ${both} = ${onlyA}`}</T>
    </g>
    <g opacity={s3}>
      <T x={VC.rb - 110} y={VC.cy - 20} s={64} c={BLUE}>{onlyB}</T>
      <T x={VC.rb - 110} y={VC.cy + 50} s={26} c={BLUE}>{`${B} − ${both} = ${onlyB}`}</T>
    </g>
    <g opacity={s4 * (1 - s5)}>
      <rect x={560} y={584} width={480} height={52} rx="18" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={610} s={34} c={GREEN}>{`${onlyA} + ${both} + ${onlyB} = ${tot}`}</T>
    </g>
    <Pill x={800} y={610} w={640} h={46} fill={GREEN} fs={24} o={s5}>{`المجموع ${tot} ✓ ${iso(`${onlyA} + ${both} = ${A}`)} ، ${iso(`${onlyB} + ${both} = ${B}`)}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- chance */
function Chance({ parts, land, events, u }: { parts: { c: string; t: string }[]; land: number; events: [string, 0 | 1 | 2][]; u: number }) {
  const n = parts.length, CX = 420, CY = 390, R = 190, seg = 360 / n, fin = 360 * 4 - (land + 0.5) * seg, rot = fin * ease(clamp((u - 0.04) / 0.3));
  const outs = [...new Set(parts.map((p) => p.t))], outA = ease((u - 0.36) / 0.06);
  const cols = [[860, "مستحيل", RED], [1070, "ممكن", ORANGE], [1280, "مؤكّد", GREEN]] as const, colA = ease((u - 0.42) / 0.05);
  const span = 0.4 / Math.max(1, events.length), cnt = [0, 0, 0];
  const arc = (i: number) => { const a0 = ((i * seg - 90) * Math.PI) / 180, a1 = (((i + 1) * seg - 90) * Math.PI) / 180; return `M ${CX} ${CY} L ${CX + R * Math.cos(a0)} ${CY + R * Math.sin(a0)} A ${R} ${R} 0 ${seg > 180 ? 1 : 0} 1 ${CX + R * Math.cos(a1)} ${CY + R * Math.sin(a1)} Z`; };
  return <g>
    <circle cx={CX} cy={CY + 8} r={R + 14} fill="#00000018" />
    <g transform={`rotate(${rot} ${CX} ${CY})`}>
      {parts.map((p, i) => <path key={i} d={arc(i)} fill={p.c} stroke="#fff" strokeWidth="5" />)}
    </g>
    {parts.map((p, i) => { const mid = (((i + 0.5) * seg - 90 + rot) * Math.PI) / 180; return <T key={i} x={CX + R * 0.64 * Math.cos(mid)} y={CY + R * 0.64 * Math.sin(mid)} s={n > 4 ? 26 : 32} c="#fff" ltr={false}>{p.t}</T>; })}
    <circle cx={CX} cy={CY} r={R} fill="none" stroke="#334155" strokeWidth="10" />
    <circle cx={CX} cy={CY} r="20" fill="#334155" />
    <path d={`M ${CX - 24} ${CY - R - 34} L ${CX + 24} ${CY - R - 34} L ${CX} ${CY - R + 12} Z`} fill={INK} />
    <g opacity={outA}>
      <T x={1070} y={150} s={24} c="#475569" ltr={false}>النواتجُ الممكنة</T>
      {outs.map((t, i) => { const w = 120, x = 1070 + (i - (outs.length - 1) / 2) * (w + 14); return <g key={i}>
        <rect x={x - w / 2} y={170} width={w} height={44} rx="22" fill={parts.find((p) => p.t === t)!.c} />
        <T x={x} y={192} s={24} c="#fff" ltr={false}>{t}</T>
      </g>; })}
    </g>
    {cols.map(([x, t, c]) => <g key={t} opacity={colA}>
      <rect x={x - 100} y={240} width={200} height={380} rx="18" fill={c} fillOpacity=".08" stroke={c} strokeWidth="3" />
      <rect x={x - 100} y={240} width={200} height={50} rx="18" fill={c} />
      <T x={x} y={266} s={26} c="#fff" ltr={false}>{t}</T>
    </g>)}
    {events.map(([t, k], i) => {
      const p = ease((u - 0.5 - i * span) / (span * 0.85)), h = cnt[k]++, tx = cols[k][0], ty = 330 + h * 66, x = 1070 + (tx - 1070) * p, y = 120 + (ty - 120) * p;
      return <g key={i} opacity={Math.min(1, p * 4)}>
        <rect x={x - 92} y={y - 26} width={184} height={52} rx="14" fill="#fff" stroke={cols[k][2]} strokeWidth="3" />
        <T x={x} y={y} s={Math.min(22, 330 / t.length)} c={INK} ltr={false}>{t}</T>
      </g>;
    })}
  </g>;
}

export function DataInsert({ p, t, dur }: { p: DataProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "dotp" ? <DotP xs={p.xs} n={p.n} label={p.label} title={p.title} u={u} />
      : p.kind === "bars" ? <Bars rows={p.rows} step={p.step} horiz={p.horiz} title={p.title} u={u} />
        : p.kind === "venn" ? <Venn a={p.a} b={p.b} items={p.items} u={u} />
          : p.kind === "vennq" ? <VennQ a={p.a} b={p.b} A={p.A} B={p.B} both={p.both} u={u} />
            : <Chance parts={p.parts} land={p.land} events={p.events} u={u} />
  }</g>;
}
