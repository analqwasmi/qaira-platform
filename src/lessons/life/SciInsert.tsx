"use client";
/* Science filmed as big inserts of a lesson film, animated by the film clock (drawings in SciArt.tsx):
 *   sort:    cards fly one by one into labelled baskets (kingdoms, kinds of relationship, physical or chemical…);
 *   cards:   a grid of cards popping in one by one (the six kingdoms, healthy habits…), hl rings one at the end;
 *   cycle:   a life cycle: stages appear round a ring with arrows (edge labels optional), then a glow runs round;
 *   key:     a yes/no classification key: each living thing walks down its answers to its name;
 *   cells:   up to three microscope views zoom in (bacteria, onion skin, paramecium, alga, yeast, cheek, leaf);
 *   flower:  the parts of a flower named one by one ("parts"), or pollination to fruit and seeds ("pollen");
 *   sprout:  a bean seed germinates, grows (measured on a ruler), flowers and makes pods of seeds; needs = what it needs;
 *   cover:   covered seeds (a flower becomes a pod with seeds inside) beside naked seeds (pine cones);
 *   veg:     new plants from a potato tuber, an onion bulb on a jar, a rose cutting;
 *   relate:  two living things and their relationship: predation, competition, commensalism, mutualism, or a two-way link;
 *   decay:   bread going mouldy over a week, and decomposers returning a dead leaf to the soil;
 *   senses:  a stimulus reaches a sense organ, a signal runs along the nerve, the brain lights up and names it;
 *   scale:   things weighed one by one on a digital scale, the readings listed;
 *   cyl:     things sunk in a graduated cylinder: the water rises, the volume is worked out (after − before);
 *   change:  before → how → after rows tagged physical (can go back) or chemical (new substance, a sign).
 * Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, clamp, ease, ORANGE, Panel, PINK, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill, PURPLE, RED } from "./GeoInsert";
import { along, Bee, BeanPlant, Cylinder, Emo, FLOWER_AT, Flower, Glyph, Head, NERVE, ORGAN_AT, Pine, Scope, type Look, type Org } from "./SciArt";

type ET = { e: string; t: string };
export type KNode = { q: string; y: KNode; n: KNode } | ET;
export type SciProp =
  | { kind: "sort"; bins: ET[]; items: (ET & { b: number })[]; title?: string }
  | { kind: "cards"; items: (ET & { s?: string })[]; cols?: number; title?: string; hl?: number }
  | { kind: "cycle"; stages: { e?: string; d?: string; t: string }[]; edges?: string[]; title?: string; hub?: string }
  | { kind: "key"; tree: KNode; walk: { e: string; path: string }[] }
  | { kind: "cells"; views: { look: Look; t: string; one?: boolean }[]; title?: string }
  | { kind: "flower"; phase: "parts" | "pollen" }
  | { kind: "sprout"; needs?: boolean; to?: number }
  | { kind: "cover" }
  | { kind: "veg"; items: ("potato" | "onion" | "cutting")[] }
  | { kind: "relate"; a: ET; b: ET; type: "pred" | "comp" | "comm" | "mutual" | "link"; res?: ET; la?: string; lb?: string; note?: string }
  | { kind: "decay" }
  | { kind: "senses"; items: { org: Org; e: string; t: string }[]; together?: boolean; note?: string }
  | { kind: "scale"; items: { e: string; t: string; v: number; u: string }[]; note?: string }
  | { kind: "cyl"; v0: number; add: { e: string; t: string; v: number; n?: number }[]; max?: number }
  | { kind: "change"; rows: { a: ET; how: string; b: ET; chem: boolean; sign?: string }[]; title?: string };
export const SCI_KINDS = ["sort", "cards", "cycle", "key", "cells", "flower", "sprout", "cover", "veg", "relate", "decay", "senses", "scale", "cyl", "change"];

export const COLS = [ORANGE, BLUE, TEAL, PURPLE, PINK, "#65a30d"];
export const iso = (m: string) => `⁦${m}⁩`;
/** a font size that fits text s into width w (at most max) */
export const fit = (s: string, w: number, max: number) => Math.min(max, w / (s.length * 0.5 + 0.6));
export const Lines = ({ x, y, s, c = INK, text, o = 1, w = 700 }: { x: number; y: number; s: number; c?: string; text: string; o?: number; w?: number }) => {
  const ls = text.split("\n");
  return <>{ls.map((l, i) => <T key={i} x={x} y={y + (i - (ls.length - 1) / 2) * s * 1.3} s={s} c={c} w={w} ltr={false} o={o}>{l}</T>)}</>;
};
export const longest = (s: string) => s.split("\n").reduce((a, b) => (b.length > a.length ? b : a), "");
export const Cap = ({ y = 132, text, fill = INK, o = 1 }: { y?: number; text: string; fill?: string; o?: number }) => <Pill x={800} y={y} w={Math.max(300, text.length * 15 + 60)} h={46} fill={fill} fs={24} o={o}>{text}</Pill>;

/* ---------------------------------------------------------------- sort */
function Sort({ bins, items, title, u }: { bins: ET[]; items: (ET & { b: number })[]; title?: string; u: number }) {
  const n = bins.length, G = 22, bw = (1180 - (n - 1) * G) / n, bx = (i: number) => 1390 - bw / 2 - i * (bw + G), TOP = 300, N = items.length, span = 0.8 / N;
  const per = bins.map((_, i) => items.filter((it) => it.b === i).length), cnt = bins.map(() => 0);
  const slots = items.map((it) => {
    const k = cnt[it.b]++, two = per[it.b] > 5, cw = two ? (bw - 34) / 2 : Math.min(bw - 28, 330);
    const col = two ? k % 2 : 0, row = two ? Math.floor(k / 2) : k;
    return { x: bx(it.b) + (two ? (col ? -1 : 1) * (cw / 2 + 5) : 0), y: TOP + 98 + row * 50, w: cw };
  });
  const box = ease(u / 0.05);
  return <g>
    {title && <T x={800} y={136} s={30} c={INK} ltr={!/[\u0600-\u06FF]/.test(title)} o={box}>{title}</T>}
    {bins.map((b, i) => { const c = COLS[i % COLS.length], lab = `${b.e} ${b.t}`; return <g key={i} opacity={box}>
      <rect x={bx(i) - bw / 2} y={TOP} width={bw} height={322} rx="24" fill={c} fillOpacity=".09" stroke={c} strokeWidth="4" />
      <path d={`M${bx(i) - bw / 2} ${TOP + 24} a24 24 0 0 1 24 -24 h${bw - 48} a24 24 0 0 1 24 24 v40 h${-bw} z`} fill={c} />
      <T x={bx(i)} y={TOP + 33} s={fit(lab, bw - 30, 28)} c="#fff" ltr={!/[\u0600-\u06FF]/.test(lab)}>{lab}</T>
    </g>; })}
    {items.map((it, j) => {
      const s0 = 0.05 + j * span, a = ease((u - s0) / (span * 0.3)), f = ease((u - s0 - span * 0.42) / (span * 0.5));
      if (a <= 0) return null;
      const sl = slots[j], x = 800 + (sl.x - 800) * f, y = 212 + (sl.y - 212) * f, k = 1.5 - 0.5 * f, lab = `${it.e} ${it.t}`, c = COLS[it.b % COLS.length];
      return <g key={j} opacity={Math.min(1, a * 2)} transform={`translate(${x} ${y}) scale(${k})`}>
        <rect x={-sl.w / 2} y={-21} width={sl.w} height={42} rx="21" fill="#fff" stroke={f > 0.98 ? c : "#cbd5e1"} strokeWidth="3" />
        <T x={0} y={1} s={fit(lab, sl.w - 22, 22)} c={INK} ltr={!/[\u0600-\u06FF]/.test(lab)} w={700}>{lab}</T>
      </g>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- cards */
function Cards({ items, cols, title, hl, u }: { items: (ET & { s?: string })[]; cols?: number; title?: string; hl?: number; u: number }) {
  const n = items.length, C = cols ?? Math.min(3, n), R = Math.ceil(n / C), G = 22, y0 = title ? 172 : 124;
  const cw = (1180 - (C - 1) * G) / C, ch = Math.min(R === 1 ? 270 : 240, (626 - y0 - (R - 1) * G) / R), span = 0.74 / n, vert = ch >= 165;
  const dy = Math.max(0, (626 - y0 - R * ch - (R - 1) * G) / 2) * (title ? 0.8 : 0.9);
  return <g>
    {title && <T x={800} y={136} s={30} c={INK} ltr={!/[\u0600-\u06FF]/.test(title)} o={ease(u / 0.05)}>{title}</T>}
    {items.map((it, i) => {
      const r = Math.floor(i / C), c = i % C, inRow = r === R - 1 ? n - r * C : C, off = ((C - inRow) * (cw + G)) / 2;
      const x = 1390 - cw / 2 - c * (cw + G) - off, y = y0 + dy + r * (ch + G) + ch / 2, a = ease((u - 0.04 - i * span) / (span * 0.8));
      const col = COLS[i % COLS.length], glow = hl === i ? ease((u - 0.82) / 0.06) : 0, tx = vert ? 0 : -ch * 0.42, tw = vert ? cw - 30 : cw - ch * 0.95;
      return <g key={i} opacity={a} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * a})`}>
        <rect x={-cw / 2 - 9} y={-ch / 2 - 9} width={cw + 18} height={ch + 18} rx="30" fill="none" stroke="#facc15" strokeWidth="7" opacity={glow} />
        <rect x={-cw / 2} y={-ch / 2 + 6} width={cw} height={ch} rx="24" fill="#0f172a" opacity=".08" />
        <rect x={-cw / 2} y={-ch / 2} width={cw} height={ch} rx="24" fill="#fff" stroke={col} strokeWidth="3" />
        <rect x={-cw / 2 + 18} y={-ch / 2} width={cw - 36} height={9} rx="4.5" fill={col} />
        {vert ? <Emo x={0} y={-ch * 0.2} s={ch * 0.3}>{it.e}</Emo> : <Emo x={cw / 2 - ch * 0.44} y={0} s={ch * 0.48}>{it.e}</Emo>}
        <T x={tx} y={vert ? ch * 0.1 : it.s ? -ch * 0.2 : 0} s={fit(it.t, tw, 30)} c={col} ltr={false}>{it.t}</T>
        {it.s && <Lines x={tx} y={vert ? ch * 0.3 : ch * 0.17} s={fit(longest(it.s), tw, 21)} c="#334155" text={it.s} />}
      </g>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- cycle */
function Cycle({ stages, edges, title, hub, u, t }: { stages: { e?: string; d?: string; t: string }[]; edges?: string[]; title?: string; hub?: string; u: number; t: number }) {
  const n = stages.length, cx = 800, cy = title ? 394 : 380, rx = 380, ry = title ? 170 : 186, R = 62, span = 0.7 / n, st = (i: number) => 0.06 + i * span;
  const ang = (i: number) => ((-90 - (i * 360) / n) * Math.PI) / 180;
  const P = (a: number, k = 1): [number, number] => [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)];
  const arcPts = (i: number) => {
    const a0 = ang(i), a1 = ang(i + 1), [x0, y0] = P(a0), [x1, y1] = P(a1), pts: [number, number][] = [];
    for (let k = 0; k <= 80; k++) { const p = P(a0 + ((a1 - a0) * k) / 80); if (Math.hypot(p[0] - x0, p[1] - y0) > R + 14 && Math.hypot(p[0] - x1, p[1] - y1) > R + 18) pts.push(p); }
    return pts;
  };
  const arrow = (i: number, prog: number, c: string) => {
    const pts = arcPts(i), q = pts.slice(0, Math.max(2, Math.round(pts.length * prog)));
    if (prog <= 0 || q.length < 2) return null;
    const [xa, ya] = q[q.length - 2], [xb, yb] = q[q.length - 1], th = (Math.atan2(yb - ya, xb - xa) * 180) / Math.PI;
    return <g key={`a${i}`}><polyline points={q.map((p) => p.join(",")).join(" ")} fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" />
      <path d="M4 0 L-18 -12 L-18 12z" fill={c} transform={`translate(${xb} ${yb}) rotate(${th})`} /></g>;
  };
  const close = ease((u - (st(n - 1) + span * 0.6)) / 0.06), run = clamp((u - 0.84) / 0.16);
  const glowA = ang(0) - run * Math.PI * 2, [gx, gy] = P(glowA);
  return <g>
    {title && <T x={800} y={134} s={30} c={INK} ltr={false} o={ease(u / 0.05)}>{title}</T>}
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#e2e8f0" strokeWidth="3" strokeDasharray="6 12" opacity={ease(u / 0.05)} />
    {hub && <g opacity={ease((u - 0.02) / 0.06)}><ellipse cx={cx} cy={cy} rx={190} ry={56} fill="#fff" stroke="#e2e8f0" strokeWidth="3" /><T x={cx} y={cy} s={fit(hub, 340, 30)} c={TEAL} ltr={false}>{hub}</T></g>}
    {stages.map((_, i) => (i < n - 1 ? arrow(i, ease((u - st(i) - span * 0.55) / (span * 0.45)), "#94a3b8") : arrow(i, close, ORANGE)))}
    {edges?.map((e, i) => { const [x, y] = P((ang(i) + ang(i + 1)) / 2, 1.2), o = i < n - 1 ? ease((u - st(i) - span * 0.7) / (span * 0.3)) : close;
      return <Pill key={`e${i}`} x={x} y={y} w={e.length * 14 + 40} h={36} fill={PURPLE} fs={19} o={o}>{e}</Pill>; })}
    {stages.map((s, i) => {
      const [x, y] = P(ang(i)), a = ease((u - st(i)) / (span * 0.5)), c = COLS[i % COLS.length], lw = Math.max(130, s.t.length * 15 + 34);
      return <g key={i} opacity={a} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * a})`}>
        <circle r={R + 6} fill={c} opacity=".18" /><circle r={R} fill="#fff" stroke={c} strokeWidth="5" />
        {s.d ? <g transform="translate(0 -6)"><Glyph d={s.d} s={0.85} t={t} /></g> : <Emo x={0} y={-6} s={64}>{s.e ?? ""}</Emo>}
        <rect x={-lw / 2} y={R - 24} width={lw} height={40} rx="20" fill={c} />
        <T x={0} y={R - 4} s={fit(s.t, lw - 16, 22)} c="#fff" ltr={false}>{s.t}</T>
      </g>;
    })}
    {run > 0 && run < 1 && <circle cx={gx} cy={gy} r={18} fill="#facc15" opacity=".9" stroke="#fff" strokeWidth="4" />}
  </g>;
}

/* ---------------------------------------------------------------- key */
type Laid = { x: number; y: number; nd: KNode; kids?: [Laid, Laid] };
function Key({ tree, walk, u }: { tree: KNode; walk: { e: string; path: string }[]; u: number }) {
  const depth = (k: KNode): number => ("q" in k ? 1 + Math.max(depth(k.y), depth(k.n)) : 0), D = depth(tree);
  const nLeaves = (k: KNode): number => ("q" in k ? nLeaves(k.y) + nLeaves(k.n) : 1), L = nLeaves(tree), gap = Math.min(300, 1000 / Math.max(1, L - 1));
  const LEAFY = 548, step = (LEAFY - 168) / Math.max(1, D);
  let li = 0;
  const lay = (k: KNode, d: number): Laid => {
    if (!("q" in k)) { const x = 800 + ((L - 1) / 2) * gap - li * gap; li++; return { x, y: LEAFY, nd: k }; }
    const a = lay(k.y, d + 1), b = lay(k.n, d + 1);
    return { x: (a.x + b.x) / 2, y: 168 + d * step, nd: k, kids: [a, b] };
  };
  const root = lay(tree, 0), all: Laid[] = [];
  const walkAll = (n: Laid) => { all.push(n); n.kids?.forEach(walkAll); }; walkAll(root);
  const draw = ease(u / 0.08), W = walk.length, span = 0.86 / Math.max(1, W);
  // where each walker is, which edges it lit, which leaves are revealed
  const lit = new Set<string>(), shown = new Set<Laid>(); let walker: { x: number; y: number; e: string; o: number; ans?: string } | null = null;
  walk.forEach((w, j) => {
    const s0 = 0.08 + j * span, m = w.path.length, seg = (span * 0.78) / m, nodes: Laid[] = [root];
    for (const ch of w.path) { const cur = nodes[nodes.length - 1]; if (!cur.kids) break; nodes.push(cur.kids[ch === "y" ? 0 : 1]); }
    const end = nodes[nodes.length - 1];
    if (u >= s0 + seg * m) shown.add(end);
    if (u < s0 || u > s0 + span) return;
    const k = Math.min(m, Math.floor((u - s0) / seg)), f = ease(((u - s0) - k * seg) / seg);
    for (let i = 0; i < Math.min(k + 1, m); i++) lit.add(`${nodes[i].x},${nodes[i].y}>${nodes[i + 1]?.x}`);
    const A = nodes[Math.min(k, nodes.length - 1)], B = nodes[Math.min(k + 1, nodes.length - 1)], pa = k < m ? [A.x, A.y + 52] : [A.x, A.y], pb = k + 1 < m ? [B.x, B.y + 52] : [B.x, B.y];
    walker = { x: pa[0] + (pb[0] - pa[0]) * f, y: pa[1] + (pb[1] - pa[1]) * f, e: w.e, o: k >= m ? 1 - f : 1, ans: k < m ? (w.path[k] === "y" ? "نعم ✓" : "لا ✗") : undefined };
  });
  return <g>
    {all.filter((n) => n.kids).map((n, i) => n.kids!.map((c, j) => {
      const on = lit.has(`${n.x},${n.y}>${c.x}`), x1 = n.x, y1 = n.y + 30, x2 = c.x, y2 = c.kids ? c.y - 30 : c.y - 54, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return <g key={`${i}-${j}`} opacity={draw}>
        <path d={`M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`} stroke={on ? (j ? RED : GREEN) : "#cbd5e1"} strokeWidth={on ? 9 : 5} fill="none" strokeLinecap="round" />
        <Pill x={mx + (j ? -30 : 30)} y={my} w={78} h={34} fill={j ? RED : GREEN} fs={19}>{j ? "لا" : "نعم"}</Pill>
      </g>;
    }))}
    {all.map((n, i) => n.kids ? <g key={i} opacity={draw}>
      <rect x={n.x - fit((n.nd as { q: string }).q, 9999, 24) * 0 - ((n.nd as { q: string }).q.length * 13 + 50) / 2} y={n.y - 30} width={(n.nd as { q: string }).q.length * 13 + 50} height={60} rx="30" fill="#fff" stroke={INK} strokeWidth="3" />
      <T x={n.x} y={n.y} s={25} c={INK} ltr={false}>{(n.nd as { q: string }).q}</T>
    </g> : <g key={i} opacity={draw}>
      {shown.has(n) ? <><circle cx={n.x} cy={n.y} r={50} fill="#fef9c3" stroke="#facc15" strokeWidth="5" /><Emo x={n.x} y={n.y} s={58}>{(n.nd as ET).e}</Emo>
        <Pill x={n.x} y={n.y + 72} w={Math.max(120, (n.nd as ET).t.length * 15 + 30)} h={38} fill={TEAL} fs={21}>{(n.nd as ET).t}</Pill></>
        : <><circle cx={n.x} cy={n.y} r={46} fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" strokeDasharray="10 8" /><T x={n.x} y={n.y} s={44} c="#94a3b8">?</T></>}
    </g>)}
    {walker && (() => { const w = walker as { x: number; y: number; e: string; o: number; ans?: string }; return <g opacity={w.o}>
      <circle cx={w.x} cy={w.y} r={36} fill="#fff" stroke={ORANGE} strokeWidth="5" /><Emo x={w.x} y={w.y} s={46}>{w.e}</Emo>
      {w.ans && <Pill x={w.x + (w.ans.startsWith("نعم") ? 96 : -96)} y={w.y} w={96} h={38} fill={w.ans.startsWith("نعم") ? GREEN : RED} fs={21}>{w.ans}</Pill>}
    </g>; })()}
  </g>;
}

/* ---------------------------------------------------------------- cells */
function Cells({ views, title, u, t }: { views: { look: Look; t: string; one?: boolean }[]; title?: string; u: number; t: number }) {
  const n = views.length, r = n === 1 ? 200 : n === 2 ? 180 : 150, cy = title ? 366 : 344, gapX = n === 1 ? 0 : n === 2 ? 440 : 400, span = 0.8 / n;
  return <g>
    {title && <T x={800} y={136} s={30} c={INK} ltr={!/[\u0600-\u06FF]/.test(title)} o={ease(u / 0.05)}>{title}</T>}
    {views.map((v, i) => {
      const x = 800 + ((n - 1) / 2 - i) * gapX, a = ease((u - 0.04 - i * span) / (span * 0.45)), lab = ease((u - 0.04 - i * span - span * 0.5) / (span * 0.3));
      return <g key={i}>
        <g opacity={Math.min(1, a * 1.5)} transform={`translate(${x} ${cy}) scale(${0.25 + 0.75 * a})`}><Scope look={v.look} r={r} t={t} id={`sc${i}`} /></g>
        <g opacity={lab}>
          <Pill x={x} y={cy + r + 44} w={Math.max(200, v.t.length * 16 + 40)} h={44} fill={INK} fs={24}>{v.t}</Pill>
          {v.one !== undefined && <Pill x={x} y={cy - r - 8} w={210} h={40} fill={v.one ? ORANGE : GREEN} fs={21}>{v.one ? "خليّةٌ واحدة" : "خلايا عديدة"}</Pill>}
        </g>
      </g>;
    })}
  </g>;
}

/* ---------------------------------------------------------------- flower */
const Lead = ({ x, y, px, py, text, c, o }: { x: number; y: number; px: number; py: number; text: string; c: string; o: number }) => {
  const w = Math.max(130, text.length * 16 + 40), ex = px > x ? x + w / 2 : x - w / 2;
  return <g opacity={o}><line x1={ex} y1={y} x2={px} y2={py} stroke={c} strokeWidth="3" /><circle cx={px} cy={py} r="7" fill={c} stroke="#fff" strokeWidth="2" /><Pill x={x} y={y} w={w} h={42} fill={c} fs={23}>{text}</Pill></g>;
};
function FlowerShot({ phase, u, t }: { phase: "parts" | "pollen"; u: number; t: number }) {
  const at = (a: number, b = 0.06) => ease((u - a) / b), win = (a: number, b: number) => u > a && u < b;
  if (phase === "parts") {
    const glow = [win(0.1, 0.22) && "petal", win(0.22, 0.46) && "anther", win(0.34, 0.46) && "filament", win(0.48, 0.58) && "stigma", win(0.58, 0.66) && "style", win(0.66, 0.84) && "ovary", win(0.72, 0.84) && "ovule"].filter(Boolean) as string[];
    const A = FLOWER_AT;
    return <g>
      <g opacity={at(0.0)}><Flower glow={glow} id="flp" /></g>
      <Lead x={420} y={170} px={A.petal[0]} py={A.petal[1]} text="البتلات" c={PINK} o={at(0.1)} />
      <g opacity={at(0.22)}><Pill x={400} y={262} w={250} h={46} fill={ORANGE} fs={25}>السَّداة (عضوٌ ذكريّ)</Pill></g>
      <Lead x={400} y={330} px={A.anther[0]} py={A.anther[1]} text="المِئبَر" c={ORANGE} o={at(0.27)} />
      <Lead x={400} y={410} px={A.filament[0]} py={A.filament[1]} text="الخيط" c={ORANGE} o={at(0.34)} />
      <g opacity={at(0.4)}><Pill x={400} y={482} w={330} h={40} fill="#fff7ed" c={ORANGE} fs={20}>المئبرُ ينتجُ حبوبَ اللقاح</Pill></g>
      <g opacity={at(0.48)}><Pill x={1200} y={200} w={270} h={46} fill={PURPLE} fs={25}>الكَرْبَلة (عضوٌ أنثويّ)</Pill></g>
      <Lead x={1200} y={262} px={A.stigma[0] + 20} py={A.stigma[1]} text="الميسم" c={PURPLE} o={at(0.52)} />
      <Lead x={1200} y={336} px={A.style[0] + 8} py={A.style[1]} text="القلم" c={PURPLE} o={at(0.58)} />
      <Lead x={1200} y={420} px={A.ovary[0] + 40} py={A.ovary[1]} text="المبيض" c={PURPLE} o={at(0.64)} />
      <Lead x={1200} y={500} px={A.ovule[0] + 4} py={A.ovule[1]} text="البويضات" c={PURPLE} o={at(0.72)} />
      <Pill x={800} y={612} w={760} h={44} fill={GREEN} fs={23} o={at(0.84)}>الزهرةُ عضوُ التكاثرِ في النباتاتِ مغطّاةِ البذور</Pill>
    </g>;
  }
  // pollen: bee to an anther, then to the stigma; the tube grows; petals fall; the ovary swells into a pod with seeds
  const p1 = ease(u / 0.18), p2 = ease((u - 0.24) / 0.12), p3 = ease((u - 0.42) / 0.1);
  const bx = u < 0.24 ? 1460 + (918 - 1460) * p1 : u < 0.42 ? 918 + (840 - 918) * p2 : 840 - 900 * p3;
  const by = u < 0.24 ? 150 + (268 - 150) * p1 + Math.sin(t * 6) * 4 : u < 0.42 ? 268 + (226 - 268) * p2 - Math.sin(p2 * Math.PI) * 70 : 226 - 160 * p3;
  const dust = u < 0.18 ? 0 : u < 0.36 ? 1 : 0.3, pollen = clamp((u - 0.34) / 0.06), tube = clamp((u - 0.44) / 0.14), wither = clamp((u - 0.6) / 0.14), swell = clamp((u - 0.72) / 0.16);
  const caps = ["① النحلةُ تزورُ الزهرة، فتعلقُ حبوبُ اللقاحِ بجسمِها", "② تنتقلُ حبوبُ اللقاحِ من المئبرِ إلى الميسم", "③ تنمو أنبوبةٌ حتّى تصلَ البويضة، فتندمجُ معَها", "④ تذبلُ البتلاتُ والأسدية، وينمو المبيض", "⑤ المبيضُ صارَ ثمرة، والبويضاتُ صارتْ بذوراً"];
  const ci = u < 0.24 ? 0 : u < 0.42 ? 1 : u < 0.6 ? 2 : u < 0.76 ? 3 : 4;
  return <g>
    <Flower tube={tube} pollen={pollen} wither={wither} swell={swell} id="flq" />
    {u < 0.55 && <Bee x={bx} y={by} t={t} dir={-1} s={1.3} dust={dust} />}
    {tube > 0.95 && swell < 0.2 && <circle cx={812} cy={446} r={22} fill="#facc15" opacity={0.35 + 0.25 * Math.sin(t * 8)} />}
    <Cap y={130} text={caps[ci]} fill={ci === 4 ? GREEN : INK} />
  </g>;
}

/* ---------------------------------------------------------------- sprout */
function Sprout({ needs, to = 5, u, t }: { needs?: boolean; to?: number; u: number; t: number }) {
  const a0 = needs ? 0.2 : 0.04, g = Math.min(to, to * clamp((u - a0) / (0.9 - a0))), SOIL = 470, si = Math.min(4, Math.floor(g));
  const steps = ["🫘 البذرة", "🌱 الإنبات", "🌿 النموّ", "🌸 الإزهار", "🫛 تكوين البذور"].slice(0, Math.max(1, to));
  const nd = needs ? ease(u / 0.05) * (1 - ease((u - 0.2) / 0.06)) : 0, growTxt = g > 1.6 && g < 3.2;
  const H = g < 0.7 ? 0 : g < 1.3 ? ((g - 0.7) / 0.6) * 58 : 58 + clamp((g - 1.3) / 1.7) * 300, plantTop = SOIL + 56 - H;
  return <g>
    <defs><linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbeefe" /><stop offset="1" stopColor="#f5fbff" /></linearGradient>
      <linearGradient id="sp-soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d5f3a" /><stop offset="1" stopColor="#5d3c22" /></linearGradient></defs>
    <rect x={400} y={110} width={760} height={SOIL - 110} rx="20" fill="url(#sp-sky)" />
    <circle cx={480} cy={190} r={44} fill="#fde047" /><circle cx={480} cy={190} r={62} fill="#fde047" opacity=".25" />
    <rect x={400} y={SOIL} width={760} height={155} fill="url(#sp-soil)" />
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={420 + ((i * 97) % 720)} cy={SOIL + 16 + ((i * 53) % 130)} r={3 + (i % 3)} fill="#3e2815" opacity=".45" />)}
    <rect x={400} y={SOIL} width={760} height={155} fill="none" stroke="#a7c4d6" strokeWidth="4" />
    <path d={`M400 ${SOIL} h760`} stroke="#4e7a2b" strokeWidth="6" />
    <BeanPlant g={g} x={760} soil={SOIL} t={t} />
    {/* ruler: growth means the height (and mass, size) increase with time */}
    {g > 1.4 && <g opacity={ease((g - 1.4) / 0.3)}>
      <rect x={1030} y={150} width={44} height={SOIL - 150} rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => <line key={i} x1={1030} y1={SOIL - i * 30} x2={1030 + (i % 2 ? 14 : 24)} y2={SOIL - i * 30} stroke="#92400e" strokeWidth="2" />)}
      <path d={`M1030 ${Math.max(150, plantTop)} h-210`} stroke={ORANGE} strokeWidth="3" strokeDasharray="8 6" />
      <circle cx={1030} cy={Math.max(150, plantTop)} r="8" fill={ORANGE} />
    </g>}
    {needs && <g opacity={nd}>
      {[["💧", "الماء", 560, 300], ["💨", "الهواء", 760, 240], ["🌡️", "حرارةٌ مناسبة", 960, 300], ["🟫", "التربة", 560, 560]].map(([e, tx, x, y], i) => <g key={i} opacity={ease((u - i * 0.035) / 0.05)}>
        <circle cx={x as number} cy={y as number} r={40} fill="#fff" stroke={BLUE} strokeWidth="4" /><Emo x={x as number} y={y as number} s={40}>{e as string}</Emo>
        <Pill x={(x as number) + (i === 3 ? 120 : 0)} y={(y as number) + (i === 3 ? 0 : 62)} w={180} h={36} fill={BLUE} fs={20}>{tx as string}</Pill></g>)}
    </g>}
    {steps.map((s, i) => <g key={i}>
      <rect x={1200} y={170 + i * 82 - 28} width={220} height={56} rx="28" fill={i === si ? GREEN : i < si ? "#dcfce7" : "#fff"} stroke={i <= si ? GREEN : "#cbd5e1"} strokeWidth="3" />
      <T x={1310} y={170 + i * 82} s={23} c={i === si ? "#fff" : i < si ? "#166534" : "#94a3b8"} ltr={false}>{s}</T>
    </g>)}
    {growTxt && <Pill x={800} y={136} w={520} h={42} fill={ORANGE} fs={22}>النموّ: يزدادُ الطولُ والكتلةُ والحجمُ معَ الزمن</Pill>}
  </g>;
}

/* ---------------------------------------------------------------- cover */
function Cover({ u, t }: { u: number; t: number }) {
  const R = 1080, L = 520, at = (a: number, b = 0.06) => ease((u - a) / b);
  const fl = 1 - at(0.14, 0.08), pod = at(0.18, 0.08), open = at(0.28, 0.08), zoom = at(0.64, 0.08);
  return <g>
    <line x1={800} y1={120} x2={800} y2={620} stroke="#cbd5e1" strokeWidth="4" strokeDasharray="10 10" />
    <Pill x={R} y={140} w={330} h={48} fill={ORANGE} fs={26} o={at(0.02)}>🌸 مغطّاةُ البذور</Pill>
    <g opacity={at(0.02)}>
      <path d={`M${R} 600 V430`} stroke="#4e8a2a" strokeWidth="10" />
      {fl > 0 && <g transform={`translate(${R} 380) scale(${1.6 * fl + 0.01})`}>{Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx="0" cy="-24" rx="15" ry="26" fill="#f9a8d4" stroke="#db2777" strokeWidth="1.5" transform={`rotate(${i * 72})`} />)}<circle r="13" fill="#fde047" /></g>}
      {pod > 0 && <g transform={`translate(${R - 130} 400) scale(${pod * 2.6})`}>
        <path d="M0 0 q50 -26 100 0 q-50 26 -100 0z" fill="#7cb342" stroke="#33691e" strokeWidth="1.5" />
        {open > 0 && [24, 50, 76].map((x) => <circle key={x} cx={x} cy={0} r={9} fill="#d8c08a" stroke="#8d6e3f" strokeWidth="1.2" />)}
        <path d="M0 0 q50 -26 100 0" fill="#9ccc65" stroke="#33691e" strokeWidth="1.5" transform={`rotate(${-open * 22})`} opacity={1} />
      </g>}
    </g>
    <Pill x={R} y={560} w={420} h={42} fill="#fff7ed" c={ORANGE} fs={21} o={at(0.32)}>أزهارٌ تصيرُ ثماراً، والبذورُ داخلَ الثمرة</Pill>
    <Pill x={L} y={140} w={330} h={48} fill={GREEN} fs={26} o={at(0.42)}>🌲 معرّاةُ البذور</Pill>
    <g opacity={at(0.42)}><Pine x={L - 60} y={600} h={420} pollen={clamp((u - 0.5) / 0.12)} t={t} /></g>
    <g opacity={zoom} transform={`translate(${L + 150} 330)`}>
      <circle r={110} fill="#fff" stroke={GREEN} strokeWidth="6" />
      <path d="M-70 40 q70 -110 140 0 q-70 30 -140 0z" fill="#a0693a" stroke="#5d3a1a" strokeWidth="3" />
      {[-26, 26].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse rx="13" ry="9" fill="#5d3a1a" /><path d="M0 -6 q22 -30 6 -46 q-20 18 -6 46z" fill="#d6b58a" opacity=".85" /></g>)}
    </g>
    <Pill x={L} y={600} w={480} h={42} fill="#ecfdf5" c={GREEN} fs={21} o={zoom}>لا أزهار: البذورُ مكشوفةٌ على حراشفِ المخروط</Pill>
  </g>;
}

/* ---------------------------------------------------------------- veg */
function Veg({ items, u, t }: { items: ("potato" | "onion" | "cutting")[]; u: number; t: number }) {
  const n = items.length, cw = 1180 / n, span = 0.86 / n;
  const LAB = { potato: "🥔 الدرنة: من براعمِها نباتٌ جديد", onion: "🧅 البصلة: جذورٌ وأوراقٌ جديدة", cutting: "🌹 العُقلة: جزءٌ من الساقِ يُزرَع" };
  return <g>{items.map((k, i) => {
    const cx = 1390 - cw / 2 - i * cw, g = clamp((u - 0.04 - i * span) / (span * 0.85)), o = ease((u - 0.02 - i * span) / 0.05), sway = Math.sin(t * 1.4 + i) * 2;
    const leaves = (x: number, y: number, h: number, k2 = 1) => <g transform={`rotate(${sway} ${x} ${y})`}>
      <path d={`M${x} ${y} q-6 ${-h / 2} 0 ${-h}`} stroke="#5b8f2b" strokeWidth="6" fill="none" strokeLinecap="round" />
      {h > 40 && [0.45, 0.75, 1].map((f, j) => <path key={j} d={`M${x} ${y - h * f} q${j % 2 ? 34 : -34} -24 ${j % 2 ? 60 : -60} -4 q${j % 2 ? -30 : 30} 18 ${j % 2 ? -60 : 60} 4z`} fill="#6aa83f" transform={`scale(1) `} opacity={k2} />)}
    </g>;
    let art = null;
    if (k === "potato") art = <g>
      <rect x={cx - 170} y={400} width={340} height={190} rx="12" fill="#6d4a2c" /><path d={`M${cx - 170} 400 h340`} stroke="#4e7a2b" strokeWidth="5" />
      <ellipse cx={cx} cy={510} rx={78} ry={46} fill="#c9a66b" stroke="#8a6a3a" strokeWidth="3" />
      {[[-40, -20], [20, -30], [50, 10], [-20, 20]].map(([dx, dy], j) => <circle key={j} cx={cx + dx} cy={510 + dy} r="5" fill="#6b4f2a" />)}
      {g > 0.1 && [[-40, -20], [20, -30]].map(([dx, dy], j) => { const h = clamp((g - 0.1) / 0.8) * (j ? 240 : 190); return <g key={j}>
        {leaves(cx + dx, 510 + dy, h)}
        <path d={`M${cx + dx} ${516 + dy} q-10 30 -4 ${50 * clamp(g * 1.5)}`} stroke="#efe3c5" strokeWidth="3" fill="none" /></g>; })}
    </g>;
    if (k === "onion") art = <g>
      <rect x={cx - 80} y={440} width={160} height={160} rx="14" fill="#e0f2fe" stroke="#8fb3c7" strokeWidth="4" opacity=".9" />
      <rect x={cx - 76} y={470} width={152} height={126} rx="10" fill="#7cc4ea" opacity=".55" />
      {g > 0.05 && Array.from({ length: 9 }, (_, j) => <path key={j} d={`M${cx - 24 + j * 6} 450 q${(j - 4) * 4} ${60 * clamp(g * 1.4)} ${(j - 4) * 7} ${120 * clamp(g * 1.4)}`} stroke="#f5f0e6" strokeWidth="3" fill="none" />)}
      <path d={`M${cx - 50} 420 q0 -50 50 -64 q50 14 50 64 q-4 28 -50 30 q-46 -2 -50 -30z`} fill="#d8a7c9" stroke="#9d4f86" strokeWidth="3" />
      <path d={`M${cx - 20} 360 q-8 30 -6 80 M${cx + 20} 360 q8 30 6 80`} stroke="#9d4f86" strokeWidth="2" fill="none" opacity=".6" />
      {g > 0.3 && [-14, 0, 14].map((dx, j) => <path key={j} d={`M${cx + dx} 360 q${dx} ${-90 * clamp((g - 0.3) / 0.7)} ${dx * 2.4} ${-200 * clamp((g - 0.3) / 0.7)}`} stroke="#66a84f" strokeWidth="9" fill="none" strokeLinecap="round" />)}
    </g>;
    if (k === "cutting") art = <g>
      <path d={`M${cx - 110} 470 h220 l-26 130 h-168z`} fill="#c2703d" stroke="#8a4a22" strokeWidth="3" /><rect x={cx - 118} y={460} width={236} height={22} rx="6" fill="#d9864f" />
      <ellipse cx={cx} cy={470} rx={104} ry={10} fill="#5d3c22" />
      <path d={`M${cx} 560 V340`} stroke="#6b8e23" strokeWidth="10" strokeLinecap="round" />
      {[[-1, 380], [1, 410]].map(([s, y], j) => <path key={j} d={`M${cx} ${y} l${s * 10} -6`} stroke="#8a4a22" strokeWidth="4" />)}
      {g > 0.15 && Array.from({ length: 6 }, (_, j) => <path key={j} d={`M${cx} 556 q${(j - 2.5) * 12} 20 ${(j - 2.5) * 20} ${32 * clamp((g - 0.15) / 0.4)}`} stroke="#efe3c5" strokeWidth="3" fill="none" />)}
      {g > 0.45 && [[-1, 360], [1, 330], [-1, 300]].map(([s, y], j) => { const k3 = clamp((g - 0.45 - j * 0.1) / 0.3); return <path key={j} d={`M${cx} ${y} q${s * 30} -26 ${s * 56 * k3} -6 q${-s * 26} 16 ${-s * 56 * k3} 6z`} fill="#4f9a3a" />; })}
      {g > 0.85 && <g transform={`translate(${cx} 300) scale(${clamp((g - 0.85) / 0.15)})`}>{Array.from({ length: 8 }, (_, j) => <ellipse key={j} cx="0" cy="-12" rx="11" ry="16" fill="#e11d48" stroke="#9f1239" strokeWidth="1.5" transform={`rotate(${j * 45})`} />)}<circle r="9" fill="#be123c" /></g>}
    </g>;
    return <g key={i} opacity={o}>{art}<Pill x={cx} y={618} w={Math.min(cw - 16, LAB[k].length * 13 + 40)} h={40} fill={COLS[i]} fs={fit(LAB[k], Math.min(cw - 30, 380), 20)}>{LAB[k]}</Pill></g>;
  })}</g>;
}

/* ---------------------------------------------------------------- relate */
const REL = { pred: "الافتراس", comp: "التنافس", comm: "التعايش", mutual: "التقايض", link: "" };
const SIGN: Record<string, [string, string, string]> = { "+": ["+", GREEN, "يستفيد"], "-": ["−", RED, "يتضرّر"], "0": ["0", "#64748b", "لا يستفيدُ ولا يتضرّر"] };
function Relate({ a, b, type, res, la, lb, note, u, t }: { a: ET; b: ET; type: "pred" | "comp" | "comm" | "mutual" | "link"; res?: ET; la?: string; lb?: string; note?: string; u: number; t: number }) {
  const at = (s: number, d = 0.06) => ease((u - s) / d), AX = 1110, BX = 490, Y = 320;
  const lunge = type === "pred" ? Math.sin(clamp((u - 0.18) / 0.2) * Math.PI) * 120 : 0, tug = type === "comp" && u > 0.2 && u < 0.6 ? Math.sin(t * 7) * 10 : 0;
  const sg = type === "pred" ? ["+", "-"] : type === "comp" ? ["-", "-"] : type === "comm" ? ["0", "+"] : type === "mutual" ? ["+", "+"] : null;
  const who = (x: number, it: ET, i: number, dx: number) => <g opacity={at(0.02 + i * 0.06)} transform={`translate(${x + dx} ${Y})`}>
    <circle r={124} fill={COLS[i]} opacity=".12" /><circle r={112} fill="#fff" stroke={COLS[i]} strokeWidth="6" />
    <Emo x={0} y={0} s={128}>{it.e}</Emo>
    <Pill x={0} y={152} w={Math.max(160, it.t.length * 17 + 40)} h={46} fill={COLS[i]} fs={25}>{it.t}</Pill>
  </g>;
  const arrow = (x1: number, x2: number, y: number, label: string | undefined, c: string, o: number) => {
    const d = x2 > x1 ? 1 : -1;
    return <g opacity={o}><path d={`M${x1} ${y} Q800 ${y - 40} ${x2} ${y}`} stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={`M0 0 L-22 -13 L-22 13z`} fill={c} transform={`translate(${x2} ${y}) rotate(${d > 0 ? 8 : 172})`} />
      {label && <Pill x={800} y={y - 52} w={Math.max(180, label.length * 15 + 40)} h={40} fill={c} fs={21}>{label}</Pill>}</g>;
  };
  return <g>
    {REL[type] && <Cap y={132} text={REL[type]} fill={PURPLE} o={at(0.02)} />}
    {type === "pred" && arrow(AX - 140, BX + 140, Y - 10, la ?? "يتغذّى على", RED, at(0.12))}
    {type === "comp" && res && <g opacity={at(0.12)}>
      <circle cx={800} cy={Y} r={70} fill="#fef9c3" stroke="#eab308" strokeWidth="5" /><Emo x={800} y={Y} s={74}>{res.e}</Emo>
      <Pill x={800} y={Y + 104} w={Math.max(170, res.t.length * 15 + 40)} h={40} fill="#ca8a04" fs={21}>{res.t}</Pill>
      {[[AX - 130, 880], [BX + 130, 720]].map(([x1, x2], i) => <path key={i} d={`M${x1} ${Y} L${x2} ${Y}`} stroke={ORANGE} strokeWidth="6" strokeDasharray="12 8" />)}
    </g>}
    {(type === "comm" || type === "mutual" || type === "link") && arrow(AX - 140, BX + 140, Y - 40, la, type === "comm" ? TEAL : GREEN, at(0.14))}
    {(type === "mutual" || type === "link") && <g transform={`scale(1 -1) translate(0 ${-2 * Y})`}>{arrow(BX + 140, AX - 140, Y - 40, undefined, BLUE, at(0.24))}</g>}
    {(type === "mutual" || type === "link") && lb && <Pill x={800} y={Y + 100} w={Math.max(180, lb.length * 15 + 40)} h={40} fill={BLUE} fs={21} o={at(0.24)}>{lb}</Pill>}
    {who(AX, a, 0, -lunge + tug)}{who(BX, b, 1, -tug)}
    {sg && sg.map((s, i) => { const [ch, c, w] = SIGN[s], x = i ? BX : AX, o = at(0.46 + i * 0.06);
      return <g key={i} opacity={o}><g transform={`translate(${x + 96} ${Y - 98}) scale(${0.5 + 0.5 * o})`}><circle r={36} fill={c} stroke="#fff" strokeWidth="5" /><T x={0} y={2} s={46} c="#fff">{ch}</T></g>
        <T x={x} y={Y + 206} s={22} c={c} ltr={false}>{w}</T></g>; })}
    {note && <Pill x={800} y={612} w={Math.max(420, note.length * 14 + 60)} h={44} fill={INK} fs={22} o={at(0.7)}>{note}</Pill>}
  </g>;
}

/* ---------------------------------------------------------------- decay */
function Decay({ u, t }: { u: number; t: number }) {
  const day = 1 + Math.floor(clamp((u - 0.06) / 0.38) * 6.99), mold = clamp((u - 0.1) / 0.36), at = (a: number, b = 0.06) => ease((u - a) / b);
  const SP: [number, number, number, number][] = [[1080, 420, 0.05, 1], [1160, 380, 0.15, 1.2], [1120, 470, 0.3, 1], [1200, 450, 0.4, 0.8], [1060, 360, 0.5, 0.9], [1180, 500, 0.6, 1], [1100, 520, 0.7, 0.7], [1220, 400, 0.8, 0.8]];
  const rot = clamp((u - 0.52) / 0.3), sprout = clamp((u - 0.8) / 0.12);
  return <g>
    <Pill x={1140} y={140} w={430} h={44} fill={ORANGE} fs={22} o={at(0.02)}>🍞 العفنُ فطرٌ يتغذّى على الخبزِ ويحلّلُه</Pill>
    <g opacity={at(0.02)}>
      <rect x={930} y={560} width={470} height={16} rx="6" fill="#a47148" />
      <rect x={1000} y={290} width={300} height={268} rx="18" fill="#eaf6fb" opacity=".55" stroke="#9cc6dc" strokeWidth="3" />
      <path d="M1000 312 h300" stroke="#3b82f6" strokeWidth="6" />
      <path d="M1050 548 v-170 q0 -40 50 -44 h80 q50 4 50 44 v170z" fill="#e9b872" stroke="#c68a3e" strokeWidth="8" />
      {SP.map(([x, y, s, k], i) => { const g = clamp((mold - s) / 0.25) * k; return g > 0 && <g key={i}>
        <circle cx={x} cy={y} r={30 * g} fill="#4d7c5a" opacity=".75" /><circle cx={x - 6} cy={y - 4} r={18 * g} fill="#9bbf9b" opacity=".8" />
        {Array.from({ length: 6 }, (_, j) => <circle key={j} cx={x + Math.cos(j) * 22 * g} cy={y + Math.sin(j * 1.7) * 20 * g} r={4 * g} fill="#e5ece3" />)}</g>; })}
      <g transform="translate(1360 230)"><rect x={-52} y={-50} width={104} height={100} rx="12" fill="#fff" stroke="#94a3b8" strokeWidth="3" /><rect x={-52} y={-50} width={104} height={28} rx="10" fill={RED} />
        <T x={0} y={-36} s={18} c="#fff" ltr={false}>اليوم</T><T x={0} y={14} s={44} c={INK}>{day}</T></g>
      {u < 0.08 && <path d={`M1150 ${200 + (u / 0.08) * 120} q-10 18 0 24 q10 -6 0 -24z`} fill="#3b82f6" />}
    </g>
    <Pill x={470} y={140} w={470} h={44} fill={GREEN} fs={22} o={at(0.5)}>🍂 المحلِّلاتُ تعيدُ موادَّ الكائنِ الميّتِ إلى التربة</Pill>
    <g opacity={at(0.48)}>
      <rect x={180} y={430} width={600} height={190} rx="10" fill="#6d4a2c" /><path d="M180 430 h600" stroke="#4e7a2b" strokeWidth="6" />
      {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={200 + ((i * 131) % 560)} cy={448 + ((i * 47) % 160)} r={3 + (i % 3)} fill="#3e2815" opacity=".5" />)}
      <g opacity={1 - rot * 0.9} transform={`translate(${360} ${418}) scale(${1 - rot * 0.4})`}><path d="M-80 0 q40 -50 120 -30 q30 10 50 30 q-80 30 -170 0z" fill="#b7791f" stroke="#7c4a12" strokeWidth="3" /><path d="M-70 0 h150" stroke="#7c4a12" strokeWidth="2" /></g>
      {[[300, 428], [430, 428], [520, 428]].map(([x, y], i) => { const m = clamp((rot - i * 0.12) / 0.3); return m > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${m})`}>
        <rect x={-6} y={-30} width={12} height={30} fill="#f5f0e6" /><path d="M-26 -28 q26 -34 52 0z" fill="#b45309" /><circle cx={-8} cy={-38} r="4" fill="#fde68a" /></g>; })}
      {rot > 0.1 && Array.from({ length: 10 }, (_, i) => <rect key={i} x={240 + i * 30 + Math.sin(t * 3 + i) * 6} y={404 + (i % 3) * 8} width={14} height={6} rx="3" fill="#7c3aed" opacity={0.7 * (1 - rot * 0.5)} />)}
      {rot > 0.4 && [300, 380, 460].map((x, i) => <g key={i} opacity={clamp((rot - 0.4) / 0.3)}><path d={`M${x} 446 v${40 + (i % 2) * 20}`} stroke="#facc15" strokeWidth="5" strokeDasharray="8 6" /><path d={`M${x - 8} ${482 + (i % 2) * 20} l8 12 l8 -12z`} fill="#facc15" /></g>)}
      {sprout > 0 && <g transform={`translate(660 430) scale(${sprout})`}><path d="M0 0 q-4 -40 0 -80" stroke="#5b8f2b" strokeWidth="6" fill="none" /><path d="M0 -76 q-30 -20 -40 4 q22 8 40 -4z M0 -80 q28 -22 40 0 q-22 8 -40 0z" fill="#7cb342" /></g>}
    </g>
    <Pill x={800} y={612} w={600} h={44} fill={INK} fs={22} o={at(0.88)}>المحلِّلات: بعضُ الفطريّاتِ والبكتيريا</Pill>
  </g>;
}

/* ---------------------------------------------------------------- senses */
const STIM: Record<Org, [number, number]> = { eye: [1230, 260], ear: [470, 300], nose: [1210, 400], tongue: [1030, 470], skin: [1220, 560] };
function Senses({ items, together, note, u, t }: { items: { org: Org; e: string; t: string }[]; together?: boolean; note?: string; u: number; t: number }) {
  const n = items.length, span = together ? 0.8 : 0.84 / n;
  const win = (i: number) => { const s0 = together ? 0.04 : 0.04 + i * span; return (a: number, b: number) => ease((u - s0 - span * a) / (span * b)); };
  const live = items.map((_, i) => { const w = win(i); return { show: w(0, 0.2) * (together || i === n - 1 ? 1 : 1 - w(0.92, 0.08)), sig: clamp((u - (together ? 0.04 : 0.04 + i * span) - span * 0.25) / (span * 0.35)), brain: w(0.58, 0.12) * (together || i === n - 1 ? 1 : 1 - w(0.92, 0.08)) }; });
  const brain = Math.max(0, ...live.map((l) => l.brain)), cur = together ? -1 : live.findIndex((l) => l.show > 0.5 && l.brain > 0 && l.brain < 1.01);
  const glow = items.filter((_, i) => live[i].show > 0.4).map((x) => x.org);
  const bubble = together ? (note ?? items.map((x) => x.t).join("، ")) : cur >= 0 ? items[cur].t : "";
  return <g>
    <Head glow={[...glow, ...(brain > 0.5 ? ["brain"] : [])]} brain={brain} nerves={items.filter((_, i) => live[i].sig > 0).map((x) => x.org)} tongue={items.some((x, i) => x.org === "tongue" && live[i].show > 0) ? 1 : 0} />
    {items.map((it, i) => { const l = live[i], [sx, sy] = STIM[it.org], [ox, oy] = ORGAN_AT[it.org];
      return <g key={i}>
        <g opacity={l.show}><circle cx={sx} cy={sy} r={52} fill="#fff" stroke={COLS[i % COLS.length]} strokeWidth="4" /><Emo x={sx} y={sy} s={60}>{it.e}</Emo>
          {[0, 1, 2].map((k) => { const f = ((t * 0.9 + k / 3) % 1), x = sx + (ox - sx) * f, y = sy + (oy - sy) * f;
            return it.org === "ear" ? <path key={k} d={`M${x} ${y - 22} q16 22 0 44`} stroke={BLUE} strokeWidth="4" fill="none" opacity={1 - f} />
              : it.org === "eye" ? <line key={k} x1={x} y1={y} x2={x - 30} y2={y + 4} stroke="#f59e0b" strokeWidth="4" opacity={1 - f} />
              : it.org === "nose" ? <path key={k} d={`M${x} ${y} q-10 -10 -20 0 t-20 0`} stroke="#a855f7" strokeWidth="4" fill="none" opacity={1 - f} /> : null; })}
        </g>
        {l.sig > 0 && l.sig < 1 && [0, 0.12, 0.24].map((d, k) => { const f = clamp(l.sig * 1.25 - d); const [px, py] = along(NERVE[it.org], f); return f > 0 && f < 1 && <circle key={k} cx={px} cy={py} r={11} fill="#fde047" stroke="#f59e0b" strokeWidth="3" />; })}
      </g>; })}
    {bubble && brain > 0.2 && <g opacity={brain}>
      <circle cx={600} cy={210} r={10} fill="#fff" stroke="#cbd5e1" strokeWidth="3" /><circle cx={560} cy={180} r={15} fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
      {(() => { const bw = Math.min(480, Math.max(300, bubble.length * 12 + 50)); return <>
        <rect x={420 - bw / 2} y={118} width={bw} height={56} rx="28" fill="#fff" stroke="#facc15" strokeWidth="4" />
        <T x={420} y={146} s={fit(bubble, bw - 30, 24)} c={INK} ltr={false}>{bubble}</T></>; })()}</g>}
    <Pill x={1150} y={140} w={380} h={42} fill={PINK} fs={21} o={ease((u - 0.02) / 0.06)}>{"الدماغُ مركزُ تحليلِ المعلومات"}</Pill>
    {note && !together && <Pill x={800} y={624} w={Math.max(420, note.length * 14 + 60)} h={40} fill={INK} fs={21} o={ease((u - 0.9) / 0.05)}>{note}</Pill>}
  </g>;
}

/* ---------------------------------------------------------------- scale */
function Scale({ items, note, u }: { items: { e: string; t: string; v: number; u: string }[]; note?: string; u: number }) {
  const n = items.length, span = 0.82 / n;
  const cur = Math.min(n - 1, Math.floor(Math.max(0, u - 0.04) / span)), f = (u - 0.04 - cur * span) / span, it = items[cur];
  const drop = ease(f / 0.2), read = it.v * ease((f - 0.2) / 0.3), leave = cur < n - 1 ? ease((f - 0.86) / 0.12) : 0;
  const shown = Number.isInteger(it.v) ? Math.round(read) : read.toFixed(1);
  return <g>
    <T x={640} y={150} s={30} c={INK} ltr={false} o={drop * (1 - leave)}>{`${it.e} ${it.t}`}</T>
    <ellipse cx={640} cy={600} rx={250} ry={16} fill="#000" opacity=".15" />
    <path d="M430 590 q0 -80 30 -86 h360 q30 6 30 86z" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="3" />
    <rect x={540} y={528} width={200} height={50} rx="8" fill="#1f3b2d" stroke="#0f172a" strokeWidth="3" />
    <T x={640} y={554} s={36} c="#86efac">{iso(`${shown} ${it.u}`)}</T>
    <rect x={450} y={480} width={380} height={22} rx="11" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
    <g opacity={1 - leave}><Emo x={640} y={180 + (410 - 180) * drop - leave * 200} s={130}>{it.e}</Emo></g>
    {items.map((x, i) => { const o = ease((u - 0.04 - i * span - span * 0.55) / 0.04); return <g key={i} opacity={o}>
      <rect x={1040} y={186 + i * 70 - 28} width={380} height={56} rx="16" fill="#fff" stroke={COLS[i % COLS.length]} strokeWidth="3" />
      <T x={1320} y={186 + i * 70} s={24} c={INK} ltr={false}>{`${x.e} ${x.t}`}</T>
      <T x={1100} y={186 + i * 70} s={26} c={COLS[i % COLS.length]}>{`${x.v} ${x.u}`}</T></g>; })}
    {note && <Pill x={800} y={624} w={Math.max(420, note.length * 14 + 60)} h={40} fill={GREEN} fs={21} o={ease((u - 0.88) / 0.05)}>{note}</Pill>}
  </g>;
}

/* ---------------------------------------------------------------- cyl */
function Cyl({ v0, add, max = 100, u }: { v0: number; add: { e: string; t: string; v: number; n?: number }[]; max?: number; u: number }) {
  const m = add.length, span = 0.86 / m, cur = Math.min(m - 1, Math.floor(Math.max(0, u - 0.04) / span)), f = (u - 0.04 - cur * span) / span, it = add[cur], k = it.n ?? 1;
  const fall = ease(f / 0.22), rise = ease((f - 0.18) / 0.2), out = cur < m - 1 ? ease((f - 0.88) / 0.1) : 0, lev = v0 + (it.v - v0) * rise * (1 - out);
  const X = 620, BOT = 588, H = 430, Y = (q: number) => BOT - 14 - (q / max) * (H - 50), d = it.v - v0, at = (a: number) => ease((f - a) / 0.07);
  const rows = [`قبلَ الغمر: ${iso(`${v0} mL`)}`, `بعدَ الغمر: ${iso(`${it.v} mL`)}`, `حجمُ ${k > 1 ? "القطع" : "الجسم"} = ${iso(`${it.v} − ${v0} = ${d} cm³`)}`, ...(k > 1 ? [`القطعةُ الواحدة = ${iso(`${d} ÷ ${k} = ${d / k} cm³`)}`] : [])];
  return <g>
    <T x={1160} y={140} s={fit(it.t, 500, 30)} c={INK} ltr={false} o={fall}>{`${it.e} ${it.t}`}</T>
    <Cylinder x={X} y={BOT} h={H} w={130} max={max} v={lev} id="cyl">
      {Array.from({ length: k }, (_, j) => <Emo key={j} x={X + (k > 1 ? (j - (k - 1) / 2) * 44 : 0)} y={(BOT - H - 40) + (BOT - 56 - (BOT - H - 40)) * fall - out * 420 - j * 6} s={k > 1 ? 44 : 64}>{it.e}</Emo>)}
    </Cylinder>
    {rise > 0.5 && <g opacity={at(0.36) * (1 - out)}><line x1={X + 66} y1={Y(lev)} x2={X + 150} y2={Y(lev)} stroke={ORANGE} strokeWidth="3" strokeDasharray="6 5" />
      <circle cx={X + 210} cy={Y(lev)} r={58} fill="#fff" stroke={ORANGE} strokeWidth="5" /><T x={X + 210} y={Y(lev)} s={30} c={ORANGE}>{iso(`${it.v} mL`)}</T></g>}
    {rows.map((r, i) => <g key={i} opacity={(i === 0 ? at(0.02) : at(0.42 + i * 0.1)) * (1 - out)}>
      <rect x={900} y={210 + i * 86 - 32} width={520} height={64} rx="18" fill={i >= 2 ? "#ecfdf5" : "#fff"} stroke={i >= 2 ? GREEN : "#cbd5e1"} strokeWidth="3" />
      <T x={1160} y={210 + i * 86} s={fit(r, 490, 27)} c={i >= 2 ? "#166534" : INK} ltr={false}>{r}</T></g>)}
    <Pill x={1160} y={566} w={430} h={40} fill={BLUE} fs={20} o={at(0.8) * (1 - out)}>{"المليلترُ الواحدُ = سنتيمترٌ مكعّبٌ واحد"}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- change */
function Change({ rows, title, u, t }: { rows: { a: ET; how: string; b: ET; chem: boolean; sign?: string }[]; title?: string; u: number; t: number }) {
  const n = rows.length, span = 0.84 / n, ys = n === 1 ? [380] : rows.map((_, i) => (title ? 228 : 205) + (i * ((title ? 548 : 540) - (title ? 228 : 205))) / (n - 1));
  const card = (x: number, y: number, it: ET, o: number, c: string) => <g opacity={o} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * o})`}>
    <rect x={-130} y={-54} width={260} height={108} rx="22" fill="#fff" stroke={c} strokeWidth="4" />
    <Emo x={0} y={-16} s={50}>{it.e}</Emo><T x={0} y={32} s={fit(it.t, 240, 24)} c={INK} ltr={false}>{it.t}</T></g>;
  return <g>
    {title && <T x={800} y={134} s={30} c={INK} ltr={false} o={ease(u / 0.05)}>{title}</T>}
    {rows.map((r, i) => {
      const s0 = 0.04 + i * span, at = (a: number, b = 0.18) => ease((u - s0 - span * a) / (span * b)), y = ys[i], c = r.chem ? ORANGE : BLUE;
      const ar = at(0.2, 0.25), x2 = 1030 - (1030 - 580) * ar;
      return <g key={i}>
        {card(1180, y, r.a, at(0), "#94a3b8")}
        {ar > 0 && <g><path d={`M1030 ${y} H${x2}`} stroke={c} strokeWidth="7" strokeLinecap="round" /><path d="M-4 0 L18 -13 L18 13z" fill={c} transform={`translate(${x2} ${y})`} /></g>}
        <T x={805} y={y - 30} s={fit(r.how, 400, 24)} c={c} ltr={false} o={at(0.2)}>{r.how}</T>
        {card(420, y, r.b, at(0.45), c)}
        <g opacity={at(0.65)}>
          {!r.chem ? <><path d={`M420 ${y + 58} Q800 ${y + 112} 1180 ${y + 58}`} stroke={BLUE} strokeWidth="4" strokeDasharray="10 8" fill="none" /><path d="M0 0 L-16 -10 L-16 10z" fill={BLUE} transform={`translate(1180 ${y + 58}) rotate(-12)`} />
            <Pill x={805} y={y + 36} w={360} h={38} fill={BLUE} fs={20}>فيزيائيّ: المادّةُ نفسُها، ويمكنُ إرجاعُها</Pill></>
            : <>{r.sign ? <Pill x={805} y={y + 36} w={Math.min(440, Math.max(300, r.sign.length * 12 + 150))} h={38} fill={ORANGE} fs={20}>{`كيميائيّ · الدليل: ${r.sign}`}</Pill>
                : <Pill x={805} y={y + 36} w={360} h={38} fill={ORANGE} fs={20}>كيميائيّ: مادّةٌ جديدة، لا تعودُ كما كانت</Pill>}
              <rect x={420 - 140 - Math.sin(t * 5) * 3} y={y - 64 - Math.sin(t * 5) * 3} width={280 + Math.sin(t * 5) * 6} height={128 + Math.sin(t * 5) * 6} rx="28" fill="none" stroke={ORANGE} strokeWidth="3" opacity=".45" /></>}
        </g>
      </g>;
    })}
  </g>;
}

export function SciInsert({ p, t, dur }: { p: SciProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "sort": return <Sort {...p} u={u} />;
      case "cards": return <Cards {...p} u={u} />;
      case "cycle": return <Cycle {...p} u={u} t={t} />;
      case "key": return <Key {...p} u={u} />;
      case "cells": return <Cells {...p} u={u} t={t} />;
      case "flower": return <FlowerShot phase={p.phase} u={u} t={t} />;
      case "sprout": return <Sprout {...p} u={u} t={t} />;
      case "cover": return <Cover u={u} t={t} />;
      case "veg": return <Veg {...p} u={u} t={t} />;
      case "relate": return <Relate {...p} u={u} t={t} />;
      case "decay": return <Decay u={u} t={t} />;
      case "senses": return <Senses {...p} u={u} t={t} />;
      case "scale": return <Scale {...p} u={u} />;
      case "cyl": return <Cyl {...p} u={u} />;
      case "change": return <Change {...p} u={u} t={t} />;
    }
  })()}</g>;
}
