"use client";
/* «أنطقُ وأتحقّق»: a word or short sentence from the lesson; the child listens to it, then says it into the microphone.
 * Each word lights up green when the recogniser hears it. Arabic (Fusha or dialect) or English.
 * After two takes that don't pass the child may go on, so a weak microphone never blocks the lesson. */
import { useState } from "react";
import type { Question } from "../schema";
import { chime, speak } from "../speak";
import { useMic } from "../voice/mic";
import { Shell, Stars } from "./Shell";

type Q = Extract<Question, { type: "sayit" }>;
const normAr = (s: string) => s.replace(/[ً-ْٰـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const norm = (s: string, lang: "ar" | "en") => (lang === "ar" ? normAr(s) : s.toLowerCase().replace(/[’']/g, ""))
  .replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);
function dist(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const near = (want: string, got: string, lang: "ar" | "en") => {
  if (want === got) return true;
  const w = lang === "ar" ? want.replace(/^(ال|و)/, "") : want, g = lang === "ar" ? got.replace(/^(ال|و)/, "") : got;
  return w === g || (w.length >= 4 && dist(w, g) <= 1) || (w.length >= 7 && dist(w, g) <= 2);
};
function heardWords(target: string[], texts: string[], lang: "ar" | "en") {
  const ok = target.map(() => false);
  for (const t of texts) {
    const h = norm(t, lang); let j = 0;
    target.forEach((w, i) => { const k = h.slice(j, j + 3).findIndex((x) => near(w, x, lang)); if (k >= 0) { ok[i] = true; j += k + 1; } });
  }
  return ok;
}

export function SayItQ({ q, done, onRight }: { q: Q; done: boolean; onRight: () => void }) {
  const mic = useMic();
  const [r, setR] = useState(0);
  const [ok, setOk] = useState<boolean[]>([]);
  const [passed, setPassed] = useState(false);
  const [takes, setTakes] = useState(0);
  const [miss, setMiss] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const item = q.items[Math.min(r, q.items.length - 1)];
  const words = item.t.split(/\s+/);
  const target = norm(item.t, q.lang);
  const finished = done || r >= q.items.length;
  const isAr = q.lang === "ar";

  const next = (clean: boolean) => {
    if (!clean) setMiss((m) => m + 1);
    setTimeout(() => {
      setOk([]); setPassed(false); setTakes(0); setNote(null);
      if (r + 1 >= q.items.length) { setR(r + 1); onRight(); } else setR(r + 1);
    }, clean ? 1200 : 200);
  };
  const listen = () => {
    setNote(null); setOk([]);
    mic.listen(isAr ? ["ar-JO", "ar-SA", "ar"] : ["en-US", "en-GB", "en"], (h) => {
      const m = heardWords(target, [h.text, ...h.alts], q.lang); setOk(m);
      if (m.every(Boolean)) mic.stop();
    }, (h, err) => {
      if (!h) { setNote(err === "denied" ? "اسمحْ للمتصفّحِ باستعمالِ الميكروفون." : "لم أسمعْك جيّداً، جرّبْ مرّةً أخرى."); return; }
      const m = heardWords(target, [h.text, ...h.alts], q.lang); setOk(m);
      const score = m.filter(Boolean).length / Math.max(1, m.length);
      if (score >= (m.length <= 2 ? 1 : 0.75)) { setPassed(true); chime(true); next(takes === 0); }
      else { setTakes((t) => t + 1); chime(false); setNote(isAr ? "قريب! أسمعُ النطقَ مرّةً أخرى ثمّ أعيد." : "Almost! Listen again and say it once more."); }
    });
  };

  return (
    <Shell icon="🗣️" title={isAr ? "أنطقُ وأتحقّق" : "أنطقُ وأتحقّق · Say it"} theme="night" round={Math.min(r, q.items.length - 1)} rounds={q.items.length}>
      {!finished && <>
        <div key={r} className="mt-4 flex flex-col items-center gap-2" style={{ animation: "game-in .4s ease both" }}>
          {item.e && <span className="text-6xl sm:text-7xl">{item.e}</span>}
          <p className="text-center text-4xl font-black leading-snug sm:text-5xl" dir={isAr ? "rtl" : "ltr"}>
            {words.map((w, i) => <span key={i} className={`mx-1 inline-block rounded-xl px-1.5 transition ${ok[i] ? "bg-[#36d27a]/25 text-[#6dffa8]" : ""}`}>{w}</span>)}
          </p>
          <button type="button" onClick={() => speak(item.say ?? item.t, q.lang, item.audio)} className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold ring-1 ring-white/20">🔊 {isAr ? "أسمعُ أوّلاً" : "Listen first"}</button>
        </div>
        {mic.supported !== false ? (
          <div className="mt-5 flex flex-col items-center gap-2">
            <button type="button" disabled={passed} onClick={() => (mic.live ? mic.stop() : listen())} aria-label={mic.live ? "توقّف" : "ابدأ النطق"} className="relative grid h-24 w-24 place-items-center rounded-full">
              {mic.live && <span className="absolute inset-0 animate-ping rounded-full bg-[#ff5c7a]/40" />}
              <span className={`relative grid h-full w-full place-items-center rounded-full shadow-[0_10px_30px_rgba(0,0,0,.35),inset_0_-6px_0_rgba(0,0,0,.2)] transition ${passed ? "bg-[#36d27a]" : mic.live ? "scale-105 bg-[#ff3d63]" : "bg-[linear-gradient(160deg,#3ee07f,#17a957)] hover:scale-105"}`}>
                {passed ? <span className="text-4xl">✓</span> : <svg viewBox="0 0 24 24" className="h-10 w-10" fill="#fff"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><path d="M12 17.5v3.5M8.5 21h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>}
              </span>
            </button>
            <p className="text-sm text-white/80">{passed ? (isAr ? "أحسنت! نطقٌ صحيح." : "Great! Well said.") : mic.live ? (mic.voice ? "أسمعُك…" : "تفضّل، انطقْ الآن") : "ألمسُ الميكروفون وأنطق"}</p>
            {note && <p className="font-bold text-[#ffb3b3]">{note}</p>}
            {takes >= 2 && !passed && <button type="button" onClick={() => next(false)} className="text-sm text-white/70 underline">التالي</button>}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center gap-2 text-center">
            <p className="text-white/85">أنطقُها بصوتٍ واضح أمامَ معلّمي أو أحدِ أهلي.</p>
            <button type="button" onClick={() => next(true)} className="btn !bg-[#2fbf5b] !px-8 !py-3 text-lg !text-white">✅ نطقتُها</button>
          </div>
        )}
      </>}
      {finished && <Stars mistakes={done && r < q.items.length ? 9 : miss} n={q.items.length} label={isAr ? "نطقتُ كلَّ الكلمات!" : "I said every word!"} />}
    </Shell>
  );
}
