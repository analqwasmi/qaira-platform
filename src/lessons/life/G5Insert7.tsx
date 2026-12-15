"use client";
/* Grades 5–8 measurement shots of a lesson film:
 *   uchain:  the chain of units, biggest on the left (ton → kg → g, km → m → cm → mm, year → day → h → min → s): red arcs
 *            above (× factor, from a big unit to a smaller one) and blue arcs below (÷ factor, back up); go = [from, to]
 *            lights the way of one conversion, with the example written under it.
 *   tjump:   elapsed time on a time line: the start, stops at whole hours, the end, and a hop over each piece with its
 *            length (3 min, 1 h…), then the total.
 *   clock24: the day as a strip: 12-hour labels (a.m. / p.m.) under 24-hour labels, midnight, noon and midnight marked;
 *            hl = hours that light up in both rows (2:40 p.m. = 14:40). */
import { Panel, Tx, ease } from "./G5Insert";

export type G5Prop7 =
  | { kind: "uchain"; units: string[]; f: number[]; go?: [number, number]; ex?: string; names?: string[] }
  | { kind: "tjump"; pts: string[]; hops: string[]; total?: string }
  | { kind: "clock24"; hl?: number[] };
export const G5_KINDS7 = ["uchain", "tjump", "clock24"];

const RED = "#ef5b5b", BLUE = "#4fa8ff", GOLD = "#ffd27a";

function Uchain({ p, t }: { p: Extract<G5Prop7, { kind: "uchain" }>; t: number }) {
  const n = p.units.length, W = 1100, x0 = 800 - W / 2, step = W / (n - 1), y = 330;
  const X = (i: number) => x0 + i * step;
  const go = p.go, kGo = ease((t - 2.2) / 0.8);
  const down = go ? go[1] > go[0] : true;
  const on = (i: number) => !!go && i >= Math.min(go[0], go[1]) && i < Math.max(go[0], go[1]);
  return (
    <g>
      <Panel x={x0 - 90} y={130} w={W + 180} h={480} />
      {p.units.map((u, i) => (
        <g key={i} opacity={ease((t - i * 0.25) / 0.5)}>
          <circle cx={X(i)} cy={y} r={58} fill={go && (i === go[0] || i === go[1]) ? "#3b2f0b" : "#0b1324"} stroke={go && (i === go[0] || i === go[1]) ? GOLD : "#475569"} strokeWidth="4" />
          <Tx x={X(i)} y={y} s={u.length > 4 ? 30 : 40} w={900} c="#f1f5f9" ltr>{u}</Tx>
          {p.names?.[i] && <Tx x={X(i)} y={y + 88} s={26} c="#94a3b8">{p.names[i]}</Tx>}
        </g>
      ))}
      {p.f.map((f, i) => {
        const a = X(i) + 50, b = X(i + 1) - 50, mid = (a + b) / 2, o = ease((t - 0.8 - i * 0.25) / 0.5);
        const lit = on(i) ? kGo : 0;
        return (
          <g key={i} opacity={o}>
            <path d={`M${a} ${y - 40} Q${mid} ${y - 150} ${b} ${y - 40}`} fill="none" stroke={RED} strokeWidth={4 + 5 * (down ? lit : 0)} markerEnd="" />
            <path d={`M${b - 14} ${y - 54} L${b} ${y - 40} L${b - 18} ${y - 34}`} fill="none" stroke={RED} strokeWidth="4" />
            <Tx x={mid} y={y - 125} s={30} w={900} c={RED} ltr>{`× ${f}`}</Tx>
            <path d={`M${b} ${y + 40} Q${mid} ${y + 150} ${a} ${y + 40}`} fill="none" stroke={BLUE} strokeWidth={4 + 5 * (!down ? lit : 0)} />
            <path d={`M${a + 14} ${y + 54} L${a} ${y + 40} L${a + 18} ${y + 34}`} fill="none" stroke={BLUE} strokeWidth="4" />
            <Tx x={mid} y={y + 128} s={30} w={900} c={BLUE} ltr>{`÷ ${f}`}</Tx>
          </g>
        );
      })}
      {p.ex && <g opacity={kGo}><Tx x={800} y={560} s={40} w={900} c={GOLD} ltr>{p.ex}</Tx></g>}
    </g>
  );
}

function Tjump({ p, t }: { p: Extract<G5Prop7, { kind: "tjump" }>; t: number }) {
  const n = p.pts.length, x0 = 260, W = 1080, y = 420;
  // spacing follows the pieces a little, but every piece keeps room for its label
  const X = (i: number) => x0 + (W * i) / (n - 1);
  return (
    <g>
      <Panel x={180} y={170} w={1240} h={440} />
      <line x1={x0 - 30} y1={y} x2={x0 + W + 30} y2={y} stroke="#e2e8f0" strokeWidth="4" />
      {p.pts.map((s, i) => (
        <g key={i} opacity={ease((t - 0.2 - i * 0.15) / 0.4)}>
          <line x1={X(i)} y1={y - 14} x2={X(i)} y2={y + 14} stroke="#e2e8f0" strokeWidth="4" />
          <Tx x={X(i)} y={y + 48} s={30} w={800} c={/p\.m\./.test(s) ? "#c4b5fd" : "#7dd3fc"} ltr>{s}</Tx>
        </g>
      ))}
      {p.hops.map((h, i) => {
        const a = X(i), b = X(i + 1), k = ease((t - 1 - i * 0.7) / 0.6), mid = (a + b) / 2;
        const top = y - 60 - Math.min(90, (b - a) * 0.3);
        return k > 0 && (
          <g key={i}>
            <path d={`M${a} ${y - 8} Q${mid} ${top} ${a + (b - a) * k} ${y - 8}`} fill="none" stroke={RED} strokeWidth="4" />
            {k > 0.95 && <path d={`M${b - 16} ${y - 26} L${b} ${y - 8} L${b - 22} ${y - 4}`} fill="none" stroke={RED} strokeWidth="4" />}
            <g opacity={k}><Tx x={mid} y={top - 10} s={32} w={900} c={RED} ltr>{h}</Tx></g>
          </g>
        );
      })}
      {p.total && <g opacity={ease((t - 1.2 - p.hops.length * 0.7) / 0.6)}><Tx x={800} y={560} s={42} w={900} c={GOLD} ltr>{p.total}</Tx></g>}
    </g>
  );
}

function Clock24({ p, t }: { p: Extract<G5Prop7, { kind: "clock24" }>; t: number }) {
  const x0 = 170, W = 1260, u = W / 24, y1 = 300, y2 = 430;
  const lab12 = (h: number) => String(h % 12 === 0 ? 12 : h % 12);
  return (
    <g>
      <Panel x={120} y={150} w={1360} h={470} />
      <Tx x={800} y={200} s={30} w={800} c="#94a3b8">توقيتُ 24 ساعة (فوق) · توقيتُ 12 ساعة (تحت)</Tx>
      <rect x={x0} y={y1 + 40} width={u * 12} height={50} fill="#7c6fd6" opacity={ease(t / 0.6)} />
      <rect x={x0 + u * 12} y={y1 + 40} width={u * 12} height={50} fill="#5fb3e8" opacity={ease(t / 0.6)} />
      <Tx x={x0 + u * 6} y={y1 + 65} s={28} w={900} c="#0b1324" ltr>a.m.</Tx>
      <Tx x={x0 + u * 18} y={y1 + 65} s={28} w={900} c="#0b1324" ltr>p.m.</Tx>
      {[...Array(25)].map((_, h) => {
        const lit = p.hl?.includes(h % 24) && t > 1.5;
        return (
          <g key={h} opacity={ease((t - 0.3 - h * 0.03) / 0.4)}>
            <Tx x={x0 + h * u} y={y1} s={26} w={lit ? 900 : 700} c={lit ? GOLD : "#f1f5f9"} ltr>{String(h === 24 ? 0 : h)}</Tx>
            <Tx x={x0 + h * u} y={y2} s={26} w={lit ? 900 : 700} c={lit ? GOLD : "#cbd5e1"} ltr>{h === 24 ? "12" : lab12(h)}</Tx>
            {lit && <rect x={x0 + h * u - 22} y={y1 - 26} width={44} height={y2 - y1 + 52} rx="12" fill="none" stroke={GOLD} strokeWidth="3" />}
          </g>
        );
      })}
      {[[0, "منتصفُ الليل"], [12, "منتصفُ النهار"], [24, "منتصفُ الليل"]].map(([h, s]) => (
        <g key={String(h)} opacity={ease((t - 1) / 0.5)}>
          <line x1={x0 + Number(h) * u} y1={y2 + 30} x2={x0 + Number(h) * u} y2={y2 + 70} stroke={Number(h) === 12 ? "#f59e0b" : BLUE} strokeWidth="4" />
          <Tx x={x0 + Number(h) * u} y={y2 + 100} s={28} w={800} c={Number(h) === 12 ? "#fbbf24" : "#93c5fd"}>{String(s)}</Tx>
        </g>
      ))}
    </g>
  );
}

export function G5Insert7({ p, t }: { p: G5Prop7; t: number; dur: number }) {
  return p.kind === "uchain" ? <Uchain p={p} t={t} /> : p.kind === "tjump" ? <Tjump p={p} t={t} /> : <Clock24 p={p} t={t} />;
}
