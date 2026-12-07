import type { CSSProperties, ReactNode } from "react";

/* Words on a board, a card or a screen of a 1600 × 900 set. Safari (every iPhone and iPad) leaves HTML inside an SVG
 * <foreignObject> blank when the SVG sits in a CSS-animated camera, so the words are laid over the set as plain HTML
 * in the same camera layer instead. The set fills a 16:9 box exactly, so set units map to percentages, and 900 set
 * units are the box height (100cqh). */
export const u = (n: number) => `${n / 9}cqh`;

export function Over({ x, y, w, h, className, style, children }: { x: number; y: number; w: number; h: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`pointer-events-none absolute ${className ?? ""}`} style={{ left: `${x / 16}%`, top: `${y / 9}%`, width: `${w / 16}%`, height: `${h / 9}%`, ...style }}>
      {children}
    </div>
  );
}
