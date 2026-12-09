"use client";
/* «أبني الكلمة»: the letters of a word from the lesson are scattered; tap them in order to build the word.
 * Arabic letters sit in their own tiles (isolated forms) and the word above joins them as it grows. */
import { useMemo, useState } from "react";
import type { Question } from "../schema";
import { chime, speak } from "../speak";
import { Shell, Stars } from "./Shell";

type Q = Extract<Question, { type: "spell" }>;
const bare = (w: string) => w.replace(/[ً-ْٰـ]/g, "");

function scatter(letters: string[], seed: number) {
  const idx = letters.map((_, i) => i);
  let h = seed * 9973 + 17;
  for (let i = idx.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) & 0x7fffffff; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (idx.every((x, i) => x === i) && idx.length > 1) idx.push(idx.shift()!);
  return idx;
}

export function SpellQ({ q, done, onRight }: { q: Q; done: boolean; onRight: () => void }) {
  const [r, setR] = useState(0);
  const word = q.words[Math.min(r, q.words.length - 1)];
  const letters = useMemo(() => [...bare(word.w)].filter((c) => c !== " "), [word]);
  const order = useMemo(() => scatter(letters, r + letters.length), [letters, r]);
  const [slots, setSlots] = useState<(number | null)[]>(() => letters.map(() => null));
  const [bad, setBad] = useState<Set<number>>(new Set());
  const [ok, setOk] = useState(false);
  const [miss, setMiss] = useState(0);
  const finished = done || r >= q.words.length;
  const isAr = q.lang === "ar";

  const reset = (n: number) => { setSlots(Array(n).fill(null)); setBad(new Set()); setOk(false); };
  const put = (tile: number) => {
    if (ok || slots.includes(tile)) return;
    const at = slots.indexOf(null); if (at < 0) return;
    const s = [...slots]; s[at] = tile; setSlots(s);
    if (s.every((x) => x !== null)) {
      const built = s.map((x) => letters[x!]).join("");
      if (built === letters.join("")) {
        setOk(true); chime(true); speak(word.say ?? word.w, q.lang, word.audio);
        setTimeout(() => {
          if (r + 1 >= q.words.length) { setR(r + 1); onRight(); }
          else { const nl = [...bare(q.words[r + 1].w)].filter((c) => c !== " ").length; setR(r + 1); reset(nl); }
        }, 1300);
      } else {
        const wrong = new Set(s.map((x, i) => (letters[x!] !== letters[i] ? i : -1)).filter((i) => i >= 0));
        setBad(wrong); setMiss((m) => m + 1); chime(false);
        setTimeout(() => { setSlots(s.map((x, i) => (wrong.has(i) ? null : x))); setBad(new Set()); }, 900);
      }
    }
  };
  const take = (i: number) => { if (ok || slots[i] === null) return; const s = [...slots]; s[i] = null; setSlots(s); };
  const built = slots.map((x) => (x === null ? "" : letters[x])).join("");

  return (
    <Shell icon="🔤" title={isAr ? "أبني الكلمة" : "أبني الكلمة · Spell it"} theme="sunset" round={Math.min(r, q.words.length - 1)} rounds={q.words.length}>
      {!finished && <>
        <div className="mt-4 flex flex-col items-center gap-1">
          {word.e && <span className="text-6xl drop-shadow-[0_6px_10px_rgba(0,0,0,.3)] sm:text-7xl" style={{ animation: "game-in .4s ease both" }} key={r}>{word.e}</span>}
          <button type="button" onClick={() => speak(word.say ?? word.w, q.lang, word.audio)} className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-bold ring-1 ring-white/20">🔊 {isAr ? "أسمعُ الكلمة" : "Listen"}</button>
          <p className={`mt-2 min-h-[3.2rem] text-center text-4xl font-black tracking-wide sm:text-5xl ${ok ? "text-[#6dffa8]" : "text-white"}`} dir={isAr ? "rtl" : "ltr"}>
            {ok ? word.w : built || <span className="text-white/30">{isAr ? "…" : "…"}</span>}
          </p>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:gap-2" dir={isAr ? "rtl" : "ltr"}>
          {letters.map((_, i) => (
            <button key={i} type="button" onClick={() => take(i)}
              className={`grid place-items-center rounded-xl border-2 border-dashed font-black transition ${letters.length > 5 ? "h-12 w-9 text-2xl sm:h-16 sm:w-14 sm:text-3xl" : "h-14 w-12 text-3xl sm:h-16 sm:w-14"}
                ${bad.has(i) ? "animate-[shake_.4s_ease] border-[#ff4d4f] bg-[#ffe3e3] text-[#d62f2f]" : ok ? "border-[#36d27a] bg-[#e9fff2] text-[#0d7a43]" : slots[i] !== null ? "border-white bg-white text-[#6b2459]" : "border-white/50 bg-white/10"}`}>
              {slots[i] !== null ? letters[slots[i]!] : ""}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3" dir="ltr">
          {order.map((t) => (
            <button key={`${r}-${t}`} type="button" onClick={() => put(t)} disabled={slots.includes(t) || ok}
              className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl font-black text-[#6b2459] shadow-[0_6px_0_rgba(0,0,0,.25)] transition active:translate-y-1 sm:h-16 sm:w-16
                ${slots.includes(t) ? "scale-75 bg-white/20 opacity-30 shadow-none" : "bg-[linear-gradient(160deg,#fff7e0,#ffd76a)] hover:-translate-y-0.5"}`}>
              {letters[t]}
            </button>
          ))}
        </div>
      </>}
      {finished && <Stars mistakes={done && r < q.words.length ? 9 : miss} n={q.words.length} label={isAr ? "بنيتُ الكلماتِ كلَّها!" : "I spelled every word!"} />}
    </Shell>
  );
}
