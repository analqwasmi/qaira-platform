"use client";
let current: HTMLAudioElement | null = null;

export function stopSpeaking() {
  current?.pause(); current = null;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

/** Splits a line into runs by script, so Arabic explanation and the English words inside it are each read in their own
 *  language ("هاي اسمها apple، يعني تفّاحة" → ar, en, ar). Digits and punctuation stay with the run they sit in. */
export function splitLang(text: string, base: "ar" | "en"): { t: string; lang: "ar" | "en"; at: number }[] {
  const out: { t: string; lang: "ar" | "en"; at: number }[] = [];
  let cur: { t: string; lang: "ar" | "en" | null; at: number } = { t: "", lang: null, at: 0 };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const k: "ar" | "en" | null = /[A-Za-z]/.test(c) ? "en" : /[\u0600-\u06FF\u0750-\u077F]/.test(c) ? "ar" : null;
    if (k && cur.lang && k !== cur.lang) {
      // a trailing space or comma belongs to the run before; the new run starts at this letter
      out.push({ t: cur.t, lang: cur.lang, at: cur.at }); cur = { t: "", lang: k, at: i };
    }
    if (k && !cur.lang) cur.lang = k;
    cur.t += c;
  }
  if (cur.t) out.push({ t: cur.t, lang: cur.lang ?? base, at: cur.at });
  return out.filter((x) => /[\p{L}\p{N}]/u.test(x.t));
}

const voiceFor = (lang: "ar" | "en") => window.speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang));

/** Reads a line with the device voice, switching between Arabic and English voices inside it. Returns a stop function. */
export function talk(text: string, base: "ar" | "en", o: { rate?: number; pitch?: number; onEnd?: () => void; onWord?: (charIndex: number) => void } = {}): () => void {
  if (typeof window === "undefined" || !window.speechSynthesis) { o.onEnd?.(); return () => {}; }
  window.speechSynthesis.cancel();
  const parts = splitLang(text, base);
  if (!parts.length) { o.onEnd?.(); return () => {}; }
  let stopped = false;
  parts.forEach((p, k) => {
    const u = new SpeechSynthesisUtterance(p.t);
    u.lang = p.lang === "ar" ? "ar-SA" : "en-US";
    const v = voiceFor(p.lang); if (v) u.voice = v;
    u.rate = (o.rate ?? 0.88) * (p.lang === "en" && base === "ar" ? 0.95 : 1); if (o.pitch) u.pitch = o.pitch;
    if (o.onWord) u.onboundary = (e) => { if (e.name === "word" || e.name === undefined) o.onWord!(p.at + e.charIndex); };
    if (k === parts.length - 1) { u.onend = () => { if (!stopped) o.onEnd?.(); }; u.onerror = u.onend; }
    window.speechSynthesis.speak(u);
  });
  return () => { stopped = true; window.speechSynthesis.cancel(); };
}

/** Plays a recorded clip when there is one, otherwise reads the text with the device voice. */
export function speak(text: string | undefined, lang: "ar" | "en", audio?: string) {
  if (typeof window === "undefined") return;
  stopSpeaking();
  if (audio && text) return clipOr(audio, text, lang);   // a clip not recorded yet falls back to the device voice
  if (audio) { current = new Audio(audio); current.play().catch(() => {}); return; }
  if (!text) return;
  talk(text, lang);
}

/** Plays a recorded clip; if it can't be loaded, falls back to the device voice. */
export function clipOr(url: string, text: string, lang: "ar" | "en") {
  if (typeof window === "undefined") return;
  stopSpeaking();
  const a = new Audio(url); current = a;
  let fell = false;
  const fallback = () => { if (fell || current !== a) return; fell = true; speak(text, lang); };
  a.addEventListener("error", fallback, { once: true });
  a.play().catch(fallback);
}

/** Recorded feedback clips (Jordanian dialect), picked at random. Files:
 *  /lessons/_shared/praise-1..PRAISE.mp3 and /lessons/_shared/retry-1..RETRY.mp3 (Arabic lessons only). */
export const PRAISE = 6, RETRY = 4;
const PRAISE_TTS = { ar: ["أحسنت!", "رائع!", "ممتاز!", "برافو عليك!"], en: ["Well done!", "Great job!", "Excellent!", "Brilliant!"] };
const RETRY_TTS = { ar: ["حاول مرة أخرى", "قرّبت! جرّب مرة ثانية"], en: ["Try again", "Almost! Have another go"] };
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
/** grades 5–8 lessons are quiet: exercises are read, not voiced, and right / wrong is a chime without spoken praise
 *  (the speaker buttons still read on demand). The lesson player sets it from the lesson's `quiet` flag. */
let QUIET = false;
export const setQuiet = (b: boolean) => { QUIET = b; };
export const isQuiet = () => QUIET;

export function feedback(ok: boolean, lang: "ar" | "en") {
  if (QUIET) return;
  if (lang !== "ar") {   // English lessons: en-praise-1..4 / en-retry-1..2, the same lines as PRAISE_TTS.en / RETRY_TTS.en
    const k = Math.floor(Math.random() * (ok ? PRAISE_TTS.en.length : RETRY_TTS.en.length));
    return clipOr(`/lessons/_shared/en-${ok ? "praise" : "retry"}-${k + 1}.mp3`, (ok ? PRAISE_TTS.en : RETRY_TTS.en)[k], lang);
  }
  const text = pick(ok ? PRAISE_TTS[lang] : RETRY_TTS[lang]);
  const n = 1 + Math.floor(Math.random() * (ok ? PRAISE : RETRY));
  clipOr(`/lessons/_shared/${ok ? "praise" : "retry"}-${n}.mp3`, text, lang);
}

let ctx: AudioContext | null = null;
/** Short, soft feedback tones (no files needed). */
export function chime(ok: boolean) {
  try {
    ctx ??= new AudioContext();
    const notes = ok ? [660, 880] : [220];
    notes.forEach((f, i) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain();
      o.type = "sine"; o.frequency.value = f;
      const t0 = ctx!.currentTime + i * 0.12;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.3);
      o.connect(g).connect(ctx!.destination); o.start(t0); o.stop(t0 + 0.32);
    });
  } catch {}
}
