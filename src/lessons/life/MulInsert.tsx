"use client";
/* Multiplication filmed as big inserts of a lesson film, animated by the film clock (like the place-value chart):
 *   mulz: multiplying multiples of 10, 100, 1000: the non-zero digits make the basic fact, the zeros of both numbers
 *         fly down and line up after its product (7 × 4000 → 7 × 4 = 28 → 28000);
 *   lmul: a two-digit multiplier by partial products: a × the ones, a × the tens (with its zero kept in the ones), then
 *         the partial products are added.
 * Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import type { ReactNode } from "react";

export type MulProp = { kind: "mulz"; a: number; b: number } | { kind: "lmul"; a: number; b: number };

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
export const T = ({ x, y, s, c = "#14213d", w = 900, children, o = 1, a = "middle", ltr = true }: { x: number; y: number; s: number; c?: string; w?: number; children: ReactNode; o?: number; a?: "middle" | "start" | "end"; ltr?: boolean }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} opacity={o} textAnchor={a} dominantBaseline="central" direction={ltr ? "ltr" : undefined} style={{ fontFamily: "inherit", unicodeBidi: ltr ? "isolate" : undefined }}>{children}</text>
);
export const Panel = () => (
  <>
    <rect y="-100" width="1600" height="1100" fill="#0b1220" opacity=".8" />
    <rect x="150" y="100" width="1300" height="540" rx="36" fill="#f7f4ec" />
    <rect x="150" y="100" width="1300" height="540" rx="36" fill="none" stroke="#e3dccb" strokeWidth="4" />
  </>
);
export const ORANGE = "#e8590c", TEAL = "#0f9d8a", PINK = "#e8475f", BLUE = "#2563eb";

/** a string of characters, one per cell, centred on cx (cells of width cw) */
export function Chars({ s, cx, y, cw, fs, color }: { s: string; cx: number; y: number; cw: number; fs: number; color: (ch: string, i: number) => string }) {
  const x0 = cx - (s.length * cw) / 2 + cw / 2;
  return <>{s.split("").map((ch, i) => <T key={i} x={x0 + i * cw} y={y} s={fs} c={color(ch, i)}>{ch}</T>)}</>;
}

function Zeros({ a, b, u }: { a: number; b: number; u: number }) {
  const za = String(a).match(/0+$/)?.[0].length ?? 0, zb = String(b).match(/0+$/)?.[0].length ?? 0, z = za + zb;
  const fa = a / 10 ** za, fb = b / 10 ** zb, f = fa * fb;
  const top = `${a}×${b}`, CW = 62;
  const zeroAt = (i: number) => { const ch = top[i]; const inA = i < String(a).length; return ch === "0" && (inA ? i >= String(fa).length : i - String(a).length - 1 >= String(fb).length); };
  const fact = ease((u - 0.18) * 5), fly = ease((u - 0.45) * 4), done = ease((u - 0.74) * 4);
  const res = String(a * b), x0 = 800 - (res.length * CW) / 2 + CW / 2;
  const tx0 = 800 - (top.length * CW) / 2 + CW / 2;
  const zs = top.split("").map((ch, i) => (zeroAt(i) ? i : -1)).filter((i) => i >= 0);
  return (
    <g>
      <Chars s={top} cx={800} y={200} cw={CW} fs={100} color={(ch, i) => (ch === "×" ? "#64748b" : zeroAt(i) ? TEAL : ORANGE)} />
      <g opacity={fact}>
        <rect x={520} y={276} width={560} height={92} rx="22" fill="#fff1e6" stroke={ORANGE} strokeWidth="4" />
        <T x={800} y={322} s={64}>{`${fa} × ${fb} = ${f}`}</T>
        <rect x={1120} y={296} width={250} height={52} rx="26" fill={ORANGE} />
        <T x={1245} y={322} s={26} c="#fff" ltr={false}>الحقيقةُ الأساسيّة</T>
      </g>
      {/* the product of the basic fact, then the zeros landing after it */}
      <g opacity={fact}><Chars s={String(f).padEnd(res.length, " ")} cx={800} y={470} cw={CW} fs={100} color={() => "#14213d"} /></g>
      {zs.map((i, j) => {
        const fx = tx0 + i * CW, fy = 200, toX = x0 + (String(f).length + j) * CW, toY = 470;
        return <g key={i} opacity={fly}><T x={fx + (toX - fx) * fly} y={fy + (toY - fy) * fly} s={100} c={TEAL}>0</T></g>;
      })}
      <g opacity={fly}>
        <rect x={1130} y={444} width={220} height={52} rx="26" fill={TEAL} />
        <T x={1240} y={470} s={26} c="#fff" ltr={false}>{z === 1 ? "صفرٌ واحد" : z === 2 ? "صفران" : `${z} أصفار`}</T>
      </g>
      <g opacity={done}>
        <rect x={430} y={540} width={740} height={84} rx="24" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        <T x={800} y={582} s={56}>{`${a} × ${b} = ${a * b}`}</T>
      </g>
    </g>
  );
}

function LongMul({ a, b, u }: { a: number; b: number; u: number }) {
  const o = b % 10, t = Math.floor(b / 10) % 10;
  const p1 = a * o, p2 = a * t * 10, sum = a * b;
  const W = Math.max(String(sum).length, String(a).length + 1, String(p2).length) + 1, CW = 78, R = 1180;
  const cell = (i: number) => R - (W - 1 - i) * CW;   // i from the left of W cells
  const rowOf = (s: string, y: number, fs: number, color: (k: number) => string, op?: string) => {
    const pad = s.padStart(W, " ");
    return <>{pad.split("").map((ch, i) => (ch === " " ? null : <T key={i} x={cell(i)} y={y} s={fs} c={color(W - 1 - i)}>{ch}</T>))}{op && <T x={cell(0)} y={y} s={fs} c="#64748b">{op}</T>}</>;
  };
  const s1 = ease((u - 0.12) * 5), s2 = ease((u - 0.38) * 5), s3 = ease((u - 0.66) * 5);
  const Y = [172, 268, 380, 476, 584];
  const ones = u > 0.1 && u < 0.38, tens = u >= 0.38 && u < 0.66;
  return (
    <g>
      {ones && <rect x={cell(W - 1) - 34} y={Y[1] - 42} width="68" height="84" rx="14" fill={BLUE} opacity=".18" />}
      {tens && <rect x={cell(W - 2) - 34} y={Y[1] - 42} width="68" height="84" rx="14" fill={PINK} opacity=".18" />}
      {rowOf(String(a), Y[0], 84, () => "#14213d")}
      {rowOf(String(b), Y[1], 84, (k) => (k === 0 ? BLUE : k === 1 ? PINK : "#14213d"), "×")}
      <rect x={cell(0) - 34} y={Y[1] + 47} width={(W - 1) * CW + 68} height="7" rx="3" fill="#14213d" />
      <g opacity={s1}>{rowOf(String(p1), Y[2], 80, () => BLUE)}</g>
      <g opacity={s2}>{rowOf(String(p2), Y[3], 80, (k) => (k === 0 ? "#94a3b8" : PINK), "+")}</g>
      <g opacity={s2}><circle cx={cell(W - 1)} cy={Y[3]} r="44" fill="none" stroke="#94a3b8" strokeWidth="4" strokeDasharray="8 7" /></g>
      <g opacity={s3}>
        <rect x={cell(0) - 34} y={Y[3] + 47} width={(W - 1) * CW + 68} height="7" rx="3" fill="#14213d" />
        {rowOf(String(sum), Y[4], 84, () => ORANGE)}
      </g>
      {/* what each row is */}
      <g opacity={s1}><rect x={250} y={Y[2] - 28} width="400" height="56" rx="28" fill={BLUE} /><T x={450} y={Y[2]} s={34} c="#fff">{`${a} × ${o} = ${p1}`}</T></g>
      <g opacity={s2}><rect x={250} y={Y[3] - 28} width="400" height="56" rx="28" fill={PINK} /><T x={450} y={Y[3]} s={34} c="#fff">{`${a} × ${t * 10} = ${p2}`}</T></g>
      <g opacity={s3}><rect x={250} y={Y[4] - 28} width="400" height="56" rx="28" fill={ORANGE} /><T x={450} y={Y[4]} s={34} c="#fff">{`${p1} + ${p2} = ${sum}`}</T></g>
    </g>
  );
}

export function MulInsert({ p, t, dur }: { p: MulProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * 0.8));
  return <g><Panel />{p.kind === "mulz" ? <Zeros a={p.a} b={p.b} u={u} /> : <LongMul a={p.a} b={p.b} u={u} />}</g>;
}
