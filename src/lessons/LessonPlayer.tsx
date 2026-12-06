"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MathText } from "./math/Frac";
import type { Lesson, Question, Step } from "./schema";
import { allQuestions, reviewable } from "./schema";
import QuestionView, { SpeakButton } from "./Question";
import { speak, stopSpeaking } from "./speak";
import AnimStep from "./AnimVideo";
import { QuranStepView } from "./quran/Quran";
import { LabStepView } from "./science/Labs";
import SongStep from "./SongVideo";
import LifeFilm from "./life/LifeFilm";
import { Art } from "./art";
import { Hl } from "./Hl";
import type { LabProps } from "@/labs/types";

const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);

type Section = { title: string; start: number; icon: string; shots?: string[] };
const strip = (t: string) => t.replace(/[\u064B-\u0652\u0670]/g, "");
/** The lesson's index: a new section starts at every titled card, video and quiz; questions belong to the part before them
 *  (a run of questions right after the video becomes its own «تدريبات» part). */
function sectionsOf(steps: Step[]): Section[] {
  const out: Section[] = [];
  steps.forEach((s, i) => {
    const last = out[out.length - 1];
    const add = (title: string, icon: string, shots?: string[]) => out.push({ title, start: i, icon, shots });
    if (s.type === "song") add(s.title, "🎵");
    else if (s.type === "quran") add(s.title ?? `سورة ${s.name}`, "📖");
    else if (s.type === "lab") add(s.title, "🔬");
    else if (s.type === "anim") add(s.title ?? "الفيديو", "🎬", s.scenes.map((x, n) => x.text || x.letter || (x.n !== undefined ? String(x.n) : x.a !== undefined ? `${x.a} ${x.op ?? "؟"} ${x.b}` : "") || x.items?.map((it) => it.text).filter(Boolean).join("، ") || x.emoji || `${n + 1}`));
    else if (s.type === "video") add("الفيديو", "🎬");
    else if (s.type === "life") add("من حياتنا العملية", "🎞️");
    else if (s.type === "quiz") add(s.title ?? "الاختبار", "📝");
    else if (s.type === "say" && s.title && (!last || strip(last.title) !== strip(s.title))) add(s.title, i === steps.length - 1 ? "🏁" : "📖");
    else if (s.type === "question" && last?.icon === "🎬") add("تدريبات", "✏️");
    else if (!last) add("البداية", "📖");
  });
  return out;
}
const UNLOCK = (k: string) => `qaira-unlocked:${k}`;

export default function LessonPlayer({ lesson, onComplete, lessonKey }: { lesson: Lesson; lessonKey?: string } & LabProps) {
  const lang = lesson.lang;
  const [i, setI] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [unlocked, setUnlocked] = useState(false);   // finished once: every part (and every video shot) can be opened
  const [shot, setShot] = useState<number | undefined>(undefined);
  const [tocOpen, setTocOpen] = useState(false);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const steps = lesson.steps;
  const firstRef = useRef<Record<string, boolean>>({});
  const root = useRef<HTMLDivElement>(null);
  // Keep the lesson in view without jumping to the top of the page: scroll only if its top went above the screen.
  const keepInView = () => { const r = root.current?.getBoundingClientRect(); if (r && r.top < 0) root.current!.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const record = (q: Question, ok: boolean) => { if (!(q.id in firstRef.current)) firstRef.current = { ...firstRef.current, [q.id]: ok }; setFirst(firstRef.current); };

  useEffect(() => () => stopSpeaking(), []);
  useEffect(() => { try { if (lessonKey && localStorage.getItem(UNLOCK(lessonKey))) setUnlocked(true); } catch { /* ignore */ } }, [lessonKey]);
  const sections = sectionsOf(lesson.steps);
  const jump = (to: number, sh?: number) => { stopSpeaking(); setDone(false); setI(to); setShot(sh); setTocOpen(false); keepInView(); };

  const next = (finalQuiz?: number) => {
    stopSpeaking();
    if (i + 1 < steps.length) { setI(i + 1); setShot(undefined); setFurthest((f) => Math.max(f, i + 1)); keepInView(); return; }
    setUnlocked(true);
    try { if (lessonKey) localStorage.setItem(UNLOCK(lessonKey), "1"); } catch { /* ignore */ }
    // finished
    const qs = allQuestions(lesson);
    if (finalQuiz !== undefined) setQuizScore(finalQuiz);
    const firstTry = { ...firstRef.current };
    const pct = finalQuiz ?? quizScore ?? (qs.length ? Math.round((qs.filter((q) => firstTry[q.id]).length / qs.length) * 100) : 100);
    setDone(true);
    onComplete?.({ score: pct, data: { firstTry, review: qs.filter(reviewable).map((q) => q.id) } });
  };

  if (done) {
    const qs = allQuestions(lesson);
    const pct = quizScore ?? (qs.length ? Math.round((qs.filter((q) => first[q.id]).length / qs.length) * 100) : 100);
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-10 text-center" dir={lang === "ar" ? "rtl" : "ltr"}>
        <p className="text-6xl">{pct >= 80 ? "🏆" : pct >= 50 ? "⭐" : "💪"}</p>
        <h3 className="display mt-4 text-4xl">{pct >= 80 ? L(lang, "رائع! أنهيت الدرس", "Brilliant! Lesson complete") : L(lang, "أنهيت الدرس", "Lesson complete")}</h3>
        <p className="num mt-3 text-5xl text-green">{pct}%</p>
        <p className="mt-4 text-slate">{L(lang, "ستعود إليك بعض الأسئلة في «مراجعة اليوم» حتى تثبت في ذاكرتك.", "Some questions will come back in “Today’s review” so they stick.")}</p>
        <button type="button" onClick={() => { setI(0); firstRef.current = {}; setFirst({}); setQuizScore(null); setDone(false); }} className="btn btn-line mt-8">{L(lang, "أعد الدرس", "Replay lesson")}</button>
        <div className="mt-8 text-start">
          <p className="mb-2 text-sm font-semibold text-slate">{L(lang, "أو ارجع إلى جزء معيّن:", "Or go back to one part:")}</p>
          <Toc sections={sections} cur={-1} reach={steps.length} unlocked lang={lang} onJump={jump} />
        </div>
      </div>
    );
  }

  const s = steps[i];
  const reach = unlocked ? steps.length : furthest;
  const curSec = sections.reduce((a, x, n) => (x.start <= i ? n : a), 0);
  return (
    <div ref={root} className="scroll-mt-24" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="relative mb-8">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setTocOpen(!tocOpen)} aria-expanded={tocOpen}
            className={`shrink-0 rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${tocOpen ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}>
            📑 {L(lang, "فهرس الدرس", "Lesson index")}
          </button>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-sage">
            <div className="h-full rounded-full bg-orange transition-all duration-500" style={{ width: `${(i / steps.length) * 100}%` }} />
          </div>
          <span className="num text-sm text-slate">{i + 1}/{steps.length}</span>
        </div>
        <p className="mt-2 text-sm text-slate">{sections[curSec]?.icon} {sections[curSec]?.title}</p>
        {tocOpen && (
          <div className="absolute inset-x-0 top-12 z-40 max-h-[70vh] overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-line md:w-[26rem]">
            <Toc sections={sections} cur={curSec} reach={reach} unlocked={unlocked} lang={lang} onJump={jump} />
          </div>
        )}
      </div>
      <div key={`${i}-${shot ?? ""}`} className="rise">
        <StepView s={s} lang={lang} onNext={next} record={record} shot={shot} unlocked={unlocked} />
      </div>
    </div>
  );
}

/** The lesson's index. Parts already reached (or all, once the lesson is finished) can be opened; video shots too. */
function Toc({ sections, cur, reach, unlocked, lang, onJump }: { sections: Section[]; cur: number; reach: number; unlocked: boolean; lang: "ar" | "en"; onJump: (step: number, shot?: number) => void }) {
  return (
    <ol className="space-y-1">
      {sections.map((x, n) => {
        const open = x.start <= reach;
        return (
          <li key={n}>
            <button type="button" disabled={!open} onClick={() => onJump(x.start)}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-start transition ${n === cur ? "bg-gold-soft/50 font-bold" : open ? "hover:bg-paper" : "opacity-45"}`}>
              <span className="num w-5 text-center text-xs text-slate">{(n + 1).toLocaleString(lang === "ar" ? "ar-EG" : "en")}</span>
              <span aria-hidden>{x.icon}</span>
              <span className="flex-1">{x.title}</span>
              {!open && <span aria-hidden className="text-xs">🔒</span>}
            </button>
            {x.shots && unlocked && (
              <div className="mb-1 ms-11 flex flex-wrap gap-1.5">
                {x.shots.map((t, k) => (
                  <button key={k} type="button" onClick={() => onJump(x.start, k)} className="rounded-full bg-bone px-2.5 py-0.5 text-xs hover:bg-gold-soft">{t}</button>
                ))}
              </div>
            )}
          </li>
        );
      })}
      {!unlocked && <li className="px-3 pt-2 text-xs text-slate">{L(lang, "🔒 الأجزاء الجديدة بتنفتح لمّا توصلها، وكل الدرس بينفتح لمّا تخلّصه.", "🔒 New parts open as you reach them; the whole lesson opens once you finish it.")}</li>}
    </ol>
  );
}

function StepView({ s, lang, onNext, record, shot, unlocked }: { s: Step; lang: "ar" | "en"; onNext: (quiz?: number) => void; record: (q: Question, ok: boolean) => void; shot?: number; unlocked?: boolean }) {
  if (s.type === "say") return <SayStep s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "question") return <QuestionView q={s.q} lang={lang} onDone={(ok) => { record(s.q, ok); onNext(); }} />;
  if (s.type === "anim") return <AnimStep s={s} lang={lang} onNext={() => onNext()} record={record} start={shot} unlocked={unlocked} />;
  if (s.type === "song") return <SongStep s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "life") return <LifeFilm s={s} onNext={() => onNext()} record={record} unlocked={unlocked} />;
  if (s.type === "quran") return <QuranStepView s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "lab") return <LabStepView s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "video") return <VideoStep s={s} lang={lang} onNext={() => onNext()} record={record} />;
  return <QuizStep s={s} lang={lang} onNext={onNext} record={record} />;
}

const isWordCard = (t: string) => t.trim().split(/\s+/).filter((w) => /\p{L}/u.test(w)).length <= 4 && !/[:!؟?.،]/.test(t);

function SayStep({ s, lang, onNext }: { s: Extract<Step, { type: "say" }>; lang: "ar" | "en"; onNext: () => void }) {
  useEffect(() => { speak(s.say ?? s.text, lang, s.audio); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-8 md:p-12">
      {s.art ? <Art name={s.art} className="mx-auto aspect-[8/5] max-w-2xl overflow-hidden rounded-2xl" /> : s.image ? <img src={s.image} alt="" className="mx-auto max-h-72 rounded-2xl object-contain" /> : s.emoji ? <p className="text-center text-8xl">{s.emoji}</p> : null}
      {s.title && <h3 className="display mt-6 text-center text-4xl">{s.title}</h3>}
      <div className="mt-6 flex items-start justify-center gap-4">
        <SpeakButton text={s.say ?? s.text} lang={lang} audio={s.audio} />
        <p className={isWordCard(s.text) ? "kv-font pt-1 text-5xl font-bold leading-[1.6] md:text-6xl" : "pt-1 text-2xl leading-[1.9] md:text-[1.7rem]"} style={{ "--kv-hi": "#ff3d8b" } as CSSProperties}>
          {/* short word cards (أردّد، المقاطع) color the lesson's letter; sentences stay plain */}
          {isWordCard(s.text) ? <Hl text={s.text} /> : <MathText text={s.text} />}
        </p>
      </div>
      <div className="mt-10 text-center"><button type="button" onClick={onNext} className="btn btn-ink !px-10 !py-3.5 text-lg">{L(lang, "التالي", "Next")}</button></div>
    </div>
  );
}

function VideoStep({ s, lang, onNext, record }: { s: Extract<Step, { type: "video" }>; lang: "ar" | "en"; onNext: () => void; record: (q: Question, ok: boolean) => void }) {
  const v = useRef<HTMLVideoElement>(null);
  const [answered, setAnswered] = useState<Set<number>>(new Set());
  const [active, setActive] = useState<number | null>(null);
  const [ended, setEnded] = useState(false);
  const stops = [...s.stops].sort((a, b) => a.at - b.at);
  const nextStop = () => stops.findIndex((_, k) => !answered.has(k));

  const onTime = () => {
    const el = v.current!; const k = nextStop();
    if (k >= 0 && el.currentTime >= stops[k].at) { el.pause(); el.currentTime = stops[k].at; setActive(k); }
  };
  const onSeek = () => { const el = v.current!; const k = nextStop(); if (k >= 0 && el.currentTime > stops[k].at) el.currentTime = stops[k].at; };

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-3xl bg-forest">
        <video ref={v} src={s.src} poster={s.poster} controls playsInline className="aspect-video w-full" onTimeUpdate={onTime} onSeeking={onSeek} onEnded={() => setEnded(true)} />
        {active !== null && (
          <div className="absolute inset-0 overflow-y-auto bg-paper/97 p-6 md:p-10">
            <p className="mb-4 text-sm text-green">{L(lang, "وقفة: سؤال", "Pause: a question")}</p>
            <QuestionView q={stops[active].q} lang={lang} onDone={(ok) => {
              record(stops[active].q, ok);
              setAnswered((a) => new Set(a).add(active)); setActive(null);
              setTimeout(() => v.current?.play(), 50);
            }} />
          </div>
        )}
      </div>
      {s.caption && <p className="mt-4 text-center text-lg text-slate">{s.caption}</p>}
      <div className="mt-6 text-center">
        <button type="button" onClick={onNext} disabled={!ended || answered.size < stops.length} className="btn btn-ink !px-10 !py-3.5 text-lg">
          {ended ? L(lang, "التالي", "Next") : L(lang, "شاهد الفيديو حتى النهاية", "Watch to the end")}
        </button>
      </div>
    </div>
  );
}

function QuizStep({ s, lang, onNext, record }: { s: Extract<Step, { type: "quiz" }>; lang: "ar" | "en"; onNext: (quiz: number) => void; record: (q: Question, ok: boolean) => void }) {
  const [k, setK] = useState(-1);
  const [right, setRight] = useState(0);
  if (k === -1) return (
    <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-10 text-center">
      <p className="text-6xl">📝</p>
      <h3 className="display mt-4 text-4xl">{s.title ?? L(lang, "اختبار قصير", "Quick quiz")}</h3>
      <p className="mt-3 text-lg text-slate">{L(lang, `${s.questions.length} أسئلة`, `${s.questions.length} questions`)}</p>
      <button type="button" onClick={() => setK(0)} className="btn btn-orange mt-8 !px-10 !py-3.5 text-lg">{L(lang, "ابدأ", "Start")}</button>
    </div>
  );
  const q = s.questions[k];
  return (
    <div>
      <p className="mb-6 text-center text-sm text-slate">{L(lang, "سؤال", "Question")} <span className="num">{k + 1}/{s.questions.length}</span></p>
      <QuestionView key={q.id} q={q} lang={lang} onDone={(ok) => {
        record(q, ok); const r = right + (ok ? 1 : 0); setRight(r);
        if (k + 1 < s.questions.length) setK(k + 1);
        else onNext(Math.round((r / s.questions.length) * 100));
      }} />
    </div>
  );
}
