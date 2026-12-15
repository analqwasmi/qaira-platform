"use client";
/* Geometry filmed as big inserts of a lesson film, animated by the film clock:
 *   gfig:     point, segment, ray and line drawn one after another, each with its name and what makes it different;
 *   asweep:   one arm of an angle turns from 0° to 180°, stopping at an acute, a right, an obtuse and a straight angle
 *             (g3: grade 3 has no degrees yet, so it stops at the obtuse angle and compares each one with the right angle);
 *   prot:     measuring an angle with a protractor (centre on the vertex, zero line on one arm, count from that zero),
 *             or drawing one (mode "draw": ray, protractor, a dot at the mark, the second arm);
 *   lpair:    parallel, intersecting and perpendicular lines side by side, with what marks each;
 *   fold:     shapes folded on a line: when the folded half lands on the other half the line is a line of symmetry;
 *   symlines: the lines of symmetry of shapes drawn one by one and counted;
 *   refl:     reflecting a shape on a grid: every square counted to the mirror line and the same count on the other side.
 * Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { useId, type ReactNode } from "react";
import { BLUE, clamp, ease, ORANGE, Panel, PINK, T, TEAL } from "./MulInsert";

export type GeoProp =
  | { kind: "gfig"; items: string[] }
  | { kind: "asweep"; g3?: boolean }
  | { kind: "prot"; deg: number; mode?: "measure" | "draw" }
  | { kind: "lpair"; items: string[]; g3?: boolean }
  | { kind: "fold"; items: { s: string; axis: "v" | "h" }[] }
  | { kind: "symlines"; items: string[] }
  | { kind: "refl"; w: number; h: number; axis: "v" | "h"; cells: [number, number][] };

export const INK = "#14213d", GREY = "#94a3b8", GREEN = "#16a34a", RED = "#dc2626", PURPLE = "#7c3aed";
export const Pill = ({ x, y, w, h = 48, fill, children, fs = 25, c = "#fff", ltr = false, o = 1 }: { x: number; y: number; w: number; h?: number; fill: string; children: string; fs?: number; c?: string; ltr?: boolean; o?: number }) => (
  <g opacity={o}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} /><T x={x} y={y} s={fs} c={c} ltr={ltr}>{children}</T></g>
);
const rad = (d: number) => (d * Math.PI) / 180;
const pol = (cx: number, cy: number, r: number, d: number) => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))] as const;
const Arrow = ({ x, y, d, c, s = 22 }: { x: number; y: number; d: number; c: string; s?: number }) => {
  const [x1, y1] = pol(x, y, -s, d - 28), [x2, y2] = pol(x, y, -s, d + 28);
  return <path d={`M ${x1} ${y1} L ${x} ${y} L ${x2} ${y2}`} fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />;
};
export const Dot = ({ x, y, c = INK, r = 11 }: { x: number; y: number; c?: string; r?: number }) => <circle cx={x} cy={y} r={r} fill={c} />;
/** columns right to left (the first item on the right) */
const colX = (n: number, i: number, w = 1200) => 800 + ((n - 1) / 2 - i) * (w / n);

/* ---------------------------------------------------------------- gfig */
const FIG: Record<string, [string, string]> = {
  point: ["النقطة", "موقعٌ محدّد"], segment: ["القطعةُ المستقيمة", "لها نقطتا نهاية"],
  ray: ["الشعاع", "له بدايةٌ، ويمتدُّ في اتّجاهٍ واحد"], line: ["المستقيم", "يمتدُّ في الاتّجاهين بلا نهاية"],
};
function GFig({ items, u }: { items: string[]; u: number }) {
  const n = items.length, span = 0.82 / n, W = Math.min(300, 1200 / n - 40);
  return <g>{items.map((k, i) => {
    const p = ease((u - 0.06 - i * span) / (span * 0.7)), cx = colX(n, i), y = 300, L = W * 0.8, x0 = cx - L / 2, x1 = x0 + L * p;
    const c = [ORANGE, BLUE, TEAL, PINK][i % 4];
    return <g key={k} opacity={p > 0 ? 1 : 0}>
      {k === "point" ? <><Dot x={cx} y={y} c={c} r={16 * p} /><T x={cx + 30} y={y - 34} s={34} c={c} ltr={false}>أ</T></> : <>
        <line x1={k === "ray" ? x0 : x0} y1={y} x2={x1} y2={y} stroke={c} strokeWidth="8" strokeLinecap="round" />
        {(k === "segment" || k === "ray") && <><Dot x={x0} y={y} c={c} /><T x={x0} y={y - 40} s={32} c={c} ltr={false}>أ</T></>}
        {k === "segment" && p > 0.95 && <><Dot x={x0 + L} y={y} c={c} /><T x={x0 + L} y={y - 40} s={32} c={c} ltr={false}>ب</T></>}
        {(k === "ray" || k === "line") && p > 0.95 && <Arrow x={x0 + L + 14} y={y} d={0} c={c} />}
        {k === "line" && p > 0.95 && <Arrow x={x0 - 14} y={y} d={180} c={c} />}
      </>}
      <g opacity={ease((p - 0.7) * 4)}>
        <T x={cx} y={400} s={Math.min(40, W * 0.13)} c={c} ltr={false}>{FIG[k]?.[0] ?? k}</T>
        <T x={cx} y={456} s={Math.min(24, W * 0.085)} c="#475569" ltr={false}>{FIG[k]?.[1] ?? ""}</T>
      </g>
    </g>;
  })}</g>;
}

/* ---------------------------------------------------------------- asweep */
const KIND = (a: number) => (a < 89.5 ? ["حادّة", "أقلُّ من 90°", GREEN] : a < 90.5 ? ["قائمة", "تساوي 90°", BLUE] : a < 179.5 ? ["منفرجة", "بين 90° و 180°", ORANGE] : ["مستقيمة", "تساوي 180°", PURPLE]) as [string, string, string];
const KIND3 = (a: number) => (a < 89.5 ? ["حادّة", "أصغرُ من القائمة", GREEN] : a < 90.5 ? ["قائمة", "مثلُ زاويةِ المربّع", BLUE] : ["منفرجة", "أكبرُ من القائمة", ORANGE]) as [string, string, string];
function ASweep({ u, g3 = false }: { u: number; g3?: boolean }) {
  const keys: [number, number][] = g3 ? [[0, 0], [0.1, 0], [0.24, 45], [0.4, 45], [0.52, 90], [0.7, 90], [0.82, 135], [1, 135]]
    : [[0, 0], [0.1, 0], [0.2, 45], [0.32, 45], [0.4, 90], [0.52, 90], [0.6, 135], [0.72, 135], [0.8, 180], [1, 180]];
  let a = 0;
  for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) { const [t0, a0] = keys[i - 1], [t1, a1] = keys[i]; a = a0 + (a1 - a0) * ease((u - t0) / (t1 - t0)); break; } else a = keys[i][1];
  const cx = 800, cy = 520, R = 300, [kx, ky] = pol(cx, cy, R, a), [name, note, col] = (g3 ? KIND3 : KIND)(a), r = 70;
  const [ax, ay] = pol(cx, cy, r, a), big = a > 180 ? 1 : 0;
  return <g>
    <path d={`M ${cx + r} ${cy} A ${r} ${r} 0 ${big} 0 ${ax} ${ay}`} fill="none" stroke={col} strokeWidth="7" />
    {Math.abs(a - 90) < 0.5 && <path d={`M ${cx + 44} ${cy} V ${cy - 44} H ${cx}`} fill="none" stroke={BLUE} strokeWidth="6" />}
    <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={INK} strokeWidth="9" strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={kx} y2={ky} stroke={col} strokeWidth="9" strokeLinecap="round" />
    <Dot x={cx} y={cy} c={INK} r={13} />
    <T x={cx} y={cy + 44} s={26} c="#475569" ltr={false}>الرأس</T>
    {/* grade 3: the name stands to the right, clear of the arm (it stands straight up at the right angle) */}
    <Pill x={g3 ? 1230 : 800} y={g3 ? 300 : 170} w={g3 ? 380 : 430} h={70} fill={col} fs={38}>{`زاويةٌ ${name}`}</Pill>
    <T x={g3 ? 1230 : 800} y={g3 ? 372 : 238} s={30} c={col} ltr={false}>{note}</T>
    {g3 ? <path d={`M ${cx} ${cy} L ${cx} ${cy - R}`} stroke={BLUE} strokeWidth="4" strokeDasharray="14 12" opacity={a > 0.5 ? 0.55 : 0} />
      : <T x={1250} y={330} s={84} c={col}>{`${Math.round(a)}°`}</T>}
    {(g3 ? ["حادّة", "قائمة", "منفرجة"] as const : ["حادّة", "قائمة", "منفرجة", "مستقيمة"] as const).map((k, i) => {
      const reached = [45, 90, 135, 180][i] <= a + 0.5, c = [GREEN, BLUE, ORANGE, PURPLE][i];
      return <Pill key={k} x={330} y={300 + i * 62} w={230} h={50} fill={reached ? c : "#e2e8f0"} c={reached ? "#fff" : GREY} fs={26}>{k}</Pill>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- prot */
function Protractor({ cx, cy, r, o = 1, hiOuter = false }: { cx: number; cy: number; r: number; o?: number; hiOuter?: boolean }) {
  const ticks: ReactNode[] = [];
  for (let d = 0; d <= 180; d += 5) {
    const big = d % 10 === 0, [x1, y1] = pol(cx, cy, r, d), [x2, y2] = pol(cx, cy, r - (big ? 24 : 13), d);
    ticks.push(<line key={"t" + d} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1e3a8a" strokeWidth={big ? 3 : 2} />);
    if (big) {
      const [ox, oy] = pol(cx, cy, r - 44, d), [ix, iy] = pol(cx, cy, r - 80, d);
      ticks.push(<T key={"o" + d} x={ox} y={oy} s={20} c={hiOuter ? "#1d4ed8" : "#1e3a8a"} w={hiOuter ? 900 : 700}>{d}</T>);
      ticks.push(<T key={"i" + d} x={ix} y={iy} s={16} c="#64748b" w={600}>{180 - d}</T>);
    }
  }
  return <g opacity={o}>
    <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`} fill="#dbeafe" opacity=".72" stroke="#3b82f6" strokeWidth="4" />
    {ticks}
    <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#1e3a8a" strokeWidth="3" />
    <circle cx={cx} cy={cy} r="9" fill="none" stroke="#1e3a8a" strokeWidth="3" />
  </g>;
}
function Prot({ deg, mode = "measure", u }: { deg: number; mode?: "measure" | "draw"; u: number }) {
  const cx = 760, cy = 590, r = 330, draw = mode === "draw";
  const arms = draw ? 1 : ease(u / 0.12), place = ease((u - (draw ? 0.14 : 0.12)) / 0.18), zero = ease((u - 0.34) / 0.1);
  const sweep = clamp((u - (draw ? 0.42 : 0.46)) / 0.3), cur = deg * ease(sweep), dot = ease((u - 0.72) * 8);
  const arm2 = draw ? ease((u - 0.76) / 0.12) : arms, done = ease((u - 0.86) * 7);
  const [x2, y2] = pol(cx, cy, r + 70, deg), [px, py] = pol(cx, cy, r - 30, cur), [mx, my] = pol(cx, cy, r + 6, deg);
  const steps = draw ? ["① أرسمُ شعاعاً", "② أضعُ المنقلة", `③ نقطةٌ عندَ ${deg}°`, "④ أصلُ الرأسَ بالنقطة"] : ["① المركزُ على الرأس", "② الصفرُ على الضلع", "③ أعدُّ من الصفر", `④ أقرأ: ${deg}°`];
  const stepAt = draw ? (u < 0.14 ? 0 : u < 0.42 ? 1 : u < 0.76 ? 2 : 3) : (u < 0.34 ? 0 : u < 0.46 ? 1 : u < 0.8 ? 2 : 3);
  const kind = KIND(deg);
  return <g>
    <Protractor cx={cx} cy={cy - (1 - place) * 160} r={r} o={place * (draw && u > 0.8 ? 0.55 : 1)} hiOuter={sweep > 0} />
    {zero > 0 && <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={ORANGE} strokeWidth="10" opacity={0.5 * zero * (u < 0.5 ? 1 : 0.4)} strokeLinecap="round" />}
    <line x1={cx} y1={cy} x2={cx + (r + 90) * (draw ? ease(u / 0.12) : arms)} y2={cy} stroke={INK} strokeWidth="8" strokeLinecap="round" />
    {arm2 > 0 && <line x1={cx} y1={cy} x2={cx + (x2 - cx) * arm2} y2={cy + (y2 - cy) * arm2} stroke={draw ? ORANGE : INK} strokeWidth="8" strokeLinecap="round" />}
    <Dot x={cx} y={cy} c={INK} r={12} />
    {sweep > 0 && <><path d={`M ${cx + r - 30} ${cy} A ${r - 30} ${r - 30} 0 0 0 ${px} ${py}`} fill="none" stroke={ORANGE} strokeWidth="9" strokeLinecap="round" opacity=".85" />
      <circle cx={px} cy={py} r="13" fill={ORANGE} /></>}
    {draw && <circle cx={mx} cy={my} r="13" fill={PINK} opacity={dot} />}
    {steps.map((s, i) => <Pill key={i} x={1290} y={180 + i * 64} w={300} h={50} fill={i === stepAt ? ORANGE : i < stepAt ? "#ffe8d6" : "#f1f5f9"} c={i === stepAt ? "#fff" : i < stepAt ? ORANGE : GREY} fs={24}>{s}</Pill>)}
    <T x={1290} y={470} s={78} c={ORANGE}>{`${Math.round(cur)}°`}</T>
    <g opacity={done}><Pill x={1290} y={548} w={300} h={50} fill={kind[2]} fs={26}>{`زاويةٌ ${kind[0]}`}</Pill></g>
    {!draw && <g opacity={done}><Pill x={310} y={200} w={300} h={50} fill="#fde8ec" c={RED} fs={22}>{`ليستْ ${180 - deg}°: تدريجٌ آخر ❌`}</Pill></g>}
  </g>;
}

/* ---------------------------------------------------------------- lpair */
const LP: Record<string, [string, string]> = { parallel: ["متوازيان", "لا يلتقيان، والبُعدُ ثابت"], cross: ["متقاطعان", "يلتقيان في نقطةٍ واحدة"], perp: ["متعامدان", "يتقاطعان بزاويةٍ قائمة"] };
function LPair({ items, u, g3 = false }: { items: string[]; u: number; g3?: boolean }) {
  const n = items.length, span = 0.84 / n;
  return <g>{items.map((k, i) => {
    const p = ease((u - 0.05 - i * span) / (span * 0.6)), m = ease((u - 0.05 - i * span - span * 0.6) / (span * 0.3)), cx = colX(n, i), cy = 320, L = 150, c = [BLUE, ORANGE, TEAL][i % 3];
    const seg = (a: number, dx: number, dy: number) => { const [x1, y1] = pol(cx + dx, cy + dy, -L * p, a), [x2, y2] = pol(cx + dx, cy + dy, L * p, a); return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth="8" strokeLinecap="round" />; };
    return <g key={k} opacity={p > 0 ? 1 : 0}>
      {k === "parallel" && <>{seg(20, 0, -50)}{seg(20, 0, 50)}
        <g opacity={m}>{[-70, 0, 70].map((t) => { const [x, y] = pol(cx, cy - 50, t, 20), [x3, y3] = pol(cx, cy + 50, t, 20); return <line key={t} x1={x} y1={y} x2={x3} y2={y3} stroke={GREY} strokeWidth="3" strokeDasharray="7 6" />; })}
          <Arrow x={pol(cx, cy - 50, 24, 20)[0]} y={pol(cx, cy - 50, 24, 20)[1]} d={20} c={c} s={18} /><Arrow x={pol(cx, cy + 50, 24, 20)[0]} y={pol(cx, cy + 50, 24, 20)[1]} d={20} c={c} s={18} /></g></>}
      {k === "cross" && <>{seg(25, 0, 0)}{seg(140, 0, 0)}<g opacity={m}><circle cx={cx} cy={cy} r="15" fill={PINK} /></g></>}
      {k === "perp" && <>{seg(0, 0, 0)}{seg(90, 0, 0)}<g opacity={m}><path d={`M ${cx + 36} ${cy} V ${cy - 36} H ${cx}`} fill="none" stroke={PINK} strokeWidth="5" />{!g3 && <T x={cx + 66} y={cy - 58} s={28} c={PINK}>90°</T>}</g></>}
      <g opacity={m}>
        <T x={cx} y={505} s={40} c={c} ltr={false}>{`مستقيمان ${LP[k][0]}`}</T>
        <T x={cx} y={560} s={25} c="#475569" ltr={false}>{LP[k][1]}</T>
      </g>
    </g>;
  })}</g>;
}

/* ---------------------------------------------------------------- fold / symlines */
type Shape = { el: (c: string) => ReactNode; sym: string };
const SHAPES: Record<string, Shape> = {
  house: { sym: "v", el: (c) => <g fill="none" stroke={c} strokeWidth="9" strokeLinejoin="round"><path d="M-95 110 V-20 L0 -115 L95 -20 V110 Z" /><path d="M-25 110 V40 H25 V110" /><rect x="-75" y="0" width="34" height="34" /><rect x="41" y="0" width="34" height="34" /></g> },
  lantern: { sym: "v", el: (c) => <g fill="none" stroke={c} strokeWidth="9" strokeLinejoin="round"><path d="M0 -120 L-30 -80 H30 Z" /><path d="M-30 -80 L-70 -20 V60 L-30 100 H30 L70 60 V-20 L30 -80" /><path d="M-30 100 L0 125 L30 100" /><path d="M-70 -20 H70 M-70 60 H70" /></g> },
  A: { sym: "v", el: (c) => <path d="M-80 110 L0 -110 L80 110 M-45 25 H45" fill="none" stroke={c} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /> },
  H: { sym: "vh", el: (c) => <path d="M-70 -110 V110 M70 -110 V110 M-70 0 H70" fill="none" stroke={c} strokeWidth="26" strokeLinecap="round" /> },
  B: { sym: "h", el: (c) => <path d="M-60 -110 V110 H15 C95 110 95 0 15 0 H-60 M15 0 C95 0 95 -110 15 -110 H-60" fill="none" stroke={c} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" /> },
  F: { sym: "", el: (c) => <path d="M60 -110 H-55 V110 M-55 0 H35" fill="none" stroke={c} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" /> },
  M: { sym: "v", el: (c) => <path d="M-85 110 V-110 L0 25 L85 -110 V110" fill="none" stroke={c} strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" /> },
  rect: { sym: "vh", el: (c) => <rect x="-130" y="-80" width="260" height="160" fill="none" stroke={c} strokeWidth="9" /> },
  square: { sym: "vhd", el: (c) => <rect x="-95" y="-95" width="190" height="190" fill="none" stroke={c} strokeWidth="9" /> },
  circle: { sym: "o", el: (c) => <circle r="105" fill="none" stroke={c} strokeWidth="9" /> },
  tri: { sym: "t", el: (c) => <path d="M0 -110 L110 80 H-110 Z" fill="none" stroke={c} strokeWidth="9" strokeLinejoin="round" /> },
  pent: { sym: "p", el: (c) => <path d={[...Array(5)].map((_, i) => { const [x, y] = pol(0, 0, 112, 90 + i * 72); return `${i ? "L" : "M"} ${x} ${y}`; }).join(" ") + " Z"} fill="none" stroke={c} strokeWidth="9" strokeLinejoin="round" /> },
};
function Fold({ items, u }: { items: { s: string; axis: "v" | "h" }[]; u: number }) {
  const n = items.length, span = 0.86 / n, id = "fold" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return <g>{items.map(({ s, axis }, i) => {
    const sh = SHAPES[s] ?? SHAPES.house, ok = sh.sym.includes(axis), c = [BLUE, ORANGE, TEAL, PINK][i % 4];
    const f = ease((u - 0.06 - i * span - span * 0.25) / (span * 0.5)), k = 1 - 2 * f, res = ease((u - 0.06 - i * span - span * 0.78) * 12);
    const cx = colX(n, i), cy = 330, sc = Math.min(1, (1200 / n - 60) / 280);
    const show = ease((u - 0.06 - i * span) / (span * 0.2));
    return <g key={i} opacity={show}>
      <defs>
        <clipPath id={`${id}-${i}-a`}>{axis === "v" ? <rect x="0" y="-200" width="200" height="400" /> : <rect x="-200" y="0" width="400" height="200" />}</clipPath>
        <clipPath id={`${id}-${i}-b`}>{axis === "v" ? <rect x="-200" y="-200" width="200" height="400" /> : <rect x="-200" y="-200" width="400" height="200" />}</clipPath>
      </defs>
      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        <g clipPath={`url(#${id}-${i}-a)`}>{sh.el(c)}</g>
        <g transform={axis === "v" ? `scale(${k} 1)` : `scale(1 ${k})`} opacity={1 - 0.35 * f}><g clipPath={`url(#${id}-${i}-b)`}>{sh.el(res > 0.5 && !ok ? RED : c)}</g></g>
        {axis === "v" ? <line x1="0" y1="-150" x2="0" y2="150" stroke={PINK} strokeWidth="5" strokeDasharray="14 10" /> : <line x1="-150" y1="0" x2="150" y2="0" stroke={PINK} strokeWidth="5" strokeDasharray="14 10" />}
      </g>
      <g opacity={res}>
        <circle cx={cx} cy={530} r="32" fill={ok ? GREEN : RED} /><T x={cx} y={532} s={38} c="#fff">{ok ? "✓" : "✗"}</T>
        <T x={cx} y={590} s={24} c={ok ? GREEN : RED} ltr={false}>{ok ? "خطُّ تماثل" : "ليس خطَّ تماثل"}</T>
      </g>
    </g>;
  })}</g>;
}
const AXES: Record<string, number[]> = { v: [90], h: [0], vh: [90, 0], vhd: [90, 0, 45, 135], t: [90, 30, 150], p: [90, 18, 162, 126, 54], o: [90, 0, 45, 135, 22.5, 67.5, 112.5, 157.5] };
const SYM_NAME: Record<string, string> = { rect: "المستطيل", square: "المربّع", circle: "الدائرة", tri: "المثلّثُ المتطابقُ الأضلاع", pent: "الخماسيُّ المنتظم", A: "A", H: "H", B: "B", F: "F", M: "M", house: "البيت", lantern: "الفانوس" };
function SymLines({ items, u }: { items: string[]; u: number }) {
  const n = items.length, span = 0.86 / n;
  return <g>{items.map((s, i) => {
    const sh = SHAPES[s] ?? SHAPES.rect, ax = AXES[sh.sym] ?? [], cx = colX(n, i), cy = 320, c = [BLUE, ORANGE, TEAL, PINK, PURPLE][i % 5];
    const show = ease((u - 0.05 - i * span) / (span * 0.15)), each = (span * 0.7) / Math.max(1, ax.length);
    const drawn = ax.map((_, j) => ease((u - 0.05 - i * span - span * 0.15 - j * each) / (each * 0.8)));
    const count = drawn.filter((d) => d > 0.5).length, sc = Math.min(0.95, (1200 / n - 50) / 280);
    return <g key={i} opacity={show}>
      <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
        {sh.el(c)}
        {ax.map((a, j) => { const [x1, y1] = pol(0, 0, -150, a), [x2, y2] = pol(0, 0, 150 * drawn[j] * 2 - 150, a); return drawn[j] > 0 ? <line key={j} x1={x1} y1={y1} x2={x2} y2={y2} stroke={PINK} strokeWidth="5" strokeDasharray="12 9" /> : null; })}
      </g>
      <T x={cx} y={505} s={Math.min(32, (1200 / n) * 0.1)} c={c} ltr={false}>{SYM_NAME[s] ?? s}</T>
      <Pill x={cx} y={565} w={Math.min(250, 1200 / n - 30)} h={50} fill={c} fs={26}>{sh.sym === "o" && count === ax.length ? "عددٌ لا نهائيّ" : `${count} ${count === 1 ? "خطّ" : "خطوط"}`}</Pill>
    </g>;
  })}</g>;
}

/* ---------------------------------------------------------------- refl */
function Refl({ w, h, axis, cells, u }: { w: number; h: number; axis: "v" | "h"; cells: [number, number][]; u: number }) {
  const C = Math.min(62, 1000 / w, 440 / h), X0 = 800 - (w * C) / 2, Y0 = 150;
  const order = [...cells].sort((a, b) => (axis === "v" ? b[1] - a[1] || a[0] - b[0] : b[0] - a[0] || a[1] - b[1]));
  const per = 0.72 / Math.max(1, order.length);
  const img = ([r, c]: [number, number]): [number, number] => (axis === "v" ? [r, w - 1 - c] : [h - 1 - r, c]);
  const ctr = ([r, c]: [number, number]) => [X0 + (c + 0.5) * C, Y0 + (r + 0.5) * C] as const;
  const cur = Math.floor((u - 0.12) / per);
  return <g>
    {[...Array(w * h)].map((_, k) => <rect key={k} x={X0 + (k % w) * C} y={Y0 + Math.floor(k / w) * C} width={C} height={C} fill="#fff" stroke="#cbd5e1" strokeWidth="2" />)}
    {cells.map(([r, c], k) => <rect key={"o" + k} x={X0 + c * C + 3} y={Y0 + r * C + 3} width={C - 6} height={C - 6} rx="8" fill={BLUE} opacity=".85" />)}
    {order.map((cell, k) => {
      const p = ease((u - 0.12 - k * per) / (per * 0.8)); if (p <= 0) return null;
      const [ir, ic] = img(cell);
      return <rect key={"i" + k} x={X0 + ic * C + 3} y={Y0 + ir * C + 3} width={C - 6} height={C - 6} rx="8" fill={ORANGE} opacity={0.88 * p} />;
    })}
    {axis === "v" ? <line x1={X0 + (w / 2) * C} y1={Y0 - 16} x2={X0 + (w / 2) * C} y2={Y0 + h * C + 16} stroke={PINK} strokeWidth="7" strokeDasharray="16 10" />
      : <line x1={X0 - 16} y1={Y0 + (h / 2) * C} x2={X0 + w * C + 16} y2={Y0 + (h / 2) * C} stroke={PINK} strokeWidth="7" strokeDasharray="16 10" />}
    {cur >= 0 && cur < order.length && (() => {
      const cell = order[cur], [x1, y1] = ctr(cell), [x2, y2] = ctr(img(cell)), d = axis === "v" ? w / 2 - 1 - cell[1] : h / 2 - 1 - cell[0];
      const mx = axis === "v" ? X0 + (w / 2) * C : x1, my = axis === "v" ? y1 : Y0 + (h / 2) * C;
      return <g>
        <rect x={x1 - C / 2} y={y1 - C / 2} width={C} height={C} fill="none" stroke={INK} strokeWidth="5" rx="8" />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="4" strokeDasharray="8 7" />
        <Pill x={(x1 + mx) / 2} y={(y1 + my) / 2 - (axis === "v" ? C * 0.75 : 0)} w={70} h={42} fill={INK} fs={26} ltr>{String(d)}</Pill>
        <Pill x={(x2 + mx) / 2} y={(y2 + my) / 2 - (axis === "v" ? C * 0.75 : 0)} w={70} h={42} fill={ORANGE} fs={26} ltr>{String(d)}</Pill>
      </g>;
    })()}
    <g opacity={ease((u - 0.88) * 8)}><Pill x={800} y={Y0 + h * C + 56} w={620} h={50} fill={GREEN} fs={25}>كلُّ مربّعٍ وصورتُه على البُعدِ نفسِه من الخطّ</Pill></g>
  </g>;
}

export function GeoInsert({ p, t, dur }: { p: GeoProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.85));
  return <g><Panel />{
    p.kind === "gfig" ? <GFig items={p.items} u={u} /> : p.kind === "asweep" ? <ASweep u={u} g3={p.g3} /> : p.kind === "prot" ? <Prot deg={p.deg} mode={p.mode} u={u} />
      : p.kind === "lpair" ? <LPair items={p.items} u={u} g3={p.g3} /> : p.kind === "fold" ? <Fold items={p.items} u={u} /> : p.kind === "symlines" ? <SymLines items={p.items} u={u} />
        : <Refl w={p.w} h={p.h} axis={p.axis} cells={p.cells} u={u} />
  }</g>;
}
