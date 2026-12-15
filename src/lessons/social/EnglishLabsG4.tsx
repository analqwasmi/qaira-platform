"use client";
/* Grade 4 English activities (shown through the "lab" step like the ones in SocialLabs.tsx):
 *   dig       an archaeology dig: brush each square of soil three times, slowly and carefully, to find the old things under it
 *             (items: id, emoji, word, bin = the square's number 0–11)
 *   calendar  a month calendar: read the ordinal date on the card and tap that day (items: id, emoji, word, bin = the day 1–31;
 *             mode = the month's name)
 * Every sentence an activity says is in the lesson JSON (s.msgs); a.has(k) hides what the lesson does not use. */
import { useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";

/* ------------------------------------------------------------------ dig */
const DEPTH = 3;
function DigLab(a: SApi) {
  const items = a.items ?? [];
  const [soil, setSoil] = useState<number[]>(() => Array(12).fill(DEPTH));
  const [last, setLast] = useState<string | null>(null);
  const brush = (cell: number) => {
    if (soil[cell] === 0) return;
    const left = soil[cell] - 1;
    setSoil((s) => s.map((v, i) => (i === cell ? left : v)));
    if (left > 0) return;
    const it = items.find((i) => Number(i.bin) === cell);
    if (it) { chime(true); setLast(it.id); a.mark(it.id); a.say(it.id); }
    else { setLast(null); if (a.has("empty")) a.say("empty"); }
  };
  const found = items.filter((i) => soil[Number(i.bin)] === 0);
  return (<>
    <div className="mx-auto grid max-w-xl grid-cols-4 gap-2 rounded-2xl p-3" style={{ background: "#7c5a3a" }}>
      {soil.map((d, i) => {
        const it = items.find((x) => Number(x.bin) === i);
        return (
          <button key={i} type="button" onClick={() => brush(i)} aria-label={`square ${i + 1}`}
            className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl text-5xl transition"
            style={{ background: d === 0 ? "#f5e6c8" : "#e2c290" }}>
            {d === 0 && it && <span className={last === it.id ? "animate-bounce" : ""}>{it.e}</span>}
            {d > 0 && <span className="absolute inset-0 rounded-xl" style={{ background: "#8b5e34", opacity: d / DEPTH }} />}
            {d > 0 && <span className="relative text-2xl opacity-70">{d === DEPTH ? "🟫" : "🖌️"}</span>}
          </button>);
      })}
    </div>
    <p className="mt-3 text-center text-slate">Brush each square three times. Work slowly and carefully!</p>
    <div className="mt-3 flex flex-wrap justify-center gap-2">
      {items.map((i) => (
        <span key={i.id} className={`rounded-2xl border-2 px-3 py-1.5 text-lg ${found.includes(i) ? "border-ink bg-ink text-white" : "border-line bg-white text-slate"}`}>
          {found.includes(i) ? `${i.e} ${i.t}` : "❔"}
        </span>))}
    </div>
  </>);
}

/* ------------------------------------------------------------------ calendar */
function CalendarLab(a: SApi) {
  const items = a.items ?? [];
  const [bad, setBad] = useState<number | null>(null);
  const next = items.find((i) => !a.done.has(i.id));
  const doneDays = new Map(items.filter((i) => a.done.has(i.id)).map((i) => [Number(i.bin), i.e]));
  const tap = (day: number) => {
    if (!next) return;
    if (Number(next.bin) !== day) { chime(false); setBad(day); a.say("no"); setTimeout(() => setBad(null), 600); return; }
    chime(true); a.mark(next.id); a.say(next.id);
  };
  return (<>
    <div className="mx-auto max-w-xl rounded-2xl border-2 border-line bg-white p-4">
      <div className="mb-3 rounded-xl bg-ink py-2 text-center text-2xl font-bold text-white">📅 {a.mode ?? "May"}</div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 31 }, (_, k) => k + 1).map((d) => (
          <button key={d} type="button" onClick={() => tap(d)}
            className={`flex aspect-square flex-col items-center justify-center rounded-lg border-2 text-lg transition
              ${bad === d ? "border-red-500 bg-red-50" : doneDays.has(d) ? "border-ink bg-amber-100" : "border-line hover:border-ink"}`}>
            <span className="font-bold">{d}</span>{doneDays.has(d) && <span className="text-base leading-none">{doneDays.get(d)}</span>}
          </button>))}
      </div>
    </div>
    <div className="mt-4 text-center text-2xl font-bold">
      {next ? <>Tap: <span className="rounded-xl bg-amber-100 px-3 py-1">the {next.t}</span></> : "🎉 Well done!"}
    </div>
  </>);
}

export const G4_ENGLISH: Record<string, (a: SApi) => ReactNode> = {
  dig: (a) => <DigLab {...a} />, calendar: (a) => <CalendarLab {...a} />,
};
