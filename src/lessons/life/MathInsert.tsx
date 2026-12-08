"use client";
/* A maths insert in a lesson film: any shot of the code-made lesson videos (math/MathShot.tsx: column working,
 * multiplication and long division, the rounding hill, a number line, geometry figures, angles, grids …) filmed as a
 * big board over the set while the teacher explains. The panel is drawn in the SVG set; the working itself is HTML laid
 * over it in the camera layer (Over), sized in cqh of the panel. Everything stays above y ≈ 660 (the subtitle). */
import { useLayoutEffect, useRef, useState } from "react";
import type { Scene } from "../schema";
import { PALS } from "../AnimVideo";
import MathShot from "../math/MathShot";
import { Mixed, Over, u } from "./Over";

export type MathProp = { kind: "math"; s: Scene; title?: string; pal?: number };
const X = 130, Y = 100, W = 1340, H = 556;           // the camera drifts up to 1.1×: the panel stays clear of the bars

/** the dark veil and the cream panel, in the SVG set */
export function MathPanel({ p }: { p: MathProp }) {
  return (
    <g>
      <rect y="-100" width="1600" height="1100" fill="#0b1220" opacity=".8" />
      <rect x={X} y={Y} width={W} height={H} rx="36" fill="#f7f4ec" />
      <rect x={X} y={Y} width={W} height={H} rx="36" fill="none" stroke="#e3dccb" strokeWidth="4" />
      {p.title && <rect x={800 - Math.min(600, 50 + p.title.length * 15)} y={Y + 16} width={Math.min(1200, 100 + p.title.length * 30)} height="58" rx="29" fill="#14213d" />}
    </g>
  );
}

/** the working itself, laid over the panel */
export function MathOver({ p }: { p: MathProp }) {
  const pal = PALS[(p.pal ?? 0) % PALS.length];
  return (
    <>
      {p.title && (
        <Over x={X} y={Y + 16} w={W} h={58}>
          <div className="kv-font flex h-full items-center justify-center font-extrabold text-white" style={{ fontSize: u(30) }}><span><Mixed text={p.title} /></span></div>
        </Over>
      )}
      <Over x={X + 20} y={Y + (p.title ? 84 : 20)} w={W - 40} h={H - (p.title ? 100 : 40)} className="lf-math" style={{ containerType: "size" }}>
        <Fit><MathShot s={p.s} p={pal} i={0} /></Fit>
      </Over>
    </>
  );
}

/** The lesson-video shots are drawn for a whole stage with a narrator beside them, so in the panel they come out small.
 *  Fit measures the working's layout box (transforms and pop-in animations do not change it) and scales it up to fill
 *  the panel, centred. The numbers are ratios of the box, so they stay right when the film is resized. */
function Fit({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<{ k: number; x: number; y: number } | null>(null);
  useLayoutEffect(() => {
    const el = box.current, w = el?.firstElementChild as HTMLElement | null;
    if (!el || !w) return;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    // an SVG child (the number line's hops) has no offset box: it is measured on screen and scaled back to layout units
    const er = el.getBoundingClientRect(), sc = er.width / (el.offsetWidth || 1) || 1;
    for (const c of Array.from(w.children)) {
      let l: number, t: number, cw: number, ch: number;
      if (c instanceof HTMLElement) { l = c.offsetLeft; t = c.offsetTop; cw = c.offsetWidth; ch = c.offsetHeight; }
      else { const r = c.getBoundingClientRect(); l = (r.left - er.left) / sc; t = (r.top - er.top) / sc; cw = r.width / sc; ch = r.height / sc; }
      x0 = Math.min(x0, l); y0 = Math.min(y0, t);
      x1 = Math.max(x1, l + cw); y1 = Math.max(y1, t + ch);
    }
    const W = el.offsetWidth, H = el.offsetHeight;
    if (!(x1 > x0 && y1 > y0 && W && H)) return;
    setF({ k: Math.min((W * 0.96) / (x1 - x0), (H * 0.94) / (y1 - y0), 2.6), x: (x0 + x1) / 2 / W, y: (y0 + y1) / 2 / H });
  }, []);
  return (
    <div ref={box} className="absolute inset-0" style={f ? { transformOrigin: `${f.x * 100}% ${f.y * 100}%`, transform: `translate(${(0.5 - f.x) * 100}%, ${(0.5 - f.y) * 100}%) scale(${f.k})` } : { visibility: "hidden" }}>
      {children}
    </div>
  );
}
