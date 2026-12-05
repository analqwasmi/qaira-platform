"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Numbered steps joined by a winding line that starts at step 1
 * and draws itself as the reader scrolls through the list.
 */
export default function StepsPath({ items }: { items: [string, string][] }) {
  const box = useRef<HTMLOListElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const path = useRef<SVGPathElement>(null);
  const [d, setD] = useState("");
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [reached, setReached] = useState(0);
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);

  // Build the curve through the centres of the number badges.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const build = () => {
      const r = el.getBoundingClientRect();
      const rtl = getComputedStyle(el).direction === "rtl";
      const pts = dots.current.filter(Boolean).map((n) => {
        const b = n!.getBoundingClientRect();
        return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top };
      });
      if (pts.length < 2) return;
      const out = rtl ? 1 : -1; // swing towards the outer edge, away from the text
      let p = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], dy = b.y - a.y;
        const room = Math.max(16, Math.min(64, (rtl ? r.width - a.x : a.x) - 6)); // stay inside the screen on phones
        const swing = (i % 2 ? 1 : 0.55) * room * out;
        const back = (i % 2 ? -0.4 : -0.7) * room * 0.75 * out;
        p += ` C ${a.x + swing} ${a.y + dy * 0.35}, ${b.x + back} ${b.y - dy * 0.45}, ${b.x} ${b.y}`;
      }
      setD(p);
      setSize({ w: r.width, h: r.height });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length]);

  // Draw it with the scroll.
  useEffect(() => {
    const el = box.current, pe = path.current;
    if (!el || !pe || !d) return;
    const len = pe.getTotalLength();
    pe.style.strokeDasharray = `${len}`;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const first = dots.current[0]?.getBoundingClientRect();
      const start = first ? first.top + first.height / 2 - r.top : 0;
      const prog = still ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.62 - r.top - start) / (r.height - start * 2)));
      pe.style.strokeDashoffset = `${len * (1 - prog)}`;
      const pt = pe.getPointAtLength(len * prog);
      setTip(prog > 0 && prog < 1 ? { x: pt.x, y: pt.y } : null);
      const ys = dots.current.map((n) => (n ? n.getBoundingClientRect().top + n.offsetHeight / 2 - r.top : 0));
      setReached(ys.filter((y) => y <= pt.y + 2).length);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [d]);

  return (
    <ol ref={box} className="relative">
      <svg className="pointer-events-none absolute inset-0 overflow-visible" width={size.w} height={size.h} aria-hidden>
        <path d={d} fill="none" stroke="rgb(255 255 255 / .12)" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        <path ref={path} d={d} fill="none" stroke="var(--color-peach)" strokeWidth="4" strokeLinecap="round" />
        {tip && <circle cx={tip.x} cy={tip.y} r="7" fill="var(--color-orange)" stroke="var(--color-forest)" strokeWidth="3" />}
      </svg>
      {items.map(([h, t], i) => (
        <li key={h} className="relative grid grid-cols-[3.5rem_1fr] items-start gap-5 py-7">
          <span
            ref={(n) => { dots.current[i] = n; }}
            className={`display relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 text-2xl transition-colors duration-300 ${i < reached ? "border-peach bg-peach text-forest" : "border-peach/40 bg-forest text-peach"}`}
          >
            {i + 1}
          </span>
          <div className="pt-2"><h3 className="display text-2xl">{h}</h3><p className="mt-1 text-sm leading-7 text-snow/70">{t}</p></div>
        </li>
      ))}
    </ol>
  );
}
