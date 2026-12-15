/* Fractions written the way the book prints them: "3/8" becomes a stacked fraction and "2 1/4" a mixed number.
 * MathText leaves any text without a fraction untouched; a run of maths around a fraction ("2/7 + 1/7 = ?")
 * is kept left to right inside Arabic text, as in the book. */
import { Fragment, type ReactNode } from "react";

export function FracNum({ n, d, w, className }: { n: number | string; d: number | string; w?: number | string; className?: string }) {
  return (
    <span className={`num inline-flex items-center gap-[.15em] align-middle ${className ?? ""}`} dir="ltr">
      {w !== undefined && w !== "" && <span>{w}</span>}
      <span className="inline-flex flex-col items-center leading-[1.05]" style={{ fontSize: ".78em" }}>
        <span className="px-[.1em]">{n}</span>
        <span className="block h-[max(2px,.07em)] w-full rounded bg-current" />
        <span className="px-[.1em]">{d}</span>
      </span>
    </span>
  );
}

export const HAS_FRAC = /\d\/\d/;
const HAS_OP = /[\da-zA-Z)²]\s*[○<>=+\-−×÷≈→]\s*[\d?a-zA-Z(]/;
const HAS_PAIR = /\(\s*[\da-zA-Z]+\s*,\s*[\da-zA-Z]+\s*\)/;   // an ordered pair (3, 5): in an Arabic line it showed as (5 ,3)
const V = "\\b(?:[a-zA-Z]|km|dm|cm|mm|kg|ton|mL|min|JD|day|year)\\b[²³]?", RUN = new RegExp(`((?:[0-9(]|${V})(?:[0-9 .,:/+\\-−×÷=<>≈○→?…()]|${V})*(?:[0-9?…)]|${V})|[0-9])`, "g");
// a measure (2641 g, 1 kg 375 g, 9:16 p.m.): its number and unit are of opposite directions, so in an Arabic line the
// unit jumped to the other side of the number (1 kg 375 g showed as kg 375 g 1)
const MEASURE = /[0-9]\s*[a-zA-Z]/;
const TOK = /(\d+ )?(\d+)\/(\d+)/g;

function mathRun(run: string): ReactNode[] {
  const out: ReactNode[] = []; let last = 0, k = 0;
  for (const m of run.matchAll(TOK)) {
    if (m.index! > last) out.push(run.slice(last, m.index));
    out.push(<FracNum key={k++} w={m[1]?.trim()} n={m[2]} d={m[3]} />);
    last = m.index! + m[0].length;
  }
  if (last < run.length) out.push(run.slice(last));
  return out;
}

/** Text with every fraction stacked. */
export function MathText({ text }: { text: string }) {
  // a sign on its own (an answer button "<") would be mirrored in a right-to-left line
  if (/^[\s<>=≠≤≥○]+$/.test(text)) return <span dir="ltr" style={{ unicodeBidi: "isolate" }}>{text}</span>;
  // a maths-only answer that starts with a sign ("÷ 2", "+ 60") would also be shown backwards: keep all of it left to right
  if (/^[\s0-9a-zA-Z.,/+\-−×÷=<>≈○→?…()²]+$/.test(text) && /[−+×÷=<>≈→]/.test(text) && /[0-9]/.test(text))
    return <span dir="ltr" className="num inline-flex flex-wrap items-center gap-x-[.25em]" style={{ unicodeBidi: "isolate" }}>{mathRun(text).map((x, j) => <Fragment key={j}>{x}</Fragment>)}</span>;
  if (!HAS_FRAC.test(text) && !HAS_OP.test(text) && !HAS_PAIR.test(text) && !MEASURE.test(text)) return <>{text}</>;
  const parts = text.split(RUN);
  // a.m. / p.m. keep their last dot (the run stops at the m)
  for (let i = 1; i < parts.length; i += 2) if (/[ap]\.m$/.test(parts[i]) && parts[i + 1]?.startsWith(".")) { parts[i] += "."; parts[i + 1] = parts[i + 1].slice(1); }
  return <>{parts.map((p, i) => (i % 2 && (p.includes("/") || HAS_OP.test(p) || HAS_PAIR.test(p) || MEASURE.test(p))
    ? <span key={i} dir="ltr" className="num inline-flex flex-wrap items-center gap-x-[.25em]" style={{ unicodeBidi: "isolate" }}>{mathRun(p).map((x, j) => <Fragment key={j}>{x}</Fragment>)}</span>
    : <Fragment key={i}>{p}</Fragment>))}</>;
}
