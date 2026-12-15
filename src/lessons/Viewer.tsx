"use client";
/* The hands-on frame around every lab and activity: the child can open it full screen, pinch with two fingers (or use
 * the mouse wheel) to look closer, and move around the zoomed scene with two fingers. One finger is left to the lab
 * itself (tapping, dragging and turning things), and a double tap on the scene puts the view back. */
import { useCallback, useEffect, useRef, useState, type MouseEvent as RME, type PointerEvent as RPE, type ReactNode } from "react";
import { freeScroll, holdScroll } from "./noScroll";

type View = { s: number; x: number; y: number };
const ONE: View = { s: 1, x: 0, y: 0 };
const MAX = 4;

export function Viewer({ children, label = "تكبير الشاشة" }: { children: ReactNode; label?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  const [v, setV] = useState<View>(ONE);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ d: number; mx: number; my: number; v: View } | null>(null);

  /* keep the zoomed scene inside its frame */
  const fit = useCallback((n: View): View => {
    const el = box.current; if (!el) return n;
    const s = Math.min(MAX, Math.max(1, n.s)), w = el.clientWidth, h = el.clientHeight;
    return { s, x: Math.min(0, Math.max(w - w * s, n.x)), y: Math.min(0, Math.max(h - h * s, n.y)) };
  }, []);
  /* zoom by k around the point (px, py) of the frame */
  const zoomAt = useCallback((k: number, px: number, py: number, from: View) => {
    const s = Math.min(MAX, Math.max(1, from.s * k)), r = s / from.s;
    return fit({ s, x: px - (px - from.x) * r, y: py - (py - from.y) * r });
  }, [fit]);

  const local = (e: { clientX: number; clientY: number }) => { const r = box.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const two = () => { const [a, b] = [...pts.current.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; };

  const down = (e: RPE) => {
    if (e.pointerType === "mouse") return;
    pts.current.set(e.pointerId, local(e));
    if (pts.current.size === 2) { start.current = { ...two(), v }; }
  };
  const move = (e: RPE) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, local(e));
    const st = start.current; if (!st || pts.current.size !== 2) return;
    e.preventDefault();
    const now = two();
    const z = zoomAt(now.d / Math.max(1, st.d), st.mx, st.my, st.v);
    setV(fit({ ...z, x: z.x + now.mx - st.mx, y: z.y + now.my - st.my }));
  };
  const up = (e: RPE) => { pts.current.delete(e.pointerId); if (pts.current.size < 2) start.current = null; };

  /* the wheel zooms (native listener, so the page does not scroll while zooming) */
  useEffect(() => {
    const el = box.current; if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (!full && !e.ctrlKey && v.s === 1 && e.deltaY > 0) return; // let the page scroll past an unzoomed lab
      e.preventDefault();
      const p = local(e);
      setV((cur) => zoomAt(Math.exp(-e.deltaY * 0.0022), p.x, p.y, cur));
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [full, v.s, zoomAt]);

  /* full screen: the real Fullscreen API where there is one, a fixed overlay elsewhere (iPhone) */
  const wrap = useRef<HTMLDivElement>(null);
  const toggle = async () => {
    const el = wrap.current; if (!el) return;
    if (full) { if (document.fullscreenElement) await document.exitFullscreen().catch(() => {}); setFull(false); }
    else { if (el.requestFullscreen) await el.requestFullscreen().catch(() => {}); setFull(true); }
    setV(ONE);
  };
  useEffect(() => { const f = () => { if (!document.fullscreenElement) setFull(false); }; document.addEventListener("fullscreenchange", f); return () => document.removeEventListener("fullscreenchange", f); }, []);
  useEffect(() => { if (!full) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape") setFull(false); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [full]);

  return (
    <div ref={wrap} className={full ? "fixed inset-0 z-[80] flex flex-col justify-center overflow-auto bg-white p-3 md:p-6 [&_svg]:max-h-[calc(100dvh-9rem)]" : "relative"}>
      <div className="relative">
        <div ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}
          onDoubleClick={(e) => { if (v.s > 1) { e.preventDefault(); setV(ONE); } }}
          className="relative overflow-hidden rounded-2xl" style={{ touchAction: full || v.s > 1 ? "none" : "pan-y" }}>
          <div style={{ transform: v.s > 1 ? `translate(${v.x}px, ${v.y}px) scale(${v.s})` : "none", transformOrigin: "0 0", transition: start.current ? "none" : "transform .12s ease-out" }}>
            {children}
          </div>
        </div>
        <button type="button" onClick={toggle} aria-label={full ? "خروج من ملء الشاشة" : label}
          className="absolute end-2 top-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/45 text-white shadow-lg backdrop-blur transition hover:bg-black/60">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            {full ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}
          </svg>
        </button>
        {v.s > 1.02 && (
          <button type="button" onClick={() => setV(ONE)} className="absolute start-2 top-2 z-10 rounded-full bg-black/45 px-3 py-1.5 text-sm font-bold text-white backdrop-blur">
            {Math.round(v.s * 100).toLocaleString("ar-EG")}٪ ↺
          </button>
        )}
      </div>
    </div>
  );
}

/** One-finger (or mouse) drag on an svg element, reported in the svg's own units. `onDrag(dx, dy, x, y)` runs while
 *  dragging; `onEnd` when the finger lifts. Use it to turn a globe, slide a car or move a magnet by hand. */
export function useSvgDrag(onDrag: (dx: number, dy: number, x: number, y: number) => void, onEnd?: () => void) {
  const last = useRef<{ x: number; y: number; id: number } | null>(null), moved = useRef(0);
  const cb = useRef({ onDrag, onEnd }); cb.current = { onDrag, onEnd };
  const pt = (e: RPE<SVGElement>) => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement ?? (e.currentTarget as unknown as SVGSVGElement);
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };
  return {
    onPointerDown: (e: RPE<SVGElement>) => { e.stopPropagation(); holdScroll(e.pointerId); (e.currentTarget as Element).setPointerCapture(e.pointerId); const p = pt(e); last.current = { ...p, id: e.pointerId }; moved.current = 0; },
    onPointerMove: (e: RPE<SVGElement>) => { const l = last.current; if (!l || l.id !== e.pointerId) return; const p = pt(e); moved.current += Math.abs(p.x - l.x) + Math.abs(p.y - l.y); cb.current.onDrag(p.x - l.x, p.y - l.y, p.x, p.y); last.current = { ...p, id: e.pointerId }; },
    onPointerUp: (e: RPE<SVGElement>) => { freeScroll(e.pointerId); if (last.current?.id !== e.pointerId) return; last.current = null; cb.current.onEnd?.(); },
    onPointerCancel: (e: RPE<SVGElement>) => { freeScroll(e.pointerId); last.current = null; cb.current.onEnd?.(); },
    /* a tap (not a drag) still reaches onClick; a drag never does */
    onClickCapture: (e: RME) => { if (moved.current > 6) { e.stopPropagation(); moved.current = 0; } },
    style: { cursor: "grab", touchAction: "none" } as const,
  };
}

/** Like useSvgDrag for many things at once: `grip(key)` gives the handlers for one of them. */
export function useSvgDrags(onDrag: (k: string, dx: number, dy: number, x: number, y: number) => void, onEnd?: (k: string) => void) {
  const last = useRef<{ k: string; x: number; y: number; id: number } | null>(null), moved = useRef(0);
  const cb = useRef({ onDrag, onEnd }); cb.current = { onDrag, onEnd };
  const pt = (e: RPE<SVGElement>) => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement ?? (e.currentTarget as unknown as SVGSVGElement);
    const m = svg.getScreenCTM(); if (!m) return { x: 0, y: 0 };
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y };
  };
  return (k: string) => ({
    onPointerDown: (e: RPE<SVGElement>) => { e.stopPropagation(); holdScroll(e.pointerId); (e.currentTarget as Element).setPointerCapture(e.pointerId); last.current = { k, ...pt(e), id: e.pointerId }; moved.current = 0; },
    onPointerMove: (e: RPE<SVGElement>) => { const l = last.current; if (!l || l.id !== e.pointerId || l.k !== k) return; const p = pt(e); moved.current += Math.abs(p.x - l.x) + Math.abs(p.y - l.y); cb.current.onDrag(k, p.x - l.x, p.y - l.y, p.x, p.y); last.current = { k, ...p, id: e.pointerId }; },
    onPointerUp: (e: RPE<SVGElement>) => { freeScroll(e.pointerId); if (last.current?.id !== e.pointerId || last.current.k !== k) return; last.current = null; cb.current.onEnd?.(k); },
    onPointerCancel: (e: RPE<SVGElement>) => { freeScroll(e.pointerId); if (last.current?.k !== k) return; last.current = null; cb.current.onEnd?.(k); },
    onClickCapture: (e: RME) => { if (moved.current > 6) { e.stopPropagation(); moved.current = 0; } },
    style: { cursor: "grab", touchAction: "none" } as const,
  });
}
