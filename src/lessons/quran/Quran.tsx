"use client";
/* Islamic education: the Quran reader (a lesson step) and the recitation check (a question).
 * Quran text is the Uthmani text (quranenc.com, via the quran-json package), shown in Amiri Quran.
 * Ayah audio is never read by the device voice: it plays a recorded recitation from
 * /lessons/quran/SSSAAA.mp3 (e.g. 112001.mp3) and says so plainly when the file is not there yet. */
import "@fontsource/amiri-quran/400.css";
import { useEffect, useRef, useState } from "react";
import type { Question, Step } from "../schema";
import { stopSpeaking } from "../speak";

export type Ayah = { s: number; a: number; text: string; audio?: string };
type QuranStep = Extract<Step, { type: "quran" }>;
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const AR_DIGITS = (n: number) => n.toLocaleString("ar-EG");
export const ayahUrl = (s: number, a: number) => `/lessons/quran/${String(s).padStart(3, "0")}${String(a).padStart(3, "0")}.mp3`;
export const QFONT = { fontFamily: '"Amiri Quran", "Noto Naskh Arabic", serif' } as const;
/** The Mushaf text writes the open tanween as the King Fahd complex does (U+0657 fathatan, U+065E dammatan, U+0656
 *  kasratan); Amiri Quran draws them at U+08F0–U+08F2, and has no glyph for U+065E at all (it showed as boxes). */
export const qshow = (t: string) => t.replace(/\u0657/g, "\u08F0").replace(/\u065E/g, "\u08F1").replace(/\u0656/g, "\u08F2");

/** A full recitation of every ayah (Al-Husary), used for ayahs the lesson has no recording of yet. */
const fullUrl = (s: number, a: number) => `https://everyayah.com/data/Husary_128kbps/${String(s).padStart(3, "0")}${String(a).padStart(3, "0")}.mp3`;

/* One audio element for the whole recitation. Phones only let a page play sound from a tap, so the element is started
 * inside the tap and then reused for every following ayah (a new element per ayah was blocked after the first one). */
let player: HTMLAudioElement | null = null;
function unlock() {
  if (typeof window === "undefined") return null;
  player ??= new Audio();
  return player;
}

/** Plays one ayah on the shared element; resolves when it ends. `missing` is called when no recording can be played. */
function playAyah(ay: Ayah, missing: () => void): Promise<void> {
  stopSpeaking();
  const el = unlock();
  if (!el) return Promise.resolve();
  const urls = [ay.audio ? `/lessons/quran/${ay.audio}.mp3` : ayahUrl(ay.s, ay.a), ...(ay.audio ? [] : [fullUrl(ay.s, ay.a)])];
  return new Promise((done) => {
    let k = 0;
    const clean = () => { el.onended = null; el.onerror = null; };
    const next = () => {
      if (k >= urls.length) { clean(); missing(); done(); return; }
      el.src = urls[k++];
      el.play().catch((e: Error) => { if (e?.name === "NotAllowedError") { clean(); missing(); done(); } });
    };
    el.onended = () => { clean(); done(); };
    el.onerror = next;
    next();
  });
}
const stopAyah = () => { if (player) { player.onended = null; player.onerror = null; player.pause(); } };

/** ﴿٣﴾ ayah-end ornament. */
const End = ({ n }: { n: number }) => <span className="mx-1 inline-flex h-[1.5em] min-w-[1.5em] items-center justify-center rounded-full border-2 border-[#c9a227] bg-[#fff8dc] px-1 align-middle text-[.5em] font-bold text-[#8a6d10]" style={{ fontFamily: "system-ui, sans-serif", lineHeight: 1 }}>{AR_DIGITS(n)}</span>;

/** Hides words for memorising: level 0 shows all, 1 hides every other word from the end, 2 keeps only the first word. */
function veil(words: string[], level: number) {
  return words.map((w, i) => level === 0 ? false : level === 1 ? i > 0 && (words.length - i) % 2 === 1 : i > 0);
}

/** A lesson step: the surah in big Uthmani script. «استمع» plays the ayahs one after another and lights the one being
 *  read; «ردّد» pauses after each ayah so the child repeats it; «احفظ» hides words in three steps, tap a word to peek. */
export function QuranStepView({ s, lang, onNext }: { s: QuranStep; lang: "ar" | "en"; onNext: () => void }) {
  const [on, setOn] = useState<number | null>(null);       // ayah being played
  const [mode, setMode] = useState<"listen" | "repeat" | "memorize">(s.mode ?? "listen");
  const [level, setLevel] = useState(0);
  const [peek, setPeek] = useState<Set<string>>(new Set());
  const [noAudio, setNoAudio] = useState(false);
  const run = useRef(0);
  useEffect(() => () => { run.current++; stopAyah(); stopSpeaking(); }, []);

  const playFrom = async (k: number, pause: boolean) => {
    const id = ++run.current;
    for (let i = k; i < s.ayahs.length && run.current === id; i++) {
      setOn(i);
      await playAyah(s.ayahs[i], () => setNoAudio(true));
      if (pause && run.current === id) await new Promise((r) => setTimeout(r, 900 + s.ayahs[i].text.split(" ").length * 650));
    }
    if (run.current === id) setOn(null);
  };
  const stop = () => { run.current++; stopAyah(); stopSpeaking(); setOn(null); };

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border-4 border-[#e9dcb0] bg-[#fffdf5] p-6 md:p-10" dir="rtl">
      <div className="mx-auto w-fit rounded-full border-2 border-[#c9a227] bg-[#fff6d8] px-8 py-2 text-center text-2xl" style={QFONT}>{s.ref ? "قَالَ تَعَالَى" : `سُورَةُ ${s.name}`}</div>
      {s.ref && <p className="mt-2 text-center text-slate">({s.ref})</p>}
      {s.bismillah !== false && !s.ref && <p className="mt-4 text-center text-3xl text-[#3b2f12]" style={QFONT}>بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</p>}
      <p className="mt-6 text-center text-[2.1rem] leading-[2.6] text-[#1d1b3a] md:text-[2.5rem]" style={QFONT}>
        {s.ayahs.map((ay, i) => {
          const words = ay.text.split(" "), hid = mode === "memorize" ? veil(words, level) : words.map(() => false);
          return (
            <span key={i} onClick={() => mode !== "memorize" && playFrom(i, mode === "repeat")}
              className={`cursor-pointer rounded-xl px-1 transition-colors ${on === i ? "bg-[#ffe58a]" : "hover:bg-[#fff3c4]"}`}>
              {words.map((w, k) => {
                const key = `${i}-${k}`, hide = hid[k] && !peek.has(key);
                return <span key={k} onClick={(e) => { if (hide) { e.stopPropagation(); setPeek(new Set(peek).add(key)); } }}
                  className={hide ? "mx-0.5 inline-block min-w-[2.2em] rounded-lg border-b-4 border-dashed border-[#c9a227] text-transparent" : ""}>{w}{k < words.length - 1 ? " " : ""}</span>;
              })}
              <End n={ay.a} />{" "}
            </span>
          );
        })}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {([["listen", "🎧 أستمع"], ["repeat", "🗣️ أردّد"], ["memorize", "🧠 أحفظ"]] as const).map(([m, t]) => (
          <button key={m} type="button" onClick={() => { stop(); setMode(m); setLevel(0); setPeek(new Set()); }}
            className={`rounded-full border-2 px-5 py-2 text-lg ${mode === m ? "border-[#c9a227] bg-[#fff1bf]" : "border-line bg-white"}`}>{t}</button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {mode !== "memorize" ? (
          on === null
            ? <button type="button" onClick={() => playFrom(0, mode === "repeat")} className="btn btn-ink !px-8 !py-3 text-lg">▶ {mode === "repeat" ? "ابدأ: أستمع ثمّ أردّد" : s.ref ? "استمع إلى الآية" : "استمع إلى السورة"}</button>
            : <button type="button" onClick={stop} className="btn btn-line !px-8 !py-3 text-lg">⏸ توقّف</button>
        ) : (
          [0, 1, 2].map((lv) => (
            <button key={lv} type="button" onClick={() => { setLevel(lv); setPeek(new Set()); }}
              className={`rounded-full border-2 px-4 py-1.5 ${level === lv ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>
              {["كلّ الكلمات", "أخفي بعضها", "أتلو غيباً"][lv]}
            </button>
          ))
        )}
      </div>
      {mode === "repeat" && <p className="mt-3 text-center text-slate">بعد كلّ آية يتوقّف الصوت قليلاً، فأردّدُها بصوتي.</p>}
      {mode === "memorize" && <p className="mt-3 text-center text-slate">ألمسُ الكلمةَ المخفيّةَ إذا نسيتُها.</p>}
      {noAudio && <p className="mt-3 text-center text-sm text-slate">🔇 تسجيل التلاوة لم يُضَف بعد، فاقرأ مع معلّمتك أو معلّمك.</p>}
      <div className="mt-8 text-center"><button type="button" onClick={() => { stop(); onNext(); }} className="btn btn-ink !px-10 !py-3.5 text-lg">{L(lang, "التالي", "Next")}</button></div>
    </div>
  );
}

/* ---------------------------------------------------------------- recitation check */
/** Letters only: no harakat or Quranic marks; alef / yaa / taa marbuta forms folded, so the Uthmani text and what the
 *  speech recogniser writes can be compared word by word. */
export function plain(t: string) {
  return t.replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, "")
    .replace(/[ٱأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/[^ء-ي\s]/g, "")
    .replace(/\s+/g, " ").trim();
}
function near(a: string, b: string) {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 3) return false;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length] <= 1;
}
/** Which words of the ayah were heard, in order (a heard word can match the next 2 expected words). */
export function matchWords(expected: string[], heard: string) {
  const h = plain(heard).split(" ").filter(Boolean), ok = expected.map(() => false);
  let j = 0;
  for (let i = 0; i < expected.length && j < h.length; i++) {
    const e = plain(expected[i]);
    const k = h.slice(j, j + 3).findIndex((x) => near(e, x) || near(e, x.replace(/^و/, "")) || near(e.replace(/^و/, ""), x));
    if (k >= 0) { ok[i] = true; j += k + 1; }
  }
  return ok;
}

type Rec = { lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean; start(): void; stop(): void;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void; onend: () => void; onerror: (e: { error: string }) => void };
const recogniser = (): (new () => Rec) | null => typeof window === "undefined" ? null
  : ((window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }).SpeechRecognition
    ?? (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition ?? null);

/** «أتلو وأتحقّق»: the child taps the microphone and recites; each word turns green when it is heard. 80% of the words
 *  passes. Where the browser has no speech recognition, the child recites to the teacher and taps «تلوتُها». */
export function ReciteQ({ q, done, onRight, onWrong }: { q: Extract<Question, { type: "recite" }>; done: boolean; onRight: () => void; onWrong: () => void }) {
  const words = q.ayahs.flatMap((ay, i) => ay.text.split(" ").map((w) => ({ w, ay: i })));
  const [ok, setOk] = useState<boolean[]>(words.map(() => false));
  const [live, setLive] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [hide, setHide] = useState(!!q.hidden);
  const rec = useRef<Rec | null>(null);
  const R = recogniser();
  useEffect(() => () => rec.current?.stop(), []);

  const listen = () => {
    if (!R) return;
    setErr(null); setOk(words.map(() => false));
    const r = new R(); rec.current = r;
    r.lang = "ar-SA"; r.interimResults = true; r.maxAlternatives = 3; r.continuous = true;
    let best = words.map(() => false);
    r.onresult = (e) => {
      const text = Array.from(e.results).map((x) => x[0].transcript).join(" ");
      const alt = Array.from(e.results).map((x) => Array.from(x).map((y) => y.transcript).join(" ")).join(" ");
      const m = matchWords(words.map((x) => x.w), text), m2 = matchWords(words.map((x) => x.w), alt);
      best = best.map((b, i) => b || m[i] || m2[i]); setOk(best);
      if (best.every(Boolean)) r.stop();
    };
    r.onerror = (e) => setErr(e.error === "not-allowed" ? "اسمح للمتصفّح باستعمال الميكروفون." : "لم أسمعْك جيّداً، جرّب مرّة أخرى.");
    r.onend = () => {
      setLive(false);
      const score = best.filter(Boolean).length / words.length;
      if (score >= 0.8) { setHide(false); onRight(); } else if (best.some(Boolean)) onWrong();
    };
    setLive(true); r.start();
  };

  return (
    <div className="rounded-3xl border-4 border-[#e9dcb0] bg-[#fffdf5] p-6 text-center" dir="rtl">
      <p className="text-[2rem] leading-[2.4] md:text-[2.4rem]" style={QFONT}>
        {words.map((x, i) => (
          <span key={i}>
            <span className={`rounded-lg px-0.5 transition-colors ${ok[i] ? "bg-ok/20 text-ok" : ""} ${hide && !ok[i] && !done ? "inline-block min-w-[2em] border-b-4 border-dashed border-[#c9a227] text-transparent" : ""}`}>{x.w}</span>
            {i === words.length - 1 || words[i + 1].ay !== x.ay ? <End n={q.ayahs[x.ay].a} /> : null}{" "}
          </span>
        ))}
      </p>
      {!done && (R ? (
        <div className="mt-5 flex flex-col items-center gap-2">
          <button type="button" onClick={() => (live ? rec.current?.stop() : listen())}
            className={`grid h-24 w-24 place-items-center rounded-full text-5xl text-white shadow-lg transition ${live ? "animate-pulse bg-bad" : "bg-[#2fbf5b]"}`}>🎙️</button>
          <p className="text-slate">{live ? "أتلو الآن… ثمّ ألمسُ الزرّ لأتوقّف." : "ألمسُ الميكروفون، ثمّ أتلو بصوتٍ واضح."}</p>
          {q.hidden && <button type="button" onClick={() => setHide(!hide)} className="text-sm text-slate underline">{hide ? "أرني الآية" : "أخفِ الآية"}</button>}
          {err && <p className="text-bad">{err}</p>}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center gap-3">
          <p className="text-slate">أتلو الآيةَ بصوتي أمامَ معلّمتي أو معلّمي أو أحدِ أهلي.</p>
          <button type="button" onClick={() => { setOk(words.map(() => true)); setHide(false); onRight(); }} className="btn btn-ink !px-8 !py-3 text-lg">✅ تلوتُها</button>
        </div>
      ))}
    </div>
  );
}
