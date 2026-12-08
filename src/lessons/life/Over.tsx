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
const N = "(?:[0-9]+\\s+(?=[0-9]+/[0-9]))?[0-9□]*[0-9][0-9□]*(?:[.,][0-9]+)*";   // a mixed number (2 1/4) keeps its whole part; a missing digit is a box (12□9)
const VAR = "(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])[²³]?";   // a one-letter variable (x + 3 = 8)
const UNIT = "(?:\\s*(?:km|dm|cm|mm|min|mL|m|kg|g|ton|L|h|s)[²³]?(?![a-zA-Z]))?";   // 3 kg = 3000 g stays one run
// an unknown (? or ؟) starts a run only when an operation follows it (؟ + 4000 = 7352); a question mark ending an
// Arabic sentence stays as it is
const OPD = `(?:${N}${UNIT}|□|${VAR}|[?؟](?=\\s*[−+×÷=<>]))`;
// ≈ or = may lead a run only at the start of a line (a line that goes on from the one above: ≈ 600 + 800 = 1400);
// inside words (العلبة = 10 أقلام) it stays a sign of its own
const RUN = new RegExp(`((?:[−+×÷]\\s*|(?<=^\\s*)[≈=]\\s*)?${OPD}(?:\\s*[-−+×÷=<>≠≈○؟?/→]\\s*(?:${OPD}|\\?|؟|…))*|[<>=≠≈](?=\\s|$))`);
/** English in an Arabic line (the English lessons): every run of English words, with its apostrophes, hyphens and
 *  end mark (I'm from Jordan. / on Tuesdays at 9 o'clock), is kept left to right as one piece. Used only when the line
 *  has real English (two words in a row), so a maths line (3 kg = 3000 g, x + 3) keeps the runs above. */
const ENR = /([A-Za-z][A-Za-z0-9'’-]*(?:[ ,.:;!?'’-]+[A-Za-z0-9][A-Za-z0-9'’-]*)*[.!?]?)/;
const ENTEST = /[A-Za-z]{2,}['’ ]+[A-Za-z]|[A-Za-z]['’ ]+[A-Za-z]{2,}/;
// a short English run never breaks across lines (a broken run reads in the wrong order inside an Arabic line)
const Ltr = ({ children }: { children: ReactNode }) => <span dir="ltr" style={{ unicodeBidi: "isolate", whiteSpace: typeof children === "string" && children.length <= 26 ? "nowrap" : undefined }}>{children}</span>;
// inside a run the Arabic question mark becomes "?": ؟ is an Arabic letter to the bidi algorithm, and the numbers after
// it would turn right to left (3215 + ؟ = 3815 showed as 3215 + 3815 = ؟)
const nums = (text: string, k: string) => text.split(RUN).map((p, i) => (i % 2 ? <Ltr key={`${k}-${i}`}>{p.replace(/؟/g, "?")}</Ltr> : p));
export function Mixed({ text }: { text: string }) {
  if (ENTEST.test(text)) return <>{text.split(ENR).map((p, i) => (i % 2 ? <Ltr key={i}>{p}</Ltr> : nums(p, String(i))))}</>;
  return <>{nums(text, "n")}</>;
}
