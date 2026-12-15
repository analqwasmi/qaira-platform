"use client";
/* The browser's speech recogniser, shared by the voice exercises (read the number, say the word).
 * Chrome, Edge and Android write what they hear; Safari on iPhone needs Siri dictation turned on.
 * Where there is no recogniser the exercises fall back to «I read it to my teacher». */
import { useEffect, useRef, useState } from "react";

type Rec = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean; start(): void; stop(): void; abort(): void;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void;
  onend: () => void; onerror: (e: { error: string }) => void; onspeechstart: () => void;
};
type RecCtor = new () => Rec;
export const recogniser = (): RecCtor | null => typeof window === "undefined" ? null
  : ((window as unknown as { SpeechRecognition?: RecCtor }).SpeechRecognition
    ?? (window as unknown as { webkitSpeechRecognition?: RecCtor }).webkitSpeechRecognition ?? null);

export type Heard = { text: string; alts: string[]; final: boolean };
export type MicError = "denied" | "nothing" | "network" | "other";

/** listen(lang): one take. onHeard gets the running transcript (and every alternative); onEnd gets the last one. */
export function useMic() {
  const [live, setLive] = useState(false);
  const [voice, setVoice] = useState(false);               // the recogniser says someone is talking
  const [supported, setSupported] = useState<boolean | null>(null);
  const rec = useRef<Rec | null>(null);
  useEffect(() => { setSupported(!!recogniser()); return () => rec.current?.abort(); }, []);

  const listen = (langs: string[], onHeard: (h: Heard) => void, onEnd: (h: Heard | null, err: MicError | null) => void) => {
    const R = recogniser(); if (!R) return;
    rec.current?.abort();
    let last: Heard | null = null, err: MicError | null = null, k = 0, again = false;
    const go = () => {
      const r = new R(); rec.current = r;
      r.lang = langs[k]; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
      r.onspeechstart = () => setVoice(true);
      r.onresult = (e) => {
        const res = Array.from(e.results);
        const text = res.map((x) => x[0].transcript).join(" ");
        const alts = res.length ? Array.from(res[res.length - 1]).map((y) => res.slice(0, -1).map((x) => x[0].transcript).concat(y.transcript).join(" ")) : [];
        last = { text, alts, final: res.every((x) => x.isFinal) }; onHeard(last);
      };
      r.onerror = (e) => {
        if (e.error === "language-not-supported" && k + 1 < langs.length) { again = true; return; }
        err = e.error === "not-allowed" || e.error === "service-not-allowed" ? "denied" : e.error === "no-speech" ? "nothing" : e.error === "network" ? "network" : e.error === "aborted" ? null : "other";
      };
      r.onend = () => {
        if (again) { again = false; k++; go(); return; }                                // this browser lacks ar-JO: try the next one
        setLive(false); setVoice(false); onEnd(last, last ? null : err ?? "nothing");
      };
      setLive(true); r.start();
    };
    go();
  };
  const stop = () => rec.current?.stop();
  return { supported, live, voice, listen, stop };
}
