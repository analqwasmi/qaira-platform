"use client";
import { createContext, useContext, type ReactNode } from "react";
import { MathText, HAS_FRAC } from "./math/Frac";

/** The letter(s) a lesson teaches, e.g. "ب" or "اى". Text shown in that lesson colors them (see Hl). */
export const HlContext = createContext<string>("");
export const HlProvider = ({ letters, children }: { letters?: string; children: ReactNode }) =>
  <HlContext.Provider value={letters ?? ""}>{children}</HlContext.Provider>;

const MARK = /[\u064B-\u065F\u0670]/;
const NO_LEFT = "اأإآٱءؤدذرزوةى"; // these never join the letter after them
const isLetter = (c?: string) => !!c && /[\u0621-\u064A\u0671-\u06D3]/.test(c);
const joinsLeft = (c?: string) => isLetter(c) && c !== "ء" && !NO_LEFT.includes(c!);
const ZWJ = "\u200D";

type Seg = { t: string; hl: boolean; before?: boolean; after?: boolean; inWord?: boolean };

/** Splits text into plain runs and highlighted letters (each with the harakat that sit on it).
 *  لا (lam + alif) is one ligature: if either letter is highlighted, the whole ligature is, so it keeps its shape. */
function segments(text: string, letters: string): Seg[] {
  const ch = [...text];
  // units: a letter with its harakat, or lam+alif with both their harakat
  const units: { t: string; first: string; last: string; base: string }[] = [];
  for (let i = 0; i < ch.length;) {
    let j = i + 1; while (j < ch.length && MARK.test(ch[j])) j++;
    if (ch[i] === "ل" && "اأإآ".includes(ch[j] ?? "")) { j++; while (j < ch.length && MARK.test(ch[j])) j++; }
    const t = ch.slice(i, j).join(""), base = [...t].filter((c) => !MARK.test(c)).join("");
    units.push({ t, first: base[0] ?? t[0], last: base[base.length - 1] ?? t[0], base }); i = j;
  }
  const out: Seg[] = []; let run = "";
  units.forEach((u, k) => {
    if (!isLetter(u.first) || ![...u.base].some((c) => letters.includes(c))) { run += u.t; return; }
    const prev = units[k - 1]?.last, next = units[k + 1]?.first;
    if (run) out.push({ t: run, hl: false }); run = "";
    out.push({ t: u.t, hl: true, before: joinsLeft(prev), after: joinsLeft(u.last) && isLetter(next), inWord: isLetter(prev) || isLetter(next) });
  });
  if (run) out.push({ t: run, hl: false });
  return out;
}

/** Colors the lesson's letter wherever it appears, keeping it in the exact shape it has in the word.
 *  - Zero-width joiners carry the joining across the color change only where the letters really join
 *    (ثَعْلَب joins on both sides; شَارِع does not join the ر to the ع), so every browser keeps the true form.
 *  - With `outlined` (the chunky white-outlined video text) the outline is drawn once, from the whole word, in a
 *    layer underneath; otherwise each colored piece's outline would paint over its neighbours' dots and joins.
 *  The joiners also keep the font from fusing the letter into a ligature with its neighbour (بي), so the colored
 *  letter is always drawn in its plain connected form.
 *  A letter standing on its own (a syllable tile) also jiggles. */
export function Hl({ text, hl, outlined }: { text: string; hl?: string; outlined?: boolean }) {
  const ctx = useContext(HlContext);
  const letters = hl ?? ctx;
  if (!letters || ![...text].some((c) => letters.includes(c))) return HAS_FRAC.test(text) ? <MathText text={text} /> : <>{text}</>;
  const segs = segments(text, letters);
  const colored = segs.map((s, i) => s.hl
    ? <span key={i} className={s.inWord ? "kv-hi-in" : "kv-hi"}>{s.before ? ZWJ : ""}{s.t}{s.after ? ZWJ : ""}</span>
    : <span key={i}>{segs[i - 1]?.after ? ZWJ : ""}{s.t}{segs[i + 1]?.before ? ZWJ : ""}</span>);
  if (!outlined) return <>{colored}</>;
  return (
    <span className="kv-stack">
      {/* same characters (joiners included) as the colored layer, so both shape identically */}
      <span aria-hidden className="kv-stack-bg">{segs.map((s, i) => s.hl
        ? (s.before ? ZWJ : "") + s.t + (s.after ? ZWJ : "")
        : (segs[i - 1]?.after ? ZWJ : "") + s.t + (segs[i + 1]?.before ? ZWJ : "")).join("")}</span>
      <span className="kv-stack-fg">{colored}</span>
    </span>
  );
}
