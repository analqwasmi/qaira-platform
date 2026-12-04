"use client";
import { useEffect, useState } from "react";
import { LOGO } from "./logo-data";

type Tone = "light" | "dark" | "mono";

const C = { leaf: "#18A957", forest: "#0B5E35", sprout: "#5CCB8A", pale: "#B8EBCB", sun: "#FF8A1F" };
const palette = (tone: Tone) =>
  tone === "light" ? { ring: C.leaf, big: C.forest, small: C.sprout, sun: C.sun, ink: C.forest, dot: C.leaf }
  : tone === "dark" ? { ring: "#FFFFFF", big: C.sprout, small: C.pale, sun: C.sun, ink: "#FFFFFF", dot: C.sprout }
  : { ring: "currentColor", big: "currentColor", small: "currentColor", sun: "currentColor", ink: "currentColor", dot: "currentColor" };

function MarkShapes({ tone }: { tone: Tone }) {
  const p = palette(tone);
  return (
    <>
      <circle cx="51.5" cy="58" r="27" fill="none" stroke={p.ring} strokeWidth="17" />
      <rect x="70.5" y="36" width="17" height="76" rx="8.5" fill={p.ring} />
      <path d="M79 40C78.5 26 87.5 14 105.5 10C107.5 26 97.5 38 79 40Z" fill={p.big} />
      <path d="M79 40C75.5 30 65.5 24 53.5 25C55.5 36 65.5 42 79 40Z" fill={p.small} />
      <circle cx="23.5" cy="20" r="9" fill={p.sun} />
    </>
  );
}

/** QAIRA "Sprout" mark. It is also the q of the logo: a round q whose stem grows two leaves, with an orange sun. */
export function Monogram({ className, tone = "light", title = "QAIRA" }: { className?: string; tone?: Tone; title?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title}>
      <MarkShapes tone={tone} />
    </svg>
  );
}

/**
 * Full logo: the mark plays the q, followed by "aira".
 * `open` controls whether the letters are out; when it changes they pop out of (or fold back into) the mark.
 */
export function Logo({ className, tone = "light", open = true }: { className?: string; tone?: Tone; open?: boolean }) {
  const p = palette(tone);
  const n = LOGO.letters.length;
  return (
    <svg viewBox={LOGO.viewBox} className={className} role="img" aria-label="QAIRA">
      {LOGO.letters.map((l, i) => (
        <g
          key={i}
          className="logo-letter"
          style={{
            transform: open ? "none" : `translateX(${LOGO.icon.qx - l.cx}px) scale(.15)`,
            opacity: open ? 1 : 0,
            transitionDelay: `${(open ? i : n - 1 - i) * 70}ms`,
          }}
        >
          <path d={l.d} fill={p.ink} />
          {l.dot && <circle cx={l.dot.cx} cy={l.dot.cy} r={l.dot.r} fill={p.dot} />}
        </g>
      ))}
      <g className={open ? "logo-mark logo-mark-pop" : "logo-mark logo-mark-pop-2"}>
        <g transform={`translate(${LOGO.icon.tx} ${LOGO.icon.ty}) scale(${LOGO.icon.s})`}><MarkShapes tone={tone} /></g>
      </g>
    </svg>
  );
}

/** Logo that starts as the mark alone, lets the letters pop out, and folds them back in while the page is scrolled. */
export function AnimatedLogo({ className, tone = "light", foldOnScroll = false }: { className?: string; tone?: Tone; foldOnScroll?: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setOpen(window.scrollY < 120 || !foldOnScroll), 350);
    if (!foldOnScroll) return () => window.clearTimeout(id);
    const onScroll = () => setOpen(window.scrollY < 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(id); window.removeEventListener("scroll", onScroll); };
  }, [foldOnScroll]);
  return <Logo className={className} tone={tone} open={open} />;
}

/** Kept for existing call sites: the full logo, static. */
export function Lockup({ className, tone = "light" }: { className?: string; tone?: Tone }) {
  return <Logo className={`h-9 w-auto ${className ?? ""}`} tone={tone} />;
}
