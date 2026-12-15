"use client";
/* eslint-disable @next/next/no-img-element */
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Question, Choice } from "./schema";
import { speak, chime, feedback, isQuiet } from "./speak";
import { StepsQ, SpotErrQ, CPlotQ } from "./teen/TeenQ";
import { InquiryQ } from "./teen/Inquiry";
import { ReadQ, IrabQ, WriteQ, HandQ } from "./teen/ArabicQ";
import { PlotBox } from "./teen/Plot";
import { freeScroll, holdScroll } from "./noScroll";
import { mathBody, Blocks, CubeTrain, Chart } from "./math/MathQ";
import { T2Extras } from "./math/MathT2";
import { MathText } from "./math/Frac";
import { ReciteQ, QFONT } from "./quran/Quran";
import { SayNumQ } from "./voice/SayNumQ";
import { MemoryQ } from "./games/Memory";
import { BinsQ } from "./games/Bins";
import { PopQ } from "./games/Pop";
import { SpellQ } from "./games/Spell";
import { SayItQ } from "./games/SayIt";
import { SciQ } from "./science/SciQ";

type Props = { q: Question; lang: "ar" | "en"; onDone: (firstTry: boolean) => void; autoSpeak?: boolean };

const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);

export function SpeakButton({ text, lang, audio, className = "" }: { text?: string; lang: "ar" | "en"; audio?: string; className?: string }) {
  return (
    <button type="button" onClick={() => speak(text, lang, audio)} aria-label={L(lang, "استمع", "Listen")}
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-orange/15 text-ink transition hover:bg-orange/30 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
      </svg>
    </button>
  );
}

const FIXED = new Set([">", "<", "=", "أكيد", "ممكن", "مستحيل", "أنا", "زميلي", "تعادل", "لا أحد (متساويان)"]);
function shuffle<T>(a: T[], seed: string) {
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  const r = () => ((h = (h * 1103515245 + 12345) | 0) >>> 0) / 4294967296;
  const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b;
}

/** Small speaker that reads one option aloud (recorded clip, else device voice). */
/** Off inside Quran-text questions: ayahs are never read by the device voice. */
const NoEar = createContext(false);
function Ear({ text, audio, lang, className = "" }: { text?: string; audio?: string; lang: "ar" | "en"; className?: string }) {
  const off = useContext(NoEar);
  if (off || (!text && !audio)) return null;
  return (
    <button type="button" aria-label={L(lang, "استمع", "Listen")} onClick={(e) => { e.stopPropagation(); speak(text, lang, audio); }}
      className={`grid h-8 w-8 place-items-center rounded-full bg-orange/15 text-ink transition hover:bg-orange/35 ${className}`}>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path d="M15.5 9a4 4 0 0 1 0 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
    </button>
  );
}

function ChoiceTile({ c, state, lang, onClick }: { c: Choice; state: "idle" | "ok" | "bad" | "dim"; lang: "ar" | "en"; onClick: () => void }) {
  const tone = { idle: "border-line bg-white hover:border-ink", ok: "border-ok bg-ok/10", bad: "border-bad bg-bad/10 animate-[shake_.35s]", dim: "border-line bg-white opacity-40" }[state];
  return (
    <div className="relative">
      <button type="button" onClick={onClick} disabled={state === "ok" || state === "dim"}
        className={`flex min-h-[88px] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 p-4 text-2xl transition ${tone}`}>
        {c.image && <img src={c.image} alt={c.text ?? ""} className="h-24 w-24 object-contain" />}
        {c.emoji && <span className="text-5xl leading-none">{c.emoji}</span>}
        {c.text && <span className="leading-snug"><MathText text={c.text} /></span>}
      </button>
      {(c.audio || (c.text && /\p{L}/u.test(c.text))) && <Ear text={c.text} audio={c.audio} lang={lang} className="absolute end-2 top-2" />}
    </div>
  );
}

export default function QuestionView({ q, lang, onDone, autoSpeak: auto }: Props) {
  const autoSpeak = auto ?? !isQuiet();
  const [tries, setTries] = useState(0);
  const [solved, setSolved] = useState(false);
  const [bad, setBad] = useState<number | null>(null);
  const reveal = tries >= 2 && !solved;

  useEffect(() => { if (autoSpeak) speak(q.say ?? q.prompt, lang, q.audio); }, [q.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const right = () => {
    chime(true); setSolved(true);
    feedback(true, lang);
  };
  const wrong = (i: number | null = null) => { chime(false); feedback(false, lang); setBad(i); setTries((n) => n + 1); setTimeout(() => setBad(null), 500); };

  let body: React.ReactNode = null;
  if (q.type === "choice" || q.type === "count" || q.type === "truefalse" || q.type === "fill") {
    const opts: Choice[] = q.type === "choice" ? q.options
      : q.type === "count" ? q.options.map((n) => ({ text: lang === "ar" && !q.latin ? n.toLocaleString("ar-EG") : String(n) }))
      : q.type === "fill" ? q.options.map((text, k) => ({ text, audio: q.optionsAudio?.[k] }))
      : [{ text: L(lang, "صح ✓", "True ✓"), audio: `/lessons/_shared/true-${lang}.mp3` }, { text: L(lang, "خطأ ✗", "False ✗"), audio: `/lessons/_shared/false-${lang}.mp3` }];
    const answer0 = q.type === "choice" || q.type === "fill" ? q.answer : q.type === "count" ? q.options.indexOf(q.n) : q.answer ? 0 : 1;
    // Content lists the right option first: mix choice / fill options (seeded by the question id, so the order is stable),
    // except a fixed sequence such as > < = or certain / possible / impossible.
    const mixed = (q.type === "choice" || q.type === "fill") && !opts.some((o) => FIXED.has((o.text ?? "").trim()));
    const perm = mixed ? shuffle(opts.map((_, i) => i), q.id) : opts.map((_, i) => i);
    const shown = perm.map((i) => opts[i]), answer = perm.indexOf(answer0);
    body = (
      <>
        {q.type === "count" && (
          <div className="mx-auto flex max-w-md flex-wrap justify-center gap-3 py-2 text-5xl" dir="ltr">
            {Array.from({ length: q.n }).map((_, i) => <span key={i}>{q.emoji}</span>)}
          </div>
        )}
        {q.type === "fill" && (
          <p className={q.quran ? "text-center text-[2.2rem] leading-[2.3]" : "text-center text-3xl leading-relaxed"} style={q.quran ? QFONT : undefined}>
            {q.sentence.split("___").map((part, i, arr) => (
              <span key={i}>{part}{i < arr.length - 1 && <span className={`mx-2 inline-block min-w-16 border-b-2 ${solved || reveal ? "border-ok text-ok" : "border-ink"}`}>{solved || reveal ? ((arr.length > 2 && q.options[q.answer].split(" · ").length === arr.length - 1) ? q.options[q.answer].split(" · ")[i] : q.options[q.answer]) : " "}</span>}</span>
            ))}
          </p>
        )}
        {/* long options (a sentence, an expanded number) get a row each on a phone instead of a narrow column */}
        <div className={`mt-6 grid gap-3 ${Math.max(...opts.map((o) => (o.text ?? "").length)) > 14 ? (opts.length === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1") : opts.length === 2 ? "grid-cols-2" : opts.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {shown.map((c, i) => (
            <ChoiceTile key={i} c={c} lang={lang}
              state={(solved || reveal) && i === answer ? "ok" : bad === i ? "bad" : solved ? "dim" : "idle"}
              onClick={() => (solved ? null : i === answer ? right() : wrong(i))} />
          ))}
        </div>
      </>
    );
  } else if (q.type === "order") {
    body = <OrderQ items={q.items} audio={q.itemsAudio} lang={lang} seed={q.id} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "match") {
    body = <MatchQ pairs={q.pairs} audio={q.pairsAudio} lang={lang} seed={q.id} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "recite") {
    body = <ReciteQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "saynum") {
    body = <SayNumQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "memory") {
    body = <MemoryQ q={q} done={solved || reveal} onRight={right} />;
  } else if (q.type === "bins") {
    body = <BinsQ q={q} done={solved || reveal} onRight={right} />;
  } else if (q.type === "pop") {
    body = <PopQ q={q} lang={lang} done={solved || reveal} onRight={right} />;
  } else if (q.type === "spell") {
    body = <SpellQ q={q} done={solved || reveal} onRight={right} />;
  } else if (q.type === "sayit") {
    body = <SayItQ q={q} done={solved || reveal} onRight={right} />;
  } else if (q.type === "label" || q.type === "spot" || q.type === "ring" || q.type === "cylq") {
    body = <SciQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "steps") {
    body = <StepsQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "cplot") {
    body = <CPlotQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "inquiry") {
    body = <InquiryQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "read") {
    body = <ReadQ q={q} done={solved || reveal} onRight={right} />;
  } else if (q.type === "irab") {
    body = <IrabQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "write") {
    body = <WriteQ q={q} done={solved || reveal} onRight={right} en={lang === "en"} />;
  } else if (q.type === "hand") {
    body = <HandQ q={q} done={solved || reveal} onRight={right} />;
  } else if (q.type === "spoterr") {
    body = <SpotErrQ q={q} done={solved || reveal} onRight={right} onWrong={() => wrong()} />;
  } else if (q.type === "trace") {
    body = <TraceQ letter={q.letter} lang={lang} onRight={right} onWrong={() => wrong()} />;
  } else {
    body = mathBody(q, lang, solved || reveal, right, () => wrong());
  }

  return (
    <div className="mx-auto max-w-3xl" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="flex items-start gap-4">
        <SpeakButton text={q.say ?? q.prompt} lang={lang} audio={q.audio} />
        <h3 className="pt-2 text-2xl leading-snug md:text-3xl"><MathText text={q.prompt} /></h3>
      </div>
      {(q.image || (q.emoji && !["count", "tapcount", "number", "tenframe", "compare", "position", "share", "array", "drill", "colmul", "longdiv", "cells", "fracline", "barset", "vennsort", "bagfill", "fshade", "fracin", "dshade", "decin", "dotset", "seqfill", "iotable", "cylq"].includes(q.type))) && (
        <div className="mt-5 flex justify-center">{q.image ? <img src={q.image} alt="" className="max-h-56 rounded-2xl object-contain" /> : <span className={[...(q.emoji ?? "")].length > 6 ? "max-w-xl text-center text-4xl leading-snug tracking-widest" : "text-7xl"}>{q.emoji}</span>}</div>
      )}
      {q.model !== undefined && q.type !== "blocks" && <div className="mt-5"><Blocks tens={Math.floor(q.model / 10)} ones={q.model % 10} /></div>}
      {q.train && <div className="mt-5"><CubeTrain {...q.train} /></div>}
      {q.chart && <div className="mt-5"><Chart c={q.chart} /></div>}
      {q.plot && <div className="mt-5"><PlotBox p={q.plot} /></div>}
      <T2Extras q={q} />
      <div className={q.quran ? "mt-6 text-[1.35em]" : "mt-6"} style={q.quran ? QFONT : undefined}><NoEar.Provider value={!!q.quran}>{body}</NoEar.Provider></div>
      {(solved || reveal) && (
        <div className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 ${solved ? "bg-ok/10" : "bg-orange/10"}`}>
          <p className="text-lg">{solved ? (q.type === "read" || q.type === "write" || q.type === "hand" ? L(lang, "تمّ ✓", "Done ✓") : isQuiet() ? L(lang, "إجابة صحيحة ✓", "Correct ✓") : L(lang, "أحسنت! 🌟", "Well done! 🌟")) : L(lang, "هذه هي الإجابة الصحيحة. لنتابع.", "Here’s the right answer. Let’s keep going.")}{q.explain && <span className="mt-1 block text-base text-slate">{q.explain}</span>}</p>
          <button type="button" onClick={() => onDone(solved && tries === 0)} className="btn btn-ink !px-8 !py-3 text-lg">{L(lang, "التالي", "Next")}</button>
        </div>
      )}
    </div>
  );
}

function OrderQ({ items, audio, lang, seed, done, onRight, onWrong }: { items: string[]; audio?: string[]; lang: "ar" | "en"; seed: string; done: boolean; onRight: () => void; onWrong: () => void }) {
  const pool = useMemo(() => shuffle(items.map((x, i) => ({ x, i })), seed), [items, seed]);
  const [picked, setPicked] = useState<number[]>([]);
  useEffect(() => {
    if (picked.length !== items.length) return;
    if (picked.every((v, k) => items[v] === items[k])) onRight(); else { onWrong(); setTimeout(() => setPicked([]), 500); }
  }, [picked]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = done ? items.map((_, i) => i) : picked;
  return (
    <div>
      <div className="flex min-h-[72px] flex-wrap gap-2 rounded-2xl border-2 border-dashed border-line p-3">
        {shown.map((i, k) => <span key={k} className="rounded-xl bg-ink px-4 py-3 text-xl text-paper"><MathText text={items[i]} /></span>)}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {pool.map(({ x, i }) => (
          <span key={i} className="inline-flex items-center gap-1">
            <button type="button" disabled={done || picked.includes(i)} onClick={() => setPicked((p) => [...p, i])}
              className="rounded-xl border-2 border-line bg-white px-4 py-3 text-xl transition hover:border-ink disabled:opacity-30"><MathText text={x} /></button>
            {audio?.[i] && <Ear text={x} audio={audio[i]} lang={lang} />}
          </span>
        ))}
      </div>
    </div>
  );
}

function MatchQ({ pairs, audio, lang, seed, done, onRight, onWrong }: { pairs: [string, string][]; audio?: [string | null, string | null][]; lang: "ar" | "en"; seed: string; done: boolean; onRight: () => void; onWrong: () => void }) {
  const right = useMemo(() => shuffle(pairs.map((p, i) => ({ t: p[1], i })), seed), [pairs, seed]);
  const [sel, setSel] = useState<number | null>(null);
  const [okL, setOkL] = useState<Set<number>>(new Set());
  const [okR, setOkR] = useState<Set<number>>(new Set());
  /* A pair counts when the words match (two rows may share the same word). A wrong pair plays the "try again" voice at
   * once; finishing every pair always ends on praise, so the voice never says "try again" over a correct board. */
  const pick = (i: number) => {
    if (sel === null) return;
    if (pairs[i][1] === pairs[sel][1]) {
      const l = new Set(okL).add(sel), r = new Set(okR).add(i);
      setOkL(l); setOkR(r); setSel(null);
      if (l.size === pairs.length) onRight();
    } else { setSel(null); onWrong(); }
  };
  const okLeft = (i: number) => done || okL.has(i), okRight = (i: number) => done || okR.has(i);
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="space-y-3">{pairs.map((p, i) => (
        <div key={i} className="relative">
          <button type="button" disabled={okLeft(i)} onClick={() => setSel(i)}
            className={`w-full rounded-xl border-2 px-4 py-4 text-xl ${okLeft(i) ? "border-ok bg-ok/10" : sel === i ? "border-ink bg-mint" : "border-line bg-white"}`}><MathText text={p[0]} /></button>
          {audio?.[i]?.[0] && <Ear text={p[0]} audio={audio[i][0] ?? undefined} lang={lang} className="absolute end-2 top-1/2 -translate-y-1/2" />}
        </div>
      ))}</div>
      <div className="space-y-3">{right.map(({ t, i }) => (
        <div key={i} className="relative">
          <button type="button" disabled={okRight(i)} onClick={() => pick(i)}
            className={`w-full rounded-xl border-2 px-4 py-4 text-xl ${okRight(i) ? "border-ok bg-ok/10" : "border-line bg-white hover:border-ink"}`}><MathText text={t} /></button>
          {audio?.[i]?.[1] && <Ear text={t} audio={audio[i][1] ?? undefined} lang={lang} className="absolute end-2 top-1/2 -translate-y-1/2" />}
        </div>
      ))}</div>
    </div>
  );
}

/** Trace a letter or digit with a finger. Checks how much of the glyph the strokes covered. */
function TraceQ({ letter, lang, onRight, onWrong }: { letter: string; lang: "ar" | "en"; onRight: () => void; onWrong: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [msg, setMsg] = useState<string | null>(null);
  // A whole word (3+ base letters, harakat not counted) gets a wide board and a smaller glyph so it fits.
  const base = letter.replace(/[\u064B-\u0652\u0670\u0640]/g, "").length, word = base >= 3;
  const W = word ? 600 : 360, H = word ? 300 : 360, BRUSH = word ? 22 : 26;
  const font = `${word ? 150 : letter.length > 1 ? 190 : 300}px "Rubik", sans-serif`;

  const guide = () => {
    const c = ref.current!, g = c.getContext("2d")!;
    g.clearRect(0, 0, W, H);
    g.fillStyle = "#E7F7EE"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = font; g.fillText(letter, W / 2, H / 2 + 10);
  };
  useEffect(() => { document.fonts?.ready.then(guide); guide(); }, [letter]); // eslint-disable-line react-hooks/exhaustive-deps

  const pos = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
  const down = (e: React.PointerEvent) => { drawing.current = true; holdScroll(e.pointerId); ref.current!.setPointerCapture(e.pointerId); const g = ref.current!.getContext("2d")!; const [x, y] = pos(e); g.beginPath(); g.moveTo(x, y); };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current) return; const g = ref.current!.getContext("2d")!; const [x, y] = pos(e);
    g.strokeStyle = "rgba(255,138,31,.85)"; g.lineWidth = BRUSH; g.lineCap = "round"; g.lineJoin = "round"; g.lineTo(x, y); g.stroke();
  };
  const check = () => {
    const m = document.createElement("canvas"); m.width = W; m.height = H; const mg = m.getContext("2d")!;
    mg.textAlign = "center"; mg.textBaseline = "middle"; mg.font = font; mg.fillStyle = "#000"; mg.fillText(letter, W / 2, H / 2 + 10);
    const mask = mg.getImageData(0, 0, W, H).data, ink = ref.current!.getContext("2d")!.getImageData(0, 0, W, H).data;
    let inGlyph = 0, covered = 0, stray = 0, strokes = 0;
    for (let i = 3; i < mask.length; i += 16) {
      const glyph = mask[i] > 128;
      const painted = ink[i - 1] < 120 && ink[i - 3] > 120 && ink[i] > 150; // orange stroke pixels
      if (glyph) { inGlyph++; if (painted) covered++; } else if (painted) stray++;
      if (painted) strokes++;
    }
    const cov = covered / Math.max(1, inGlyph), off = stray / Math.max(1, strokes);
    if (cov > 0.55 && off < 0.6) { setMsg(null); onRight(); }
    else { setMsg(L(lang, "حاول مرة أخرى، امشِ فوق الحرف", "Try again — follow the shape")); onWrong(); guide(); }
  };
  return (
    <div className="flex flex-col items-center gap-4">
      <canvas ref={ref} width={W} height={H} onPointerDown={down} onPointerMove={move} onPointerUp={(e) => { drawing.current = false; freeScroll(e.pointerId); }} onPointerCancel={(e) => { drawing.current = false; freeScroll(e.pointerId); }}
        className={`${word ? "aspect-[2/1] max-w-[600px]" : "aspect-square max-w-[360px]"} w-full touch-none rounded-3xl border-2 border-line bg-white`} />
      {msg && <p className="text-bad">{msg}</p>}
      <div className="flex gap-3">
        <button type="button" onClick={guide} className="btn btn-line !py-3">{L(lang, "امسح", "Clear")}</button>
        <button type="button" onClick={check} className="btn btn-ink !px-8 !py-3">{L(lang, "انتهيت", "Done")}</button>
      </div>
    </div>
  );
}
