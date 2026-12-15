"use client";
/* Grade 3 social studies filmed as big inserts of a lesson film (same frame and clock as SciInsert.tsx):
 *   hub:     a centre (my family, my school, my homeland…) and its duties or services on spokes round it, one by one;
 *   house:   a house cut open (kitchen, bedroom, sitting room, entrance); each duty lights up in its room (r 0–3);
 *   do:      behaviour cards, each stamped right (green tick) or wrong (red cross);
 *   queue:   a bakery queue: a child pushes in, goes back to the end, then everyone is served in turn;
 *   places:  side-by-side scenes (home, school, street, market, library, park), each with its rules ticked in;
 *   award:   the King's fitness award: an hour a day, five days a week, six weeks, then the test and the prizes;
 *   flag:    "revolt" the Great Arab Revolt banner becomes Jordan's flag; "colors" what each colour, the red triangle
 *            and the star stand for; "star" the seven points counted;
 *   nature:  Jordan's natural symbols drawn: "iris" the black iris, "oryx" the Arabian oryx;
 *   ftree:   a family tree: parents joined, their children below (cards and emoji only, never a likeness).
 * Social studies counts in Arabic-Indic digits like the book. Drawn in SVG on the 1600 × 900 set (panel y 100–640). */
import type React from "react";
import { BLUE, clamp, ease, ORANGE, Panel, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { Arrow, at, Lbl, lerp, YEL } from "./SciInsert2";

type ET = { e: string; t: string; s?: string };
type PlaceKey = "home" | "school" | "street" | "market" | "library" | "park";
export type SocG3Prop =
  | { kind: "hub"; c: ET; items: ET[]; title?: string }
  | { kind: "house"; items: { r: number; e: string; t: string }[]; title?: string }
  | { kind: "do"; items: { e: string; t: string; ok: boolean }[]; title?: string; cols?: number }
  | { kind: "queue" }
  | { kind: "places"; items: { p: PlaceKey; rules: string[] }[] }
  | { kind: "award" }
  | { kind: "flag"; phase: "revolt" | "colors" | "star" }
  | { kind: "nature"; phase: "iris" | "oryx" }
  | { kind: "ftree"; top: ET[]; kids: ET[]; title?: string };
export const SOCG3_KINDS = ["hub", "house", "do", "queue", "places", "award", "flag", "nature", "ftree"];

const PINK = "#db2777", BROWN = "#92400e";
const COLS = [ORANGE, BLUE, TEAL, PURPLE, PINK, "#65a30d", "#0891b2", "#b45309"];
const AR = (n: number | string) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);
/** visible length: Arabic short vowels and shadda take no width */
const vis = (s: string) => s.replace(/[\u064B-\u0652\u0670]/g, "").length;
const fitw = (s: string, w: number, max: number) => Math.min(max, w / (vis(s) * 0.52 + 0.6));
const Note = ({ text, y = 606, fill = GREEN, o = 1 }: { text: string; y?: number; fill?: string; o?: number }) =>
  <Pill x={800} y={y} w={Math.max(420, text.length * 13.5 + 70)} h={44} fill={fill} fs={23} o={o}>{text}</Pill>;
const Clip = ({ id, children }: { id: string; children: React.ReactNode }) => <g>
  <defs><clipPath id={id}><rect x={170} y={118} width={1260} height={504} rx="26" /></clipPath></defs>
  <g clipPath={`url(#${id})`}>{children}</g>
</g>;
/** split a sentence into lines of at most n characters */
function wrap(s: string, n: number): string[] {
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) { if (cur && (cur + " " + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out;
}
/** a white card: emoji on the right, text running leftwards (or emoji on top when tall) */
function Chip({ x, y, it, c, o, hot = false, w: w0 }: { x: number; y: number; it: ET; c: string; o: number; hot?: boolean; w?: number }) {
  if (o <= 0) return null;
  const L = vis(it.t), w = w0 ?? Math.min(360, Math.max(230, L * 15 + 110, it.s ? vis(it.s) * 11 + 110 : 0)), s = 0.85 + 0.15 * ease(o);
  // a long name goes on two lines rather than shrinking
  let lines = [it.t], fs = fitw(it.t, w - 92, 26);
  if (fs < 21 && !it.s) { lines = wrap(it.t, Math.ceil(it.t.length / 2) + 2).slice(0, 2); fs = Math.min(...lines.map((l) => fitw(l, w - 92, 24))); }
  const h = it.s ? 88 : lines.length > 1 ? 92 : 72;
  return <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="20" fill="#fff" stroke={c} strokeWidth={hot ? 6 : 3.5} />
    <Emo x={w / 2 - 38} y={0} s={42}>{it.e}</Emo>
    {lines.map((l, k) => <T key={k} x={-28} y={(it.s ? -15 : 0) + (k - (lines.length - 1) / 2) * fs * 1.25} s={fs} c={INK} ltr={false}>{l}</T>)}
    {it.s && <T x={-28} y={20} s={fitw(it.s, w - 92, 19)} c="#475569" w={700} ltr={false}>{it.s}</T>}
  </g>;
}

/* ---------------------------------------------------------------- hub */
function Hub({ c, items, title, u, t }: { c: ET; items: ET[]; title?: string; u: number; t: number }) {
  const n = items.length, cx = 800, cy = 352, rx = n > 6 ? 455 : 440, ry = 172, span = 0.8 / n;
  const cw = n > 6 ? 280 : n > 4 ? 320 : 350, lw = Math.max(170, c.t.length * 14 + 50);
  const pos = items.map((_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; let x = cx + rx * Math.cos(a); const y = cy + ry * Math.sin(a);
    // keep a chip clear of the centre's name under the circle
    if (Math.abs(y - (cy + 106)) < 66 && Math.abs(x - cx) < cw / 2 + lw / 2 + 12) x = cx + (x >= cx ? 1 : -1) * (cw / 2 + lw / 2 + 16);
    return [x, y] as const; });
  const cur = Math.min(n - 1, Math.floor((u - 0.06) / span));
  return <g>
    {items.map((it, i) => {
      const a0 = 0.06 + i * span, g = clamp((u - a0) / (span * 0.35)), [x, y] = pos[i];
      return g > 0 && <line key={i} x1={cx} y1={cy} x2={lerp(cx, x, g)} y2={lerp(cy, y, g)} stroke={COLS[i % COLS.length]} strokeWidth="6" strokeDasharray="14 10" strokeDashoffset={-t * 30} opacity=".75" />;
    })}
    <g opacity={at(u, 0)}>
      <circle cx={cx} cy={cy} r={92 + 4 * Math.sin(t * 2)} fill={YEL} opacity=".35" />
      <circle cx={cx} cy={cy} r={82} fill="#fff" stroke={GREEN} strokeWidth="6" />
      <Emo x={cx} y={cy - 4} s={74}>{c.e}</Emo>
      <Pill x={cx} y={cy + 106} w={Math.max(170, c.t.length * 14 + 50)} h={42} fill={GREEN} fs={22}>{c.t}</Pill>
    </g>
    {items.map((it, i) => { const a0 = 0.06 + i * span, o = at(u, a0 + span * 0.3, 0.05), [x, y] = pos[i];
      return <Chip key={i} x={x} y={y} it={it} c={COLS[i % COLS.length]} o={o} hot={i === cur && u < 0.9} w={n > 6 ? 280 : n > 4 ? 320 : undefined} />; })}
    {title && <Note text={title} o={at(u, 0.88)} />}
  </g>;
}

/* ---------------------------------------------------------------- house */
const ROOMS = [
  { n: "المطبخ", x: 800, y: 232, bg: "#fef3c7" },
  { n: "غرفةُ النوم", x: 430, y: 232, bg: "#dbeafe" },
  { n: "غرفةُ الجلوس", x: 800, y: 396, bg: "#fde7d9" },
  { n: "المدخل", x: 430, y: 396, bg: "#dcfce7" },
];
const RW = 370, RH = 164;
function Furniture({ r }: { r: number }) {
  const { x, y } = ROOMS[r];
  if (r === 0) return <g>
    <rect x={x + 18} y={y + 104} width={RW - 36} height={56} fill="#b45309" /><rect x={x + 18} y={y + 98} width={RW - 36} height={10} fill="#78350f" />
    <rect x={x + RW - 80} y={y + 36} width={58} height={124} rx="6" fill="#e5e7eb" stroke="#94a3b8" strokeWidth="3" /><line x1={x + RW - 80} y1={y + 86} x2={x + RW - 22} y2={y + 86} stroke="#94a3b8" strokeWidth="3" />
    <rect x={x + 40} y={y + 22} width={80} height={56} rx="6" fill="#bae6fd" stroke="#fff" strokeWidth="5" />
  </g>;
  if (r === 1) return <g>
    <rect x={x + 40} y={y + 100} width={190} height={46} rx="8" fill="#93c5fd" /><rect x={x + 30} y={y + 84} width={16} height={72} rx="4" fill={BROWN} />
    <rect x={x + 52} y={y + 88} width={46} height={20} rx="8" fill="#fff" /><rect x={x + 32} y={y + 146} width={204} height={12} fill={BROWN} />
    <rect x={x + RW - 120} y={y + 26} width={74} height={56} rx="6" fill="#bae6fd" stroke="#fff" strokeWidth="5" />
    <rect x={x + RW - 110} y={y + 112} width={70} height={46} rx="6" fill="#f59e0b" />
  </g>;
  if (r === 2) return <g>
    <rect x={x + 40} y={y + 96} width={200} height={54} rx="14" fill="#0f766e" /><rect x={x + 30} y={y + 80} width={30} height={70} rx="12" fill="#115e59" /><rect x={x + 220} y={y + 80} width={30} height={70} rx="12" fill="#115e59" />
    <rect x={x + RW - 120} y={y + 24} width={90} height={56} rx="6" fill="#1f2937" /><rect x={x + RW - 110} y={y + 120} width={80} height={10} fill={BROWN} />
  </g>;
  return <g>
    <rect x={x + 26} y={y + 34} width={70} height={RH - 34} rx="6" fill="#a16207" /><circle cx={x + 84} cy={y + 104} r={5} fill="#fde047" />
    <rect x={x + RW - 110} y={y + 120} width={80} height={36} rx="4" fill="#78716c" />
    <Emo x={x + RW - 70} y={y + 96} s={40}>🪴</Emo>
  </g>;
}
function House({ items, title, u, t }: { items: { r: number; e: string; t: string }[]; title?: string; u: number; t: number }) {
  const n = items.length, span = 0.82 / n, cnt = [0, 0, 0, 0], tot = [0, 0, 0, 0];
  items.forEach((it) => { tot[it.r]++; });
  const pos = items.map((it) => { const k = cnt[it.r]++, R = ROOMS[it.r], m = tot[it.r];
    return [R.x + RW / 2 + (m === 1 ? 0 : (k === 0 ? 92 : -92)), R.y + RH / 2 + 6] as const; });
  const cur = Math.min(n - 1, Math.floor((u - 0.06) / span));
  return <g>
    <rect x={170} y={118} width={1260} height={504} rx="26" fill="#e0f2fe" />
    <rect x={170} y={566} width={1260} height={56} rx="0" fill="#86efac" />
    <path d="M396 236 L800 126 L1204 236z" fill="#b91c1c" /><rect x={1040} y={150} width={44} height={60} fill="#7f1d1d" />
    {ROOMS.map((R, r) => <g key={r}><rect x={R.x} y={R.y} width={RW} height={RH} fill={R.bg} /><Furniture r={r} />
      <Pill x={R.x + RW / 2} y={R.y + 18} w={R.n.length * 12 + 40} h={28} fill="#475569" fs={16}>{R.n}</Pill></g>)}
    <rect x={430} y={232} width={740} height={328} fill="none" stroke="#7c2d12" strokeWidth="8" />
    <line x1={800} y1={232} x2={800} y2={560} stroke="#7c2d12" strokeWidth="6" /><line x1={430} y1={396} x2={1170} y2={396} stroke="#7c2d12" strokeWidth="6" />
    {items.map((it, i) => { const a0 = 0.06 + i * span, o = at(u, a0, 0.05), [x, y] = pos[i], hot = i === cur && u < 0.9, done = i < cur || u >= 0.9;
      if (o <= 0) return null;
      return <g key={i} opacity={o}>
        {hot && <circle cx={x} cy={y - 6} r={50 + 5 * Math.sin(t * 6)} fill={YEL} opacity=".45" />}
        <circle cx={x} cy={y - 6} r={40} fill="#fff" stroke={COLS[i % COLS.length]} strokeWidth="4" />
        <Emo x={x} y={y - 6} s={50}>{it.e}</Emo>
        {done && <Emo x={x + 34} y={y - 40} s={24}>✅</Emo>}
        <Pill x={x} y={y + 50} w={Math.min(172, it.t.length * 12 + 36)} h={32} fill={COLS[i % COLS.length]} fs={fitw(it.t, 158, 18)}>{it.t}</Pill>
      </g>; })}
    {title && <Note text={title} y={596} o={at(u, 0.88)} />}
  </g>;
}

/* ---------------------------------------------------------------- do: right or wrong */
function Do({ items, title, cols: c0, u, t }: { items: { e: string; t: string; ok: boolean }[]; title?: string; cols?: number; u: number; t: number }) {
  const n = items.length, cols = c0 ?? (n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : 4), rows = Math.ceil(n / cols), gap = 22;
  const top = title ? 182 : 140, W = (1180 - (cols - 1) * gap) / cols, H = Math.min(190, (600 - top - (rows - 1) * gap) / rows), span = 0.84 / n;
  return <g>
    {title && <Pill x={800} y={146} w={title.length * 14 + 80} h={44} fill={INK} fs={23} o={at(u, 0)}>{title}</Pill>}
    {items.map((it, i) => {
      const col = i % cols, row = Math.floor(i / cols), x = 1390 - col * (W + gap) - W, y = top + row * (H + gap);
      const a0 = 0.04 + i * span, o = at(u, a0, 0.05), st = clamp((u - a0 - span * 0.45) / 0.04), c = it.ok ? GREEN : RED;
      if (o <= 0) return null;
      const lines = wrap(it.t, Math.max(10, Math.floor((W - 30) / 15)));
      const fs = Math.min(26, (W - 30) / (Math.max(...lines.map((l) => l.length)) * 0.52 + 0.6));
      const sc = st > 0 ? 1 + 0.6 * (1 - ease(st)) : 0;
      return <g key={i} opacity={o}>
        <rect x={x} y={y} width={W} height={H} rx="20" fill={st > 0 ? (it.ok ? "#f0fdf4" : "#fef2f2") : "#fff"} stroke={st > 0 ? c : "#e4dcc8"} strokeWidth={st > 0 ? 5 : 3} />
        <Emo x={x + W / 2} y={y + H * 0.34} s={Math.min(54, H * 0.36)}>{it.e}</Emo>
        {lines.map((l, k) => <T key={k} x={x + W / 2} y={y + H * 0.66 + (k - (lines.length - 1) / 2) * fs * 1.2} s={fs} c={INK} ltr={false}>{l}</T>)}
        {st > 0 && <g transform={`translate(${x + 34} ${y + 32}) scale(${sc}) rotate(${-12 * (1 - st)})`}>
          <circle r={24} fill={c} /><text y={2} fontSize="28" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">{it.ok ? "✓" : "✗"}</text></g>}
        {st > 0 && !it.ok && <line x1={x + 18} y1={y + H - 16} x2={x + W - 18} y2={y + 16} stroke={RED} strokeWidth="4" opacity={0.18 + 0.05 * Math.sin(t * 4)} />}
      </g>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- queue */
const SHIRT = ["#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#0891b2"];
function Kid({ x, y, c, bob, girl = false, bread = 0, o = 1, flip = false }: { x: number; y: number; c: string; bob: number; girl?: boolean; bread?: number; o?: number; flip?: boolean }) {
  if (o <= 0) return null;
  return <g opacity={o} transform={`translate(${x} ${y + bob}) scale(${flip ? -1 : 1} 1)`}>
    <rect x={-16} y={-62} width={12} height={62} rx="5" fill="#1e3a8a" /><rect x={4} y={-62} width={12} height={62} rx="5" fill="#1e3a8a" />
    {girl ? <path d="M-28 -60 L-20 -142 L20 -142 L28 -60z" fill={c} /> : <rect x={-24} y={-142} width={48} height={84} rx="14" fill={c} />}
    <rect x={18} y={-132} width={12} height={58} rx="6" fill={c} transform="rotate(-14 24 -132)" />
    <circle cx={0} cy={-170} r={28} fill="#f1c27d" />
    <path d={girl ? "M-30 -168 Q-30 -204 0 -204 Q30 -204 30 -168 Q30 -150 34 -126 L22 -150 Q24 -178 0 -184 Q-24 -178 -22 -150 L-34 -126 Q-30 -150 -30 -168z" : "M-28 -172 Q-28 -202 0 -202 Q28 -202 28 -172 Q14 -186 -28 -172z"} fill="#3b2314" />
    <circle cx={12} cy={-172} r={3.5} fill={INK} /><path d="M8 -158 Q14 -154 20 -158" stroke={INK} strokeWidth="2.5" fill="none" />
    {bread > 0 && <g opacity={bread}><Emo x={36} y={-100} s={40}>🥖</Emo></g>}
  </g>;
}
function Queue({ u, t }: { u: number; t: number }) {
  const FRONT = 1050, STEP = 118, FY = 560, DY = 50;
  // served children walk to the front of the picture with their bread and stay there
  const served = clamp((u - 0.52) / 0.3) * 7;
  const slotX = (s: number) => FRONT - s * STEP;
  const doneX = (k: number) => 300 + k * 92;
  const place = (s: number, k: number) => {
    if (s >= 0) return { x: slotX(s), y: FY, walk: Math.abs(s - Math.round(s)) > 0.02 && s > 0, flip: false };
    const p = clamp(-s / 1.5);
    return { x: lerp(FRONT, doneX(k), ease(p)), y: FY + DY * p, walk: p > 0 && p < 1, flip: p > 0 && p < 1 };
  };
  const kids = [0, 1, 2, 3, 4].map((j) => {
    const s = j - served; const pl = place(s, j);
    const nudge = j === 0 ? -40 * at(u, 0.24) * (1 - at(u, 0.4)) : 0;
    return { ...pl, x: pl.x + nudge, bread: clamp(-s * 3), app: at(u, 0.02 + j * 0.03), j };
  });
  // the child who pushes in: runs to the front, is sent back to the end, then waits for his turn
  const iS = 5 - served;
  let ix: number, iy = FY, iflip = u > 0.38 && u < 0.5, iRun = (u > 0.18 && u < 0.32) || (u > 0.38 && u < 0.5);
  if (u < 0.18) ix = 260; else if (u < 0.32) ix = lerp(260, FRONT + 20, ease((u - 0.18) / 0.14)); else if (u < 0.38) ix = FRONT + 20; else if (u < 0.5) ix = lerp(FRONT + 20, slotX(5), ease((u - 0.38) / 0.12));
  else { const pl = place(iS, 5); ix = pl.x; iy = pl.y; iflip = pl.flip; iRun = pl.walk; }
  const order = [...kids].sort((a, b) => a.y - b.y);
  return <Clip id="g3-queue">
    <rect x={170} y={118} width={1260} height={504} fill="#e0f2fe" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={190 + i * 220} y={250 - (i % 2) * 40} width={160} height={320} fill={["#cbd5e1", "#e2e8f0"][i % 2]} />)}
    <rect x={170} y={560} width={1260} height={62} fill="#d6d3d1" /><rect x={170} y={556} width={1260} height={8} fill="#a8a29e" />
    {/* the bakery */}
    <rect x={1160} y={210} width={270} height={350} fill="#fef3c7" stroke="#92400e" strokeWidth="5" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${1160 + i * 45} 200 h45 v40 q-22.5 18 -45 0z`} fill={i % 2 ? "#fff" : "#dc2626"} />)}
    <rect x={1190} y={150} width={210} height={46} rx="10" fill="#92400e" /><T x={1295} y={174} s={24} c="#fff" ltr={false}>المخبز 🥖</T>
    <rect x={1170} y={420} width={250} height={60} fill="#b45309" /><Emo x={1230} y={400} s={34}>🥖</Emo><Emo x={1290} y={400} s={34}>🥖</Emo><Emo x={1350} y={402} s={34}>🍞</Emo>
    {order.filter((k) => k.y < FY + 1).map((k) => k.app > 0 && <Kid key={k.j} x={k.x} y={k.y} c={SHIRT[k.j]} girl={k.j % 2 === 1} bob={k.walk ? -Math.abs(Math.sin(t * 9)) * 8 : 0} bread={k.bread} o={k.app} flip={k.flip} />)}
    {u > 0.17 && iy < FY + 1 && <Kid x={ix} y={iy} c="#dc2626" bob={iRun ? -Math.abs(Math.sin(t * 14)) * 10 : 0} bread={clamp(-iS * 3)} flip={iflip} />}
    {order.filter((k) => k.y >= FY + 1).map((k) => <Kid key={k.j} x={k.x} y={k.y} c={SHIRT[k.j]} girl={k.j % 2 === 1} bob={k.walk ? -Math.abs(Math.sin(t * 9)) * 8 : 0} bread={k.bread} flip={k.flip} />)}
    {u > 0.17 && iy >= FY + 1 && <Kid x={ix} y={iy} c="#dc2626" bob={iRun ? -Math.abs(Math.sin(t * 14)) * 10 : 0} bread={clamp(-iS * 3)} flip={iflip} />}
    {u > 0.3 && u < 0.4 && <g opacity={at(u, 0.3, 0.02)}><circle cx={FRONT + 20} cy={300} r={36} fill={RED} /><text x={FRONT + 20} y={302} fontSize="44" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">✗</text></g>}
    <Lbl x={640} y={160} text="يتجاوزُ الدَّورَ: هذا ظلمٌ للآخرين" fill={RED} o={at(u, 0.26) * (1 - at(u, 0.4))} />
    <Lbl x={640} y={160} text="يعودُ إلى آخرِ الطابور" fill={ORANGE} o={at(u, 0.4) * (1 - at(u, 0.52))} />
    <Lbl x={640} y={160} text="كلٌّ يأخذُ دورَه" fill={TEAL} o={at(u, 0.54) * (1 - at(u, 0.86))} />
    <Note text="الالتزامُ بالدَّورِ يحقّقُ العدالةَ بينَ الجميع" y={160} o={at(u, 0.88)} />
  </Clip>;
}

/* ---------------------------------------------------------------- places and their rules */
const PLACE: Record<PlaceKey, string> = { home: "في البيت", school: "في المدرسة", street: "في الشارع", market: "في السوق", library: "في المكتبة", park: "في الحديقة" };
function Scene({ p, x, y, w, h, t }: { p: PlaceKey; x: number; y: number; w: number; h: number; t: number }) {
  const cx = x + w / 2;
  if (p === "home") return <g><rect x={x} y={y} width={w} height={h} fill="#fef3c7" /><rect x={x} y={y + h - 40} width={w} height={40} fill="#d6a46b" />
    <rect x={cx - 60} y={y + 26} width={120} height={80} rx="6" fill="#bae6fd" stroke="#fff" strokeWidth="6" /><Emo x={x + 40} y={y + 50} s={34}>🕰️</Emo>
    <Emo x={cx - 70} y={y + h - 62} s={44}>📚</Emo><Emo x={cx} y={y + h - 62} s={44}>⚽</Emo><Emo x={cx + 70} y={y + h - 62} s={44}>🛏️</Emo></g>;
  if (p === "school") return <g><rect x={x} y={y} width={w} height={h} fill="#e0f2fe" /><rect x={x} y={y + h - 30} width={w} height={30} fill="#86efac" />
    <rect x={cx - 110} y={y + 60} width={220} height={h - 90} fill="#c2410c" />{[0, 1, 2].map((i) => <rect key={i} x={cx - 92 + i * 66} y={y + 84} width={52} height={36} fill="#bae6fd" />)}
    <rect x={cx - 22} y={y + h - 80} width={44} height={50} fill="#7c2d12" /><line x1={cx + 120} y1={y + h - 30} x2={cx + 120} y2={y + 20} stroke="#64748b" strokeWidth="5" />
    <g transform={`translate(${cx + 122} ${y + 22})`}><rect width={60} height={13} fill="#111" /><rect y={13} width={60} height={13} fill="#fff" /><rect y={26} width={60} height={13} fill="#15803d" /><path d="M0 0 L30 19.5 L0 39z" fill="#dc2626" /></g></g>;
  if (p === "street") return <g><rect x={x} y={y} width={w} height={h} fill="#e0f2fe" />{[0, 1, 2].map((i) => <rect key={i} x={x + 10 + i * (w / 3)} y={y + 20 + (i % 2) * 24} width={w / 3 - 24} height={h} fill={["#cbd5e1", "#e2e8f0"][i % 2]} />)}
    <rect x={x} y={y + h - 92} width={w} height={22} fill="#a8a29e" /><rect x={x} y={y + h - 70} width={w} height={70} fill="#374151" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={cx - 70 + i * 30} y={y + h - 64} width={16} height={58} fill="#f8fafc" />)}
    <Emo x={x + w - 40} y={y + h - 110} s={40}>🚦</Emo></g>;
  if (p === "market") return <g><rect x={x} y={y} width={w} height={h} fill="#fff7ed" />
    {Array.from({ length: Math.ceil(w / 40) }, (_, i) => <path key={i} d={`M${x + i * 40} ${y} h40 v46 q-20 16 -40 0z`} fill={i % 2 ? "#fff" : "#16a34a"} />)}
    <rect x={x + 16} y={y + h - 70} width={w - 32} height={50} fill="#b45309" /><Emo x={cx - 70} y={y + h - 88} s={40}>🍎</Emo><Emo x={cx} y={y + h - 88} s={40}>🍊</Emo><Emo x={cx + 70} y={y + h - 88} s={40}>🍌</Emo></g>;
  if (p === "library") return <g><rect x={x} y={y} width={w} height={h} fill="#fef9c3" />
    {[0, 1, 2].map((r) => <g key={r}><rect x={x + 16} y={y + 30 + r * 52} width={w - 32} height={8} fill={BROWN} />
      {Array.from({ length: Math.floor((w - 40) / 18) }, (_, i) => <rect key={i} x={x + 20 + i * 18} y={y + 30 + r * 52 - 36 - (i % 3) * 3} width={14} height={36 + (i % 3) * 3} fill={COLS[(i + r) % COLS.length]} />)}</g>)}
    <Emo x={cx} y={y + h - 28} s={36}>🤫</Emo></g>;
  return <g><rect x={x} y={y} width={w} height={h} fill="#e0f2fe" /><rect x={x} y={y + h - 54} width={w} height={54} fill="#86efac" />
    <circle cx={x + 50} cy={y + h - 120} r={46} fill="#16a34a" /><rect x={x + 44} y={y + h - 84} width={12} height={34} fill={BROWN} />
    <Emo x={cx + 20} y={y + h - 70} s={50}>🛝</Emo><Emo x={x + w - 44} y={y + h - 50} s={36}>🗑️</Emo>
    <circle cx={x + w - 40} cy={y + 34} r={20 + Math.sin(t) * 1.5} fill="#facc15" /></g>;
}
function Places({ items, u, t }: { items: { p: PlaceKey; rules: string[] }[]; u: number; t: number }) {
  const n = items.length, gap = 18, W = (1224 - (n - 1) * gap) / n, span = 0.86 / n, SH = 190;
  return <g>
    {items.map((it, i) => {
      const x = 1412 - i * (W + gap) - W, y = 130, a0 = 0.03 + i * span, o = at(u, a0, 0.05);
      if (o <= 0) return null;
      const per = Math.max(10, Math.floor((W - 56) / 11.5));
      let yy = y + SH + 58;
      return <g key={i} opacity={o}>
        <rect x={x} y={y} width={W} height={480} rx="22" fill="#fff" stroke={COLS[i % COLS.length]} strokeWidth="4" />
        <defs><clipPath id={`g3pl${i}`}><rect x={x + 4} y={y + 4} width={W - 8} height={SH} rx="18" /></clipPath></defs>
        <g clipPath={`url(#g3pl${i})`}><Scene p={it.p} x={x + 4} y={y + 4} w={W - 8} h={SH} t={t} /></g>
        <Pill x={x + W / 2} y={y + SH + 20} w={PLACE[it.p].length * 15 + 50} h={40} fill={COLS[i % COLS.length]} fs={22}>{PLACE[it.p]}</Pill>
        {it.rules.map((r, k) => { const ro = at(u, a0 + span * (0.25 + (0.6 * k) / it.rules.length), 0.04), lines = wrap(r, per), y0 = yy; yy += lines.length * 26 + 14;
          return <g key={k} opacity={ro}>
            <circle cx={x + W - 24} cy={y0} r={11} fill={GREEN} /><text x={x + W - 24} y={y0 + 1} fontSize="14" fontWeight="900" fill="#fff" textAnchor="middle" dominantBaseline="central">✓</text>
            {lines.map((l, m) => <T key={m} x={x + W - 44} y={y0 + m * 26} s={19} c={INK} w={700} a="start" ltr={false}>{l}</T>)}
          </g>; })}
      </g>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- the King's fitness award */
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
function Award({ u, t }: { u: number; t: number }) {
  const fill = clamp((u - 0.1) / 0.56) * 30, CW = 88, RH = 54, X0 = 1220, Y0 = 220;
  const cur = Math.min(29, Math.floor(fill));
  return <g>
    <Pill x={800} y={146} w={520} h={44} fill={PURPLE} fs={23}>جائزةُ الملكِ عبدِ اللهِ الثاني للياقةِ البدنيّة</Pill>
    {DAYS.map((d, c) => <T key={c} x={X0 - c * (CW + 8)} y={Y0 - 34} s={18} c="#475569" ltr={false}>{d}</T>)}
    {Array.from({ length: 6 }, (_, r) => <g key={r}>
      <T x={X0 + 104} y={Y0 + r * (RH + 8) + RH / 2} s={18} c={INK} ltr={false}>{`الأسبوعُ ${AR(r + 1)}`}</T>
      {DAYS.map((_, c) => { const k = r * 5 + c, f = clamp(fill - k), x = X0 - c * (CW + 8), y = Y0 + r * (RH + 8);
        return <g key={c}>
          <rect x={x - CW / 2} y={y} width={CW} height={RH} rx="10" fill={f > 0 ? "#dcfce7" : "#fff"} stroke={f > 0 ? GREEN : "#d6d3d1"} strokeWidth="3" />
          {f > 0 && <text x={x} y={y + RH / 2 + 1} fontSize="17" fontWeight="800" fill={GREEN} textAnchor="middle" dominantBaseline="central" opacity={f}>✓ ساعة</text>}
        </g>; })}
    </g>)}
    {fill > 0 && fill < 30 && <Emo x={X0 - (cur % 5) * (CW + 8)} y={Y0 + Math.floor(cur / 5) * (RH + 8) - 4 - Math.abs(Math.sin(t * 8)) * 8} s={34}>🏃</Emo>}
    <Pill x={470} y={228} w={300} h={44} fill={TEAL} fs={22} o={at(u, 0.12)}>ساعةٌ واحدةٌ يوميّاً</Pill>
    <Pill x={470} y={290} w={300} h={44} fill={BLUE} fs={22} o={at(u, 0.3)}>{`${AR(5)} مرّاتٍ في الأسبوع`}</Pill>
    <Pill x={470} y={352} w={300} h={44} fill={ORANGE} fs={22} o={at(u, 0.6)}>{`مدّةَ ${AR(6)} أسابيع`}</Pill>
    <g opacity={at(u, 0.72)}><Emo x={470} y={460 - 6 * Math.sin(t * 3)} s={96}>🏆</Emo></g>
    <Note text="ثمّ اختبارٌ، وتُسلَّمُ الجوائزُ لمستحقّيها في احتفالٍ كبير" o={at(u, 0.8)} />
  </g>;
}

/* ---------------------------------------------------------------- flags */
const star7 = (cx: number, cy: number, R: number, k = 0.5) =>
  "M" + Array.from({ length: 14 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 7, r = i % 2 ? R * k : R; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(" L") + "z";
function Flag({ x, y, w, revolt = false, t, hl = -1, id }: { x: number; y: number; w: number; revolt?: boolean; t: number; hl?: number; id: string }) {
  const h = w / 2, s = h / 3, cols = revolt ? ["#111", "#15803d", "#fff"] : ["#111", "#fff", "#15803d"];
  return <g>
    <rect x={x - 14} y={y - 26} width={10} height={h + 250} rx="4" fill="#94a3b8" /><circle cx={x - 9} cy={y - 30} r={10} fill="#eab308" />
    <defs><linearGradient id={id} x1="0" x2="1">
      {[0, 1, 2, 3, 4].map((k) => <stop key={k} offset={`${k * 25}%`} stopColor={k % 2 ? "#000" : "#fff"} stopOpacity={0.1 + 0.08 * Math.sin(t * 2 + k)} />)}
    </linearGradient></defs>
    {cols.map((c, i) => <rect key={i} x={x} y={y + i * s} width={w} height={s} fill={c} />)}
    <path d={`M${x} ${y} L${x + w / 2} ${y + h / 2} L${x} ${y + h}z`} fill="#ce1126" />
    {!revolt && <path d={star7(x + w / 6, y + h / 2, h / 8.5)} fill="#fff" />}
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#cbd5e1" strokeWidth="2" />
    {hl >= 0 && hl < 3 && <rect x={x - 4} y={y + hl * s - 4} width={w + 8} height={s + 8} fill="none" stroke={YEL} strokeWidth="8" opacity={0.6 + 0.4 * Math.sin(t * 6)} />}
    {hl === 3 && <path d={`M${x} ${y} L${x + w / 2} ${y + h / 2} L${x} ${y + h}z`} fill="none" stroke={YEL} strokeWidth="8" opacity={0.6 + 0.4 * Math.sin(t * 6)} />}
    {hl === 4 && <circle cx={x + w / 6} cy={y + h / 2} r={h / 6} fill="none" stroke={YEL} strokeWidth="7" opacity={0.6 + 0.4 * Math.sin(t * 6)} />}
  </g>;
}
const PARTS = [
  { t: "الأسود: الدولةُ العبّاسيّة", sw: "#111" },
  { t: "الأبيض: الدولةُ الأمويّة", sw: "#fff" },
  { t: "الأخضر: الدولةُ الفاطميّة", sw: "#15803d" },
  { t: "المثلّثُ الأحمر: الأسرةُ الهاشميّة", sw: "#ce1126" },
  { t: "النجمةُ السباعيّة: السبعُ المثاني في الفاتحة", sw: "#fff" },
];
function FlagIns({ phase, u, t }: { phase: "revolt" | "colors" | "star"; u: number; t: number }) {
  if (phase === "revolt") return <g>
    <g opacity={at(u, 0.02)}><Flag x={960} y={196} w={380} revolt t={t} id="g3f-rev" />
      <Pill x={1150} y={420} w={330} h={40} fill={INK} fs={21}>رايةُ الثورةِ العربيّةِ الكبرى</Pill>
      <T x={1150} y={466} s={20} c="#475569" w={800} ltr={false}>{`انطلقتْ من مكّةَ المكرّمةِ عامَ ${AR(1916)}`}</T></g>
    <Arrow x1={930} y1={290} x2={720} y2={290} c={ORANGE} o={at(u, 0.3)} />
    <g opacity={at(u, 0.38)}><Flag x={290} y={196} w={380} t={t} id="g3f-jo" />
      <Pill x={480} y={420} w={300} h={40} fill={GREEN} fs={21}>علمُ الأردنّ</Pill>
      <T x={480} y={466} s={20} c="#475569" w={800} ltr={false}>{`بصورتِه الحاليّةِ منذُ عامِ ${AR(1922)}`}</T></g>
    <Note text="علمُ وطني مستمدٌّ في شكلِه وألوانِه من رايةِ الثورةِ العربيّةِ الكبرى" o={at(u, 0.7)} />
  </g>;
  if (phase === "star") {
    const cx = 560, cy = 372, R = 190, lit = clamp((u - 0.12) / 0.5) * 7;
    return <g>
      <circle cx={cx} cy={cy} r={232} fill="#ce1126" opacity={at(u, 0)} />
      <path d={star7(cx, cy, R)} fill="#fff" stroke="#fde68a" strokeWidth="4" opacity={at(u, 0.02)} />
      {Array.from({ length: 7 }, (_, k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 7, o = clamp(lit - k), px = cx + R * Math.cos(a), py = cy + R * Math.sin(a);
        return o > 0 && <g key={k} opacity={o}><circle cx={px} cy={py} r={20} fill={YEL} stroke="#a16207" strokeWidth="3" />
          <text x={px} y={py + 1} fontSize="22" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">{AR(k + 1)}</text></g>; })}
      <Pill x={1110} y={250} w={330} h={50} fill="#ce1126" fs={26} o={at(u, 0.05)}>النجمةُ السباعيّة</Pill>
      <T x={1110} y={326} s={26} c={INK} ltr={false} o={at(u, 0.62)}>{`لها ${AR(7)} رؤوس`}</T>
      <T x={1110} y={392} s={23} c={INK} w={800} ltr={false} o={at(u, 0.72)}>تدلُّ على السبعِ المثاني</T>
      <T x={1110} y={430} s={23} c={INK} w={800} ltr={false} o={at(u, 0.72)}>في فاتحةِ القرآنِ الكريم</T>
    </g>;
  }
  const cur = Math.min(4, Math.floor(clamp((u - 0.08) / 0.8) * 5));
  return <g>
    <Flag x={250} y={196} w={600} t={t} hl={u > 0.08 && u < 0.9 ? cur : -1} id="g3f-col" />
    {PARTS.map((p, i) => { const o = at(u, 0.08 + i * 0.16, 0.05), y = 196 + i * 78;
      return o > 0 && <g key={i} opacity={o}>
        <rect x={900} y={y} width={510} height={60} rx="16" fill="#fff" stroke={i === cur ? YEL : "#e4dcc8"} strokeWidth={i === cur ? 5 : 2} />
        <rect x={1356} y={y + 12} width={40} height={36} rx="6" fill={p.sw} stroke="#94a3b8" strokeWidth="2" />
        {i === 4 && <path d={star7(1376, y + 30, 14)} fill="#ce1126" />}
        <T x={1336} y={y + 31} s={fitw(p.t, 420, 22)} c={INK} a="start" ltr={false}>{p.t}</T>
      </g>; })}
  </g>;
}

/* ---------------------------------------------------------------- the black iris and the Arabian oryx */
function Iris({ x, y, s, t }: { x: number; y: number; s: number; t: number }) {
  const sw = Math.sin(t * 1.4) * 2;
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sw})`}>
    <defs>
      <radialGradient id="g3iris" cx="0.5" cy="0.35" r="0.75"><stop offset="0" stopColor="#4c1d95" /><stop offset=".55" stopColor="#2e1065" /><stop offset="1" stopColor="#0c0a14" /></radialGradient>
    </defs>
    <path d="M0 240 Q4 120 0 0" stroke="#3f7d3a" strokeWidth="10" fill="none" />
    <path d="M-6 240 Q-70 150 -60 40 Q-40 140 -2 236z" fill="#4d7c0f" /><path d="M6 240 Q80 160 64 60 Q44 150 4 236z" fill="#3f6212" />
    {/* three standards, standing up */}
    {[-1, 0, 1].map((k) => <path key={k} d="M0 -6 C-46 -60 -40 -150 0 -168 C40 -150 46 -60 0 -6z" fill="url(#g3iris)" transform={`rotate(${k * 34})`} />)}
    {/* three falls, hanging down */}
    {[-1, 0, 1].map((k) => <g key={k} transform={`rotate(${k * 62 + 180})`}>
      <path d="M0 4 C-62 30 -74 140 -10 176 C0 182 10 182 18 176 C74 140 62 30 0 4z" fill="url(#g3iris)" />
      {[-24, -10, 6, 20].map((v, i) => <path key={i} d={`M${v * 0.2} 20 Q${v} 90 ${v * 1.2} 150`} stroke="#6d28d9" strokeWidth="2.5" fill="none" opacity=".6" />)}
      <ellipse cx={4} cy={68} rx={16} ry={26} fill="#0a0a0a" opacity=".85" />
    </g>)}
    <circle cx={0} cy={0} r={14} fill="#1c1917" />
  </g>;
}
function Oryx({ x, y, t }: { x: number; y: number; t: number }) {
  // Arabian oryx facing left: white coat, dark legs with white socks, black face mask, long straight horns, tufted tail
  const bob = Math.sin(t * 1.6) * 3, D = "#33261d", sw = Math.sin(t * 2.2) * 4;
  const fleg = (lx: number) => `M${lx - 15} 20 L${lx + 13} 20 Q${lx + 12} 70 ${lx + 9} 96 Q${lx + 12} 108 ${lx + 8} 118 L${lx + 6} 168 L${lx - 6} 168 L${lx - 7} 118 Q${lx - 11} 106 ${lx - 8} 96 Q${lx - 12} 60 ${lx - 15} 20z`;
  const hleg = (lx: number) => `M${lx - 30} 10 Q${lx + 24} 30 ${lx + 18} 70 Q${lx + 14} 92 ${lx + 8} 108 L${lx + 6} 168 L${lx - 6} 168 L${lx - 6} 108 Q${lx - 2} 80 ${lx - 30} 52z`;
  const sock = (lx: number) => <g><rect x={lx - 7} y={128} width={14} height={34} rx="4" fill="#f8f7f2" /><rect x={lx - 7} y={140} width={14} height={7} fill={D} /><path d={`M${lx - 9} 162 h18 l2 10 h-22z`} fill="#111" /></g>;
  return <g transform={`translate(${x} ${y})`}>
    <defs>
      <linearGradient id="g3-oryx-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffefa" /><stop offset=".65" stopColor="#f1eee6" /><stop offset="1" stopColor="#d9d3c7" /></linearGradient>
    </defs>
    <ellipse cx={10} cy={174} rx={190} ry={14} fill="#000" opacity=".14" />
    {/* far legs, a little darker */}
    <path d={fleg(-82)} fill="#241a14" />{sock(-82)}<path d={hleg(132)} fill="#241a14" />{sock(132)}
    {/* tail */}
    <g transform={`rotate(${sw} 158 -30)`}><path d="M158 -34 Q174 -6 170 52" stroke="#e7e2d8" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M164 36 Q182 70 172 104 Q160 78 164 36z" fill="#111" /></g>
    {/* body with a soft shoulder line and the brown flank stripe */}
    <path d="M-128 -46 C-108 -80 -40 -76 20 -72 C82 -68 132 -78 160 -44 C178 -20 172 22 150 40 C130 56 100 54 80 50 C30 58 -40 58 -90 52 C-128 48 -152 24 -150 -6 C-150 -24 -142 -38 -128 -46z" fill="url(#g3-oryx-c)" stroke="#cfc8bb" strokeWidth="2.5" />
    <path d="M-120 34 C-60 48 40 48 130 34" stroke="#8a6a4a" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".55" />
    <path d="M-96 -40 C-80 -10 -86 20 -100 40" stroke="#d9d3c7" strokeWidth="4" fill="none" />
    {/* near legs */}
    <path d={fleg(-114)} fill={D} />{sock(-114)}<path d={hleg(100)} fill={D} />{sock(100)}
    {/* neck and head, bobbing */}
    <g transform={`translate(0 ${bob})`}>
      <path d="M-96 -62 C-112 -104 -138 -134 -168 -156 L-202 -130 C-176 -104 -156 -64 -152 -10 C-140 -30 -118 -48 -96 -62z" fill="url(#g3-oryx-c)" stroke="#cfc8bb" strokeWidth="2.5" />
      {/* horns: long, straight, ringed near the base */}
      <path d="M-192 -162 L-106 -340 L-99 -336 L-181 -158z" fill="#2b2420" />
      <path d="M-180 -164 L-88 -330 L-81 -325 L-170 -158z" fill="#4a403a" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-186 + k * 7} y1={-176 - k * 14} x2={-176 + k * 7} y2={-172 - k * 14} stroke="#8a7f76" strokeWidth="2" />)}
      <path d="M-178 -168 C-200 -178 -228 -160 -248 -136 C-260 -122 -270 -110 -266 -100 C-260 -92 -246 -94 -234 -102 C-216 -112 -198 -120 -182 -130 C-168 -140 -166 -160 -178 -168z" fill="#fbfaf6" stroke="#cfc8bb" strokeWidth="2.5" />
      {/* black mask: blaze down the face, stripe through the eye, dark muzzle */}
      <path d="M-194 -166 C-214 -152 -238 -128 -260 -108 L-252 -101 C-232 -120 -210 -142 -186 -158z" fill="#1c1612" />
      <path d="M-198 -148 C-206 -132 -214 -118 -224 -106 L-214 -104 C-206 -116 -200 -130 -192 -144z" fill="#1c1612" />
      <path d="M-264 -110 C-272 -100 -264 -92 -254 -96 C-252 -104 -258 -110 -264 -110z" fill="#1c1612" />
      <circle cx={-204} cy={-144} r={5} fill="#000" /><circle cx={-206} cy={-146} r={1.6} fill="#fff" />
      <path d="M-176 -160 Q-158 -180 -146 -166 Q-158 -154 -174 -152z" fill="#fbfaf6" stroke="#8a7f76" strokeWidth="2" />
    </g>
  </g>;
}
function Nature({ phase, u, t }: { phase: "iris" | "oryx"; u: number; t: number }) {
  const facts = phase === "iris"
    ? { name: "السوسنةُ السوداء", c: "#4c1d95", lines: ["الزهرةُ الوطنيّةُ في الأردنّ", "تتميّزُ بجمالِها", "لونُها بنفسجيٌّ داكنٌ يكادُ يكونُ أسود"] }
    : { name: "المها العربيّ", c: "#a16207", lines: ["الحيوانُ الوطنيُّ في الأردنّ", "يقضي وقتَه باحثاً عن الغذاءِ والماء", "يتحمّلُ الحرارةَ والجوعَ والظروفَ الصعبة"] };
  return <Clip id={`g3-nat-${phase}`}>
    {phase === "iris" ? <g>
      <rect x={170} y={118} width={1260} height={504} fill="#dbeafe" />
      <path d="M170 470 Q420 400 700 450 Q1000 500 1430 420 V622 H170z" fill="#86efac" /><path d="M170 540 Q500 490 900 540 Q1200 580 1430 520 V622 H170z" fill="#4ade80" />
      <g opacity={at(u, 0)}><Iris x={520} y={360} s={1} t={t} /><Iris x={330} y={470} s={0.45} t={t + 1} /><Iris x={720} y={500} s={0.38} t={t + 2} /></g>
    </g> : <g>
      <rect x={170} y={118} width={1260} height={504} fill="#fde68a" />
      <circle cx={1300} cy={190} r={52} fill="#fb923c" opacity=".9" />
      <path d="M170 470 Q400 410 650 460 Q900 510 1430 440 V622 H170z" fill="#f59e0b" opacity=".55" /><path d="M170 540 Q500 500 900 545 Q1200 580 1430 530 V622 H170z" fill="#d97706" opacity=".55" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 260} ${300 + ((t * 20 + i * 30) % 60)} q20 -10 40 0 t40 0`} stroke="#fff" strokeWidth="3" fill="none" opacity=".5" />)}
      <g opacity={at(u, 0)}><Oryx x={600} y={420} t={t} /></g>
    </g>}
    <Pill x={1150} y={220} w={facts.name.length * 15 + 80} h={52} fill={facts.c} fs={28} o={at(u, 0.05)}>{facts.name}</Pill>
    {facts.lines.map((l, i) => <g key={i} opacity={at(u, 0.2 + i * 0.2)}>
      <rect x={910} y={272 + i * 74} width={480} height={58} rx="16" fill="#fff" stroke={facts.c} strokeWidth="3" />
      <T x={1150} y={301 + i * 74} s={fitw(l, 450, 22)} c={INK} ltr={false}>{l}</T></g>)}
  </Clip>;
}

/* ---------------------------------------------------------------- family tree */
function FTree({ top, kids, title, u }: { top: ET[]; kids: ET[]; title?: string; u: number }) {
  const n = kids.length, step = Math.min(300, 1180 / n), x0 = 800 + ((n - 1) * step) / 2, KY = 436, PY = 196;
  const px = top.length === 2 ? [960, 640] : [800];
  const card = (x: number, y: number, it: ET, c: string, o: number, w = 280) => o > 0 && <g opacity={o} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * o})`}>
    <rect x={-w / 2} y={-56} width={w} height={112} rx="20" fill="#fff" stroke={c} strokeWidth="4" />
    <Emo x={0} y={-22} s={42}>{it.e}</Emo>
    <T x={0} y={18} s={fitw(it.t, w - 24, 21)} c={INK} ltr={false}>{it.t}</T>
    {it.s && <T x={0} y={42} s={fitw(it.s, w - 24, 16)} c="#475569" w={700} ltr={false}>{it.s}</T>}
  </g>;
  const lo = at(u, 0.2);
  return <g>
    {top.length === 2 && <line x1={px[1] + 140} y1={PY} x2={px[0] - 140} y2={PY} stroke={PINK} strokeWidth="6" opacity={at(u, 0.1)} />}
    {top.length === 2 && <Emo x={800} y={PY} s={34}>💞</Emo>}
    <g opacity={lo}>
      <line x1={800} y1={PY + (top.length === 2 ? 20 : 56)} x2={800} y2={330} stroke="#94a3b8" strokeWidth="5" />
      <line x1={x0 - (n - 1) * step} y1={330} x2={x0} y2={330} stroke="#94a3b8" strokeWidth="5" />
      {kids.map((_, i) => <line key={i} x1={x0 - i * step} y1={330} x2={x0 - i * step} y2={KY - 56} stroke="#94a3b8" strokeWidth="5" />)}
    </g>
    {top.map((it, i) => card(px[i], PY, it, i === 0 ? GREEN : TEAL, at(u, 0.02 + i * 0.06)))}
    {kids.map((it, i) => card(x0 - i * step, KY, it, COLS[i % COLS.length], at(u, 0.26 + (i * 0.5) / n), Math.min(280, step - 16)))}
    {title && <Note text={title} y={600} o={at(u, 0.85)} />}
  </g>;
}

export function SocG3Insert({ p, t, dur }: { p: SocG3Prop; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  let body: React.ReactElement;
  switch (p.kind) {
    case "hub": body = <Hub c={p.c} items={p.items} title={p.title} u={u} t={t} />; break;
    case "house": body = <House items={p.items} title={p.title} u={u} t={t} />; break;
    case "do": body = <Do items={p.items} title={p.title} cols={p.cols} u={u} t={t} />; break;
    case "queue": body = <Queue u={u} t={t} />; break;
    case "places": body = <Places items={p.items} u={u} t={t} />; break;
    case "award": body = <Award u={u} t={t} />; break;
    case "flag": body = <FlagIns phase={p.phase} u={u} t={t} />; break;
    case "nature": body = <Nature phase={p.phase} u={u} t={t} />; break;
    default: body = <FTree top={p.top} kids={p.kids} title={p.title} u={u} />;
  }
  return <g><Panel />{body}</g>;
}

export { Note, Clip, wrap, Chip, fitw, AR, COLS, Kid };
