"use client";
/* Grades 5–8 science shots of a documentary lesson film, on the dark studio backdrop (1600 × 900, kept above y ≈ 680):
 *   pics:    two to four real photos side by side, one after another, each with its caption (kinds of environment …);
 *   levels:  nested rings that grow from the inside out (organism → population → community → ecosystem);
  *   sflow:   steps in boxes joined by arrows, right to left, or round a circle when cycle is set;
 *   ctree:   a classification tree: the group on top, its branches under it, and the members of each branch;
 *   callout: a photo with labels pointing at its parts (x, y from 0 to 1 across the photo);
 *   defn:    a glossary card: the term, its English name and its definition, over a photo when src is given. */
import { useId, type ReactNode } from "react";
import { Panel, Tx, ease } from "./G5Insert";

type Pic = { src: string; cap?: string };
type Node = { t: string; e?: string; src?: string; kids?: Node[] };
export type TSciProp =
  | { kind: "pics"; items: Pic[]; title?: string }
  | { kind: "levels"; rings: { t: string; e?: string }[]; note?: string }
  | { kind: "sflow"; steps: { t: string; e?: string; src?: string }[]; cycle?: boolean; title?: string }
  | { kind: "ctree"; root: Node; note?: string }
  | { kind: "callout"; src: string; tags: { x: number; y: number; t: string }[]; cap?: string }
  | { kind: "defn"; term: string; en?: string; def: string; src?: string };
export const TSCI_KINDS = ["pics", "levels", "sflow", "ctree", "callout", "defn"];

const GOLD = "#ffd27a", SKY = "#93c5fd", COLS = ["#3fb68b", "#4fa8ff", "#f5b041", "#ec6fa0", "#a78bfa", "#2dd4bf"];

/** break a line of words into lines of at most n characters */
export function wrap(s: string, n: number): string[] {
  const out: string[] = [];
  for (const w of s.split(/\s+/)) {
    const last = out[out.length - 1];
    if (last !== undefined && (last + " " + w).length <= n) out[out.length - 1] = last + " " + w; else out.push(w);
  }
  return out;
}
const Lines = ({ x, y, s, c, n, lh = 1.35, w, children }: { x: number; y: number; s: number; c?: string; n: number; lh?: number; w?: number; children: string }) => {
  const ls = wrap(children, n);
  return <>{ls.map((l, i) => <Tx key={i} x={x} y={y + (i - (ls.length - 1) / 2) * s * lh} s={s} c={c} w={w}>{l}</Tx>)}</>;
};

function Photo({ src, x, y, w, h, id: id0, r = 22 }: { src: string; x: number; y: number; w: number; h: number; id: string; r?: number }) {
  const id = id0 + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={r} /></clipPath>
      <image href={src} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${id})`} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="3" />
    </>
  );
}

function Pics({ p, t, dur }: { p: Extract<TSciProp, { kind: "pics" }>; t: number; dur: number }) {
  const n = p.items.length, gap = 36, W = n <= 2 ? 620 : n === 3 ? 440 : 330, H = n <= 2 ? 380 : n === 3 ? 320 : 300;
  const x0 = 800 + ((n * W + (n - 1) * gap) / 2) - W, y = p.title ? 170 : 130, step = Math.min(2.2, (dur - 1) / n);
  return (
    <g>
      {p.title && <Tx x={800} y={122} s={40} c={GOLD}>{p.title}</Tx>}
      {p.items.map((it, i) => {
        const k = ease((t - 0.3 - i * step) / 0.7), x = x0 - i * (W + gap);       // right to left
        return (
          <g key={i} opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
            <Photo src={it.src} x={x} y={y} w={W} h={H} id={`pic${i}`} />
            {it.cap && <Lines x={x + W / 2} y={y + H + 44} s={30} n={Math.floor(W / 17)} c="#f1f5f9">{it.cap}</Lines>}
          </g>
        );
      })}
    </g>
  );
}

function Levels({ p, t, dur }: { p: Extract<TSciProp, { kind: "levels" }>; t: number; dur: number }) {
  const n = p.rings.length, step = Math.min(2.4, (dur - 1.5) / n), cx = 800, cy = 360;
  return (
    <g>
      {[...p.rings].map((r, i) => ({ r, i })).reverse().map(({ r, i }) => {
        const k = ease((t - 0.3 - i * step) / 0.8), rx = 150 + i * 150, ry = 60 + i * 68;
        return (
          <g key={i} opacity={k}>
            <ellipse cx={cx} cy={cy} rx={rx * (0.8 + 0.2 * k)} ry={ry * (0.8 + 0.2 * k)} fill={COLS[i % COLS.length]} fillOpacity=".16" stroke={COLS[i % COLS.length]} strokeWidth="4" />
            <Tx x={cx} y={i === 0 ? cy : cy - ry + 36} s={i === 0 ? 40 : 34} c={COLS[i % COLS.length]}>{`${r.e ? r.e + " " : ""}${r.t}`}</Tx>
          </g>
        );
      })}
      {p.note && <Tx x={800} y={662} s={28} c={GOLD} o={ease((t - n * step) / 0.6)}>{p.note}</Tx>}
    </g>
  );
}

function Box({ x, y, w, h, s, c, k }: { x: number; y: number; w: number; h: number; s: { t: string; e?: string; src?: string }; c: string; k: number }) {
  const hasPic = !!s.src;
  return (
    <g opacity={k} transform={`translate(0 ${(1 - k) * 24})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="22" fill="#0b1626" stroke={c} strokeWidth="4" />
      {hasPic && <Photo src={s.src!} x={x - w / 2 + 12} y={y - h / 2 + 12} w={w - 24} h={h * 0.55} id={`bx${Math.round(x)}${Math.round(y)}`} r={14} />}
      {!hasPic && s.e && <Tx x={x} y={y - h * 0.2} s={Math.min(64, h * 0.34)}>{s.e}</Tx>}
      <Lines x={x} y={hasPic ? y + h * 0.3 : s.e ? y + h * 0.22 : y} s={Math.min(28, w / 7.5)} n={Math.max(8, Math.floor(w / 16))} c="#f8fafc">{s.t}</Lines>
    </g>
  );
}

function Flow({ p, t, dur }: { p: Extract<TSciProp, { kind: "sflow" }>; t: number; dur: number }) {
  const n = p.steps.length, step = Math.min(2.4, (dur - 1) / n), y0 = p.title ? 140 : 100;
  let pos: [number, number][], w: number, h: number;
  if (p.cycle) {
    const R = 215, cy = 395; w = 270; h = n > 5 ? 150 : 180;
    pos = p.steps.map((_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [800 + Math.cos(a) * R * 1.75, cy + Math.sin(a) * R]; });
  } else {
    const per = n <= 5 ? n : Math.ceil(n / 2), rows = Math.ceil(n / per);
    w = Math.min(300, (1400 - (per - 1) * 60) / per); h = rows > 1 ? 210 : 280;
    pos = p.steps.map((_, i) => { const r = Math.floor(i / per), c = i % per, rowN = Math.min(per, n - r * per); return [800 + ((rowN - 1) / 2) * (w + 60) - c * (w + 60), y0 + 60 + h / 2 + r * (h + 50)]; });
  }
  const arrows = p.steps.map((_, i) => i).filter((i) => p.cycle || i < n - 1);
  return (
    <g>
      {p.title && <Tx x={800} y={122} s={40} c={GOLD}>{p.title}</Tx>}
      <defs><marker id="fl-ar" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={GOLD} /></marker></defs>
      {arrows.map((i) => {
        const a = pos[i], b = pos[(i + 1) % n], k = ease((t - 0.3 - (i + 1) * step + 0.4) / 0.5);
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        const off = (u: number, v: number) => Math.min(Math.abs(w / 2 / (u || 1e-6)), Math.abs(h / 2 / (v || 1e-6))) + 10;
        const o = off(ux, uy), x1 = a[0] + ux * o, y1 = a[1] + uy * o, x2 = b[0] - ux * o, y2 = b[1] - uy * o;
        return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={GOLD} strokeWidth="5" markerEnd={k > 0.95 ? "url(#fl-ar)" : undefined} opacity={k > 0 ? 1 : 0} />;
      })}
      {p.steps.map((s, i) => <Box key={i} x={pos[i][0]} y={pos[i][1]} w={w} h={h} s={s} c={COLS[i % COLS.length]} k={ease((t - 0.3 - i * step) / 0.6)} />)}
    </g>
  );
}

function Ctree({ p, t, dur }: { p: Extract<TSciProp, { kind: "ctree" }>; t: number; dur: number }) {
  const kids = p.root.kids ?? [], n = kids.length, step = Math.min(2.2, (dur - 2) / Math.max(1, n));
  const W = Math.min(340, 1440 / n), xs = kids.map((_, i) => 800 + ((n - 1) / 2) * W - i * W), ky = 300;
  // members fit between the boxes and the subtitles (below y 660), however many there are
  const mx = Math.max(1, ...kids.map((c) => c.kids?.length ?? 0)), gs = Math.min(mx === 1 ? 120 : 58, (660 - (ky + 150)) / mx), gh = gs - 8, ms = Math.min(25, W / 9, mx === 1 ? 26 : gh * 0.62);
  const k0 = ease((t - 0.2) / 0.6);
  return (
    <g>
      <g opacity={k0}>
        <rect x={800 - 220} y={92} width={440} height={96} rx="24" fill="#0f3d5e" stroke={GOLD} strokeWidth="4" />
        <Tx x={800} y={140} s={38} c="#fff">{`${p.root.e ? p.root.e + " " : ""}${p.root.t}`}</Tx>
      </g>
      {kids.map((c, i) => {
        const k = ease((t - 1 - i * step) / 0.6), col = COLS[i % COLS.length], gk = c.kids ?? [];
        return (
          <g key={i} opacity={k}>
            <path d={`M800 188 C800 240 ${xs[i]} 230 ${xs[i]} ${ky - 60}`} fill="none" stroke={col} strokeWidth="4" />
            {c.src ? (
              <>
                <Photo src={c.src} x={xs[i] - W / 2 + 14} y={ky - 60} w={W - 28} h={150} id={`ct${i}`} r={16} />
                <Tx x={xs[i]} y={ky + 120} s={Math.min(32, W / 7)} c={col}>{c.t}</Tx>
              </>
            ) : (
              <>
                <rect x={xs[i] - W / 2 + 14} y={ky - 60} width={W - 28} height={110} rx="20" fill="#0b1626" stroke={col} strokeWidth="4" />
                {c.e && <Tx x={xs[i]} y={ky - 22} s={44}>{c.e}</Tx>}
                <Tx x={xs[i]} y={c.e ? ky + 26 : ky - 5} s={Math.min(30, W / 7.5)} c={col}>{c.t}</Tx>
              </>
            )}
            {gk.map((g, j) => (
              <g key={j} opacity={ease((t - 1.6 - i * step - j * 0.35) / 0.5)}>
                <rect x={xs[i] - W / 2 + 24} y={ky + 150 + j * gs} width={W - 48} height={gh} rx="14" fill={col} fillOpacity=".18" stroke={col} strokeOpacity=".6" />
                <Lines x={xs[i]} y={ky + 150 + j * gs + gh / 2} s={ms} n={Math.max(6, Math.floor((W - 60) / (ms * 0.52)))} c="#f1f5f9">{`${g.e ? g.e + " " : ""}${g.t}`}</Lines>
              </g>
            ))}
          </g>
        );
      })}
      {p.note && <Tx x={800} y={655} s={30} c={GOLD} o={ease((t - 1.5 - n * step) / 0.6)}>{p.note}</Tx>}
    </g>
  );
}

function Callout({ p, t, dur }: { p: Extract<TSciProp, { kind: "callout" }>; t: number; dur: number }) {
  const X = 470, Y = 110, W = 660, H = 500, n = p.tags.length, step = Math.min(2, (dur - 1.5) / Math.max(1, n));
  // tags on the left half of the photo are labelled on the left side, the others on the right, spread top to bottom
  const sides = p.tags.map((g, i) => ({ g, i, left: g.x < 0.5 }));
  const place = (left: boolean) => { const s = sides.filter((q) => q.left === left).sort((a, b) => a.g.y - b.g.y); return s.map((q, j) => ({ ...q, ly: Y + 40 + ((H - 80) * (j + 0.5)) / s.length })); };
  const all = [...place(true), ...place(false)];
  return (
    <g>
      <Photo src={p.src} x={X} y={Y} w={W} h={H} id="callph" />
      {all.map(({ g, i, left, ly }) => {
        const k = ease((t - 0.8 - i * step) / 0.6), px = X + g.x * W, py = Y + g.y * H, lx = left ? X - 30 : X + W + 30;
        return (
          <g key={i} opacity={k}>
            <circle cx={px} cy={py} r="10" fill={GOLD} stroke="#0b1220" strokeWidth="3" />
            <polyline points={`${px},${py} ${lx},${ly}`} fill="none" stroke={GOLD} strokeWidth="3" />
            <Tx x={left ? lx - 12 : lx + 12} y={ly} s={32} c="#fff" a={left ? "end" : "start"}>{g.t}</Tx>
          </g>
        );
      })}
      {p.cap && <Tx x={800} y={650} s={30} c={SKY}>{p.cap}</Tx>}
    </g>
  );
}

function Defn({ p, t }: { p: Extract<TSciProp, { kind: "defn" }>; t: number }) {
  const k1 = ease((t - 0.2) / 0.6), k2 = ease((t - 0.9) / 0.6), k3 = ease((t - 1.6) / 0.8), X = p.src ? 640 : 800;
  return (
    <g>
      {p.src && <g opacity={k1}><Photo src={p.src} x={1040} y={150} w={440} h={440} id="defph" /></g>}
      <Panel x={X - 440} y={130} w={880} h={480} />
      <g opacity={k1}><Tx x={X} y={225} s={62} c={GOLD}>{p.term}</Tx></g>
      {p.en && <g opacity={k2}><Tx x={X} y={300} s={34} c={SKY} ltr>{p.en}</Tx></g>}
      <g opacity={k3}><Lines x={X} y={p.en ? 450 : 420} s={34} n={40} c="#f1f5f9">{p.def}</Lines></g>
    </g>
  );
}

export function TeenSci({ p, t, dur }: { p: TSciProp; t: number; dur: number }): ReactNode {
  if (p.kind === "pics") return <Pics p={p} t={t} dur={dur} />;
  if (p.kind === "levels") return <Levels p={p} t={t} dur={dur} />;
  if (p.kind === "sflow") return <Flow p={p} t={t} dur={dur} />;
  if (p.kind === "ctree") return <Ctree p={p} t={t} dur={dur} />;
  if (p.kind === "callout") return <Callout p={p} t={t} dur={dur} />;
  return <Defn p={p} t={t} />;
}
