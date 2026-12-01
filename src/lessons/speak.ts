"use client";
let current: HTMLAudioElement | null = null;

export function stopSpeaking() {
  current?.pause(); current = null;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

/** Plays a recorded clip when there is one, otherwise reads the text with the device voice. */
export function speak(text: string | undefined, lang: "ar" | "en", audio?: string) {
  if (typeof window === "undefined") return;
  stopSpeaking();
  if (audio) { current = new Audio(audio); current.play().catch(() => {}); return; }
  if (!text || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "ar" ? "ar-SA" : "en-US";
  const v = window.speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang));
  if (v) u.voice = v;
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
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
export function feedback(ok: boolean, lang: "ar" | "en") {
  const text = pick(ok ? PRAISE_TTS[lang] : RETRY_TTS[lang]);
  if (lang !== "ar") return speak(text, lang);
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
