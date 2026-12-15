"use client";
/* «فقاعاتُ الأجوبة»: a question at the top, its answers float up as bubbles in the sea; pop the right one.
 * A wrong bubble bursts grey and the rest keep floating, so the child always finishes the round. */
import { useMemo, useState } from "react";
import type { Question } from "../schema";
import { chime, speak } from "../speak";
import { Shell, Stars, Txt } from "./Shell";

type Q = Extract<Question, { type: "pop" }>;
const COL = ["#5cc8ff", "#ff8fc7", "#ffd76a", "#8df0b0"];

export function PopQ({ q, lang, done, onRight }: { q: Q; lang: "ar" | "en"; done: boolean; onRight: () => void }) {
  const [r, setR] = useState(0);
  const [gone, setGone] = useState<Set<number>>(new Set());
  const [hit, setHit] = useState<number | null>(null);
  const [miss, setMiss] = useState(0);
  const round = q.rounds[r];
  const finished = done || r >= q.rounds.length;
  /* each bubble gets its own lane, speed and start so they never move as one row */
  const lanes = useMemo(() => (round ? round.options.map((_, i) => ({ dur: 9 + ((i * 7 + r * 3) % 5) * 1.1, delay: -((i * 2.7 + r) % 6), x: 0 })) : []), [round, r]);

  const tap = (i: number) => {
    if (finished || gone.has(i) || hit !== null) return;
    if (i === round.answer) {
      setHit(i); chime(true);
      setTimeout(() => {
        setHit(null); setGone(new Set());
        if (r + 1 >= q.rounds.length) { setR(r + 1); onRight(); } else { setR(r + 1); if (q.rounds[r + 1].say) speak(q.rounds[r + 1].say, lang); }
      }, 700);
    } else { setGone(new Set(gone).add(i)); setMiss((m) => m + 1); chime(false); }
  };

  return (
    <Shell icon="🫧" title="فقاعاتُ الأجوبة" theme="sea" round={Math.min(r, q.rounds.length - 1)} rounds={q.rounds.length}>
      {!finished && round && <>
        <div key={r} className="mx-auto mt-4 max-w-xl rounded-2xl bg-white/95 px-4 py-3 text-center text-lg font-bold leading-relaxed text-[#0a2f5c] shadow-lg sm:text-xl" style={{ animation: "game-in .4s ease both" }}>
          <Txt text={round.q} />
        </div>
        <div className="relative mx-auto mt-3 h-[300px] max-w-2xl overflow-hidden rounded-3xl bg-[linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,0))] sm:h-[340px]">
          {/* light rays and sea floor */}
          <div aria-hidden className="absolute inset-0 opacity-30 [background:repeating-linear-gradient(100deg,transparent_0_40px,rgba(255,255,255,.12)_40px_70px)]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-[radial-gradient(60%_100%_at_50%_100%,#f3d29a_0%,#c9a46a_60%,transparent_61%)] opacity-70" />
          {round.options.map((o, i) => {
            const n = round.options.length, left = `${(100 / n) * i + 100 / n / 2}%`, popped = hit === i, dead = gone.has(i);
            const size = o.length > 10 ? "h-28 w-28 text-base sm:h-32 sm:w-32" : "h-24 w-24 text-xl sm:h-28 sm:w-28 sm:text-2xl";
            return (
              <div key={`${r}-${i}`} className="absolute bottom-0" style={{ left, translate: "-50% 100%", animation: `game-rise ${lanes[i]?.dur}s linear ${lanes[i]?.delay}s infinite`, animationPlayState: dead || popped ? "paused" : "running", ["--rise" as string]: "-460px" }}>
                <button type="button" onClick={() => tap(i)} disabled={dead}
                  className={`grid ${size} place-items-center rounded-full p-2 text-center font-black leading-tight text-[#0a2f5c] transition`}
                  style={{ background: dead ? "radial-gradient(circle at 35% 30%, #ffffff55, #8090a055 60%, #50607033)" : `radial-gradient(circle at 32% 28%, #ffffff 0 10%, ${COL[i % 4]}cc 38%, ${COL[i % 4]}88 70%, #ffffff55 100%)`,
                    boxShadow: dead ? "none" : `inset -6px -10px 18px rgba(0,0,0,.12), 0 0 22px ${COL[i % 4]}66`, animation: popped ? "game-pop .6s ease forwards" : dead ? "game-pop .5s ease forwards" : `game-sway ${2.4 + (i % 3) * 0.5}s ease-in-out infinite`,
                    opacity: dead ? 0.5 : 1, transform: dead ? "translateY(-60px)" : undefined }}>
                  <span dir={lang === "en" ? "ltr" : "rtl"}><Txt text={o} /></span>
                </button>
              </div>
            );
          })}
        </div>
      </>}
      {finished && <Stars mistakes={done && r < q.rounds.length ? 9 : miss} n={q.rounds.length} label="فرقعتُ كلَّ الأجوبةِ الصحيحة!" />}
    </Shell>
  );
}
