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
const N = "√?(?:[0-9]+\\s+(?=[0-9]+/[0-9]))?[0-9□]*[0-9][0-9□]*(?:[.,][0-9]+)*[²³]?[%°]?";   // √16 and 3² stay one piece; a mixed number (2 1/4) keeps its whole part; a missing digit is a box (12□9)
const VAR = "(?<![a-zA-Z₀-₉])[a-zA-Z](?![a-zA-Z₀-₉])[²³]?°?";   // a one-letter variable (x + 3 = 8)
// a chemical formula (H₂O, NaCl, Fe₂O₃, CO₂) is one piece: its letters taken one by one showed H₂O as O₂H
const FORM = "(?<![a-zA-Z])(?:[A-Z][a-z]?[₀-₉]*){2,}(?![a-zA-Z])|(?<![a-zA-Z])[A-Z][a-z]?[₀-₉]+";
const UN = "(?:km|dm|cm|mm|min|mL|m|kg|g|ton|L|h|s|day|year)[²³]?";
// a rate (80 km/h, 5 g/cm³) is one unit: split at the slash it showed as h/km
const U1 = `\\s*${UN}(?:/${UN})?(?![a-zA-Z])`;
// a rate written alone after a word (بوحدةِ km/h) is one piece too
const RATE = `(?<![a-zA-Z])${UN}/${UN}(?![a-zA-Z])`;
// 3 kg = 3000 g stays one run, and so does a compound measure (2 kg 84 g, 3 h, 4 min): it showed as 84 g 2 kg
const UNIT = `(?:${U1}(?:,?\\s+${N}${U1})*)?`;
// an unknown (? or ؟) starts a run only when an operation follows it (؟ + 4000 = 7352); a question mark ending an
// Arabic sentence stays as it is
// a clock time (6:48, 10:15 a.m.) and a.m./p.m. on their own are one piece too (split at the colon, 6:48 showed as 48:6)
const TIME = "[0-9]{1,2}:[0-9]{2}(?![0-9])(?:\\s*[ap]\\.m\\.)?", AMPM = "(?<![a-zA-Z])[ap]\\.m\\.";
const OPD = `(?:${TIME}|${N}(?:[a-z](?![a-zA-Z]))?${UNIT}|${AMPM}|□|${VAR}|[?؟](?=\\s*[−+×÷=<>]))`;
// a sign may lead a run only at the start of a line (a line that goes on from the one above: ≈ 600 + 800 = 1400,
// × 4 = 12); after a word (العلبة = 10 أقلام, 9 مئات + 4 مئات, أيُّ عددٍ ÷ 1) it stays a sign of its own
// an ordered pair (3, 5) / (x, y) is one piece too (it showed as (5 ,3))
const PAIR = "\\((?:[0-9]+|[a-zA-Z])\\s*,\\s*(?:[0-9]+|[a-zA-Z])\\)";
const RUN = new RegExp(`(${FORM}|${PAIR}|${RATE}|(?:(?<=^\\s*)[−+×÷≈=]\\s*)?${OPD}(?:\\s*[-−+×÷=<>≠≈○؟?/→]\\s*(?:${OPD}|\\?|؟|…))*|[<>=≠≈](?=\\s|$))`);
/** English in an Arabic line (the English lessons): every run of English words, with its apostrophes, hyphens and
 *  end mark (I'm from Jordan. / on Tuesdays at 9 o'clock), is kept left to right as one piece. Used only when the line
 *  has real English (two words in a row), so a maths line (3 kg = 3000 g, x + 3) keeps the runs above. */
const ENR = /([A-Za-z][A-Za-z0-9'’-]*(?:[ ,.:;!?'’-]+[A-Za-z0-9][A-Za-z0-9'’-]*)*[.!?]?)/;
const ENTEST = /[A-Za-z]{2,}['’ ]+[A-Za-z]|[A-Za-z]['’ ]+[A-Za-z]{2,}/;
// a short English run never breaks across lines (a broken run reads in the wrong order inside an Arabic line)
// a long one (whole English sentences in an English lesson's narration) is its own box: it wraps inside it, read left to right
const Ltr = ({ children }: { children: ReactNode }) => {
  const short = typeof children !== "string" || children.length <= 26;
  return <span dir="ltr" style={{ unicodeBidi: "isolate", whiteSpace: typeof children === "string" && short ? "nowrap" : undefined, display: short ? undefined : "inline-block" }}>{children}</span>;
};
// inside a run the Arabic question mark becomes "?": ؟ is an Arabic letter to the bidi algorithm, and the numbers after
// it would turn right to left (3215 + ؟ = 3815 showed as 3215 + 3815 = ؟)
// a sum with a word right next to it (3 × 5 = 15 فرديّ, 30 = 3 عشرات, ضعفُ 14 = 28) has that word as part of it: it
// keeps the right-to-left order of the line, so the word stays next to its own number (kept left to right, the word
// sits next to the wrong number: 3 = 30 عشرات). A sum on its own, or after a colon, stays left to right as in the book.
const OPS = /[−+×÷=<>≠≈]/, WORD_AFTER = /^\s*[\u0621-\u0652]/, WORD_BEFORE = /[\u0621-\u0652]\s*$/;
const inWords = (ps: string[], i: number) => OPS.test(ps[i]) && /[0-9]/.test(ps[i]) && !ps[i].includes("→") && (WORD_AFTER.test(ps[i + 1] ?? "") || WORD_BEFORE.test(ps[i - 1] ?? ""));
const nums = (text: string, k: string) => {
  const ps = text.split(RUN);
  return ps.map((p, i) => (i % 2 ? (inWords(ps, i) ? p : <Ltr key={`${k}-${i}`}>{p.replace(/؟/g, "?")}</Ltr>) : p));
};
export function Mixed({ text }: { text: string }) {
  if (ENTEST.test(text)) return <>{text.split(ENR).map((p, i) => (i % 2 ? <Ltr key={i}>{p}</Ltr> : nums(p, String(i))))}</>;
  return <>{nums(text, "n")}</>;
}
