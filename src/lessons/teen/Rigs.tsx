"use client";
/* The apparatus drawn on the bench of a grades 5–8 investigation (teen/Inquiry.tsx). Every rig is an SVG of 640 × 360
 * that shows the set-up for the value of the independent variable being tried (v) and, while the student measures,
 * the measurement happening (p runs 0 → 1); the reading itself comes from the question's data.
 *   crowd: a classroom of w × h metres seen from above, with n students; measuring shares the floor into equal cells;
 *   meter: any set-up as a photo or an emoji with the value being tried, and a digital meter. */
import type { ReactNode } from "react";

export type Rig =
  | { kind: "crowd"; w: number; h: number }
  | { kind: "meter"; src?: string; icon?: string; label?: string };

export const RW = 640, RH = 360;

function T({ x, y, s = 22, c = "#0f172a", a = "middle", w = 600, children }: { x: number; y: number; s?: number; c?: string; a?: "start" | "middle" | "end"; w?: number; children: ReactNode }) {
  return <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} dominantBaseline="middle" fontWeight={w} style={{ fontFamily: "inherit" }}>{children}</text>;
}

function Crowd({ r, v, p }: { r: Extract<Rig, { kind: "crowd" }>; v: number; p: number }) {
  const n = Math.max(1, Math.round(v));
  const k = Math.min(520 / r.w, 270 / r.h), W = r.w * k, H = r.h * k, x0 = (RW - W) / 2, y0 = 40;
  // a grid of cells as near square as the room allows, n of them used
  let cols = Math.max(1, Math.round(Math.sqrt((n * r.w) / r.h)));
  while (cols * Math.ceil(n / cols) < n) cols++;
  const rows = Math.ceil(n / cols), cw = W / cols, ch = H / rows;
  const seats = Array.from({ length: n }, (_, i) => [x0 + cw * ((i % cols) + 0.5), y0 + ch * (Math.floor(i / cols) + 0.5)]);
  const rad = Math.max(5, Math.min(14, Math.min(cw, ch) * 0.22));
  return (
    <g>
      <rect x={x0 - 8} y={y0 - 8} width={W + 16} height={H + 16} rx="6" fill="#64748b" />
      <rect x={x0} y={y0} width={W} height={H} fill="#f5e6c8" />
      {Array.from({ length: Math.ceil(r.w) }, (_, i) => <line key={i} x1={x0 + i * k} y1={y0} x2={x0 + i * k} y2={y0 + H} stroke="#e7d3ab" strokeWidth="1" />)}
      <rect x={x0 + W * 0.35} y={y0 - 8} width={W * 0.3} height={8} fill="#0f3d5e" />
      {seats.map(([x, y], i) => (
        <g key={i} opacity={p > 0 ? 1 : 1}>
          <rect x={x - cw / 2 + 2} y={y - ch / 2 + 2} width={cw - 4} height={ch - 4} rx="4" fill="#1e88e5" fillOpacity={0.18 * Math.min(1, Math.max(0, p * n - i))} stroke="#1e88e5" strokeOpacity={Math.min(1, Math.max(0, p * n - i))} strokeDasharray="5 4" />
          <rect x={x - rad * 1.1} y={y + rad * 0.2} width={rad * 2.2} height={rad * 0.9} rx="2" fill="#8d6e63" />
          <circle cx={x} cy={y - rad * 0.4} r={rad * 0.75} fill="#0f3d5e" />
        </g>
      ))}
      <T x={RW / 2} y={y0 + H + 30} s={20} c="#334155">{`⁦${r.w} m × ${r.h} m = ${r.w * r.h} m²⁩`}</T>
    </g>
  );
}

function Meter({ r, v, p, reading, unit }: { r: Extract<Rig, { kind: "meter" }>; v: string; p: number; reading?: string; unit?: string }) {
  return (
    <g>
      {r.src ? (
        <>
          <clipPath id="rigph"><rect x="30" y="30" width="330" height="300" rx="18" /></clipPath>
          <image href={r.src} x="30" y="30" width="330" height="300" preserveAspectRatio="xMidYMid slice" clipPath="url(#rigph)" />
        </>
      ) : <T x={195} y={180} s={150}>{r.icon ?? "🧪"}</T>}
      <rect x="390" y="70" width="220" height="90" rx="14" fill="#0f3d5e" />
      <T x={500} y={98} s={17} c="#93c5fd">{r.label ?? "القيمةُ المختارة"}</T>
      <T x={500} y={132} s={28} c="#fff" w={800}>{v}</T>
      <rect x="390" y="190" width="220" height="110" rx="14" fill="#111827" stroke={p > 0 && p < 1 ? "#22c55e" : "#334155"} strokeWidth="3" />
      <T x={500} y={222} s={17} c="#86efac">القراءة</T>
      <T x={500} y={262} s={38} c="#4ade80" w={800}>{p >= 1 && reading !== undefined ? `⁦${reading}${unit ? " " + unit : ""}⁩` : p > 0 ? "…" : "—"}</T>
    </g>
  );
}

export function RigView({ r, v, p, reading, unit }: { r: Rig; v: number | string; p: number; reading?: string; unit?: string }) {
  return (
    <svg viewBox={`0 0 ${RW} ${RH}`} className="w-full rounded-2xl bg-[#eef4f8]" direction="ltr" role="img">
      {r.kind === "crowd" && <Crowd r={r} v={Number(v)} p={p} />}
      {r.kind === "meter" && <Meter r={r} v={String(v)} p={p} reading={reading} unit={unit} />}
    </svg>
  );
}
