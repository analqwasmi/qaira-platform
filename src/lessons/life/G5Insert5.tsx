"use client";
/* Grades 5–8 algebra shots of a lesson film, on the dark studio backdrop:
 *  - atiles: algebra tiles. A green rectangle is the variable x, a blue square is 1, a square marked − is −1, and "x/k" is
 *            an x cut into k equal parts with one part shaded (x ÷ k). Without r: the tiles of an algebraic expression.
 *            With r: the equation mat (left = right). sub = the value put in place of every x (substitution: the x turns
 *            into that many squares). solve = the value of x found on the mat: for + and − the squares that make both
 *            sides equal fill the x; for k x's the right side is shared into k equal groups, one per x; for x/k each part
 *            of the x gets the right side's squares.
 *  - barm:   a bar model (draw a model): the whole on top, the parts under it, the unknown part marked. */
import { Panel, Tx, clamp, ease } from "./G5Insert";

export type G5Prop5 =
  | { kind: "atiles"; l: string[]; r?: string[]; sub?: number; solve?: number; var?: string; note?: string }
  | { kind: "barm"; top: string; parts: { t: string; w: number; c?: string }[]; note?: string; title?: string };
export const G5_KINDS5 = ["atiles", "barm"];

const GREEN = "#7ac143", BLUE = "#29a9e0", RED = "#ef4444";
const XW = 240, XH = 76, U = 58, GAP = 14;

/** the width a tile takes */
const tw = (t: string) => (t === "x" ? XW : t.startsWith("x/") ? XH : U);

function Tile({ t, x, y, v, o = 1, fill }: { t: string; x: number; y: number; v: string; o?: number; fill?: number }) {
  if (t === "x") return <g opacity={o}><rect x={x} y={y} width={XW} height={XH} rx="6" fill={GREEN} stroke="#0b1324" strokeWidth="2" /><Tx x={x + XW / 2} y={y + XH / 2} s={42} w={900} c="#0b1324" ltr>{v}</Tx></g>;
  if (t.startsWith("x/")) {
    const k = Number(t.slice(2)), seg = XW / k;
    return <g opacity={o}>{Array.from({ length: k }, (_, i) => <rect key={i} x={x} y={y + i * seg} width={XH} height={seg} fill={i === k - 1 ? "#4d7a2a" : GREEN} stroke="#0b1324" strokeWidth="2" />)}{fill === undefined && <Tx x={x + XH / 2} y={y + XW + 30} s={30} c="#cbd5e1" ltr>{`${v} ÷ ${k}`}</Tx>}</g>;
  }
  const neg = t === "-1";
  return <g opacity={o}><rect x={x} y={y} width={U} height={U} rx="5" fill={neg ? "#0b1324" : BLUE} stroke={BLUE} strokeWidth="3" /><Tx x={x + U / 2} y={y + U / 2} s={28} w={900} c={neg ? BLUE : "#0b1324"} ltr>{neg ? "−1" : "1"}</Tx></g>;
}

/** a row of tiles laid out from x0, wrapping the unit squares into columns of 4 */
function layout(ts: string[], x0: number, y0: number) {
  const out: { t: string; x: number; y: number }[] = [];
  let x = x0, ones = 0;
  const flush = () => { if (ones) { x += Math.ceil(ones / 4) * (U + 6) + GAP; ones = 0; } };
  for (const t of ts) {
    if (t === "1" || t === "-1") { out.push({ t, x: x + Math.floor(ones / 4) * (U + 6), y: y0 + (ones % 4) * (U + 6) }); ones++; continue; }
    flush();
    out.push({ t, x, y: y0 });
    x += tw(t) + GAP * 2;
  }
  if (ones) x += Math.ceil(ones / 4) * (U + 6);
  return { tiles: out, w: x - x0 };
}

/** k unit squares drawn in the place of an x tile (substitution, or the value found when solving) */
function AsSquares({ x, y, k, o }: { x: number; y: number; k: number; o: number }) {
  const cols = Math.min(k, 5), rows = Math.ceil(k / 5), s = Math.min(U, (XW - 8) / 5 - 4);
  const w = cols * (s + 4) - 4, h = rows * (s + 4) - 4, x0 = x + (XW - w) / 2, y0 = y + XH / 2 - h / 2;
  return <g opacity={o}>
    <rect x={Math.min(x, x0) - 8} y={Math.min(y, y0) - 8} width={Math.max(XW, w) + 16} height={Math.max(XH, h) + 16} rx="12" fill="none" stroke="#ffd27a" strokeWidth="4" />
    {Array.from({ length: k }, (_, j) => <g key={j}><rect x={x0 + (j % 5) * (s + 4)} y={y0 + Math.floor(j / 5) * (s + 4)} width={s} height={s} rx="5" fill={BLUE} stroke="#0b1324" strokeWidth="2" /><Tx x={x0 + (j % 5) * (s + 4) + s / 2} y={y0 + Math.floor(j / 5) * (s + 4) + s / 2} s={s * 0.45} w={900} c="#0b1324" ltr>1</Tx></g>)}
  </g>;
}

function Atiles({ p, t, dur }: { p: Extract<G5Prop5, { kind: "atiles" }>; t: number; dur: number }) {
  const v = p.var ?? "x";
  const nx = p.l.filter((q) => q === "x").length;
  const xdiv = p.l.find((q) => q.startsWith("x/"));
  // several x tiles stack in one column (3x); one x with ones beside it (x + 2)
  const stackX = nx > 1;
  const place = (ts: string[], cx: number, y0: number) => {
    const gap = p.sub !== undefined ? 130 : XH + 14;
    if (stackX && ts.every((q) => q === "x")) return { tiles: ts.map((q, i) => ({ t: q, x: cx - XW / 2, y: y0 + i * gap })), w: XW };
    const L = layout(ts, 0, y0);
    return { tiles: L.tiles.map((o) => ({ ...o, x: o.x + cx - L.w / 2 })), w: L.w };
  };
  const eq = !!p.r;
  const lc = eq ? 560 : 800, rc = 1060, y0 = eq ? (nx > 1 ? 210 : xdiv ? 200 : 280) : 250;
  const Lt = place(p.l, lc, y0);
  // k x's = squares: the squares stand in k equal rows, one row facing each x
  const ruN = (p.r ?? []).filter((q) => q === "1").length;
  const Rt = !eq ? null : nx > 1 && p.r!.every((q) => q === "1")
    ? { tiles: p.r!.map((q, j) => { const per = Math.ceil(ruN / nx), row = Math.floor(j / per), col = j % per; return { t: q, x: rc - (per * (U + 6)) / 2 + col * (U + 6), y: y0 + row * (XH + 14) + (XH - U) / 2 }; }), w: 0 }
    : place(p.r!, rc, y0);
  const T1 = 2.2, T2 = Math.min(dur - 2.5, 4.5);
  const shown = (i: number, base: number) => ease((t - base - i * 0.12) / 0.4);
  const ru = (p.r ?? []).filter((q) => q === "1").length;
  return (
    <g>
      {eq ? (
        <>
          <Panel x={300} y={130} w={1000} h={420} />
          <rect x={360} y={160} width={400} height={360} rx="26" fill="#ffffff" fillOpacity=".05" stroke="#ffffff" strokeOpacity=".5" strokeWidth="3" />
          <rect x={860} y={160} width={400} height={360} rx="26" fill="#ffffff" fillOpacity=".05" stroke="#ffffff" strokeOpacity=".5" strokeWidth="3" />
          <Tx x={810} y={340} s={80} w={900} c="#ffd27a">=</Tx>
        </>
      ) : <Panel x={360} y={150} w={880} h={360} />}
      {Lt.tiles.map((o, i) => {
        // substitution (or + / − solving): the x becomes that many squares
        const k = p.sub ?? (nx === 1 && !xdiv ? p.solve : undefined);
        if (o.t === "x" && k !== undefined && t > T1) return <AsSquares key={i} x={o.x} y={o.y} k={k} o={ease((t - T1) / 0.5)} />;
        return <Tile key={i} t={o.t} v={v} x={o.x} y={o.y} o={shown(i, 0.3)} />;
      })}
      {Rt && Rt.tiles.map((o, i) => <Tile key={i} t={o.t} v={v} x={o.x} y={o.y} o={shown(i, 0.9)} />)}
      {/* solving */}
      {p.solve !== undefined && t > T1 && eq && (nx > 1 || xdiv) && (() => {
        const xs = Lt.tiles.filter((o) => o.t === "x" || o.t.startsWith("x/"));
        if (nx > 1) {
          // share the right side into nx equal groups, one per x
          const per = ru / nx;
          return <g opacity={ease((t - T1) / 0.6)}>{xs.map((o, i) => {
            const grp = Rt!.tiles.filter((q) => q.t === "1").slice(i * per, (i + 1) * per);
            if (!grp.length) return null;
            const gx = Math.min(...grp.map((q) => q.x)) - 6, gy = Math.min(...grp.map((q) => q.y)) - 6, gw = Math.max(...grp.map((q) => q.x)) + U + 6 - gx, gh = Math.max(...grp.map((q) => q.y)) + U + 6 - gy;
            return <g key={i}><rect x={gx} y={gy} width={gw} height={gh} rx="10" fill="none" stroke={RED} strokeWidth="3" /><line x1={o.x + XW + 4} y1={o.y + XH / 2} x2={gx - 4} y2={gy + gh / 2} stroke={RED} strokeWidth="3" /></g>;
          })}</g>;
        }
        if (xdiv) {
          const k = Number(xdiv.slice(2)), o = xs[0], seg = XW / k;
          return <g opacity={ease((t - T1) / 0.6)}>{Array.from({ length: k }, (_, i) => <g key={i}>
            <line x1={o.x + XH + 4} y1={o.y + seg * (i + 0.5)} x2={rc - 90} y2={o.y + seg * (i + 0.5)} stroke={RED} strokeWidth="3" />
            {Array.from({ length: ru }, (_, j) => <Tile key={j} t="1" v={v} x={rc - 70 + j * (U * 0.75 + 6)} y={o.y + seg * (i + 0.5) - U * 0.375} o={i === k - 1 ? 1 : ease((t - T1 - 0.4 - i * 0.3) / 0.4)} />)}
          </g>)}</g>;
        }
        return null;
      })()}
      {(p.solve !== undefined || p.sub !== undefined) && t > T2 && (
        <g opacity={ease((t - T2) / 0.5)}><Tx x={800} y={600} s={56} w={900} c="#ffd27a" ltr>{p.solve !== undefined ? `${v} = ${p.solve}` : `${v} = ${p.sub}`}</Tx></g>
      )}
      {p.note && <Tx x={800} y={650} s={30} c="#cbd5e1">{p.note}</Tx>}
    </g>
  );
}

/* ---------------------------------------------------------------- the bar model */
function Barm({ p, t, dur }: { p: Extract<G5Prop5, { kind: "barm" }>; t: number; dur: number }) {
  const W = 1100, x0 = 800 - W / 2, y1 = p.title ? 230 : 200, H = 110;
  const tot = p.parts.reduce((a, b) => a + b.w, 0);
  let x = x0;
  void dur;
  return (
    <g>
      <Panel x={x0 - 50} y={y1 - 70 - (p.title ? 40 : 0)} w={W + 100} h={2 * H + 150 + (p.title ? 40 : 0)} />
      {p.title && <Tx x={800} y={y1 - 75} s={32} c="#7ee0b8" w={800}>{p.title}</Tx>}
      <g opacity={ease(t / 0.6)}>
        <rect x={x0} y={y1} width={W} height={H} rx="10" fill="#e07a6b" stroke="#0b1324" strokeWidth="3" />
        <Tx x={800} y={y1 + H / 2} s={40} w={900} c="#0b1324">{p.top}</Tx>
      </g>
      {p.parts.map((q, i) => {
        const w = (q.w / tot) * W, xx = x;
        x += w;
        return <g key={i} opacity={ease((t - 1 - i * 0.5) / 0.5)}>
          <rect x={xx} y={y1 + H + 14} width={w} height={H} rx="10" fill={q.c ?? "#5b9bd5"} stroke="#0b1324" strokeWidth="3" />
          <Tx x={xx + w / 2} y={y1 + H * 1.5 + 14} s={Math.min(36, w / 6)} w={900} c="#0b1324">{q.t}</Tx>
        </g>;
      })}
      {p.note && <Tx x={800} y={y1 + 2 * H + 70} s={34} c="#ffd27a" w={800}>{p.note}</Tx>}
    </g>
  );
}

export function G5Insert5({ p, t, dur }: { p: G5Prop5; t: number; dur: number }) {
  return p.kind === "atiles" ? <Atiles p={p} t={t} dur={dur} /> : <Barm p={p} t={t} dur={dur} />;
}
void clamp;
