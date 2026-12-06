"use client";
/* «من حياتنا العملية»: a short cartoon film after the lesson video that shows the lesson living in a family's day.
 * Each shot is filmed on a drawn set with the cast acting it out; whoever speaks moves their mouth, the camera frames
 * them (wide, two-shot, close-up, or an insert on the teaching prop) and drifts while they talk, and only the line
 * itself appears as a subtitle with the speaker's name. Lines play the recorded clip when there is one, otherwise
 * the device voice, pitched per character. Question stops pause the film like in the lesson video. */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Question } from "../schema";
import QuestionView from "../Question";
import { stopSpeaking } from "../speak";
import { useClock } from "../social/space";
import { Person, NAMES, HEIGHT, type Pose, type Who } from "./People";
import { FLOOR, Odometer, SetDefs, SetView, type SetName } from "./sets";
import "./life.css";

export type LifeProp = { kind: "odo"; from: number; to: number; labels?: boolean; hl?: number; big?: boolean };
export type LifeShot = {
  set: SetName;
  cast?: { who: Who; x: number; pose?: Pose; flip?: boolean }[];   // x on the 1600-wide set
  riders?: { who: Who; seat: 0 | 1 | 2 }[];                       // road set: who sits where in the car
  sign?: string;                                                  // road set: a road sign passes by
  who?: Who;                                                      // the speaker (none = narrator)
  say: string; audio?: string; dialect?: "jo";
  cam?: "wide" | "two" | "close" | "push" | "pan";
  at?: number;                                                    // x the camera frames for two/close/push
  prop?: LifeProp;
  dur?: number; stop?: Question;
};
export type LifeStep = { type: "life"; title: string; shots: LifeShot[] };

const words = (t: string) => t.split(/\s+/).filter(Boolean);
const minTime = (s: LifeShot) => s.dur ?? Math.max(3.2, 1.4 + words(s.say).length * 0.48);
const PITCH: Record<Who, number> = { dad: 0.78, seller: 0.85, teacher: 1.05, mom: 1.08, boy: 1.35, girl: 1.5 };

function voice(s: LifeShot, onEnd: () => void): () => void {
  let done = false;
  const end = () => { if (!done) { done = true; onEnd(); } };
  const safety = setTimeout(end, 25000);
  if (s.audio) {
    const a = new Audio(s.audio); a.addEventListener("ended", end); a.addEventListener("error", end); a.play().catch(end);
    return () => { done = true; clearTimeout(safety); a.pause(); };
  }
  if (typeof window === "undefined" || !window.speechSynthesis) { end(); return () => clearTimeout(safety); }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(s.say);
  u.lang = "ar-SA"; u.rate = 0.92; u.pitch = s.who ? PITCH[s.who] : 1;
  const v = window.speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith("ar"));
  if (v) u.voice = v;
  u.onend = end; u.onerror = end;
  window.speechSynthesis.speak(u);
  return () => { done = true; clearTimeout(safety); window.speechSynthesis.cancel(); };
}

/** camera for a shot: [scale, x of the frame centre on the set, y] at the start and end */
function camOf(s: LifeShot): [number, number, number, number, number, number] {
  const fy = s.set === "road" ? 880 : FLOOR[s.set];   // on the road the car is the subject: frame its windows
  const tx = s.at ?? (s.who && s.cast ? s.cast.find((c) => c.who === s.who)?.x : undefined) ?? 800;
  const head = s.who ? fy - HEIGHT[s.who] * 0.72 : fy - 250;
  switch (s.cam) {
    case "close": return [2.05, tx, head + 40, 2.25, tx, head + 30];
    case "two": return [1.45, tx, fy - 260, 1.58, tx, fy - 270];
    case "push": return [1.0, 800, 450, 1.5, tx, fy - 280];
    case "pan": return [1.25, 560, 470, 1.25, 1040, 470];
    default: return [1.04, 790, 455, 1.1, 810, 445];
  }
}
function camStyle(s: LifeShot, dur: number): CSSProperties {
  const [s0, x0, y0, s1, x1, y1] = camOf(s);
  const tr = (sc: number, x: number, y: number) => {
    // translate so the point (x, y) of the 1600 × 900 set sits in the centre, never showing past an edge
    const lim = (sc - 1) * 50;
    const dx = Math.max(-lim, Math.min(lim, (50 - (x / 1600) * 100) * sc)), dy = Math.max(-lim, Math.min(lim, (50 - (y / 900) * 100) * sc));
    return `translate(${dx}%, ${dy}%) scale(${sc})`;
  };
  return { "--lf-a": tr(s0, x0, y0), "--lf-b": tr(s1, x1, y1), "--lf-d": `${dur + 0.6}s` } as CSSProperties;
}

function Frame({ s, t, talking, dur }: { s: LifeShot; t: number; talking: boolean; dur: number }) {
  const fy = FLOOR[s.set];
  const p = s.prop;
  const u = Math.min(1, t / Math.max(1, dur * 0.8));
  const eased = 1 - Math.pow(1 - u, 3);
  const v = p ? p.from + (p.to - p.from) * eased : 0;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <SetDefs />
      <SetView name={s.set} t={t} sign={s.sign} riders={s.riders?.map((r) => ({ ...r, talking: talking && r.who === s.who }))}>
        {p?.kind === "odo" && !p.big && <Odometer v={v} x={800} y={600} w={300} />}
      </SetView>
      {s.cast?.map((c, i) => (
        <Person key={i} who={c.who} x={c.x} y={fy} pose={c.pose} flip={c.flip} t={t} talking={talking && c.who === s.who} />
      ))}
      {p?.kind === "odo" && p.big && (
        <g>
          <rect width="1600" height="900" fill="#0b0d10" opacity=".72" />
          <Odometer v={v} x={800} y={p.labels ? 400 : 450} w={1080} labels={p.labels} hl={p.hl} />
          <text x="800" y={p.labels ? 740 : 700} fill="#9fb0c0" fontSize="34" textAnchor="middle" style={{ fontFamily: "inherit" }}>عدّاد المسافة · كيلومتر</text>
        </g>
      )}
    </svg>
  );
}

export default function LifeFilm({ s, onNext, record, unlocked }: { s: LifeStep; onNext: () => void; record: (q: Question, ok: boolean) => void; unlocked?: boolean }) {
  const shots = s.shots;
  const [k, setK] = useState(0);
  const [state, setState] = useState<"idle" | "play" | "pause" | "stop" | "end">("idle");
  const [talking, setTalking] = useState(false);
  const [run, setRun] = useState(0);
  const answered = useRef(new Set<number>());

  useEffect(() => {
    if (state !== "play") return;
    const sc = shots[k];
    let spoke = false, timed = false;
    const finish = () => {
      if (!spoke || !timed) return;
      if (sc.stop && !answered.current.has(k)) { setState("stop"); return; }
      if (k + 1 < shots.length) setK(k + 1); else setState("end");
    };
    const tm = setTimeout(() => { timed = true; finish(); }, minTime(sc) * 1000);
    const lead = setTimeout(() => setTalking(true), 350);
    let cancel = () => {};
    const start = setTimeout(() => { cancel = voice(sc, () => { spoke = true; setTalking(false); finish(); }); }, 350);
    return () => { clearTimeout(tm); clearTimeout(lead); clearTimeout(start); cancel(); setTalking(false); };
  }, [k, state, run]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stopSpeaking(), []);

  const sc = shots[k];
  return (
    <div className="mx-auto max-w-4xl">
      <h3 className="display mb-4 text-center text-3xl">{s.title}</h3>
      <div className={`lf ${state === "pause" || state === "stop" ? "lf-paused" : ""} relative aspect-video overflow-clip rounded-[28px] bg-black shadow-[0_20px_40px_rgba(20,30,60,.3)] ring-[6px] ring-white`} dir="rtl" style={{ containerType: "size" }}>
        {state !== "idle" && (
          <div key={`${k}-${run}`} className={`lf-cut-${k % 3} absolute inset-0`}>
            <div className="lf-cam absolute inset-0" style={camStyle(sc, minTime(sc))}>
              <Clocked s={sc} talking={talking && state === "play"} paused={state !== "play"} dur={minTime(sc)} />
            </div>
          </div>
        )}
        {/* cinema: letterbox bars, a soft vignette */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[7cqh] bg-black" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[7cqh] bg-black" />
        <div className="pointer-events-none absolute inset-0 z-[4]" style={{ background: "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,.38))" }} />
        {(state === "play" || state === "pause") && (
          <div key={`cc-${k}-${run}`} className="lf-sub pointer-events-none absolute inset-x-0 bottom-[9cqh] z-[6] flex justify-center px-[4cqh]">
            <p className="max-w-[88%] rounded-[1.6cqh] bg-black/70 px-[2.4cqh] py-[1.2cqh] text-center text-[4.1cqh] font-bold leading-snug text-white">
              {sc.who && <span className="me-[1.2cqh] rounded-full px-[1.4cqh] py-[0.2cqh] text-[3.2cqh] font-extrabold text-black" style={{ background: WHO_COLOR[sc.who] }}>{NAMES[sc.who]}</span>}
              {sc.say}
            </p>
          </div>
        )}
        {state === "idle" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-[2.5cqh] overflow-hidden text-white">
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full"><SetDefs /><SetView name={shots[0].set} t={0} />
              {shots[0].cast?.map((c, i) => <Person key={i} who={c.who} x={c.x} y={FLOOR[shots[0].set]} t={0} flip={c.flip} />)}</svg>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
            <span className="relative rounded-full bg-[#ffb02e] px-[2.4cqh] py-[0.6cqh] text-[3.4cqh] font-extrabold text-black">🎞️ من حياتنا العملية</span>
            <span className="display relative px-[4cqh] text-center text-[7.5cqh] leading-tight drop-shadow-lg">{s.title.replace(/^من حياتنا العملية:?\s*/, "")}</span>
            <span className="relative flex h-[17cqh] w-[17cqh] items-center justify-center rounded-full bg-white/95 text-[7cqh] text-[#e8475f] shadow-xl">▶</span>
          </button>
        )}
        {state === "pause" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 z-30 flex items-center justify-center bg-black/30">
            <span className="flex h-[17cqh] w-[17cqh] items-center justify-center rounded-full bg-white/95 text-[7cqh] text-[#e8475f]">▶</span>
          </button>
        )}
        {state === "stop" && sc.stop && (
          <div className="absolute inset-0 z-30 overflow-y-auto bg-[#fffaf0] p-5 text-ink md:p-8">
            <p className="mb-4 inline-block rounded-full bg-[#e8475f] px-4 py-1 text-lg font-extrabold text-white">وقفة: سؤال من القصة ✋</p>
            <QuestionView q={sc.stop} lang="ar" onDone={(ok) => {
              record(sc.stop!, ok); answered.current.add(k);
              if (k + 1 < shots.length) { setK(k + 1); setState("play"); } else setState("end");
            }} />
          </div>
        )}
        {state === "end" && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-[3cqh] bg-black/75 text-white">
            <span className="display text-[8cqh]">النهاية</span>
            <span className="text-[3.6cqh] opacity-80">من حياتنا العملية · QAIRA</span>
            <button type="button" onClick={() => { setK(0); setRun((r) => r + 1); setState("play"); }} className="rounded-full bg-white px-[4cqh] py-[1.3cqh] text-[4cqh] font-extrabold text-[#e8475f]">↺ شاهد مرة أخرى</button>
          </div>
        )}
      </div>
      <div className="mt-4 flex items-center gap-2.5 rounded-full bg-white px-3 py-2 ring-1 ring-black/5" dir="rtl">
        <button type="button" aria-label="play/pause" disabled={state === "idle" || state === "stop" || state === "end"} onClick={() => setState(state === "play" ? "pause" : "play")}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8475f] text-white disabled:opacity-40">{state === "play" ? "❚❚" : "▶"}</button>
        <button type="button" aria-label="replay shot" disabled={state === "idle"} onClick={() => { setRun((r) => r + 1); setState("play"); }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f9bff] text-white disabled:opacity-40">↺</button>
        <div className="flex flex-1 items-center gap-1">
          {shots.map((x, n) => (
            <span key={n} className="h-2.5 flex-1 rounded-full" style={{ background: n < k || state === "end" ? "#e8475f" : n === k && state !== "idle" ? "#ffb02e" : "#eef0f6" }} />
          ))}
        </div>
      </div>
      <div className="mt-6 text-center">
        <button type="button" onClick={() => { stopSpeaking(); onNext(); }} disabled={state !== "end" && !unlocked} className="btn btn-ink !px-10 !py-3.5 text-lg">
          {state === "end" || unlocked ? "التالي" : "شاهد الفيلم حتى النهاية"}
        </button>
      </div>
    </div>
  );
}

const WHO_COLOR: Record<Who, string> = { teacher: "#c9b6ff", dad: "#8fb8de", mom: "#f2a6c0", boy: "#7ad3a6", girl: "#ffd23f", seller: "#e9c46a" };

function Clocked({ s, talking, paused, dur }: { s: LifeShot; talking: boolean; paused: boolean; dur: number }) {
  const t = useClock(!paused);
  return <Frame s={s} t={t} talking={talking} dur={dur} />;
}
