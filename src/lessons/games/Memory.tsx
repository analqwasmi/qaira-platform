"use client";
/* «لعبةُ الذاكرة»: the lesson's pairs face down; flip two at a time and find each card's partner.
 * Side A cards are teal, side B cards are orange, so a child always turns one of each. */
import { useMemo, useState } from "react";
import type { Question } from "../schema";
import { chime } from "../speak";
import { Shell, Stars, Burst, Txt } from "./Shell";

type Q = Extract<Question, { type: "memory" }>;
function shuffled<T>(a: T[], seed: string) {
  let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
  const r = () => ((h = (h * 1103515245 + 12345) | 0) >>> 0) / 4294967296;
  const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b;
}

export function MemoryQ({ q, done, onRight }: { q: Q; done: boolean; onRight: () => void }) {
  const cards = useMemo(() => shuffled(q.pairs.flatMap((p, i) => [{ k: `${i}a`, pair: i, side: 0, t: p[0] }, { k: `${i}b`, pair: i, side: 1, t: p[1] }]), q.id), [q]);
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<Set<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [miss, setMiss] = useState(0);
  const [burst, setBurst] = useState<{ at: number; k: number } | null>(null);
  const finished = found.size === q.pairs.length || done;

  const flip = (i: number) => {
    if (finished || open.includes(i) || found.has(cards[i].pair) || open.length === 2) return;
    if (open.length === 1 && cards[open[0]].side === cards[i].side) { setOpen([i]); return; }   // same colour: switch to this one
    const o = [...open, i]; setOpen(o);
    if (o.length < 2) return;
    setMoves((m) => m + 1);
    const [a, b] = o.map((x) => cards[x]);
    if (a.pair === b.pair && a.side !== b.side) {
      setTimeout(() => {
        const f = new Set(found).add(a.pair); setFound(f); setOpen([]); setBurst({ at: i, k: Date.now() });
        if (f.size === q.pairs.length) onRight(); else chime(true);
      }, 450);
    } else { setMiss((m) => m + 1); setTimeout(() => setOpen([]), 1100); }
  };

  const n = cards.length, cols = n <= 6 ? "max-w-md grid-cols-3" : n <= 8 ? "max-w-lg grid-cols-4" : "max-w-xl grid-cols-3 sm:grid-cols-4";
  return (
    <Shell icon="🧠" title="لعبةُ الذاكرة" theme="night">
      <p className="mt-3 text-center text-sm text-white/75">أقلبُ بطاقتين: واحدةً خضراء وواحدةً برتقاليّة، وأجدُ كلَّ زوجٍ متطابق.</p>
      <div className={`mx-auto mt-4 grid ${cols} gap-2 sm:gap-3`}>
        {cards.map((c, i) => {
          const up = finished || open.includes(i) || found.has(c.pair), got = found.has(c.pair) || done;
          return (
            <button key={c.k} type="button" onClick={() => flip(i)} aria-label={up ? c.t : "بطاقة مقلوبة"}
              className={`flip-card relative aspect-[5/6] w-full ${up ? "up" : ""}`} style={{ animation: `game-in .45s ease ${i * 0.04}s both` }}>
              <span className="flip-inner relative block h-full w-full">
                <span className={`flip-face absolute inset-0 grid place-items-center rounded-2xl text-3xl font-black shadow-[0_6px_0_rgba(0,0,0,.25)] ring-2 ring-white/20
                    ${c.side === 0 ? "bg-[linear-gradient(150deg,#2ee6b0,#0f9e83)]" : "bg-[linear-gradient(150deg,#ffb347,#ff7a1a)]"}`}>
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/20 text-white">?</span>
                </span>
                <span className={`flip-face flip-back absolute inset-0 grid place-items-center rounded-2xl p-1.5 text-center font-bold leading-snug shadow-[0_6px_0_rgba(0,0,0,.25)]
                    ${got ? "bg-[#e9fff2] text-[#0d7a43] ring-4 ring-[#36d27a]" : c.side === 0 ? "bg-white text-[#0f766e] ring-4 ring-[#2ee6b0]" : "bg-white text-[#c2410c] ring-4 ring-[#ffb347]"}
                    ${c.t.length > 22 ? "text-xs sm:text-sm" : c.t.length > 12 ? "text-sm sm:text-base" : "text-lg sm:text-2xl"}`}>
                  <span><Txt text={c.t} /></span>
                </span>
              </span>
              {burst?.at === i && <Burst k={burst.k} />}
            </button>
          );
        })}
      </div>
      {!finished && <p className="mt-3 text-center text-xs text-white/60">المحاولات: {moves}</p>}
      {finished && <Stars mistakes={done && found.size < q.pairs.length ? 9 : miss} n={q.pairs.length} label={`وجدتُ الأزواجَ كلَّها في ${moves} محاولة!`} />}
    </Shell>
  );
}
