"use client";
/* «أفرزُ البطاقات»: one card at a time comes off the deck; the child drags it (or taps a basket) into the right basket.
 * A card in the wrong basket shakes and goes to the back of the deck, so every card ends in its place. */
import { useMemo, useRef, useState } from "react";
import type { Question } from "../schema";
import { chime } from "../speak";
import { holdScroll, freeScroll } from "../noScroll";
import { Shell, Stars, Txt } from "./Shell";

type Q = Extract<Question, { type: "bins" }>;
const LOOK = [
  { bg: "bg-[linear-gradient(160deg,#36d27a,#14935a)]", ring: "ring-[#6dffa8]" },
  { bg: "bg-[linear-gradient(160deg,#ff6b6b,#c9303a)]", ring: "ring-[#ffb3b3]" },
  { bg: "bg-[linear-gradient(160deg,#5cc8ff,#2770d6)]", ring: "ring-[#b9e6ff]" },
  { bg: "bg-[linear-gradient(160deg,#ffcf5c,#e08a00)]", ring: "ring-[#ffe7a8]" },
];

export function BinsQ({ q, done, onRight }: { q: Q; done: boolean; onRight: () => void }) {
  const start = useMemo(() => q.items.map((_, i) => i), [q]);
  const [deck, setDeck] = useState<number[]>(start);
  const [inBin, setInBin] = useState<number[][]>(q.bins.map(() => []));
  const [miss, setMiss] = useState(0);
  const [shake, setShake] = useState(false);
  const [hot, setHot] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const from = useRef<{ x: number; y: number; id: number } | null>(null);
  const binEls = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = deck[0];
  const finished = done || deck.length === 0;

  const drop = (b: number) => {
    if (cur === undefined || finished) return;
    if (q.items[cur].b === b) {
      const nb = inBin.map((x, i) => (i === b ? [...x, cur] : x)); setInBin(nb);
      const rest = deck.slice(1); setDeck(rest);
      if (rest.length === 0) onRight(); else chime(true);
    } else {
      setMiss((m) => m + 1); setShake(true); chime(false);
      setTimeout(() => { setShake(false); setDeck((d) => (d.length > 1 ? [...d.slice(1), d[0]] : d)); }, 650);
    }
  };
  const binAt = (x: number, y: number) => binEls.current.findIndex((el) => { if (!el) return false; const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });

  return (
    <Shell icon="🧺" title="أفرزُ البطاقات" theme="forest" round={q.items.length - deck.length} rounds={Math.min(q.items.length, 10)}>
      <p className="mt-3 text-center text-sm text-white/80">{q.hint ?? "أسحبُ البطاقةَ إلى السلّةِ المناسبة، أو ألمسُ السلّة."}</p>
      <div className="relative mx-auto mt-4 h-40 max-w-md sm:h-44">
        {!finished && deck.slice(0, 3).reverse().map((id, k, arr) => {
          const top = k === arr.length - 1, depth = arr.length - 1 - k;
          return (
            <div key={id}
              onPointerDown={top ? (e) => { from.current = { x: e.clientX, y: e.clientY, id: e.pointerId }; holdScroll(e.pointerId); (e.target as Element).setPointerCapture?.(e.pointerId); } : undefined}
              onPointerMove={top ? (e) => { if (!from.current) return; setDrag({ x: e.clientX - from.current.x, y: e.clientY - from.current.y }); setHot(binAt(e.clientX, e.clientY)); } : undefined}
              onPointerUp={top ? (e) => { freeScroll(e.pointerId); const b = from.current && drag ? binAt(e.clientX, e.clientY) : -1; from.current = null; setDrag(null); setHot(null); if (b >= 0) drop(b); } : undefined}
              onPointerCancel={top ? (e) => { freeScroll(e.pointerId); from.current = null; setDrag(null); setHot(null); } : undefined}
              className={`absolute inset-x-0 mx-auto flex h-full w-[92%] touch-none select-none items-center justify-center rounded-3xl bg-white p-4 text-center font-bold leading-relaxed text-[#13213f] shadow-[0_14px_30px_rgba(0,0,0,.35)]
                ${top ? "cursor-grab active:cursor-grabbing" : ""} ${top && shake ? "animate-[shake_.4s_ease] ring-4 ring-[#ff4d4f]" : ""}
                ${q.items[id].t.length > 70 ? "text-base sm:text-lg" : q.items[id].t.length > 30 ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"}`}
              style={{ transform: top && drag ? `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x / 18}deg)` : `translateY(${depth * -9}px) scale(${1 - depth * 0.05})`,
                transition: top && drag ? "none" : "transform .3s ease", zIndex: 10 + k, opacity: depth > 1 ? 0.6 : 1 }}>
              <span>{q.items[id].e && <span className="me-2 text-3xl">{q.items[id].e}</span>}<Txt text={q.items[id].t} /></span>
            </div>
          );
        })}
        {finished && <div className="grid h-full place-items-center"><Stars mistakes={done && deck.length ? 9 : miss} n={q.items.length} label="فرزتُ البطاقاتِ كلَّها!" /></div>}
      </div>
      <div className={`mx-auto mt-6 grid max-w-xl gap-3 ${q.bins.length === 2 ? "grid-cols-2" : q.bins.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
        {q.bins.map((b, i) => (
          <button key={i} type="button" ref={(el) => { binEls.current[i] = el; }} onClick={() => drop(i)} disabled={finished}
            className={`relative flex min-h-[5.5rem] flex-col items-center justify-center rounded-3xl px-2 pb-3 pt-2 font-black shadow-[0_8px_0_rgba(0,0,0,.25)] transition ${LOOK[i % 4].bg}
              ${hot === i ? `scale-105 ring-4 ${LOOK[i % 4].ring}` : ""}`}>
            {b.e && <span className="text-3xl leading-none">{b.e}</span>}
            <span className="mt-1 text-lg leading-tight sm:text-xl">{b.t}</span>
            <span className="absolute -top-2 end-2 grid h-7 min-w-7 place-items-center rounded-full bg-white px-1 text-sm font-black text-[#13213f] shadow">{inBin[i].length}</span>
          </button>
        ))}
      </div>
    </Shell>
  );
}
