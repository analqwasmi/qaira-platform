"use client";
/* The common frame of the lesson games («ألعبُ وأتعلّم»): a deep night-blue stage with a gold badge, a round counter and
 * stars at the end. Every game is built from the lesson's own questions, so it practises exactly what was taught. */
import type { ReactNode } from "react";
import { MathText } from "../math/Frac";
import { Mixed } from "../life/Over";

export const Txt = ({ text }: { text: string }) => (text.includes("/") ? <MathText text={text} /> : <Mixed text={text} />);

export const THEMES = {
  night: "bg-[radial-gradient(120%_90%_at_50%_0%,#2b3f8f_0%,#16204d_55%,#0d1430_100%)]",
  sea: "bg-[linear-gradient(180deg,#0b6fa4_0%,#0a4f86_45%,#0a2f5c_100%)]",
  forest: "bg-[radial-gradient(120%_90%_at_50%_0%,#2f8f5b_0%,#1b5e3c_55%,#0f3524_100%)]",
  sunset: "bg-[radial-gradient(120%_90%_at_50%_0%,#ff9a3c_0%,#d9544f_50%,#6b2459_100%)]",
} as const;

export function Shell({ icon, title, theme = "night", round, rounds, children, dir = "rtl" }:
  { icon: string; title: string; theme?: keyof typeof THEMES; round?: number; rounds?: number; children: ReactNode; dir?: "rtl" | "ltr" }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] ${THEMES[theme]} px-3 pb-6 pt-4 text-white shadow-xl sm:px-6`} dir={dir}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_15%_20%,#ffffff22_0_2px,transparent_3px),radial-gradient(circle_at_80%_30%,#ffffff1a_0_2px,transparent_3px),radial-gradient(circle_at_60%_80%,#ffffff14_0_2px,transparent_3px)] [background-size:120px_120px]" />
      <div className="relative flex items-center justify-between gap-2" dir="rtl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-sm font-bold text-[#ffd76a] ring-1 ring-white/15"><span>{icon}</span><span>{title}</span></span>
        {rounds !== undefined && rounds > 1 && (
          <span className="flex items-center gap-1" aria-label={`${(round ?? 0) + 1} / ${rounds}`}>
            {Array.from({ length: rounds }, (_, i) => <span key={i} className={`h-2.5 rounded-full transition-all ${i < (round ?? 0) ? "w-2.5 bg-[#6dffa8]" : i === round ? "w-6 bg-[#ffd76a]" : "w-2.5 bg-white/25"}`} />)}
          </span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** the end of a game: stars by how cleanly it went (mistakes counted by the game) */
export function Stars({ mistakes, n, label }: { mistakes: number; n: number; label: string }) {
  const stars = mistakes === 0 ? 3 : mistakes <= Math.max(1, Math.round(n / 3)) ? 2 : 1;
  return (
    <div className="mt-5 flex flex-col items-center gap-2 text-center">
      <div className="flex gap-2 text-5xl" dir="ltr">
        {[0, 1, 2].map((i) => <span key={i} className={i < stars ? "drop-shadow-[0_0_12px_#ffd76a]" : "opacity-25 grayscale"} style={{ animation: `av-pop .5s ease ${0.15 + i * 0.18}s both` }}>⭐</span>)}
      </div>
      <p className="text-xl font-black text-[#6dffa8]">{label}</p>
    </div>
  );
}

/** a little burst of confetti where something went right */
export function Burst({ k }: { k: number }) {
  const C = ["#ffd76a", "#6dffa8", "#ff6b9a", "#5cc8ff", "#ffffff"];
  return (
    <span key={k} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2, d = 46 + (i % 3) * 14;
        return <span key={i} className="absolute h-2 w-2 rounded-[2px]" style={{ background: C[i % C.length],
          animation: "game-burst .7s ease-out both", ["--dx" as string]: `${Math.cos(a) * d}px`, ["--dy" as string]: `${Math.sin(a) * d}px` }} />;
      })}
    </span>
  );
}
