"use client";
/* Grade 3 measurement filmed as big inserts of a lesson film («الهندسة والقياس»), animated by the film clock:
 *   rep:    a pattern of units: n tiles of the big unit (1 m, 1 km, 1 kg, 1 L) come one by one, each worth f of the
 *           small unit, the running total under each (1 m = 100 cm, 2 m = 200 cm…), then the sum 100 + 100 + 100;
 *   gperim: the perimeter of a shape on squared paper: a ladybird walks round it and every unit side is counted;
 *   garea:  the area of a shape on squared paper: the squares are counted one by one (or, for a rectangle, row by row
 *           and then rows × squares in a row);
 *   poly:   the perimeter of a polygon from its side lengths: the sides light up in turn and add up.
 * Maths reads left to right as in the book. Drawn in SVG on the 1600 × 900 set, inside the panel (y 100–640). */
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE } from "./GeoInsert";

export type Meas3Prop =
  | { kind: "rep"; n: number; big: string; small: string; f: number; e: string; nm: string }
  | { kind: "gperim"; R: number; C: number; cells: number[] }
  | { kind: "garea"; R: number; C: number; cells: number[]; rows?: boolean }
  | { kind: "poly"; pts: [number, number][]; sides: number[]; unit: string };
export const MEAS3_KINDS = ["rep", "gperim", "garea", "poly"];

const iso = (m: string) => `⁦${m}⁩`;
const tw = (s: string, fs: number) => s.length * fs * 0.56 + 40;
// Arabic counting words for «وحدة» (1 وحدة واحدة, 2 وحدتان, 3–10 وحدات, 11+ وحدة)
const units = (n: number, sq = false) => (n === 1 ? (sq ? "وحدة مربّعة واحدة" : "وحدة واحدة") : n === 2 ? (sq ? "وحدتان مربّعتان" : "وحدتان")
  : `${iso(String(n))} ${n <= 10 ? (sq ? "وحدات مربّعة" : "وحدات") : sq ? "وحدة مربّعة" : "وحدة"}`);

/* ---------------------------------------------------------------- rep */
function Rep({ n, big, small, f, e, nm, u }: { n: number; big: string; small: string; f: number; e: string; nm: string; u: number }) {
  const GAP = 26, TW = Math.min(230, (1160 - (n - 1) * GAP) / n), cx = (k: number) => 800 + (k - (n - 1) / 2) * (TW + GAP);
  const span = 0.44 / n, show = (k: number) => ease((u - 0.08 - k * span) / 0.05), shown = Array.from({ length: n }, (_, k) => k).filter((k) => show(k) > 0.5).length;
  const sum = shown ? `${Array.from({ length: shown }, () => String(f)).join(" + ")}${shown === n && n > 1 ? ` = ${n * f} ${small}` : shown === 1 ? ` ${small}` : ""}` : "";
  const res = ease((u - 0.64) / 0.06), pill = ease((u - 0.78) / 0.06);
  return <g>
    {Array.from({ length: n }, (_, k) => { const o = show(k), x = cx(k); return <g key={k} opacity={o} transform={`translate(0 ${(1 - o) * 30})`}>
      <rect x={x - TW / 2} y={126} width={TW} height={226} rx="24" fill="#fff" stroke={ORANGE} strokeWidth="5" />
      <text x={x} y={190} fontSize={Math.min(84, TW * 0.4)} textAnchor="middle" dominantBaseline="central">{e}</text>
      <T x={x} y={266} s={Math.min(50, TW * 0.24)} c={INK}>{`1 ${big}`}</T>
      <line x1={x - TW / 2 + 18} y1={298} x2={x + TW / 2 - 18} y2={298} stroke="#e2e8f0" strokeWidth="3" />
      <T x={x} y={326} s={Math.min(34, TW * 0.17)} c={TEAL}>{`${f} ${small}`}</T>
      <T x={x} y={386} s={Math.min(30, TW * 0.15)} c={PURPLE}>{`${k + 1} ${big} = ${(k + 1) * f} ${small}`}</T>
    </g>; })}
    <T x={800} y={448} s={n > 4 && f >= 1000 ? 36 : 44} c={INK} o={ease((u - 0.1) / 0.05)}>{sum}</T>
    <g opacity={res}>
      <rect x={510} y={486} width={580} height={80} rx="24" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={526} s={48} c={GREEN}>{`${n} ${big} = ${n * f} ${small}`}</T>
    </g>
    <Pill x={800} y={606} w={580} h={48} fill={TEAL} fs={27} o={pill}>{`النمط: أزيدُ ${iso(String(f))} مع كلِّ ${nm}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- squared paper */
function geom(R: number, C: number, box = { x: 230, y: 140, w: 820, h: 460 }) {
  const cs = Math.min(92, box.w / C, box.h / R), x0 = box.x + (box.w - C * cs) / 2, y0 = box.y + (box.h - R * cs) / 2;
  return { cs, x0, y0, px: (c: number) => x0 + c * cs, py: (r: number) => y0 + r * cs };
}
const Paper = ({ R, C, g }: { R: number; C: number; g: ReturnType<typeof geom> }) => <g>
  <rect x={g.x0 - 6} y={g.y0 - 6} width={C * g.cs + 12} height={R * g.cs + 12} rx="10" fill="#fff" />
  {Array.from({ length: C + 1 }, (_, c) => <line key={"c" + c} x1={g.px(c)} y1={g.y0} x2={g.px(c)} y2={g.py(R)} stroke="#c9d6e8" strokeWidth="2" />)}
  {Array.from({ length: R + 1 }, (_, r) => <line key={"r" + r} x1={g.x0} y1={g.py(r)} x2={g.px(C)} y2={g.py(r)} stroke="#c9d6e8" strokeWidth="2" />)}
</g>;

/** the unit sides round a shape of squares, in walking order (clockwise on the screen) */
function boundary(cells: number[], C: number) {
  const set = new Set(cells), edges: [number, number, number, number][] = [];
  for (const k of cells) {
    const r = Math.floor(k / C), c = k % C, has = (rr: number, cc: number) => cc >= 0 && cc < C && set.has(rr * C + cc);
    if (!has(r - 1, c)) edges.push([c, r, c + 1, r]);
    if (!has(r, c + 1)) edges.push([c + 1, r, c + 1, r + 1]);
    if (!has(r + 1, c)) edges.push([c + 1, r + 1, c, r + 1]);
    if (!has(r, c - 1)) edges.push([c, r + 1, c, r]);
  }
  const key = (x: number, y: number) => `${x},${y}`, from = new Map<string, number[]>();
  edges.forEach((e, i) => { const k = key(e[0], e[1]); from.set(k, [...(from.get(k) ?? []), i]); });
  const start = edges.reduce((b, e, i) => (e[1] < edges[b][1] || (e[1] === edges[b][1] && e[0] < edges[b][0]) ? i : b), 0);
  const used = new Set<number>(), out: [number, number, number, number][] = [];
  let i: number | undefined = start;
  while (i !== undefined && !used.has(i)) {
    used.add(i); out.push(edges[i]);
    const nx: number[] = (from.get(key(edges[i][2], edges[i][3])) ?? []).filter((j) => !used.has(j));
    i = nx[0];
  }
  edges.forEach((e, j) => { if (!used.has(j)) out.push(e); });   // a second ring (never in the book's shapes)
  return out;
}

/* ---------------------------------------------------------------- gperim */
function GPerim({ R, C, cells, u }: { R: number; C: number; cells: number[]; u: number }) {
  const g = geom(R, C), E = boundary(cells, C), N = E.length, walk = clamp((u - 0.1) / 0.5) * N, cnt = Math.min(N, Math.floor(walk + 1e-6));
  const cur = E[Math.min(N - 1, cnt)], fr = walk - cnt, bug = cnt >= N ? [g.px(E[0][0]), g.py(E[0][1])] : [g.px(cur[0] + (cur[2] - cur[0]) * fr), g.py(cur[1] + (cur[3] - cur[1]) * fr)];
  const res = ease((u - 0.7) / 0.06), fs = Math.min(24, g.cs * 0.42);
  return <g>
    <Paper R={R} C={C} g={g} />
    {cells.map((k) => <rect key={k} x={g.px(k % C) + 1} y={g.py(Math.floor(k / C)) + 1} width={g.cs - 2} height={g.cs - 2} fill="#ffd76a" opacity={ease(u / 0.06)} />)}
    {E.map(([ax, ay, bx, by], i) => <line key={i} x1={g.px(ax)} y1={g.py(ay)} x2={g.px(bx)} y2={g.py(by)} stroke={i < cnt ? ORANGE : INK} strokeWidth={i < cnt ? 8 : 4} strokeLinecap="round" />)}
    {E.slice(0, cnt).map(([ax, ay, bx, by], i) => { const mx = g.px((ax + bx) / 2), my = g.py((ay + by) / 2), r = Math.min(19, g.cs * 0.26); return <g key={i}>
      <circle cx={mx} cy={my} r={r} fill="#fff" stroke={ORANGE} strokeWidth="3" />
      <T x={mx} y={my} s={Math.min(fs, r * 1.15)} c={ORANGE}>{i + 1}</T>
    </g>; })}
    <text x={bug[0]} y={bug[1]} fontSize={Math.min(46, g.cs * 0.8)} textAnchor="middle" dominantBaseline="central" opacity={u > 0.08 && u < 0.64 ? 1 : 0}>🐞</text>
    <g opacity={ease((u - 0.02) / 0.05)}>
      <line x1={1260 - Math.min(80, g.cs) / 2} y1={160} x2={1260 + Math.min(80, g.cs) / 2} y2={160} stroke={ORANGE} strokeWidth="8" strokeLinecap="round" />
      <T x={1260} y={196} s={22} c="#475569" ltr={false}>وحدةُ طولٍ واحدة</T>
      <rect x={1110} y={250} width={300} height={84} rx="22" fill="#fff7ed" stroke={ORANGE} strokeWidth="4" />
      <T x={1260} y={292} s={34} c={ORANGE} ltr={false}>{`أعدُّ: ${iso(String(cnt))}`}</T>
    </g>
    <g opacity={res}>
      <rect x={1090} y={380} width={340} height={84} rx="22" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={1260} y={422} s={32} c={GREEN} ltr={false}>{`المحيطُ = ${units(N)}`}</T>
    </g>
    <Pill x={1260} y={530} w={340} h={50} fill={TEAL} fs={22} o={ease((u - 0.8) / 0.06)}>أعدُّ الأضلاعَ حولَ الشكل</Pill>
  </g>;
}

/* ---------------------------------------------------------------- garea */
function GArea({ R, C, cells, rows, u }: { R: number; C: number; cells: number[]; rows?: boolean; u: number }) {
  const g = geom(R, C), N = cells.length;
  // counted row by row, from the right as an Arabic line is read
  const order = [...cells].sort((a, b) => Math.floor(a / C) - Math.floor(b / C) || (b % C) - (a % C));
  const rws = [...new Set(order.map((k) => Math.floor(k / C)))], per = N / Math.max(1, rws.length);
  const cnt = Math.min(N, Math.floor(clamp((u - 0.08) / 0.48) * N + 1e-6)), rDone = Math.min(rws.length, Math.floor(clamp((u - 0.08) / 0.48) * rws.length + 1e-6));
  const lit = (k: number) => (rows ? rws.indexOf(Math.floor(k / C)) < rDone : order.indexOf(k) < cnt);
  const shownN = rows ? rDone * per : cnt, res = ease((u - 0.66) / 0.06), fs = Math.min(26, g.cs * 0.42);
  const cols = ["#93c5fd", "#bfdbfe"];
  return <g>
    <Paper R={R} C={C} g={g} />
    {cells.map((k) => { const r = Math.floor(k / C), c = k % C, on = lit(k); return <g key={k}>
      <rect x={g.px(c) + 3} y={g.py(r) + 3} width={g.cs - 6} height={g.cs - 6} rx="5" fill={on ? cols[rws.indexOf(r) % 2] : "#fff"} stroke={on ? BLUE : "#94a3b8"} strokeWidth="2" strokeDasharray={on ? undefined : "6 5"} />
      {!rows && on && <T x={g.px(c) + g.cs / 2} y={g.py(r) + g.cs / 2} s={fs} c="#1e3a8a">{order.indexOf(k) + 1}</T>}
    </g>; })}
    {rows && rws.map((r, i) => i < rDone && <g key={r}>
      <T x={g.px(Math.min(...cells.filter((k) => Math.floor(k / C) === r).map((k) => k % C))) - 34} y={g.py(r) + g.cs / 2} s={Math.min(28, g.cs * 0.5)} c={TEAL}>{(i + 1) * per}</T>
    </g>)}
    <g opacity={ease((u - 0.02) / 0.05)}>
      <rect x={1232} y={126} width={56} height={56} rx="6" fill="#93c5fd" stroke={BLUE} strokeWidth="3" />
      <T x={1260} y={206} s={22} c="#475569" ltr={false}>وحدةٌ مربّعةٌ واحدة</T>
      <rect x={1110} y={240} width={300} height={84} rx="22" fill="#eff6ff" stroke={BLUE} strokeWidth="4" />
      <T x={1260} y={282} s={34} c={BLUE} ltr={false}>{rows ? `الصفوف: ${iso(String(rDone))}` : `أعدُّ: ${iso(String(shownN))}`}</T>
    </g>
    {rows && <T x={1260} y={372} s={44} c={INK} o={res}>{`${rws.length} × ${per} = ${N}`}</T>}
    <g opacity={res} transform={rows ? "translate(0 52)" : undefined}>
      <rect x={1080} y={360} width={360} height={84} rx="22" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={1260} y={402} s={28} c={GREEN} ltr={false}>{`المساحةُ = ${units(N, true)}`}</T>
    </g>
    {rows ? <g opacity={ease((u - 0.8) / 0.06)}>
      <rect x={1090} y={530} width={340} height={86} rx="26" fill={TEAL} />
      <T x={1260} y={556} s={22} c="#fff" ltr={false}>أضربُ عددَ الصفوف</T>
      <T x={1260} y={590} s={22} c="#fff" ltr={false}>في عددِ مربّعاتِ الصفّ</T>
    </g> : <Pill x={1260} y={530} w={340} h={50} fill={TEAL} fs={22} o={ease((u - 0.8) / 0.06)}>أعدُّ المربّعاتِ داخلَ الشكل</Pill>}
  </g>;
}

/* ---------------------------------------------------------------- poly */
const inside = (x: number, y: number, P: [number, number][]) => P.reduce((ins, [xi, yi], i) => {
  const [xj, yj] = P[(i + P.length - 1) % P.length];
  return (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi ? !ins : ins;
}, false);
function Poly({ pts, sides, unit, u }: { pts: [number, number][]; sides: number[]; unit: string; u: number }) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mnx = Math.min(...xs), mny = Math.min(...ys), w = Math.max(...xs) - mnx || 1, h = Math.max(...ys) - mny || 1;
  const sc = Math.min(760 / w, 270 / h), ox = 800 - (w * sc) / 2, oy = 168 + (270 - h * sc) / 2;
  const P = pts.map(([x, y]) => [ox + (x - mnx) * sc, oy + (y - mny) * sc] as [number, number]), n = P.length, L = sides.reduce((a, b) => a + b, 0);
  const seg = P.map((p, i) => Math.hypot(P[(i + 1) % n][0] - p[0], P[(i + 1) % n][1] - p[1])), tot = seg.reduce((a, b) => a + b, 0), walk = clamp((u - 0.08) / 0.46) * tot;
  let acc = 0, done = 0, bug = P[0];
  seg.forEach((s, i) => { if (walk >= acc) { const t = Math.min(1, (walk - acc) / s), [ax, ay] = P[i], [bx, by] = P[(i + 1) % n]; bug = [ax + (bx - ax) * t, ay + (by - ay) * t]; if (t >= 0.999) done = i + 1; } acc += s; });
  const lab = P.map(([ax, ay], i) => {
    const [bx, by] = P[(i + 1) % n], mx = (ax + bx) / 2, my = (ay + by) / 2, len = Math.hypot(bx - ax, by - ay) || 1;
    let nx = (by - ay) / len, ny = -(bx - ax) / len;
    if (inside(mx + nx * 12, my + ny * 12, P)) { nx = -nx; ny = -ny; }
    return [mx + nx * 40, my + ny * 30] as const;
  });
  const sum = `${sides.slice(0, done).join(" + ")}${done === n ? ` = ${L} ${unit}` : ""}`;
  return <g>
    <path d={`M ${P.map((p) => p.join(" ")).join(" L ")} Z`} fill="#dcfce7" />
    {P.map(([ax, ay], i) => { const [bx, by] = P[(i + 1) % n]; return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke={i < done ? ORANGE : INK} strokeWidth={i < done ? 9 : 5} strokeLinecap="round" />; })}
    {P.map((_, i) => { const s = `${sides[i]} ${unit}`, [x, y] = lab[i]; return <g key={"l" + i} opacity={i < done ? 1 : 0.0}>
      <rect x={x - tw(s, 24) / 2} y={y - 19} width={tw(s, 24)} height={38} rx="12" fill={ORANGE} />
      <T x={x} y={y} s={24} c="#fff">{s}</T>
    </g>; })}
    <text x={bug[0]} y={bug[1]} fontSize="44" textAnchor="middle" dominantBaseline="central" opacity={u > 0.06 && u < 0.58 ? 1 : 0}>🐞</text>
    <T x={800} y={552} s={38} c={INK} o={ease((u - 0.1) / 0.05)}>{sum}</T>
    <Pill x={800} y={608} w={520} h={46} fill={TEAL} fs={24} o={ease((u - 0.72) / 0.06)}>المحيطُ: مجموعُ أطوالِ الأضلاع</Pill>
  </g>;
}

export function Meas3Insert({ p, t, dur }: { p: Meas3Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "rep" ? <Rep n={p.n} big={p.big} small={p.small} f={p.f} e={p.e} nm={p.nm} u={u} />
      : p.kind === "gperim" ? <GPerim R={p.R} C={p.C} cells={p.cells} u={u} />
        : p.kind === "garea" ? <GArea R={p.R} C={p.C} cells={p.cells} rows={p.rows} u={u} />
          : <Poly pts={p.pts} sides={p.sides} unit={p.unit} u={u} />
  }</g>;
}
