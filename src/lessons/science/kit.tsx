"use client";
/* Shared pieces of the science virtual labs (Labs.tsx, LabsG2.tsx). */
import { useEffect, useRef, type ReactNode } from "react";

export type Api = { say: (k: string) => void; mark: (k: string) => void; done: Set<string> };
export const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);

/** requestAnimationFrame loop while `on`; calls f(dt seconds, elapsed seconds). */
export function useLoop(on: boolean, f: (dt: number, t: number) => void) {
  const fr = useRef(f); fr.current = f;
  useEffect(() => {
    if (!on) return;
    let id = 0, last = performance.now(); const t0 = last;
    const tick = (now: number) => { fr.current(Math.min(0.05, (now - last) / 1000), (now - t0) / 1000); last = now; id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on]);
}

export const Btn = ({ on, onClick, children, disabled }: { on?: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" disabled={disabled} onClick={onClick}
    className={`rounded-2xl border-2 px-4 py-2.5 text-lg transition disabled:opacity-40 ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{children}</button>
);
export const Stage = ({ children, h = 320 }: { children: ReactNode; h?: number }) => (
  <svg viewBox={`0 0 600 ${h}`} className="w-full select-none rounded-2xl" style={{ background: "#eef7ff" }}>{children}</svg>
);
export const E = ({ x, y, s = 40, children, onClick, style }: { x: number; y: number; s?: number; children: string; onClick?: () => void; style?: React.CSSProperties }) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" dominantBaseline="central" onClick={onClick} style={{ cursor: onClick ? "pointer" : undefined, ...style }}>{children}</text>
);

