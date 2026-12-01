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
