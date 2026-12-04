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
export function Logo({ className, tone = "light", open = true, style }: { className?: string; tone?: Tone; open?: boolean; style?: React.CSSProperties }) {
  const p = palette(tone);
  const n = LOGO.letters.length;
  return (
    <svg viewBox={LOGO.viewBox} className={className} style={style} role="img" aria-label="QAIRA">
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

const [, , VBW, VBH] = LOGO.viewBox.split(" ").map(Number);
// Right edge of the mark (leaf tip) in logo units, plus a little air.
const OPEN_MS = 4200, CLOSED_MS = 1600;
const MARK_W = 107.5 * LOGO.icon.s + LOGO.icon.tx + 12;

/**
 * Logo that loops on its own: the letters pop out of the q mark, stay a while, then fold back into it.
 * The box shrinks to the mark when folded, so in Arabic (RTL) the q slides into the corner instead of floating.
 */
export function AnimatedLogo({ height = 40, tone = "light" }: { height?: number; tone?: Tone }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // Keep breathing: letters out for a while, folded into the q for a moment, again and again.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOpen(true); return; }
    let on = false, id = 0;
    const step = () => {
      on = !on;
      setOpen(on);
      id = window.setTimeout(step, on ? OPEN_MS : CLOSED_MS);
    };
    id = window.setTimeout(step, 400);
    return () => window.clearTimeout(id);
  }, []);
  const full = (height * VBW) / VBH;
  return (
    // The outer box keeps the full width so nothing around the logo jumps; the inner box hugs the start edge.
    <span className="inline-flex shrink-0" style={{ height, width: full }}>
      <span className="logo-box relative inline-block overflow-hidden" dir="ltr" style={{ height, width: open ? full : (height * MARK_W) / VBH }}>
        <Logo className="absolute left-0 top-0" tone={tone} open={open} style={{ height, width: full }} />
      </span>
    </span>
  );
}

/** Kept for existing call sites: the full logo, static. */
export function Lockup({ className, tone = "light" }: { className?: string; tone?: Tone }) {
  return <Logo className={`h-9 w-auto ${className ?? ""}`} tone={tone} />;
}
