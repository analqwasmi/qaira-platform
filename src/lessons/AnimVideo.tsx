"use client";
/* A lesson video made in code: animated shots narrated one after another, with question stops.
 * Each shot stays on screen until its narration ends (and at least its minimum time). */
import { useEffect, useRef, useState } from "react";
import type { Question, Scene, Step } from "./schema";
import QuestionView from "./Question";
import { stopSpeaking } from "./speak";
import { Art } from "./art";

const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const minTime = (s: Scene) => s.dur ?? Math.max(3, 1.6 + (s.say ?? "").split(/\s+/).filter(Boolean).length * 0.5);

/** Plays the shot's narration: recorded clip if any, else the device voice. Calls onEnd once. */
function narrate(s: Scene, lang: "ar" | "en", onEnd: () => void): () => void {
  let done = false;
  const end = () => { if (!done) { done = true; onEnd(); } };
  const safety = setTimeout(end, 25000);
  if (s.audio) {
    const a = new Audio(s.audio);
    a.addEventListener("ended", end); a.addEventListener("error", end);
    a.play().catch(end);
    return () => { done = true; clearTimeout(safety); a.pause(); };
  }
  if (!s.say || typeof window === "undefined" || !window.speechSynthesis) { end(); return () => clearTimeout(safety); }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(s.say);
  u.lang = lang === "ar" ? "ar-SA" : "en-US"; u.rate = 0.88;
  const v = window.speechSynthesis.getVoices().find((x) => x.lang.toLowerCase().startsWith(lang));
  if (v) u.voice = v;
  u.onend = end; u.onerror = end;
  window.speechSynthesis.speak(u);
  return () => { done = true; clearTimeout(safety); window.speechSynthesis.cancel(); };
}

function Hl({ text, hl }: { text: string; hl?: string }) {
  if (!hl || !text.includes(hl)) return <>{text}</>;
  const parts = text.split(hl);
  return <>{parts.map((p, i) => <span key={i}>{p}{i < parts.length - 1 && <span className="text-gold">{hl}</span>}</span>)}</>;
}

function Shot({ s }: { s: Scene }) {
  if (s.art) return (
    <div className="absolute inset-0">
      <Art name={s.art} className="av-zoom absolute inset-0" />
      {s.text && <span className="av-rise absolute inset-x-0 top-[4cqh] mx-auto w-fit rounded-2xl bg-night/75 px-[4cqh] py-[1cqh] text-[8cqh] text-paper" style={{ animationDelay: ".4s" }}>{s.text}</span>}
    </div>
  );
  if (s.kind === "letter") return (
    <div className="flex h-full flex-col items-center justify-center">
      <svg viewBox="0 0 400 300" className="h-[46cqh] w-auto overflow-visible">
        <text x="200" y="215" textAnchor="middle" fontSize="230" className="av-draw" stroke="var(--color-gold-soft)" strokeWidth="3">{s.letter}</text>
      </svg>
      {s.forms && <div className="mt-[1cqh] flex gap-[6cqh]" dir="rtl">{s.forms.map((f, i) => (
        <span key={i} className="av-pop rounded-2xl border border-gold/40 bg-night-2 px-[4cqh] py-[1cqh] text-[12cqh] text-paper" style={{ animationDelay: `${2.6 + i * 0.6}s` }}>{f}</span>
      ))}</div>}
    </div>
  );
  if (s.kind === "word") return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      {s.emoji && <span className="av-pop av-bob text-[30cqh] leading-none">{s.emoji}</span>}
      <span className="av-rise text-[15cqh] leading-tight text-paper" style={{ animationDelay: ".5s" }}><Hl text={s.text ?? ""} hl={s.hl} /></span>
    </div>
  );
  if (s.kind === "build") return (
    <div className="relative flex h-full flex-col items-center justify-center">
      <div className="av-join flex text-[17cqh] text-paper" dir="rtl" style={{ animationDelay: `${(s.parts?.length ?? 1) * 0.7 + 0.3}s` }}>
        {(s.parts ?? []).map((p, i) => <span key={i} className="av-pop" style={{ animationDelay: `${i * 0.7}s` }}>{p}</span>)}
      </div>
      <div className="av-after absolute flex flex-col items-center gap-2" style={{ animationDelay: `${(s.parts?.length ?? 1) * 0.7 + 1.6}s` }}>
        {s.emoji && <span className="text-[24cqh] leading-none">{s.emoji}</span>}
        <span className="text-[15cqh] leading-tight text-gold-soft">{s.text}</span>
      </div>
    </div>
  );
  if (s.kind === "row") return (
    <div className="flex h-full flex-wrap items-center justify-center gap-[3cqh] px-[4cqh]" dir="rtl">
      {(s.items ?? []).map((it, i) => (
        <div key={i} className="av-pop flex min-w-[18%] flex-col items-center rounded-[4cqh] bg-night-2 px-[4cqh] py-[3cqh] ring-1 ring-gold/30" style={{ animationDelay: `${0.3 + i * 0.8}s` }}>
          {it.emoji && <span className="text-[15cqh] leading-none">{it.emoji}</span>}
          {it.text && <span className="mt-[2cqh] text-[11cqh] leading-tight text-paper"><Hl text={it.text} hl={s.hl} /></span>}
        </div>
      ))}
    </div>
  );
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
      {s.emoji && <span className="av-pop av-bob text-[28cqh] leading-none">{s.emoji}</span>}
      {s.text && <span className="av-rise display text-[12cqh] leading-tight text-paper" style={{ animationDelay: ".4s" }}><Hl text={s.text} hl={s.hl} /></span>}
    </div>
  );
}

export default function AnimStep({ s, lang, onNext, record }: { s: Extract<Step, { type: "anim" }>; lang: "ar" | "en"; onNext: () => void; record: (q: Question, ok: boolean) => void }) {
  const scenes = s.scenes;
  const [k, setK] = useState(0);
  const [state, setState] = useState<"idle" | "play" | "pause" | "stop" | "end">("idle");
  const [furthest, setFurthest] = useState(0);
  const [cc, setCc] = useState(true);
  const answered = useRef<Set<number>>(new Set());
  const [run, setRun] = useState(0); // bumps to restart the current shot

  useEffect(() => {
    if (state !== "play") return;
    const sc = scenes[k];
    let spoke = false, timed = false;
    const finish = () => {
      if (!spoke || !timed) return;
      if (sc.stop && !answered.current.has(k)) { setState("stop"); return; }
      if (k + 1 < scenes.length) { setK(k + 1); setFurthest((f) => Math.max(f, k + 1)); } else setState("end");
    };
    const t = setTimeout(() => { timed = true; finish(); }, minTime(sc) * 1000);
    const cancel = narrate(sc, lang, () => { spoke = true; finish(); });
    return () => { clearTimeout(t); cancel(); };
  }, [k, state, run]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => stopSpeaking(), []);

  const sc = scenes[k];
  const go = (n: number) => { if (n <= furthest) { setK(n); setRun((r) => r + 1); setState("play"); } };

  return (
    <div className="mx-auto max-w-4xl">
      {s.title && <h3 className="display mb-4 text-center text-3xl">{s.title}</h3>}
      <div className="relative aspect-video overflow-clip rounded-3xl bg-night text-paper shadow-xl" dir="rtl" style={{ containerType: "size" }}>
        <div className="grid-night pointer-events-none absolute inset-0 opacity-60" />
        <div className="av-glow pointer-events-none absolute inset-x-0 bottom-0 h-2/3" />
        {state !== "idle" && <div key={`${k}-${run}`} className="absolute inset-0 pb-[12cqh]"><Shot s={sc} /></div>}
        {cc && state !== "idle" && sc.say && (
          <p key={`cc-${k}`} className="av-rise absolute inset-x-4 bottom-3 mx-auto max-w-2xl rounded-xl bg-night/80 px-4 py-1.5 text-center text-[4.6cqh] leading-relaxed text-paper/90">{sc.say}</p>
        )}
        {state === "idle" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 flex flex-col items-center justify-center gap-5">
            {scenes[0].emoji && <span className="text-8xl">{scenes[0].emoji}</span>}
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-4xl text-night shadow-lg transition hover:scale-105">▶</span>
            <span className="text-lg text-paper/80">{L(lang, "شاهد الفيديو", "Watch the video")}</span>
          </button>
        )}
        {state === "pause" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 flex items-center justify-center bg-night/60">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gold text-4xl text-night">▶</span>
          </button>
        )}
        {state === "stop" && sc.stop && (
          <div className="absolute inset-0 overflow-y-auto bg-paper/97 p-5 text-ink md:p-10" dir={lang === "ar" ? "rtl" : "ltr"}>
            <p className="mb-4 text-sm text-gold">{L(lang, "وقفة: سؤال", "Pause: a question")}</p>
            <QuestionView q={sc.stop} lang={lang} onDone={(ok) => {
              record(sc.stop!, ok); answered.current.add(k);
              if (k + 1 < scenes.length) { setK(k + 1); setFurthest((f) => Math.max(f, k + 1)); setState("play"); } else setState("end");
            }} />
          </div>
        )}
        {state === "end" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-night/80">
            <span className="text-7xl">🌟</span>
            <button type="button" onClick={() => { setK(0); setRun((r) => r + 1); setState("play"); }} className="btn btn-line !border-paper !text-paper">{L(lang, "شاهد مرة أخرى", "Watch again")}</button>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center gap-3" dir="rtl">
        <button type="button" aria-label="play/pause" disabled={state === "idle" || state === "stop" || state === "end"} onClick={() => setState(state === "play" ? "pause" : "play")} className="h-10 w-10 rounded-full border border-line bg-white text-lg disabled:opacity-40">{state === "play" ? "❚❚" : "▶"}</button>
        <button type="button" aria-label="replay shot" disabled={state === "idle"} onClick={() => go(k)} className="h-10 w-10 rounded-full border border-line bg-white text-lg disabled:opacity-40">↺</button>
        <div className="flex flex-1 gap-1">
          {scenes.map((x, n) => (
            <button key={n} type="button" aria-label={`shot ${n + 1}`} onClick={() => go(n)} disabled={n > furthest}
              className={`h-2.5 flex-1 rounded-full transition ${n < k || state === "end" ? "bg-gold" : n === k && state !== "idle" ? "bg-gold-soft" : "bg-bone"} ${x.stop ? "ring-2 ring-ink/30" : ""}`} />
          ))}
        </div>
        <button type="button" onClick={() => setCc(!cc)} className={`rounded-lg border px-2 py-1 text-xs ${cc ? "border-ink bg-ink text-paper" : "border-line"}`}>CC</button>
      </div>
      <div className="mt-6 text-center">
        <button type="button" onClick={() => { stopSpeaking(); onNext(); }} disabled={state !== "end"} className="btn btn-ink !px-10 !py-3.5 text-lg">
          {state === "end" ? L(lang, "التالي", "Next") : L(lang, "شاهد الفيديو حتى النهاية", "Watch to the end")}
        </button>
      </div>
    </div>
  );
}
