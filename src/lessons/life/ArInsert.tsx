"use client";
/* Arabic lesson inserts (grade 4), all right to left:
 *   tale:   a story picture (life/ArScenes.tsx);
 *   page:   the text on a book page (or a poem in two halves), read line by line with a soft highlight sweeping
 *           right to left under the line being read, the words that matter glowing;
 *   parse:  sentences built tile by tile from the right, each word's role in a coloured tag under it
 *           (مبتدأ، خبر، فعل، فاعل، همزة وصل …), one word or more lit;
 *   conj:   a verb with the pronouns: one row per pronoun, the ending that changes in colour;
 *   hamza:  where the hamza sits: the strength ladder of the vowels (كسرة › ضمّة › فتحة › سكون) and each word's two
 *           vowels racing, the winner's seat dropping in (end: true, the hamza at the end, by the vowel before it);
 *   form:   a written form laid out (invitation card, advertisement, sign, guidance board, letter, paragraph, note)
 *           with each part named by a tag;
 *   naskh:  words written in Naskh (or Ruq'a, font: "ruqaa") on ruled paper, the pen running right to left (a letter's shapes too);
 *   pyr:    the food pyramid filling from its base.
 * Drawn in SVG on the 1600 × 900 set, inside the panel (x 170–1430, y 118–622), except the tale (full frame). */
import { useId, type ReactNode } from "react";
import { clamp, ease, Panel } from "./MulInsert";
import { INK } from "./GeoInsert";
import { Emo } from "./SciArt";
import { at, lerp } from "./SciInsert2";
import { Tale, type TaleProp } from "./ArScenes";

type Vw = "k" | "d" | "f" | "s";
export type ArProp = TaleProp
  | { kind: "page"; lines: string[]; title?: string; hl?: string[]; look?: "book" | "poem" | "board"; e?: string; ltr?: boolean } // ltr: an English text, written from the left
  | { kind: "parse"; lines: { t: string; tags?: string[]; hl?: number[]; m?: string; e?: string }[]; title?: string }
  | { kind: "conj"; rows: { p: string; v: string; end?: string; e?: string }[]; title?: string; head?: [string, string] }
  | { kind: "hamza"; items: { w: string; h?: Vw; b: Vw; seat: string; m?: string }[]; title?: string; end?: boolean }
  | { kind: "form"; look: "card" | "ad" | "sign" | "board" | "letter" | "para" | "note"; parts: { t: string; tag?: string }[]; title?: string; e?: string }
  | { kind: "naskh"; words: string[]; title?: string; letter?: string; font?: "ruqaa" }
  | { kind: "pyr"; levels: { t: string; e: string; m?: string }[]; title?: string };
export const AR_KINDS = ["tale", "page", "parse", "conj", "hamza", "form", "naskh", "pyr"];

const BLUE = "#2563eb", ORANGE = "#ea580c", TEAL = "#0d9488", PURPLE = "#7c3aed", PINK = "#db2777", GOLD = "#d4a017", GREEN = "#16a34a", RED = "#dc2626";
const PAL = [BLUE, ORANGE, TEAL, PURPLE, PINK, "#0891b2", "#65a30d", "#b45309"];
const DIA = /[ً-ٰٟۖ-ۭ]/g;
const plain = (s: string) => s.replace(DIA, "");
const len = (s: string) => plain(s).length;
const tw = (s: string, fs: number) => len(s) * fs * 0.5;
const NASKH = '"Noto Naskh Arabic", "Amiri", "Geeza Pro", "Traditional Arabic", "Times New Roman", serif';
/** right-to-left text; a = "start" puts its right edge at x */
const T = ({ x, y, s = 26, c = INK, w = 800, a = "middle", o = 1, font, dir = "rtl", children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "middle" | "start" | "end"; o?: number; font?: string; dir?: "rtl" | "ltr"; children: ReactNode }) =>
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor={a} dominantBaseline="central" direction={dir} style={{ fontFamily: font ?? "inherit", unicodeBidi: "isolate" }}>{children}</text>;
const Chip = ({ x, y, text, fill, c = "#fff", fs = 22, o = 1 }: { x: number; y: number; text: string; fill: string; c?: string; fs?: number; o?: number }) => {
  const w = Math.max(84, tw(text, fs) + 40), h = fs * 1.75;
  return <g opacity={o}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} /><T x={x} y={y + 1} s={fs} c={c}>{text}</T></g>;
};
const Title = ({ text, y = 152 }: { text?: string; y?: number }) => text ? <Chip x={800} y={y} text={text} fill={INK} fs={23} /> : null;
const wrap = (s: string, n: number) => {
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) { if (cur && len(cur + " " + w) > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out;
};
const TAGC: Record<string, string> = { "مبتدأ": BLUE, "خبر": TEAL, "فعل": ORANGE, "فاعل": PURPLE, "مفعول به": PINK, "اسم": BLUE, "حرف": "#64748b",
  "همزة وصل": TEAL, "همزة قطع": ORANGE, "اسم موصول": PINK, "أداة استفهام": PURPLE, "أداة نداء": PURPLE, "منادى": BLUE, "أداة نفي": RED, "ضمير": "#0891b2" };
const tagColor = (s: string) => TAGC[s] ?? PAL[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % PAL.length];
const Spark = ({ x, y, t, o = 1 }: { x: number; y: number; t: number; o?: number }) => <g opacity={o}>
  {Array.from({ length: 6 }, (_, i) => { const a = i * 1.047 + t * 1.5, r = 26 + Math.sin(t * 5 + i) * 6;
    return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={3.5} fill="#fbbf24" />; })}
</g>;
/** a line of words, the ones in `hl` glowing */
const Words = ({ text, hl, c = INK, on = ORANGE }: { text: string; hl: Set<string>; c?: string; on?: string }) => <>{text.split(" ").map((w, i, a) => {
  const k = plain(w).replace(/[،,.:؛!؟?«»()]/g, ""), hot = hl.has(k);
  return <tspan key={i} fill={hot ? on : c} fontWeight={hot ? 900 : undefined}>{w}{i < a.length - 1 ? " " : ""}</tspan>;
})}</>;

/* ================================================================ page */
function Page({ p, u, t }: { p: Extract<ArProp, { kind: "page" }>; u: number; t: number }) {
  const poem = p.look === "poem", board = p.look === "board", hl = new Set((p.hl ?? []).map(plain));
  const fs = poem ? 33 : 31, lh = fs * 1.72, n = p.lines.length, span = 0.92 / n, x0 = 1290, x1 = 310;
  type Row = { t: string; b?: string; li: number; s0: number; s1: number };
  const rows: Row[] = [];
  p.lines.forEach((l, li) => {
    if (poem) { const [a, b] = l.split(/\s*(?:\.\.\.|…|\|)\s*/); rows.push({ t: a, b, li, s0: 0, s1: 1 }); return; }
    const parts = wrap(l, 50), tot = parts.reduce((s, x) => s + len(x), 0); let acc = 0;
    parts.forEach((x) => { rows.push({ t: x, li, s0: acc / tot, s1: (acc + len(x)) / tot }); acc += len(x); });
  });
  const cur = Math.min(n - 1, Math.max(0, Math.floor((u - 0.03) / span))), f = clamp((u - 0.03 - cur * span) / (span * 0.92));
  const maxRows = Math.floor((p.title ? 380 : 420) / lh), firstOfCur = rows.findIndex((r) => r.li === cur);
  const top = Math.max(0, Math.min(rows.length - maxRows, firstOfCur - 1)), y0 = (p.title ? 236 : 196) + Math.max(0, (maxRows - rows.length) * lh) / 2;
  const halves = poem && rows.some((r) => !!r.b);
  const paper = board ? "#1f4d3a" : "#fffaf0", ink = board ? "#f8fafc" : INK;
  return <g>
    <rect x={232} y={126} width={1136} height={492} rx={22} fill="#000" opacity=".12" transform="translate(8 10)" />
    <rect x={232} y={126} width={1136} height={492} rx={22} fill={paper} stroke={board ? "#7c5a3a" : "#e7dcc4"} strokeWidth={board ? 14 : 3} />
    {!board && <><line x1={800} y1={134} x2={800} y2={610} stroke="#e7dcc4" strokeWidth="2" opacity={halves ? 0.7 : 0} />
      <path d="M1320 126 v70 l-16 -14 l-16 14 v-70Z" fill={RED} opacity=".85" /></>}
    {p.e && <Emo x={300} y={176} s={52}>{p.e}</Emo>}
    {p.title && <T x={800} y={180} s={34} c={board ? "#fde68a" : "#7c2d12"} dir={p.ltr ? "ltr" : "rtl"}>{p.title}</T>}
    {p.title && <line x1={620} y1={210} x2={980} y2={210} stroke={board ? "#fde68a" : "#f59e0b"} strokeWidth="3" strokeLinecap="round" opacity=".7" />}
    {rows.slice(top, top + maxRows).map((r, k) => {
      const y = y0 + k * lh, done = r.li < cur || (r.li === cur && f >= r.s1), now = r.li === cur && f >= r.s0 && f < r.s1, g = now ? clamp((f - r.s0) / (r.s1 - r.s0)) : done ? 1 : 0;
      const o = r.li > cur ? 0.22 : 1;
      if (poem) {
        const wa = tw(r.t, fs) + 20, wb = r.b ? tw(r.b, fs) + 20 : 0, ga = halves ? clamp(g * 2) : g, gb = clamp(g * 2 - 1), ax = halves ? 1045 : 800;
        return <g key={k} opacity={o}>
          {(now || done) && <rect x={ax - wa / 2 + wa * (1 - ga)} y={y - fs * 0.78} width={wa * ga} height={fs * 1.56} rx={10} fill="#fde68a" opacity={now ? 0.75 : 0.25} />}
          {r.b && (now || done) && <rect x={555 - wb / 2 + wb * (1 - gb)} y={y - fs * 0.78} width={wb * gb} height={fs * 1.56} rx={10} fill="#fde68a" opacity={now ? 0.75 : 0.25} />}
          <T x={ax} y={y} s={fs} c={ink}><Words text={r.t} hl={hl} c={ink} /></T>
          {r.b && <><T x={800} y={y} s={20} c="#c08a3e">✦</T><T x={555} y={y} s={fs} c={ink}><Words text={r.b} hl={hl} c={ink} /></T></>}
        </g>;
      }
      const w = Math.min(x0 - x1, tw(r.t, fs) + 16);
      if (p.ltr) return <g key={k} opacity={o}>
        {(now || done) && <rect x={x1 - 8} y={y - fs * 0.8} width={w * g} height={fs * 1.6} rx={10} fill={board ? "#facc15" : "#fde68a"} opacity={now ? (board ? 0.35 : 0.75) : board ? 0.1 : 0.22} />}
        <T x={x1} y={y} s={fs} c={ink} a="start" dir="ltr"><Words text={r.t} hl={hl} c={ink} on={board ? "#fdba74" : ORANGE} /></T>
      </g>;
      return <g key={k} opacity={o}>
        {(now || done) && <rect x={x0 - w * g} y={y - fs * 0.8} width={w * g} height={fs * 1.6} rx={10} fill={board ? "#facc15" : "#fde68a"} opacity={now ? (board ? 0.35 : 0.75) : board ? 0.1 : 0.22} />}
        <T x={x0} y={y} s={fs} c={ink} a="start"><Words text={r.t} hl={hl} c={ink} on={board ? "#fdba74" : ORANGE} /></T>
      </g>;
    })}
    {rows.length > maxRows && <g opacity=".6"><rect x={1344} y={240} width={8} height={330} rx={4} fill="#e2e8f0" /><rect x={1344} y={240 + (330 * top) / rows.length} width={8} height={(330 * maxRows) / rows.length} rx={4} fill="#94a3b8" /></g>}
    <g opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 3))}><Emo x={1330} y={590} s={30}>🔊</Emo></g>
  </g>;
}

/* ================================================================ parse */
function Parse({ p, u, t }: { p: Extract<ArProp, { kind: "parse" }>; u: number; t: number }) {
  type Ln = (typeof p.lines)[number];
  const L = p.lines, n = L.length, span = 0.88 / n, top = p.title ? 190 : 140, avail = 612 - top;
  const toksOf = (l: Ln) => l.t.split(" ").map((k) => k.replace(/_/g, " "));
  const tagged = (l: Ln) => !!l.tags?.some(Boolean);
  const tileW = (l: Ln, k: string, j: number, fs: number) => Math.max(tw(k, fs) + 34, l.tags?.[j] ? tw(l.tags[j], 17) + 34 : 0);
  const rowW = (l: Ln, fs: number) => toksOf(l).reduce((s2, k, j) => s2 + tileW(l, k, j, fs) + 12, -12) + (l.e ? 74 : 0);
  const two = n >= 4 && L.every((l) => rowW(l, 30) <= 580), cols = two ? 2 : 1, per = Math.ceil(n / cols), colW = two ? 590 : 1180;
  const fitOf = (l: Ln, fs: number) => { const w = rowW(l, fs); return w > colW ? (fs * colW) / w : fs; };
  const inline = (l: Ln, fs: number) => !two && !!l.m && (1180 - rowW(l, fitOf(l, fs))) / 2 >= tw(l.m, 21) + 70;
  const lineH = (l: Ln, fs: number) => fitOf(l, fs) * 1.9 + (tagged(l) ? 48 : 0) + (l.m && !inline(l, fs) ? 30 : 0) + 16;
  const need = (fs: number) => Math.max(...Array.from({ length: cols }, (_, c) => L.slice(c * per, c * per + per).reduce((s2, l) => s2 + lineH(l, fs), -16)));
  let fs0 = per === 1 ? 50 : per === 2 ? 42 : per === 3 ? 36 : 32;
  while (fs0 > 18 && need(fs0) > avail) fs0 -= 1;
  const pos: { y: number; cx: number; fs: number; il: boolean }[] = [];
  for (let c = 0; c < cols; c++) {
    const part = L.slice(c * per, c * per + per); let cur = top + Math.max(0, (avail - part.reduce((s2, l) => s2 + lineH(l, fs0), -16)) / 2);
    part.forEach((l) => { const fs = fitOf(l, fs0), il = inline(l, fs0), shift = il ? (tw(l.m!, 21) + 70) / 2 : 0;
      pos.push({ y: cur + fs * 0.95, cx: (two ? (c === 0 ? 1110 : 490) : 800) + shift, fs, il }); cur += lineH(l, fs0); });
  }
  return <g>
    <Title text={p.title} />
    {two && <line x1={800} y1={top + 10} x2={800} y2={600} stroke="#e7dcc4" strokeWidth="3" strokeDasharray="8 8" />}
    {L.map((l, i) => {
      const toks = toksOf(l), { y, cx: c0, fs, il } = pos[i], a = 0.04 + i * span, hl = new Set(l.hl ?? []);
      const ws = toks.map((k, j) => tileW(l, k, j, fs)), total = ws.reduce((s2, w) => s2 + w + 12, -12) + (l.e ? 74 : 0);
      let x = c0 + total / 2 - (l.e ? 74 : 0);
      return <g key={i} opacity={u >= a ? 1 : 0}>
        {l.e && <Emo x={c0 + total / 2 - 30} y={y} s={Math.min(50, fs * 1.35)}>{l.e}</Emo>}
        {toks.map((k, j) => {
          const f = clamp((u - a - (j * span * 0.4) / toks.length) / 0.03), w = ws[j], cx = x - w / 2; x -= w + 12;
          const hot = hl.has(j), tag = l.tags?.[j], tf = at(u, a + span * 0.45 + j * 0.012, 0.04), col = tag ? tagColor(tag) : ORANGE, bob = hot ? Math.sin(t * 5 + j) * 3 : 0;
          return <g key={j}>
            <g opacity={f} transform={`translate(0 ${(1 - ease(f)) * -40 + bob})`}>
              <rect x={cx - w / 2} y={y - fs * 0.95} width={w} height={fs * 1.9} rx={14} fill={hot ? col : "#fff"} stroke={tag ? col : hot ? "#c2410c" : "#cbd5e1"} strokeWidth={tag ? 3.5 : 2.5} />
              <T x={cx} y={y + 1} s={fs} c={hot ? "#fff" : INK}>{k}</T>
            </g>
            {tag && <g opacity={tf}><path d={`M${cx} ${y + fs * 0.97} l-9 13 h18Z`} fill={col} /><Chip x={cx} y={y + fs * 0.97 + 29} text={tag} fill={col} fs={17} /></g>}
          </g>;
        })}
        {l.m && (il
          ? <g opacity={at(u, a + span * 0.6, 0.05)}><rect x={c0 - total / 2 - 40 - tw(l.m, 21) - 24} y={y - 22} width={tw(l.m, 21) + 24} height={44} rx={22} fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
              <T x={c0 - total / 2 - 40 - (tw(l.m, 21) + 24) / 2} y={y + 1} s={21} c="#334155">{l.m}</T><T x={c0 - total / 2 - 22} y={y} s={22} c="#94a3b8">←</T></g>
          : <T x={c0} y={y + fs * 0.95 + (tagged(l) ? 48 : 0) + 15} s={20} c="#475569" o={at(u, a + span * 0.6, 0.05)}>{l.m}</T>)}
      </g>;
    })}
  </g>;
}

/* ================================================================ conj */
function Conj({ p, u, t }: { p: Extract<ArProp, { kind: "conj" }>; u: number; t: number }) {
  const R = p.rows, n = R.length, cols = n > 7 ? 2 : 1, per = Math.ceil(n / cols), top = p.title ? 214 : 170, rh = Math.min(70, (600 - top - (p.head ? 40 : 0)) / per);
  const ap = (i: number) => 0.04 + (i * 0.84) / n, cur = R.reduce((k, _, i) => (u >= ap(i) ? i : k), 0);
  const colR = cols === 2 ? [1400, 790] : [1180], cw = cols === 2 ? 590 : 760;
  return <g>
    <Title text={p.title} />
    {colR.map((r, c) => p.head && <g key={c}><T x={r - 90} y={top + 6} s={20} c="#64748b">{p.head[0]}</T><T x={r - cw * 0.55} y={top + 6} s={20} c="#64748b">{p.head[1]}</T></g>)}
    {R.map((row, i) => {
      const c = Math.floor(i / per), k = i % per, r = colR[c], y = top + (p.head ? 44 : 10) + k * rh + rh / 2, f = clamp((u - ap(i)) / 0.04), now = i === cur;
      const fs = Math.min(34, rh * 0.52), stem = row.end && row.v.endsWith(row.end) ? row.v.slice(0, row.v.length - row.end.length) : row.v, col = PAL[i % PAL.length];
      return <g key={i} opacity={f}>
        <rect x={r - cw} y={y - rh / 2 + 4} width={cw - 10} height={rh - 8} rx={14} fill={now ? "#fffbeb" : "#fff"} stroke={now ? GOLD : "#e2e8f0"} strokeWidth={now ? 4 : 2} />
        <rect x={r - 170} y={y - rh * 0.32} width={150} height={rh * 0.64} rx={rh * 0.32} fill={col} />
        <T x={r - 95} y={y + 1} s={fs * 0.82} c="#fff">{row.p}</T>
        <path d={`M${r - 182} ${y} h-36`} stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" /><path d={`M${r - 222} ${y} l12 -9 v18Z`} fill="#94a3b8" />
        <text x={r - cw * 0.55} y={y + 1} fontSize={fs} fontWeight={800} textAnchor="middle" dominantBaseline="central" direction="rtl" style={{ fontFamily: "inherit" }}>
          <tspan fill={INK}>{stem}</tspan>{row.end && row.v.endsWith(row.end) && <tspan fill={ORANGE}>{row.end}</tspan>}</text>
        {row.e && <Emo x={r - cw + 44} y={y} s={rh * 0.55}>{row.e}</Emo>}
        {now && row.end && <Spark x={r - cw * 0.55 - tw(row.v, fs) / 2 + 10} y={y} t={t} o={0.8} />}
      </g>;
    })}
  </g>;
}

/* ================================================================ hamza */
const VN: Record<Vw, string> = { k: "الكسرة", d: "الضمّة", f: "الفتحة", s: "السكون" };
const VS: Record<Vw, number> = { k: 4, d: 3, f: 2, s: 1 };
const SEAT: Record<string, string> = { "ئ": "على نبرة", "ؤ": "على واو", "أ": "على ألف", "ء": "على السطر" };
function Hamza({ p, u, t }: { p: Extract<ArProp, { kind: "hamza" }>; u: number; t: number }) {
  const n = p.items.length, ap = (i: number) => 0.05 + (i * 0.88) / n, cur = p.items.reduce((k, _, i) => (u >= ap(i) ? i : k), 0), it = p.items[cur];
  const f = clamp((u - ap(cur)) / (0.88 / n)), ladder: [Vw, string, string][] = [["k", "ئ", "🥇"], ["d", "ؤ", "🥈"], ["f", "أ", "🥉"], ["s", p.end ? "ء" : "", ""]];
  const win: Vw = p.end ? it.b : VS[it.b] >= VS[it.h ?? "s"] ? it.b : it.h ?? "s";
  const bare = (() => { const i = [...it.w].findIndex((c) => "أإؤئء".includes(c)); return i < 0 ? it.w : [...it.w].map((c, k) => (k === i ? "ء" : c)).join(""); })();
  const race = at(f, 0.28, 0.12), land = at(f, 0.6, 0.1), wx = 1000;
  return <g>
    <Title text={p.title} />
    {/* the ladder */}
    <T x={420} y={192} s={22} c="#64748b">{p.end ? "حركةُ الحرفِ الذي قبلها" : "أقوى الحركات"}</T>
    {ladder.map(([v, s, m], k) => {
      const y = 250 + k * 86, hot = v === win && race > 0.5, wl = 360 - k * 46;
      return <g key={v}>
        <rect x={420 - wl / 2} y={y - 34} width={wl} height={68} rx={16} fill={hot ? "#fef3c7" : "#fff"} stroke={hot ? GOLD : "#e2e8f0"} strokeWidth={hot ? 5 : 2} />
        {m && <Emo x={420 + wl / 2 - 30} y={y} s={34}>{m}</Emo>}
        <T x={420 + (s ? 30 : 0)} y={y} s={26} c={INK}>{VN[v]}</T>
        {s && <><T x={420 - wl / 2 + 70} y={y} s={20} c="#64748b">←</T><T x={420 - wl / 2 + 36} y={y} s={36} c={hot ? ORANGE : TEAL}>{s}</T></>}
      </g>;
    })}
    {/* the word */}
    <rect x={700} y={196} width={600} height={392} rx={26} fill="#fff" stroke="#e2e8f0" strokeWidth="3" />
    <T x={wx} y={232} s={20} c="#64748b">{`${cur + 1} / ${n}`}</T>
    <T x={wx} y={318} s={84} c={INK} o={1 - land}>{bare}</T>
    <T x={wx} y={318} s={84} c={GREEN} o={land}>{it.w}</T>
    {land > 0 && <Spark x={wx} y={300} t={t} o={land} />}
    {(p.end ? [["حركةُ ما قبلها", it.b]] as [string, Vw][] : [["حركةُ الهمزة", it.h ?? "s"], ["حركةُ ما قبلها", it.b]] as [string, Vw][]).map(([lab, v], k, arr) => {
      const x = arr.length === 1 ? wx : wx + (k === 0 ? 140 : -140), won = v === win, y = 440 - (won ? race * 18 : 0), o = at(f, 0.1 + k * 0.08, 0.08);
      return <g key={k} opacity={o * (won || race < 0.5 ? 1 : 0.45)}>
        <T x={x} y={y - 40} s={19} c="#64748b">{lab}</T>
        <rect x={x - 100} y={y - 22} width={200} height={50} rx={25} fill={won && race > 0.5 ? GOLD : "#e2e8f0"} />
        <T x={x} y={y + 3} s={24} c={won && race > 0.5 ? "#fff" : INK}>{VN[v]}</T>
        {won && race > 0.5 && <Emo x={x + 92} y={y - 26} s={30}>👑</Emo>}
      </g>;
    })}
    <g opacity={land}><Chip x={wx} y={540} text={`تُكتبُ ${p.end && it.seat === "ئ" ? "على ياءٍ غيرِ منقوطة" : SEAT[it.seat] ?? ""}${it.m ? ` · ${it.m}` : ""}`} fill={TEAL} fs={22} /></g>
  </g>;
}

/* ================================================================ form */
function Form({ p, u, t }: { p: Extract<ArProp, { kind: "form" }>; u: number; t: number }) {
  const P = p.parts, n = P.length, ap = (i: number) => 0.05 + (i * 0.8) / n, look = p.look;
  const X0 = 360, X1 = 1060, W = X1 - X0, cx = (X0 + X1) / 2;
  const fs0 = n > 6 ? 21 : 24;
  const blocks = P.map((x, i) => { const big = i === 0 && (look === "card" || look === "ad" || look === "sign" || look === "board" || look === "note"); const fs = big ? fs0 + 10 : fs0;
    return { ls: wrap(x.t, Math.floor((W - 70) / (fs * 0.5))), fs, big }; });
  const top = 110 + (p.title ? 70 : 20), bh = 430 - (p.title ? 50 : 0);
  const H = blocks.reduce((s, b) => s + b.ls.length * b.fs * 1.5 + 16, 0), scale = Math.min(1, (bh - 56) / H);
  let y = top + bh / 2 - (H * scale) / 2 + 8;
  const paper: Record<string, [string, string]> = { card: ["#fffaf0", GOLD], ad: ["#fff3c4", ORANGE], sign: ["#ffffff", BLUE], board: ["#14532d", "#7c5a3a"], letter: ["#ffffff", "#cbd5e1"], para: ["#ffffff", "#cbd5e1"], note: ["#fef9c3", "#eab308"] };
  const [bg, fr] = paper[look], ink = look === "board" ? "#f8fafc" : INK;
  return <g>
    <Title text={p.title} />
    {(look === "sign" || look === "board") && <><rect x={cx - 220} y={560} width={22} height={70} fill="#7c5a3a" /><rect x={cx + 198} y={560} width={22} height={70} fill="#7c5a3a" /></>}
    <rect x={X0} y={110 + (p.title ? 70 : 20)} width={W} height={430 - (p.title ? 50 : 0)} rx={look === "note" ? 4 : 20} fill={bg} stroke={fr} strokeWidth={look === "card" ? 6 : look === "board" || look === "sign" ? 14 : 3}
      transform={look === "note" ? `rotate(-1.2 ${cx} 360)` : undefined} />
    {look === "card" && <rect x={X0 + 14} y={110 + (p.title ? 84 : 34)} width={W - 28} height={402 - (p.title ? 50 : 0)} rx={14} fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="10 6" />}
    {look === "card" && ["❦", "❦"].map((s, k) => <T key={k} x={k ? X0 + 40 : X1 - 40} y={(p.title ? 214 : 164)} s={30} c={GOLD}>{s}</T>)}
    {look === "ad" && <g transform={`translate(${X0 + 70} ${p.title ? 240 : 190}) rotate(${-12 + Math.sin(t * 3) * 3})`}><path d={Array.from({ length: 16 }, (_, k) => `${k ? "L" : "M"}${Math.cos((k * Math.PI) / 8) * (k % 2 ? 40 : 62)} ${Math.sin((k * Math.PI) / 8) * (k % 2 ? 40 : 62)}`).join(" ") + "Z"} fill={RED} /><T x={0} y={2} s={20} c="#fff">جديد!</T></g>}
    {(look === "letter" || look === "para") && Array.from({ length: 9 }, (_, k) => <line key={k} x1={X0 + 20} y1={(p.title ? 230 : 180) + k * 42} x2={X1 - 20} y2={(p.title ? 230 : 180) + k * 42} stroke="#bfdbfe" strokeWidth="2" />)}
    {look === "para" && <line x1={X1 - 60} y1={(p.title ? 190 : 140)} x2={X1 - 60} y2={530} stroke="#fca5a5" strokeWidth="3" />}
    {p.e && <Emo x={X0 + 50} y={510} s={54}>{p.e}</Emo>}
    <g transform={`translate(${cx} 0) scale(${scale} 1) translate(${-cx} 0)`}>
      {blocks.map((b, i) => {
        const o = at(u, ap(i), 0.05), y0 = y; y += (b.ls.length * b.fs * 1.5 + 16) * scale;
        const align = b.big || look === "card" ? "middle" : "start", xx = align === "middle" ? cx : X1 - 40 - (look === "para" && i === 1 ? 40 : 0);
        return <g key={i} opacity={o} transform={`translate(0 ${(1 - o) * 14})`}>
          {b.ls.map((l, k) => <T key={k} x={xx} y={y0 + (k + 0.5) * b.fs * 1.5 * scale} s={b.fs} c={b.big ? (look === "board" ? "#fde68a" : look === "ad" ? RED : "#7c2d12") : ink} a={align}>{l}</T>)}
        </g>;
      })}
    </g>
    {/* the tags */}
    {(() => { let yy = 330 - (H * scale) / 2 + 24;
      return blocks.map((b, i) => { const h = (b.ls.length * b.fs * 1.5 + 16) * scale, mid = yy + h / 2 - 8; yy += h; const tag = P[i].tag; if (!tag) return null;
        const o = at(u, ap(i) + 0.02, 0.05), col = PAL[i % PAL.length], ty = 170 + (i * 400) / Math.max(1, n - 1 || 1);
        const yT = n === 1 ? mid : Math.min(590, Math.max(170, lerp(mid, ty, 0.35)));
        return <g key={i} opacity={o}><path d={`M${X1 + 4} ${mid} C${X1 + 60} ${mid} ${X1 + 70} ${yT} ${X1 + 120} ${yT}`} stroke={col} strokeWidth="3" fill="none" strokeDasharray="6 5" />
          <circle cx={X1 + 4} cy={mid} r={6} fill={col} /><Chip x={X1 + 120 + Math.max(84, tw(tag, 21) + 40) / 2} y={yT} text={tag} fill={col} fs={21} /></g>; }); })()}
  </g>;
}

/* ================================================================ naskh */
function Naskh({ p, u, t }: { p: Extract<ArProp, { kind: "naskh" }>; u: number; t: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const FONT = p.font === "ruqaa" ? '"Aref Ruqaa", ' + NASKH : NASKH;
  const W = p.words, n = W.length, fs = n > 4 ? 64 : 78, X0 = p.letter ? 280 : 250, X1 = 1350, top = p.title ? 230 : 190;
  const rows: { w: string; x: number; y: number; wd: number; i: number }[] = []; let x = X1 - 30, r = 0;
  W.forEach((w, i) => { const wd = len(w) * fs * 0.46 + 30; if (x - wd < X0 + (p.letter ? 280 : 0) && x < X1 - 30) { r++; x = X1 - 30; } rows.push({ w, x, y: top + 70 + r * 150, wd, i }); x -= wd + 50; });
  const ap = (i: number) => 0.06 + (i * 0.84) / n;
  return <g>
    <Title text={p.title} />
    <rect x={230} y={top - 30} width={1140} height={604 - top + 30} rx={18} fill="#fffdf6" stroke="#e7dcc4" strokeWidth="3" />
    {Array.from({ length: Math.min(3, Math.max(...rows.map((x) => (x.y - top - 70) / 150)) + 1) }, (_, k) => k).filter((k) => top + 70 + k * 150 + fs * 0.32 < 600).map((k) => <g key={k}><line x1={250} y1={top + 70 + k * 150 + fs * 0.32} x2={1350} y2={top + 70 + k * 150 + fs * 0.32} stroke={RED} strokeWidth="2" opacity=".45" />
      <line x1={250} y1={top + 70 + k * 150 - fs * 0.5} x2={1350} y2={top + 70 + k * 150 - fs * 0.5} stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="8 6" opacity=".7" /></g>)}
    {p.letter && <g><circle cx={400} cy={top + 140} r={110} fill="#fef3c7" stroke={GOLD} strokeWidth="4" /><T x={400} y={top + 130} s={[150, 150, 78, 70][Math.min(3, p.letter.replace(/\s/g, "").length)]} c={ORANGE} w={400} font={FONT}>{p.letter}</T></g>}
    {rows.map((r) => {
      const f = clamp((u - ap(r.i)) / (0.6 / n)), id = `ar-nk-${uid}-${r.i}`, ex = r.x - r.wd * f;
      return <g key={r.i} opacity={f > 0 ? 1 : 0}>
        <defs><clipPath id={id}><rect x={r.x - r.wd * f - 4} y={r.y - fs * 1.3} width={r.wd * f + 8} height={fs * 2.3} /></clipPath></defs>
        <text x={r.x - r.wd / 2} y={r.y} fontSize={fs} fontWeight={400} fill="#1e293b" textAnchor="middle" dominantBaseline="central" direction="rtl" clipPath={`url(#${id})`} style={{ fontFamily: FONT }}>{r.w}</text>
        {f > 0 && f < 1 && <g transform={`translate(${ex} ${r.y - 34 + Math.sin(t * 18) * 4}) rotate(-20)`}><Emo x={0} y={0} s={58}>✒️</Emo></g>}
      </g>;
    })}
  </g>;
}

/* ================================================================ pyramid */
function Pyr({ p, u, t }: { p: Extract<ArProp, { kind: "pyr" }>; u: number; t: number }) {
  const L = p.levels, n = L.length, base = 590, H = 420, cx = 560, half = 380, lh = H / n, ap = (i: number) => 0.05 + (i * 0.82) / n;
  const C = ["#d9a23b", "#65a30d", "#ef4444", "#0ea5e9", "#a855f7"];
  return <g>
    <Title text={p.title} />
    {L.map((lv, i) => {
      const yb = base - i * lh, yt = yb - lh + 6, wb = half * (1 - (i * lh) / H), wt = half * (1 - ((i + 1) * lh - 6) / H), f = at(u, ap(i), 0.06);
      const es = [...lv.e.matchAll(/\p{Extended_Pictographic}️?/gu)].map((m) => m[0]);
      return <g key={i} opacity={f} transform={`translate(0 ${(1 - f) * -30})`}>
        <path d={`M${cx - wb} ${yb} L${cx + wb} ${yb} L${cx + wt} ${yt} L${cx - wt} ${yt}Z`} fill={C[i % C.length]} stroke="#fff" strokeWidth="4" />
        {es.map((e, k) => <Emo key={k} x={cx + (k - (es.length - 1) / 2) * Math.min(62, (wt * 1.6) / Math.max(1, es.length))} y={(yb + yt) / 2} s={Math.min(46, lh * 0.6)}>{e}</Emo>)}
        <path d={`M${cx + (wb + wt) / 2 + 10} ${(yb + yt) / 2} H${1000}`} stroke={C[i % C.length]} strokeWidth="3" strokeDasharray="6 5" />
        <T x={1390} y={(yb + yt) / 2 - (lv.m ? 14 : 0)} s={25} c={INK} a="start">{lv.t}</T>
        {lv.m && <T x={1390} y={(yb + yt) / 2 + 18} s={19} c="#64748b" a="start">{lv.m}</T>}
      </g>;
    })}
  </g>;
}

export function ArInsert({ p, t, dur }: { p: ArProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  if (p.kind === "tale") return <Tale p={p} u={u} t={t} />;
  return <g><Panel />{(() => {
    switch (p.kind) {
      case "page": return <Page p={p} u={u} t={t} />;
      case "parse": return <Parse p={p} u={u} t={t} />;
      case "conj": return <Conj p={p} u={u} t={t} />;
      case "hamza": return <Hamza p={p} u={u} t={t} />;
      case "form": return <Form p={p} u={u} t={t} />;
      case "naskh": return <Naskh p={p} u={u} t={t} />;
      default: return <Pyr p={p} u={u} t={t} />;
    }
  })()}</g>;
}
