"use client";
import { useEffect, useRef } from "react";

/** A slowly drawn damped harmonograph — the trace of two coupled pendulums. */
export default function Harmonograph({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => { c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr; };
    resize(); window.addEventListener("resize", resize);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const f1 = 2.01, f2 = 3, f3 = 3, f4 = 2, p1 = 0, p2 = Math.PI / 2, p3 = Math.PI / 4, p4 = 0, d = 0.0022;
    const pt = (t: number) => {
      const e = Math.exp(-d * t);
      return [
        (Math.sin(t * f1 + p1) + Math.sin(t * f2 + p2)) * e,
        (Math.sin(t * f3 + p3) + Math.sin(t * f4 + p4)) * e,
      ];
    };
    let t = 0, raf = 0;
    const draw = (upto: number) => {
      const w = c.width, h = c.height, s = Math.min(w, h) * 0.23;
      ctx.lineWidth = 0.7 * dpr;
      ctx.strokeStyle = "rgba(217,188,133,0.55)";
      ctx.beginPath();
      let [x, y] = pt(t);
      ctx.moveTo(w / 2 + x * s, h / 2 + y * s);
      while (t < upto) { t += 0.02; [x, y] = pt(t); ctx.lineTo(w / 2 + x * s, h / 2 + y * s); }
      ctx.stroke();
      return [w / 2 + x * s, h / 2 + y * s];
    };
    if (reduce) { draw(900); return; }
    const loop = () => {
      const [x, y] = draw(t + 0.9);
      ctx.fillStyle = "#FFB066"; ctx.beginPath(); ctx.arc(x, y, 1.6 * dpr, 0, Math.PI * 2); ctx.fill();
      if (t < 1100) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden />;
}
