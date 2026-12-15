"use client";
/* English lesson inserts (grade 4): the English itself is drawn left to right, the Arabic help right to left.
 *   words:  a word spotlight (big picture, the word, its meaning) while the whole set fills a grid of cards;
 *   sent:   sentences built tile by tile, the grammar words glowing, the Arabic meaning under each;
 *   chat:   a conversation in speech bubbles, one after the other;
 *   freq:   how often: a week of seven days per row, the ticks filling (always … never, once / twice a week);
 *   tt:     a school timetable filling in, one lesson picked out with «on …» and «at …»;
 *   cmp:    comparing: columns grow, «-er / more … than» between two, the crown on «the -est / the most»;
 *   qty:    how much / how many: plates and glasses (a lot of, some, a few, a little, not any);
 *   route:  directions on a town map: a walker follows the commands to the place;
 *   then:   then and now, side by side (sepia past, bright present);
 *   vform:  a word changes form: play → played, go → went, quick → quickly, 1 → first (with a sound tag);
 *   count:  counting in tens with ten-rods up to one hundred.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (x 170–1430, y 118–622). */
import type { ReactNode } from "react";
import { clamp, ease, Panel } from "./MulInsert";
import { GREEN, INK, RED } from "./GeoInsert";
import { Emo } from "./SciArt";
import { at, lerp } from "./SciInsert2";

type W = { e?: string; w: string; m?: string };
export type EnProp =
  | { kind: "words"; items: W[]; title?: string }
  | { kind: "sent"; lines: { t: string; hl?: string[]; m?: string; e?: string }[]; title?: string }
  | { kind: "chat"; items: { e: string; t: string; r?: boolean; m?: string }[]; title?: string }
  | { kind: "freq"; rows: { w: string; n: number; m?: string }[]; title?: string; days?: boolean[][] }
  | { kind: "tt"; days: string[]; times: string[]; cells: { d: number; t: number; e: string; s: string }[]; hl: [number, number]; on: string; at: string; title?: string }
  | { kind: "cmp"; items: { e: string; t: string; v: number }[]; forms: [string, string, string]; pair?: [number, number]; unit?: string; title?: string }
  | { kind: "qty"; items: { e: string; w: string; n?: number; fill?: number; m?: string }[]; title?: string }
  | { kind: "route"; steps: { t: string; d: "S" | "L" | "R" | "X" }[]; goal: { e: string; w: string }; start?: string }
  | { kind: "then"; a: string; b: string; items: { e: string; t: string; k: 0 | 1 }[]; title?: string }
  | { kind: "vform"; items: { a: string; b: string; e?: string; tag?: string; m?: string }[]; title?: string; tags?: string[] }
  | { kind: "count"; to?: number };
export const EN_KINDS = ["words", "sent", "chat", "freq", "tt", "cmp", "qty", "route", "then", "vform", "count"];

const BLUE = "#2563eb", ORANGE = "#ea580c", TEAL = "#0d9488", PURPLE = "#7c3aed", PINK = "#db2777", GOLD = "#d4a017";
const PAL = [BLUE, ORANGE, TEAL, PURPLE, PINK, "#0891b2", "#65a30d", "#b45309"];
const AR = /[؀-ۿ]/;
/** a text in either script; Latin is laid out left to right */
const T = ({ x, y, s = 24, c = INK, w = 800, a = "middle", o = 1, children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "middle" | "start" | "end"; o?: number; children: ReactNode }) => {
  const ar = typeof children === "string" && AR.test(children), anchor = ar && a !== "middle" ? (a === "start" ? "end" : "start") : a;   // start = the left edge in both scripts
  return <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor={anchor} dominantBaseline="central" direction={ar ? "rtl" : "ltr"} style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>{children}</text>;
};
const tw = (s: string, fs: number) => s.length * fs * (AR.test(s) ? 0.5 : 0.56);
const Chip = ({ x, y, text, fill, c = "#fff", fs = 22, o = 1 }: { x: number; y: number; text: string; fill: string; c?: string; fs?: number; o?: number }) => {
  const w = Math.max(90, tw(text, fs) + 40), h = fs * 1.75;
  return <g opacity={o}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} /><T x={x} y={y + 1} s={fs} c={c}>{text}</T></g>;
};
const Title = ({ text, o = 1 }: { text?: string; o?: number }) => text ? <Chip x={800} y={150} text={text} fill={INK} fs={22} o={o} /> : null;
const wrapW = (s: string, n: number) => {
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) { if (cur && (cur + " " + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out;
};
const Spark = ({ x, y, t, o = 1 }: { x: number; y: number; t: number; o?: number }) => <g opacity={o}>
  {Array.from({ length: 6 }, (_, i) => { const a = i * 1.047 + t * 1.5, r = 26 + Math.sin(t * 5 + i) * 6;
    return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={3.5} fill="#fbbf24" />; })}
</g>;

/* ================================================================ words */
function Words({ p, u, t }: { p: Extract<EnProp, { kind: "words" }>; u: number; t: number }) {
  const n = p.items.length, ap = (i: number) => 0.04 + (i * 0.84) / n, cur = p.items.reduce((k, _, i) => (u >= ap(i) ? i : k), 0), it = p.items[cur];
  const f = clamp((u - ap(cur)) / 0.05), sc = 0.6 + 0.4 * ease(f) + Math.sin(f * Math.PI) * 0.08, col = PAL[cur % PAL.length];
  const cols = n <= 4 ? 2 : n <= 9 ? 3 : 4, rows = Math.ceil(n / cols), gw = 690, cw = gw / cols - 12, ch = Math.min(112, (p.title ? 390 : 430) / rows - 12);
  const gx0 = 720, gy0 = (p.title ? 196 : 150) + ((p.title ? 410 : 450) - rows * (ch + 12)) / 2, cx = 440;
  return <g>
    <defs><radialGradient id="en-wsp"><stop offset="0" stopColor="#fff7d6" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient></defs>
    {/* spotlight card */}
    <rect x={190} y={140} width={500} height={460} rx={30} fill="#fff" stroke="#e2e8f0" strokeWidth="3" />
    <path d="M190 200 V170 Q190 140 220 140 H660 Q690 140 690 170 V200Z" fill={col} />
    <T x={cx} y={171} s={22} c="#fff">{`${cur + 1} / ${n}`}</T>
    <circle cx={cx} cy={325} r={118} fill="url(#en-wsp)" />
    <g transform={`translate(${cx} 325) scale(${sc}) translate(${-cx} -325)`}><Emo x={cx} y={325} s={128}>{it.e ?? "🔤"}</Emo></g>
    <T x={cx} y={480} s={it.w.length > 18 ? 34 : it.w.length > 13 ? 40 : 50} c={col} o={at(u, ap(cur) + 0.01, 0.04)}>{it.w}</T>
    {it.m && <T x={cx} y={542} s={27} c="#475569" o={at(u, ap(cur) + 0.03, 0.04)}>{it.m}</T>}
    <g opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 4))}><Emo x={645} y={240} s={32}>🔊</Emo></g>
    {/* the set */}
    {p.items.map((w, i) => {
      const c = i % cols, r = Math.floor(i / cols), x = gx0 + c * (cw + 12), y = gy0 + r * (ch + 12), on = u >= ap(i), now = i === cur;
      const fs = Math.max(13, Math.min(21, (cw - 74) / (w.w.length * 0.56)));
      return <g key={i} opacity={on ? 1 : 0.28}>
        <rect x={x} y={y} width={cw} height={ch} rx={16} fill={now ? "#fffbeb" : "#fff"} stroke={now ? GOLD : on ? PAL[i % PAL.length] : "#cbd5e1"} strokeWidth={now ? 5 : 2.5} />
        {w.e && /^[ -~]+$/.test(w.e) ? <g><rect x={x + 8} y={y + ch / 2 - 17} width={52} height={34} rx={10} fill={PAL[i % PAL.length]} /><T x={x + 34} y={y + ch / 2} s={Math.min(19, 46 / (w.e.length * 0.56))} c="#fff">{w.e}</T></g>
          : <Emo x={x + 34} y={y + ch / 2} s={Math.min(38, ch * 0.42)}>{w.e ?? "🔤"}</Emo>}
        <T x={x + 62} y={y + ch / 2 - (w.m && on ? 13 : 0)} s={fs} c={INK} a="start">{w.w}</T>
        {w.m && on && <T x={x + 62} y={y + ch / 2 + 17} s={15} c="#64748b" a="start">{w.m}</T>}
      </g>;
    })}
    {p.title && <Chip x={gx0 + gw / 2} y={160} text={p.title} fill={INK} fs={21} />}
  </g>;
}

/* ================================================================ sentences */
function Sent({ p, u, t }: { p: Extract<EnProp, { kind: "sent" }>; u: number; t: number }) {
  const L = p.lines, n = L.length, span = 0.86 / n, gap = n <= 2 ? 170 : n === 3 ? 140 : 112, y0 = 360 - ((n - 1) * gap) / 2 + (p.title ? 18 : 0);
  return <g>
    <Title text={p.title} />
    {L.map((l, i) => {
      const toks = l.t.split(" "), fs = toks.join(" ").length > 34 ? 26 : 32, a = 0.04 + i * span, hl = new Set((l.hl ?? []).flatMap((h) => h.toLowerCase().split(/\s+/).map((w) => w.replace(/[.,!?]/g, ""))));   // a phrase lights each of its words
      const ws = toks.map((k) => tw(k, fs) + 26), total = ws.reduce((s, w) => s + w + 10, -10) + (l.e ? 70 : 0);
      let x = 800 - total / 2 + (l.e ? 70 : 0); const y = y0 + i * gap;
      return <g key={i} opacity={u >= a ? 1 : 0}>
        {l.e && <Emo x={800 - total / 2 + 28} y={y} s={44}>{l.e}</Emo>}
        {toks.map((k, j) => {
          const f = clamp((u - a - (j * span * 0.5) / toks.length) / 0.03), w = ws[j], cx = x + w / 2; x += w + 10;
          const isH = hl.has(k.toLowerCase().replace(/[.,!?]/g, "")) || hl.has(k.toLowerCase()), bob = isH ? Math.sin(t * 5 + j) * 3 : 0;
          return <g key={j} opacity={f} transform={`translate(0 ${(1 - ease(f)) * -40 + bob})`}>
            <rect x={cx - w / 2} y={y - fs * 0.95} width={w} height={fs * 1.9} rx={14} fill={isH ? ORANGE : "#fff"} stroke={isH ? "#c2410c" : "#cbd5e1"} strokeWidth="2.5" />
            <T x={cx} y={y + 1} s={fs} c={isH ? "#fff" : INK}>{k}</T>
          </g>;
        })}
        {l.m && <T x={800} y={y + fs * 1.55} s={21} c="#64748b" o={at(u, a + span * 0.55, 0.05)}>{l.m}</T>}
      </g>;
    })}
  </g>;
}

/* ================================================================ chat */
function Chat({ p, u, t }: { p: Extract<EnProp, { kind: "chat" }>; u: number; t: number }) {
  const n = p.items.length, ap = (i: number) => 0.03 + (i * 0.86) / n;
  const B = p.items.map((b) => { const lines = wrapW(b.t, 34); return { ...b, lines, h: lines.length * 36 + 28 + (b.m ? 28 : 0) }; });
  const shown = B.filter((_, i) => u >= ap(i)).length, typing = shown < n && u >= ap(shown) - 0.05;
  let y = 0; const ys = B.map((b) => { const yy = y; y += b.h + 18; return yy; });
  const bottom = shown ? ys[shown - 1] + B[shown - 1].h : 0, area = 440 - (p.title ? 40 : 0), off = Math.max(0, bottom + (typing ? 70 : 0) - area);
  const top = 150 + (p.title ? 40 : 0);
  return <g>
    <defs><clipPath id="en-chc"><rect x={170} y={top - 6} width={1260} height={area + 20} /></clipPath></defs>
    <Title text={p.title} />
    <g clipPath="url(#en-chc)"><g transform={`translate(0 ${top - off})`}>
      {B.map((b, i) => {
        if (i >= shown) return null;
        const f = clamp((u - ap(i)) / 0.035), w = Math.max(...b.lines.map((l) => tw(l, 26))) + 48, right = !!b.r;
        const ax = right ? 1360 : 240, bx = right ? 1300 - w : 300, c = right ? "#dcfce7" : "#e0f2fe", st = right ? GREEN : BLUE;
        const gone = clamp((ys[i] + b.h - off - 8) / 70); // a bubble that scrolls up out of the window fades away
        return <g key={i} opacity={f * gone} transform={`translate(${(1 - ease(f)) * (right ? 40 : -40)} ${ys[i]})`}>
          <circle cx={ax} cy={30} r={32} fill="#fff" stroke={st} strokeWidth="3" /><Emo x={ax} y={31} s={36}>{b.e}</Emo>
          <rect x={bx} y={0} width={w} height={b.h} rx={22} fill={c} stroke={st} strokeWidth="2.5" />
          <path d={right ? `M${bx + w} 22 l18 8 l-18 10z` : `M${bx} 22 l-18 8 l18 10z`} fill={c} stroke={st} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x={right ? bx + w - 4 : bx + 1} y={20} width={4} height={22} fill={c} />
          {b.lines.map((l, j) => <T key={j} x={bx + 24} y={32 + j * 36} s={26} a="start" c={INK}>{l}</T>)}
          {b.m && <T x={bx + w - 20} y={b.h - 22} s={18} c="#64748b" a="end">{b.m}</T>}
        </g>;
      })}
      {typing && <g transform={`translate(0 ${shown ? ys[shown - 1] + B[shown - 1].h + 18 : 0})`}>
        {(() => { const r = !!B[shown].r, x = r ? 1210 : 300;
          return <><rect x={x} y={0} width={90} height={50} rx={25} fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
            {[0, 1, 2].map((k) => <circle key={k} cx={x + 25 + k * 20} cy={25 + Math.sin(t * 8 - k) * 4} r={6} fill="#94a3b8" />)}</>; })()}
      </g>}
    </g></g>
  </g>;
}

/* ================================================================ how often */
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SPREAD: Record<number, boolean[]> = Object.fromEntries(Object.entries({ 0: "0000000", 1: "0001000", 2: "0100100", 3: "1010100", 4: "1011010", 5: "1101110", 6: "1111101", 7: "1111111" })
  .map(([k, v]) => [Number(k), v.split("").map((c) => c === "1")]));
function Freq({ p, u, t }: { p: Extract<EnProp, { kind: "freq" }>; u: number; t: number }) {
  const n = p.rows.length, gap = Math.min(96, 400 / n), y0 = 250 + (p.title ? 10 : 0), ap = (i: number) => 0.06 + (i * 0.82) / n;
  return <g>
    <Title text={p.title} />
    {DAYS.map((d, j) => <T key={j} x={700 + j * 96} y={y0 - 62} s={20} c="#64748b">{d}</T>)}
    {p.rows.map((r, i) => {
      const y = y0 + i * gap, a = ap(i), on = u >= a, days = p.days?.[i] ?? SPREAD[r.n] ?? SPREAD[0], c = PAL[i % PAL.length];
      return <g key={i} opacity={on ? 1 : 0.25}>
        <rect x={190} y={y - gap * 0.42} width={1220} height={gap * 0.84} rx={20} fill={on && u < (i + 1 < n ? ap(i + 1) : 2) ? "#fffbeb" : "#fff"} stroke="#e2e8f0" strokeWidth="2" />
        <T x={220} y={y - (r.m ? 12 : 0)} s={30} c={c} a="start">{r.w}</T>
        {r.m && <T x={610} y={y + 20} s={18} c="#64748b" a="end">{r.m}</T>}
        {days.map((d, j) => { const f = clamp((u - a - j * 0.012) / 0.03), x = 700 + j * 96;
          return <g key={j}><circle cx={x} cy={y} r={26} fill={d && f > 0 ? c : "#f1f5f9"} stroke={d ? c : "#cbd5e1"} strokeWidth="3" opacity={d ? 0.25 + 0.75 * f : 1} />
            {d && f > 0 && <path d={`M${x - 11} ${y} l8 9 l15 -17`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={f} />}
            {!d && on && <path d={`M${x - 8} ${y - 8} l16 16 M${x + 8} ${y - 8} l-16 16`} stroke="#cbd5e1" strokeWidth="3" />}</g>; })}
        <T x={1385} y={y} s={22} c={c}>{`${days.filter(Boolean).length}/7`}</T>
      </g>;
    })}
  </g>;
}

/* ================================================================ timetable */
function Tt({ p, u, t }: { p: Extract<EnProp, { kind: "tt" }>; u: number; t: number }) {
  const nd = p.days.length, nt = p.times.length, cw = Math.min(190, 1000 / nd), rh = Math.min(84, 340 / nt), x0 = 800 - (nd * cw) / 2 + 70, y0 = 230;
  const [hd, ht] = p.hl, focus = at(u, 0.62, 0.06);
  return <g>
    <Title text={p.title} />
    {p.days.map((d, j) => <g key={j}><rect x={x0 + j * cw + 4} y={y0 - 52} width={cw - 8} height={44} rx={12} fill={j === hd ? mixF(BLUE, focus) : INK} />
      <T x={x0 + j * cw + cw / 2} y={y0 - 30} s={21} c="#fff">{d}</T></g>)}
    {p.times.map((h, i) => <g key={i}><rect x={x0 - 150} y={y0 + i * rh + 4} width={140} height={rh - 8} rx={12} fill={i === ht ? mixF(ORANGE, focus) : "#475569"} />
      <T x={x0 - 80} y={y0 + i * rh + rh / 2} s={20} c="#fff">{h}</T></g>)}
    {p.cells.map((c, k) => {
      const f = clamp((u - 0.05 - (k * 0.5) / p.cells.length) / 0.04), x = x0 + c.d * cw, y = y0 + c.t * rh, hot = c.d === hd && c.t === ht;
      return <g key={k} opacity={f * (hot || focus < 0.5 ? 1 : 0.45)}>
        <rect x={x + 4} y={y + 4} width={cw - 8} height={rh - 8} rx={14} fill={hot && focus > 0 ? "#fffbeb" : "#fff"} stroke={hot && focus > 0 ? GOLD : "#cbd5e1"} strokeWidth={hot && focus > 0 ? 5 + Math.sin(t * 6) * 2 : 2} />
        <Emo x={x + 30} y={y + rh / 2} s={28}>{c.e}</Emo>
        <T x={x + 52} y={y + rh / 2} s={cw < 150 ? 15 : 18} c={INK} a="start">{c.s}</T>
      </g>;
    })}
    <Chip x={x0 + hd * cw + cw / 2} y={y0 - 88} text={p.on} fill={BLUE} fs={22} o={at(u, 0.7)} />
    <Chip x={x0 - 80} y={y0 + nt * rh + 36} text={p.at} fill={ORANGE} fs={22} o={at(u, 0.78)} />
  </g>;
}
const mixF = (c: string, f: number) => (f > 0.5 ? c : "#334155");

/* ================================================================ comparing */
function Cmp({ p, u, t }: { p: Extract<EnProp, { kind: "cmp" }>; u: number; t: number }) {
  const n = p.items.length, mx = Math.max(...p.items.map((i) => i.v)), cw = Math.min(220, 800 / n), x0 = 760 - (n * cw) / 2 + cw / 2 + 120, base = 560, H = 300;
  const grow = ease(clamp((u - 0.06) / 0.3)), [a, b] = p.pair ?? [0, 1], pairOn = at(u, 0.42), crown = at(u, 0.7), best = p.items.findIndex((i) => i.v === mx);
  const [f1, f2, f3] = p.forms;
  return <g>
    <Title text={p.title} />
    <line x1={x0 - cw / 2 - 30} y1={base} x2={x0 + (n - 0.5) * cw + 30} y2={base} stroke="#94a3b8" strokeWidth="4" />
    {p.items.map((it, i) => {
      const h = Math.max(0.16, it.v / mx) * H * grow, x = x0 + i * cw, hot = (pairOn > 0 && crown === 0 && (i === a || i === b)) || (crown > 0 && i === best);
      return <g key={i}>
        <rect x={x - cw * 0.32} y={base - h} width={cw * 0.64} height={h} rx={12} fill={PAL[i % PAL.length]} opacity={hot ? 1 : 0.55} />
        <Emo x={x} y={base - h - 34} s={46}>{it.e}</Emo>
        <T x={x} y={base + 28} s={20} c={INK}>{it.t}</T>
        {p.unit && <T x={x} y={base - h + 22} s={17} c="#fff" o={grow}>{`${it.v} ${p.unit}`}</T>}
        {crown > 0 && i === best && <g opacity={crown}><Emo x={x} y={base - h - 96} s={44}>👑</Emo><Spark x={x} y={base - h - 96} t={t} /></g>}
      </g>;
    })}
    {/* the forms */}
    <g>
      <Chip x={1290} y={230} text={f1} fill="#475569" fs={24} o={at(u, 0.1)} />
      <Chip x={1290} y={300} text={f2} fill={BLUE} fs={24} o={at(u, 0.42)} />
      <Chip x={1290} y={370} text={f3} fill={ORANGE} fs={24} o={at(u, 0.7)} />
      <path d="M1290 252 v22 M1282 266 l8 8 l8 -8" stroke="#94a3b8" strokeWidth="3" fill="none" opacity={at(u, 0.42)} />
      <path d="M1290 322 v22 M1282 336 l8 8 l8 -8" stroke="#94a3b8" strokeWidth="3" fill="none" opacity={at(u, 0.7)} />
    </g>
    {pairOn > 0 && crown < 1 && <T x={760} y={196} s={28} c={BLUE} o={pairOn * (1 - crown)}>{`${p.items[a].t} ${f2} ${p.items[b].t}`}</T>}
    {crown > 0 && <T x={760} y={196} s={28} c={ORANGE} o={crown}>{`${p.items[best].t}: ${f3}`}</T>}
  </g>;
}

/* ================================================================ how much / how many */
function Qty({ p, u, t }: { p: Extract<EnProp, { kind: "qty" }>; u: number; t: number }) {
  const n = p.items.length, cw = 1180 / n, ap = (i: number) => 0.04 + (i * 0.84) / n;
  return <g>
    <Title text={p.title} />
    <rect x={190} y={470} width={1220} height={26} rx={10} fill="#d6b48a" /><rect x={190} y={496} width={1220} height={12} fill="#b08860" />
    {p.items.map((it, i) => {
      const cx = 210 + cw * i + cw / 2, f = clamp((u - ap(i)) / 0.06), on = u >= ap(i), cur = on && (i === n - 1 || u < ap(i + 1));
      const glass = it.fill !== undefined;
      return <g key={i} opacity={on ? 1 : 0.25}>
        {cur && <rect x={cx - cw / 2 + 8} y={190} width={cw - 16} height={400} rx={20} fill="#fde68a" opacity=".25" />}
        {glass ? <g>
          <path d={`M${cx - 52} 300 L${cx - 42} 466 H${cx + 42} L${cx + 52} 300Z`} fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />
          <clipPath id={`en-q${i}`}><path d={`M${cx - 52} 300 L${cx - 42} 466 H${cx + 42} L${cx + 52} 300Z`} /></clipPath>
          <rect x={cx - 60} y={466 - 160 * (it.fill ?? 0) * f} width={120} height={170} fill="#fbbf24" opacity=".85" clipPath={`url(#en-q${i})`} />
          <Emo x={cx} y={258} s={40}>{it.e}</Emo>
        </g> : <g>
          <ellipse cx={cx} cy={460} rx={Math.min(110, cw * 0.42)} ry={16} fill="#fff" stroke="#cbd5e1" strokeWidth="3" />
          {(it.n ?? 0) === 0 ? <g opacity={f}><Emo x={cx} y={400} s={50}>{it.e}</Emo><path d={`M${cx - 40} 360 L${cx + 40} 440 M${cx + 40} 360 L${cx - 40} 440`} stroke={RED} strokeWidth="9" strokeLinecap="round" /></g>
            : Array.from({ length: it.n ?? 0 }, (_, k) => { const row = Math.floor(k / 4), col = k % 4, inRow = Math.min(4, (it.n ?? 0) - row * 4), g = clamp((f * (it.n ?? 1) - k) / 1.2);
              return <g key={k} opacity={g}><Emo x={cx + (col - (inRow - 1) / 2) * 38} y={440 - row * 34 - (1 - g) * 30} s={36}>{it.e}</Emo></g>; })}
        </g>}
        <T x={cx} y={540} s={it.w.length > 15 ? 19 : 23} c={cur ? ORANGE : INK}>{it.w}</T>
        {it.m && <T x={cx} y={574} s={17} c="#64748b">{it.m}</T>}
      </g>;
    })}
  </g>;
}

/* ================================================================ directions */
function Route({ p, u, t }: { p: Extract<EnProp, { kind: "route" }>; u: number; t: number }) {
  // a town of 4 × 3 blocks between 5 × 4 streets; the walker starts at the bottom middle, facing up
  const gx = (c: number) => 270 + c * 170, gy = (r: number) => 572 - r * 124, SW = 30;
  const pts: [number, number][] = [[2, 0]]; let dir = 0, c = 2, r = 0; const cross: [number, number][] = []; // dir 0 up, 1 right, 2 down, 3 left
  for (const s of p.steps) {
    if (s.d === "L") dir = (dir + 3) % 4; if (s.d === "R") dir = (dir + 1) % 4;
    const [dc, dr] = [[0, 1], [1, 0], [0, -1], [-1, 0]][dir];
    if (s.d === "X") cross.push([c + dc / 2, r + dr / 2]);
    c = Math.max(0, Math.min(4, c + dc)); r = Math.max(0, Math.min(3, r + dr)); pts.push([c, r]);
  }
  const n = p.steps.length, prog = clamp((u - 0.06) / 0.74) * n, k = Math.min(n - 1, Math.floor(prog)), f = ease(prog - k);
  const [ca, ra] = pts[k], [cb, rb] = pts[Math.min(n, k + 1)];
  const wx = lerp(gx(ca), gx(cb), prog >= n ? 1 : f), wy = lerp(gy(ra), gy(rb), prog >= n ? 1 : f), done = at(u, 0.82);
  const LOT = [["🏠", "🌳"], ["🏢"], ["🏫"], ["🌳", "🌲"], ["🏪", "🏠"], ["🕌"], ["🏥"], ["🏡", "🌳"], ["⛲"], ["🏠", "🏡"], ["🌲", "🏡"], ["🏬"]];
  const carX = gx(4) - ((t * 70) % (gx(4) - gx(0)));
  return <g>
    <defs><linearGradient id="en-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe8bd" /><stop offset="1" stopColor="#b7dca0" /></linearGradient></defs>
    <rect x={190} y={136} width={860} height={474} rx={22} fill="url(#en-grass)" />
    {/* asphalt with sidewalks and a dashed middle line */}
    {[0, 1, 2, 3].map((rr) => <g key={`h${rr}`}><rect x={gx(0) - SW / 2 - 4} y={gy(rr) - SW / 2 - 4} width={gx(4) - gx(0) + SW + 8} height={SW + 8} fill="#d6d3d1" /><rect x={gx(0) - SW / 2} y={gy(rr) - SW / 2} width={gx(4) - gx(0) + SW} height={SW} fill="#4b5563" /></g>)}
    {[0, 1, 2, 3, 4].map((cc) => <g key={`v${cc}`}><rect x={gx(cc) - SW / 2 - 4} y={gy(3) - SW / 2 - 4} width={SW + 8} height={gy(0) - gy(3) + SW + 8} fill="#d6d3d1" /><rect x={gx(cc) - SW / 2} y={gy(3) - SW / 2} width={SW} height={gy(0) - gy(3) + SW} fill="#4b5563" /></g>)}
    {[0, 1, 2, 3].map((rr) => <line key={`hl${rr}`} x1={gx(0)} y1={gy(rr)} x2={gx(4)} y2={gy(rr)} stroke="#fde68a" strokeWidth="2.5" strokeDasharray="12 12" />)}
    {[0, 1, 2, 3, 4].map((cc) => <line key={`vl${cc}`} x1={gx(cc)} y1={gy(3)} x2={gx(cc)} y2={gy(0)} stroke="#fde68a" strokeWidth="2.5" strokeDasharray="12 12" />)}
    {/* the blocks: grass lots with houses, trees, a school, a mosque ... */}
    {[0, 1, 2].map((rr) => [0, 1, 2, 3].map((cc) => {
      const x = gx(cc) + SW / 2 + 6, y = gy(rr + 1) + SW / 2 + 6, w = 170 - SW - 12, h = 124 - SW - 12, lot = LOT[(rr * 4 + cc) % LOT.length];
      return <g key={`${rr}-${cc}`}>
        <rect x={x} y={y} width={w} height={h} rx={10} fill="#a9d68f" stroke="#8cbf73" strokeWidth="2" />
        <rect x={x + 6} y={y + h - 16} width={w - 12} height={8} rx={4} fill="#94c97a" />
        {lot.map((e, i) => <Emo key={i} x={x + w / 2 + (i - (lot.length - 1) / 2) * 48} y={y + h / 2 + 2} s={lot.length > 1 ? 38 : 48}>{e}</Emo>)}
      </g>;
    }))}
    {cross.map(([cc, rr], i) => <g key={i}>{[-11, -4, 3, 10].map((d) => rr % 1
      ? <rect key={d} x={gx(cc) + d - 2} y={gy(rr) - 12} width={4} height={24} fill="#fff" />
      : <rect key={d} x={gx(cc) - 12} y={gy(rr) + d - 2} width={24} height={4} fill="#fff" />)}</g>)}
    <g transform={`translate(${carX} ${gy(2) + 7})`}><Emo x={0} y={0} s={24}>🚗</Emo></g>
    <polyline points={pts.slice(0, k + 2).map(([cc, rr], i) => i <= k ? `${gx(cc)},${gy(rr)}` : `${wx},${wy}`).join(" ")} fill="none" stroke={ORANGE} strokeWidth="7" strokeDasharray="14 10" strokeLinecap="round" />
    <g transform={`translate(${gx(pts[n][0])} ${gy(pts[n][1])})`}><circle r={34 + done * Math.sin(t * 5) * 5} fill="#fde68a" opacity={0.55 + done * 0.45} /><Emo x={0} y={0} s={40}>{p.goal.e}</Emo></g>
    <Chip x={gx(pts[n][0])} y={gy(pts[n][1]) - 50} text={p.goal.w} fill={GREEN} fs={20} o={done} />
    <g transform={`translate(${gx(2)} ${gy(0) + 26})`}><Emo x={0} y={0} s={24}>{p.start ?? "🏠"}</Emo></g>
    <g transform={`translate(${wx} ${wy - 6})`}><circle r={22} fill="#fff" stroke={BLUE} strokeWidth="4" /><Emo x={0} y={1} s={26}>🚶</Emo></g>
    {/* the commands */}
    <rect x={1080} y={150} width={330} height={440} rx={22} fill="#fff" stroke="#e2e8f0" strokeWidth="3" />
    <T x={1245} y={186} s={22} c="#64748b">Directions</T>
    {p.steps.map((s, i) => { const on = prog >= i, now = k === i && prog < n;
      return <g key={i} opacity={on ? 1 : 0.3}>
        <rect x={1098} y={214 + i * 62} width={294} height={52} rx={14} fill={now ? "#fff7ed" : "#f8fafc"} stroke={now ? ORANGE : "#e2e8f0"} strokeWidth={now ? 4 : 2} />
        <Emo x={1128} y={240 + i * 62} s={26}>{{ S: "⬆️", L: "⬅️", R: "➡️", X: "🚸" }[s.d]}</Emo>
        <T x={1154} y={240 + i * 62} s={s.t.length > 18 ? 17 : 20} c={INK} a="start">{s.t}</T>
      </g>; })}
  </g>;
}

/* ================================================================ then and now */
function Then({ p, u, t }: { p: Extract<EnProp, { kind: "then" }>; u: number; t: number }) {
  const L = p.items.filter((i) => i.k === 0), R = p.items.filter((i) => i.k === 1), all = p.items.length;
  const ap = (it: (typeof p.items)[number]) => 0.08 + (p.items.indexOf(it) * 0.78) / all;
  const Side = ({ x, items, past }: { x: number; items: typeof L; past: boolean }) => <g>
    <rect x={x} y={150} width={600} height={450} rx={26} fill={past ? "#f3e8d2" : "#e0f2fe"} stroke={past ? "#b08860" : "#7dd3fc"} strokeWidth="4" />
    {past && <rect x={x} y={150} width={600} height={450} rx={26} fill="#a16207" opacity=".06" />}
    <Chip x={x + 300} y={190} text={past ? p.a : p.b} fill={past ? "#92400e" : BLUE} fs={24} />
    {items.map((it, i) => { const f = clamp((u - ap(it)) / 0.05), y = 262 + i * Math.min(86, 320 / Math.max(1, items.length - 0.5));
      return <g key={i} opacity={f} transform={`translate(${(1 - ease(f)) * (past ? -30 : 30)} 0)`}>
        <rect x={x + 28} y={y - 32} width={544} height={64} rx={16} fill="#fff" opacity=".92" />
        <g style={past ? { filter: "sepia(1) saturate(.7)" } : undefined}><Emo x={x + 70} y={y} s={40}>{it.e}</Emo></g>
        {(() => { const ls = it.t.length > 34 ? wrapW(it.t, Math.ceil(it.t.length / 2) + 4) : [it.t], fs = Math.min(22, 440 / (Math.max(...ls.map((l) => l.length)) * 0.56));
          return ls.map((l, j) => <T key={j} x={x + 110} y={y + (j - (ls.length - 1) / 2) * (fs + 4)} s={fs} c={INK} a="start">{l}</T>); })()}
      </g>; })}
  </g>;
  return <g>
    <Side x={185} items={L} past />
    <Side x={815} items={R} past={false} />
    <circle cx={800} cy={375} r={30} fill="#fff" stroke="#94a3b8" strokeWidth="3" /><Emo x={800} y={376} s={30}>⏳</Emo>
    {p.title && <Chip x={800} y={128} text={p.title} fill={INK} fs={20} />}
  </g>;
}

/* ================================================================ word forms */
function VForm({ p, u, t }: { p: Extract<EnProp, { kind: "vform" }>; u: number; t: number }) {
  const n = p.items.length, cols = n > 5 ? 2 : 1, per = Math.ceil(n / cols), gap = Math.min(84, 380 / per), y0 = 230 + (p.title ? 12 : 0);
  const ap = (i: number) => 0.05 + (i * 0.82) / n;
  return <g>
    <Title text={p.title} />
    {p.items.map((it, i) => {
      const col = Math.floor(i / per), row = i % per, cx = cols === 1 ? 800 : 500 + col * 600, y = y0 + row * gap, f = clamp((u - ap(i)) / 0.05), m = clamp((u - ap(i) - 0.03) / 0.05);
      const same = it.b.toLowerCase().startsWith(it.a.toLowerCase().replace(/e$/, "")), w1 = tw(it.a, 28) + 36, w2 = tw(it.b, 28) + 36;
      const stem = same ? it.b.slice(0, it.a.replace(/e$/, "").length) : it.b, tail = same ? it.b.slice(stem.length) : "";
      return <g key={i} opacity={f}>
        {it.e && <Emo x={cx - 250} y={y} s={36}>{it.e}</Emo>}
        <rect x={cx - 200} y={y - 28} width={w1} height={56} rx={16} fill="#fff" stroke="#cbd5e1" strokeWidth="2.5" />
        <T x={cx - 200 + w1 / 2} y={y + 1} s={28} c={INK}>{it.a}</T>
        <path d={`M${cx - 200 + w1 + 14} ${y} h50 m-12 -10 l12 10 l-12 10`} stroke="#94a3b8" strokeWidth="4" fill="none" opacity={m} />
        <g opacity={m}>
          <rect x={cx - 200 + w1 + 80} y={y - 28} width={w2} height={56} rx={16} fill={same ? "#eff6ff" : "#fff7ed"} stroke={same ? BLUE : ORANGE} strokeWidth="3" />
          <text x={cx - 200 + w1 + 80 + w2 / 2} y={y + 1} fontSize={28} fontWeight={800} textAnchor="middle" dominantBaseline="central" direction="ltr" style={{ fontFamily: "inherit", unicodeBidi: "isolate" }}>
            <tspan fill={same ? INK : ORANGE}>{stem}</tspan>{tail && <tspan fill={BLUE}>{tail}</tspan>}
          </text>
          {!same && <Spark x={cx - 200 + w1 + 80 + w2} y={y - 24} t={t} o={1 - clamp((u - ap(i) - 0.1) / 0.1)} />}
        </g>
        {it.tag && <Chip x={cx - 200 + w1 + 80 + w2 + 60} y={y} text={it.tag} fill={({ "/d/": TEAL, "/t/": PURPLE, "/ɪd/": PINK } as Record<string, string>)[it.tag] ?? "#475569"} fs={20} o={m} />}
        {it.m && <T x={cx + 290} y={y} s={19} c="#64748b" a="end" o={m}>{it.m}</T>}
      </g>;
    })}
  </g>;
}

/* ================================================================ count in tens */
const TENS = ["ten", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "one hundred"];
function Count({ p, u, t }: { p: Extract<EnProp, { kind: "count" }>; u: number; t: number }) {
  const to = (p.to ?? 100) / 10, k = Math.min(to, Math.floor(clamp((u - 0.04) / 0.8) * to + 0.999)), f = (clamp((u - 0.04) / 0.8) * to) % 1;
  return <g>
    {Array.from({ length: to }, (_, i) => { const on = i < k, x = 260 + i * 92, grow = i === k - 1 ? ease(Math.min(1, f * 3 + (k >= to ? 1 : 0))) : on ? 1 : 0;
      return <g key={i}>
        {Array.from({ length: 10 }, (_, j) => <rect key={j} x={x - 22} y={500 - (j + 1) * 30 * grow} width={44} height={28} rx={5} fill={on ? PAL[i % PAL.length] : "#e2e8f0"} stroke="#fff" strokeWidth="2" opacity={on ? 1 : 0.4} />)}
        <T x={x} y={530} s={24} c={on ? INK : "#cbd5e1"}>{String((i + 1) * 10)}</T>
        <T x={x} y={566} s={TENS[i].length > 7 ? 15 : 18} c={on ? PAL[i % PAL.length] : "#cbd5e1"}>{TENS[i]}</T>
      </g>; })}
    <Chip x={800} y={150} text={k ? `${k * 10}: ${TENS[k - 1]}` : "Count in tens"} fill={INK} fs={26} />
  </g>;
}

export function EnInsert({ p, t, dur }: { p: EnProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "words": return <Words p={p} u={u} t={t} />;
      case "sent": return <Sent p={p} u={u} t={t} />;
      case "chat": return <Chat p={p} u={u} t={t} />;
      case "freq": return <Freq p={p} u={u} t={t} />;
      case "tt": return <Tt p={p} u={u} t={t} />;
      case "cmp": return <Cmp p={p} u={u} t={t} />;
      case "qty": return <Qty p={p} u={u} t={t} />;
      case "route": return <Route p={p} u={u} t={t} />;
      case "then": return <Then p={p} u={u} t={t} />;
      case "vform": return <VForm p={p} u={u} t={t} />;
      default: return <Count p={p} u={u} t={t} />;
    }
  })()}</g>;
}
