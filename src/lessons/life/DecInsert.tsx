"use client";
/* Decimals filmed as big inserts of a lesson film, animated by the film clock:
 *   dten:   one whole cut into 10 strips, n shaded: n/10, the place-value table 0.n, the words, a pin on a 0–1 line;
 *   dhund:  the hundred grid shaded column by column (a column is a tenth): n/100, the table, the expanded form, words;
 *   dnum:   a decimal number (48.67) built in the place-value table, each digit's value, the expanded and mixed forms;
 *   dconv:  a fraction made into tenths or hundredths and then a decimal (dir "toDec"), or a decimal written as a
 *           fraction over 10 or 100 and simplified (dir "toFrac");
 *   dmoney: Jordanian notes and coins counted as parts of a dinar, added up to a decimal amount;
 *   dcmp:   decimals lined up at the point, zeros added, compared place by place from the left (two of them), or put
 *           in order (more);
 *   dround: a decimal on a number line between its two neighbours, the digit to the right decides.
 * Numbers are given as strings ("4.72") so they are shown exactly as written. Maths is written left to right as in the
 * book. Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { arWords } from "../voice/arnum";
import { BLUE, clamp, ease, ORANGE, Panel, PINK, T, TEAL } from "./MulInsert";
import { GREEN, INK, Pill } from "./GeoInsert";
import { Fr, gcd, Row } from "./FracInsert";

export type DecProp =
  | { kind: "dten"; n: number }
  | { kind: "dhund"; n: number }
  | { kind: "dnum"; x: string }
  | { kind: "dconv"; n?: number; d?: number; w?: number; x?: string; dir?: "toDec" | "toFrac" }
  | { kind: "dmoney"; items: string[] }
  | { kind: "dcmp"; items: string[]; dir?: "asc" | "desc" }
  | { kind: "dround"; x: string; to: "1" | "0.1" };

const COLS: Record<string, [string, string]> = { t: ["عشرات", "#7c3aed"], o: ["آحاد", BLUE], d1: ["أجزاءُ العشرة", ORANGE], d2: ["أجزاءُ المئة", TEAL] };
const SOFT: Record<string, string> = { t: "#ede9fe", o: "#dbeafe", d1: "#ffedd5", d2: "#ccfbf1" };

/** the place-value table: houses (t, o, d1, d2) with the decimal point between the ones and the tenths */
function PVT({ cx, y, keys, digits, cw = 176, fs = 62, o = 1, dop, hl, pad }: { cx: number; y: number; keys: string[]; digits: string; cw?: number; fs?: number; o?: number; dop?: (i: number) => number; hl?: number; pad?: number[] }) {
  const PW = 36, ws = keys.map((k) => (k === "pt" ? PW : cw)), W = ws.reduce((a, b) => a + b, 0);
  let x = cx - W / 2, di = 0;
  return <g opacity={o}>{keys.map((k, i) => {
    const x0 = x; x += ws[i];
    if (k === "pt") return <circle key={i} cx={x0 + PW / 2} cy={y + 70} r="9" fill={INK} />;
    const j = di++, ch = digits[j] ?? "", a = dop ? dop(j) : 1, [name, col] = COLS[k];
    return <g key={i}>
      <rect x={x0 + 4} y={y - 26} width={cw - 8} height={50} rx="12" fill={SOFT[k]} />
      <T x={x0 + cw / 2} y={y} s={21} c={col} ltr={false}>{name}</T>
      <rect x={x0 + 4} y={y + 30} width={cw - 8} height={82} rx="14" fill="#fff" stroke={hl === j ? GREEN : "#d6d3c8"} strokeWidth={hl === j ? 6 : 3} />
      <T x={x0 + cw / 2} y={y + 72} s={fs} c={pad?.includes(j) ? TEAL : col} o={a}>{ch}</T>
    </g>;
  })}</g>;
}
const keysOf = (x: string) => { const [w, f = ""] = x.split("."); return [...(w.length > 1 ? ["t", "o"] : ["o"]), "pt", ...(f.length > 1 ? ["d1", "d2"] : ["d1"])]; };

/** one whole: 10 strips (of 10) or a 10 × 10 grid shaded column by column (of 100); p = share of the n parts shaded */
function Whole({ x, y, s, n, of, p }: { x: number; y: number; s: number; n: number; of: 10 | 100; p: number }) {
  const c = s / 10, cells = [];
  for (let i = 0; i < of; i++) {
    const a = clamp(p * n - i);
    const [cx, cy, w, h] = of === 10 ? [x + i * c, y, c, s] : [x + Math.floor(i / 10) * c, y + (i % 10) * c, c, c];
    cells.push(<rect key={i} x={cx} y={cy} width={w} height={h} fill={a > 0 ? ORANGE : "#fff"} fillOpacity={a > 0 ? 0.25 + 0.67 * a : 1} stroke="#94a3b8" strokeWidth={of === 10 ? 3 : 1.5} />);
  }
  return <g>{cells}<rect x={x} y={y} width={s} height={s} fill="none" stroke={INK} strokeWidth="5" /></g>;
}

function NLine({ x0, x1, y, n, lab, o = 1, mid }: { x0: number; x1: number; y: number; n: number; lab: (i: number) => string | null; o?: number; mid?: boolean }) {
  return <g opacity={o}>
    <line x1={x0 - 24} x2={x1 + 24} y1={y} y2={y} stroke={INK} strokeWidth="5" strokeLinecap="round" />
    {Array.from({ length: n + 1 }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / n, big = i === 0 || i === n || (mid && i * 2 === n), l = lab(i);
      return <g key={i}><line x1={x} x2={x} y1={y - (big ? 20 : 12)} y2={y + (big ? 20 : 12)} stroke={mid && i * 2 === n ? PINK : INK} strokeWidth={big ? 5 : 3} />
        {l && <T x={x} y={y + 44} s={big ? 30 : 22} c={mid && i * 2 === n ? PINK : INK}>{l}</T>}</g>;
    })}
  </g>;
}
const Pin = ({ x, y, c, label, a }: { x: number; y: number; c: string; label: string; a: number }) => (
  <g opacity={a}>
    <line x1={x} x2={x} y1={y - 70} y2={y - 8} stroke={c} strokeWidth="4" />
    <circle cx={x} cy={y - (1 - a) * 50} r="13" fill={c} stroke="#fff" strokeWidth="4" />
    <rect x={x - 62} y={y - 122} width={124} height={52} rx="16" fill={c} />
    <T x={x} y={y - 96} s={32} c="#fff">{label}</T>
  </g>
);

/* ---------------------------------------------------------------- dten / dhund */
function DPart({ n, of, u }: { n: number; of: 10 | 100; u: number }) {
  const tenth = of === 10, dec = tenth ? `0.${n}` : `0.${String(n).padStart(2, "0")}`, digits = dec.replace(".", "");
  const sq = ease(u / 0.06), sh = clamp((u - 0.06) / (tenth ? 0.18 : 0.24)), fr = ease((u - (tenth ? 0.26 : 0.32)) / 0.05);
  const tb = ease((u - 0.4) / 0.06), dg = (i: number) => ease((u - 0.46 - i * 0.05) / 0.05), eq = ease((u - 0.6) / 0.06);
  const more = ease((u - 0.72) / 0.06), word = ease((u - 0.84) / 0.06);
  const t = Math.floor(n / 10), h = n % 10;
  return <g>
    <g opacity={sq}><Whole x={200} y={tenth ? 120 : 112} s={tenth ? 300 : 330} n={n} of={of} p={sh} /></g>
    <Fr x={tenth ? 350 : 365} y={tenth ? 486 : 500} n={n} d={of} s={42} c={ORANGE} o={fr} />
    <g opacity={eq}>
      <Row cx={1010} y={176} s={52} items={[{ f: [n, of], c: ORANGE }, { t: "=" }, { t: dec, c: GREEN }]} />
    </g>
    <PVT cx={1010} y={tenth ? 262 : 268} keys={tenth ? ["o", "pt", "d1"] : ["o", "pt", "d1", "d2"]} digits={digits} o={tb} dop={dg} cw={tenth ? 200 : 176} />
    {tenth
      ? <g opacity={more}>
        <NLine x0={640} x1={1380} y={505} n={10} lab={(i) => (i === 0 ? "0" : i === 10 ? "1" : `0.${i}`)} />
        <Pin x={640 + 74 * n} y={505} c={ORANGE} label={dec} a={more} />
      </g>
      : <g opacity={more}>
        <rect x={620} y={436} width={780} height={84} rx="22" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        {t && h ? <T x={1010} y={478} s={42}>{`${dec} = 0.${t} + 0.0${h}`}</T>
          : t ? <T x={1010} y={478} s={42}>{`${dec} = 0.${t}`}</T>
            : <T x={1010} y={478} s={28} c={TEAL} ltr={false}>الصفرُ يحفظُ منزلةَ أجزاءِ العشرة</T>}
      </g>}
    <Pill x={tenth ? 800 : 1010} y={tenth ? 606 : 600} w={tenth ? 640 : 760} h={54} fill={GREEN} fs={26} o={word}>{`الصيغةُ اللفظيّة: ${arWords(n)} من ${tenth ? "عشرة" : "مئة"}`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- dnum */
function DNum({ x, u }: { x: string; u: number }) {
  const keys = keysOf(x), digits = x.replace(".", ""), [w, f] = x.split("."), nd = digits.length;
  const tb = ease(u / 0.06), dg = (i: number) => ease((u - 0.06 - i * (0.24 / nd)) / 0.05);
  const vals = digits.split("").map((d, i) => { const p = w.length - 1 - i; return p >= 0 ? String(Number(d) * 10 ** p) : `0.${"0".repeat(-p - 1)}${d}`; });
  const cw = 190, PW = 36, xs: number[] = []; let acc = 0; const Wt = keys.reduce((a, k) => a + (k === "pt" ? PW : cw), 0);
  keys.forEach((k) => { if (k !== "pt") xs.push(800 - Wt / 2 + acc + cw / 2); acc += k === "pt" ? PW : cw; });
  const vop = (i: number) => ease((u - 0.36 - i * 0.05) / 0.05), exp = ease((u - 0.6) / 0.06), last = ease((u - 0.78) / 0.06);
  const parts = vals.filter((v) => Number(v) !== 0), fd = Number(f), fden = 10 ** f.length;
  return <g>
    <PVT cx={800} y={150} keys={keys} digits={digits} cw={cw} fs={70} o={tb} dop={dg} />
    {vals.map((v, i) => {
      const k = keys.filter((q) => q !== "pt")[i], col = COLS[k][1];
      return <g key={i} opacity={vop(i)}>
        <path d={`M ${xs[i]} 272 v 26`} stroke={col} strokeWidth="4" />
        <rect x={xs[i] - 70} y={300} width={140} height={56} rx="16" fill={SOFT[k]} stroke={col} strokeWidth="3" />
        <T x={xs[i]} y={328} s={32} c={col}>{v}</T>
      </g>;
    })}
    <g opacity={exp}>
      <rect x={300} y={392} width={1000} height={84} rx="22" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
      <T x={800} y={434} s={42}>{`${x} = ${parts.join(" + ")}`}</T>
    </g>
    <g opacity={last}>
      <Row cx={470} y={562} s={40} items={[{ f: [fd, fden], w: Number(w) || undefined, c: ORANGE }, { t: "=" }, { t: x, c: GREEN }]} />
      <Pill x={1060} y={562} w={600} h={56} fill={GREEN} fs={24}>{`${arWords(Number(w))} و${arWords(fd)} من ${f.length > 1 ? "مئة" : "عشرة"}`}</Pill>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- dconv */
function DConv({ n = 0, d = 1, w = 0, x, dir = "toDec", u }: { n?: number; d?: number; w?: number; x?: string; dir?: "toDec" | "toFrac"; u: number }) {
  const toDec = dir === "toDec";
  let N: number, D: number, items: Parameters<typeof Row>[0]["items"], dec: string, steps: [string, string];
  if (toDec) {
    D = 10 % d === 0 ? 10 : 100; const m = D / d; N = n * m;
    dec = `${w}.${String(N).padStart(D === 10 ? 1 : 2, "0")}`;
    items = [{ f: [n, d], w: w || undefined, c: ORANGE }, { t: "=" }, { f: [`${n} × ${m}`, `${d} × ${m}`], w: w || undefined }, { t: "=" }, { f: [N, D], w: w || undefined, c: TEAL }, { t: "=" }, { t: dec, c: GREEN }];
    steps = [`① أجعلُ المقامَ ${D}`, "② أكتبُ العددَ العشريّ"];
  } else {
    const [ws, fs] = (x ?? "0.5").split("."); w = Number(ws); D = 10 ** fs.length; N = Number(fs); dec = x ?? "0.5";
    const g = gcd(N, D);
    items = [{ t: dec, c: ORANGE }, { t: "=" }, { f: [N, D], w: w || undefined, c: TEAL }, ...(g > 1 ? [{ t: "=" }, { f: [`${N} ÷ ${g}`, `${D} ÷ ${g}`], w: w || undefined }, { t: "=" }, { f: [N / g, D / g], w: w || undefined, c: GREEN }] : [])] as typeof items;
    steps = [`① أكتبُه كسراً مقامُه ${D}`, "② أكتبُه في أبسطِ صورة"];
  }
  const sq = ease(u / 0.06), sh = clamp((u - 0.06) / 0.2), lab = ease((u - 0.24) / 0.05);
  const tok = (i: number) => ease((u - 0.3 - i * 0.06) / 0.05), s1 = ease((u - 0.3) / 0.05), s2 = ease((u - 0.6) / 0.05), done = ease((u - 0.8) / 0.06);
  const shown = items.map((k, i) => ({ ...k, o: tok(i) }));
  return <g>
    <g opacity={sq}><Whole x={w > 0 ? 272 : 210} y={130} s={w > 0 ? 260 : 300} n={N} of={D === 10 ? 10 : 100} p={sh} /></g>
    {w > 0 && <g opacity={sq}>
      {Array.from({ length: Math.min(w, 3) }, (_, i) => <g key={i}><rect x={166} y={140 + i * 96} width={84} height={84} rx="8" fill={BLUE} opacity=".88" /><T x={208} y={182 + i * 96} s={40} c="#fff">1</T></g>)}
      {w > 3 && <T x={208} y={430} s={30} c={BLUE}>{`× ${w}`}</T>}
    </g>}
    <Fr x={w > 0 ? 330 : 360} y={500} n={N} d={D} w={w || undefined} s={40} c={TEAL} o={lab} />
    <Row cx={990} y={236} s={44} items={shown} />
    <Pill x={990} y={370} w={460} h={52} fill={s2 > 0.5 ? "#e2e8f0" : ORANGE} c={s2 > 0.5 ? "#475569" : "#fff"} fs={25} o={s1}>{steps[0]}</Pill>
    <Pill x={990} y={436} w={460} h={52} fill={GREEN} fs={25} o={s2}>{steps[1]}</Pill>
    <g opacity={done}>
      <rect x={640} y={510} width={700} height={100} rx="26" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <Row cx={990} y={560} s={40} items={toDec ? [{ f: [n, d], w: w || undefined }, { t: "=" }, { t: dec, c: GREEN }] : [{ t: dec }, { t: "=" }, items[items.length - 1]]} />
    </g>
  </g>;
}

/* ---------------------------------------------------------------- dmoney */
const MONEY: Record<string, { name: string; note?: boolean; fill?: string }> = {
  "10": { name: "10 دنانير", note: true, fill: "#5b8fbf" }, "5": { name: "5 دنانير", note: true, fill: "#b85a4a" }, "1": { name: "دينار", note: true, fill: "#6f9a5c" },
  "0.5": { name: "نصفُ دينار", fill: "#c8ced6" }, "0.25": { name: "ربعُ دينار", fill: "#d8b55a" }, "0.1": { name: "10 قروش", fill: "#c8ced6" }, "0.05": { name: "5 قروش", fill: "#d8b55a" },
};
const money = (v: string) => (Number(v) % 1 === 0 ? String(Number(v)) : Number(v).toFixed(2));
function DMoney({ items, u }: { items: string[]; u: number }) {
  const n = items.length, gap = Math.min(250, 1150 / n), x0 = 800 - ((n - 1) * gap) / 2, span = 0.42 / n;
  const total = items.reduce((a, v) => a + Number(v), 0), tot = total.toFixed(2);
  const sum = ease((u - 0.56) / 0.06), res = ease((u - 0.68) / 0.06), rule = ease((u - 0.82) / 0.06);
  return <g>
    <rect x={190} y={330} width={1220} height={26} rx="10" fill="#c79a6b" opacity=".5" />
    {items.map((v, i) => {
      const a = ease((u - 0.06 - i * span) / (span * 0.8)), x = x0 + i * gap, m = MONEY[v] ?? { name: v, fill: "#c8ced6" }, y = 230 - (1 - a) * 80;
      return <g key={i} opacity={a}>
        {m.note
          ? <g>
            <rect x={x - 100} y={y - 58} width={200} height={116} rx="10" fill={m.fill} stroke="#00000033" strokeWidth="3" />
            <rect x={x - 88} y={y - 46} width={176} height={92} rx="6" fill="none" stroke="#ffffff88" strokeWidth="2" />
            <circle cx={x + 48} cy={y} r="30" fill="#ffffff33" />
            <T x={x - 40} y={y - 6} s={50} c="#fff">{v}</T>
            <T x={x - 40} y={y + 34} s={20} c="#fff" ltr={false}>{Number(v) > 1 ? "دنانير" : "دينار"}</T>
          </g>
          : <g>
            <circle cx={x} cy={y + 4} r={Number(v) >= 0.25 ? 64 : 54} fill="#00000022" />
            <circle cx={x} cy={y} r={Number(v) >= 0.25 ? 64 : 54} fill={m.fill} stroke="#00000033" strokeWidth="3" />
            <circle cx={x} cy={y} r={Number(v) >= 0.25 ? 52 : 43} fill="none" stroke="#ffffff99" strokeWidth="3" />
            <T x={x} y={y} s={20} c={INK} ltr={false}>{m.name}</T>
          </g>}
        <rect x={x - 70} y={392} width={140} height={54} rx="16" fill="#fff" stroke={ORANGE} strokeWidth="3" />
        <T x={x} y={419} s={32} c={ORANGE}>{money(v)}</T>
      </g>;
    })}
    <g opacity={sum}>
      <rect x={300} y={478} width={1000} height={80} rx="22" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
      <T x={800} y={518} s={40}>{`${items.map(money).join(" + ")}`}<tspan fill={GREEN} opacity={res}>{` = ${tot}`}</tspan></T>
    </g>
    <Pill x={800} y={604} w={760} h={50} fill={GREEN} fs={24} o={rule}>{`${tot} دينار: الدنانيرُ قبلَ الفاصلة، والقروشُ بعدَها`}</Pill>
  </g>;
}

/* ---------------------------------------------------------------- dcmp */
function DCmp({ items, dir = "asc", u }: { items: string[]; dir?: "asc" | "desc"; u: number }) {
  const W = Math.max(...items.map((x) => x.split(".")[0].length)), F = Math.max(...items.map((x) => (x.split(".")[1] ?? "").length));
  const keys = [...(W > 1 ? ["t", "o"] : ["o"]), "pt", ...(F > 1 ? ["d1", "d2"] : ["d1"])];
  const rows = items.map((x) => { const [a, b = ""] = x.split("."); return { lead: a.padStart(W, " "), frac: b, pad: b.padEnd(F, "0") }; });
  const L = W + F, cw = 150, PW = 36, Wt = keys.reduce((a, k) => a + (k === "pt" ? PW : cw), 0), cx = 640;
  const colX = (j: number) => { let acc = 0, d = 0; for (const k of keys) { if (k === "pt") { acc += PW; continue; } if (d === j) return cx - Wt / 2 + acc + cw / 2; acc += cw; d++; } return 0; };
  const vals = items.map(Number), order = vals.map((v, i) => [v, i] as const).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  const two = items.length === 2;
  let decisive = L - 1;
  for (let j = 0; j < L; j++) { const ds = rows.map((r) => (r.lead + r.pad)[j]); if (new Set(ds).size > 1) { decisive = j; break; } }
  const RH = Math.min(84, 330 / items.length), y0 = 230, rowY = (i: number) => y0 + i * RH;
  const head = ease(u / 0.05), rowsA = (i: number) => ease((u - 0.04 - i * 0.05) / 0.05), padA = ease((u - 0.24) / 0.06);
  const scan = clamp((u - 0.34) / 0.26), at = Math.min(decisive, Math.floor(scan * (decisive + 1))), found = scan >= 1;
  const rank = ease((u - 0.64) / 0.06), res = ease((u - 0.76) / 0.06);
  const seq = dir === "asc" ? order : [...order].reverse(), sign = dir === "asc" ? "<" : ">";
  const sym = vals[0] === vals[1] ? "=" : vals[0] > vals[1] ? ">" : "<";
  return <g>
    <g opacity={head}>{keys.map((k, i) => { if (k === "pt") return null; const j = keys.slice(0, i).filter((q) => q !== "pt").length, x = colX(j), [name, col] = COLS[k];
      return <g key={k}><rect x={x - cw / 2 + 4} y={130} width={cw - 8} height={48} rx="12" fill={SOFT[k]} /><T x={x} y={154} s={19} c={col} ltr={false}>{name}</T></g>; })}</g>
    {u > 0.34 && <rect x={colX(at) - cw / 2 + 6} y={y0 - RH / 2 - 6} width={cw - 12} height={RH * items.length + 12} rx="14" fill={found ? "#dcfce7" : "#fef9c3"} stroke={found ? GREEN : "#eab308"} strokeWidth="5" />}
    {rows.map((r, i) => {
      const y = rowY(i), all = r.lead + r.pad;
      return <g key={i} opacity={rowsA(i)}>
        {all.split("").map((ch, j) => {
          const isPad = j >= W + r.frac.length;
          return ch === " " ? null : <T key={j} x={colX(j)} y={y} s={Math.min(56, RH * 0.7)} c={isPad ? TEAL : found && j === decisive ? GREEN : INK} o={isPad ? padA : 1}>{ch}</T>;
        })}
        <circle cx={cx - Wt / 2 + (keys.indexOf("pt") > 0 ? keys.slice(0, keys.indexOf("pt")).length * cw : 0) + PW / 2} cy={y + 14} r="7" fill={INK} />
        {!two && <g opacity={rank}><circle cx={cx + Wt / 2 + 60} cy={y} r="26" fill={ORANGE} /><T x={cx + Wt / 2 + 60} y={y} s={28} c="#fff">{(dir === "asc" ? order.indexOf(i) : items.length - 1 - order.indexOf(i)) + 1}</T></g>}
      </g>;
    })}
    <Pill x={1200} y={250} w={330} h={50} fill={TEAL} fs={22} o={padA * (1 - rank * 0.6)}>أُكملُ المنازلَ بأصفار</Pill>
    <Pill x={1200} y={320} w={330} h={50} fill={found ? GREEN : "#eab308"} fs={22} o={u > 0.34 ? 1 : 0}>{found ? "هنا اختلفَ الرقمان" : "أقارنُ من اليسار"}</Pill>
    <g opacity={res}>
      <rect x={300} y={540} width={1000} height={88} rx="24" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={584} s={44}>{two ? `${items[0]} ${sym} ${items[1]}` : seq.map((i) => items[i]).join(` ${sign} `)}</T>
    </g>
  </g>;
}

/* ---------------------------------------------------------------- dround */
function DRound({ x, to, u }: { x: string; to: "1" | "0.1"; u: number }) {
  const v = Number(x), step = Number(to), lo = Math.floor(v / step + 1e-9) * step, hi = lo + step, places = to === "1" ? 0 : 1;
  const r = v - lo >= step / 2 - 1e-9 ? hi : lo, [ws] = x.split("."), di = ws.length + (to === "1" ? -1 : 1), nx = di + (to === "1" ? 2 : 1);
  const nextDigit = Number(x[nx]), up = nextDigit >= 5;
  const fmt = (q: number) => q.toFixed(places), sub = (q: number) => q.toFixed(places + 1);
  const big = ease(u / 0.06), mark = ease((u - 0.1) / 0.06), line = ease((u - 0.24) / 0.06), pin = ease((u - 0.36) / 0.08), mid = ease((u - 0.46) / 0.06), go = ease((u - 0.58) / 0.1), rule = ease((u - 0.7) / 0.06), res = ease((u - 0.8) / 0.06);
  const X0 = 330, X1 = 1270, Y = 410, px = (q: number) => X0 + ((q - lo) / step) * (X1 - X0), CW = 64, cx0 = 800 - (x.length * CW) / 2 + CW / 2;
  return <g>
    <g opacity={big}>{x.split("").map((ch, i) => (
      <g key={i}>
        {i === di && <rect x={cx0 + i * CW - 30} y={124} width={60} height={92} rx="12" fill="none" stroke={ORANGE} strokeWidth="5" opacity={mark} />}
        {i === nx && <circle cx={cx0 + i * CW} cy={170} r="40" fill="none" stroke={TEAL} strokeWidth="5" opacity={mark} />}
        <T x={cx0 + i * CW} y={170} s={84} c={i === di ? ORANGE : i === nx ? TEAL : INK}>{ch}</T>
      </g>))}</g>
    <NLine x0={X0} x1={X1} y={Y} n={10} mid lab={(i) => (i === 0 ? fmt(lo) : i === 10 ? fmt(hi) : i === 5 ? sub(lo + step / 2) : null)} o={line} />
    <Pin x={px(v)} y={Y} c={BLUE} label={x} a={pin} />
    <T x={px(lo + step / 2)} y={Y + 84} s={22} c={PINK} ltr={false} o={mid}>المنتصف</T>
    <path d={`M ${px(v)} ${Y + 26} Q ${(px(v) + px(r)) / 2} ${Y + 90} ${px(r)} ${Y + 30}`} fill="none" stroke={GREEN} strokeWidth="6" strokeDasharray="14 10" opacity={go} />
    <circle cx={px(r)} cy={Y} r="22" fill="none" stroke={GREEN} strokeWidth="6" opacity={go} />
    <Pill x={800} y={262} w={620} h={52} fill={up ? ORANGE : TEAL} fs={24} o={rule}>{up ? `الرقمُ على اليمين ${nextDigit}: 5 أو أكبر، أُضيفُ 1` : `الرقمُ على اليمين ${nextDigit}: أصغرُ من 5، يبقى كما هو`}</Pill>
    <g opacity={res}>
      <rect x={520} y={530} width={560} height={92} rx="24" fill="#ecfdf3" stroke={GREEN} strokeWidth="4" />
      <T x={800} y={576} s={48} c={GREEN}>{`${x} ≈ ${fmt(r)}`}</T>
    </g>
  </g>;
}

export function DecInsert({ p, t, dur }: { p: DecProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.88));
  return <g><Panel />{
    p.kind === "dten" ? <DPart n={p.n} of={10} u={u} /> : p.kind === "dhund" ? <DPart n={p.n} of={100} u={u} /> : p.kind === "dnum" ? <DNum x={p.x} u={u} />
      : p.kind === "dconv" ? <DConv n={p.n} d={p.d} w={p.w} x={p.x} dir={p.dir} u={u} /> : p.kind === "dmoney" ? <DMoney items={p.items} u={u} />
        : p.kind === "dcmp" ? <DCmp items={p.items} dir={p.dir} u={u} /> : <DRound x={p.x} to={p.to} u={u} />
  }</g>;
}
