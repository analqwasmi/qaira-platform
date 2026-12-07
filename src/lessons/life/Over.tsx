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

/** Arabic words with numbers and signs in them: every run of numbers and signs (900000 + 5000 + 300, 85619 ○ 586109)
 *  and every fraction (2/3, 2 1/4) is kept left to right as written, so a right-to-left line never shows it backwards, and a sign standing alone (> أكبرُ
 *  من) is never mirrored. The spaces around a run stay outside it. */
const N = "(?:[0-9]+\\s+(?=[0-9]+/[0-9]))?[0-9]+(?:[.,][0-9]+)*";   // a mixed number (2 1/4) keeps its whole part
const VAR = "(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])[²³]?";   // a one-letter variable (x + 3 = 8)
const UNIT = "(?:\\s*(?:km|dm|cm|mm|min|mL|m|kg|g|ton|L|h|s)[²³]?(?![a-zA-Z]))?";   // 3 kg = 3000 g stays one run
const OPD = `(?:${N}${UNIT}|□|${VAR})`;
const RUN = new RegExp(`((?:[−+×÷]\\s*)?${OPD}(?:\\s*[-−+×÷=<>≠≈○؟?/→]\\s*(?:${OPD}|\\?|؟|…))*|[<>=≠≈](?=\\s|$))`);
export function Mixed({ text }: { text: string }) {
  const parts = text.split(RUN);
  return <>{parts.map((p, i) => (i % 2 ? <span key={i} dir="ltr" style={{ unicodeBidi: "isolate" }}>{p}</span> : p))}</>;
}
