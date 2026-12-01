"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { Lesson, Question, Step } from "./schema";
import { allQuestions, reviewable } from "./schema";
import QuestionView, { SpeakButton } from "./Question";
import { speak, stopSpeaking } from "./speak";
import AnimStep from "./AnimVideo";
import { Art } from "./art";
import type { LabProps } from "@/labs/types";

const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);

export default function LessonPlayer({ lesson, onComplete }: { lesson: Lesson } & LabProps) {
  const lang = lesson.lang;
  const [i, setI] = useState(0);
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

  const next = (finalQuiz?: number) => {
    stopSpeaking();
    if (i + 1 < steps.length) { setI(i + 1); keepInView(); return; }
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
        <p className="num mt-3 text-5xl text-gold">{pct}%</p>
        <p className="mt-4 text-slate">{L(lang, "ستعود إليك بعض الأسئلة في «مراجعة اليوم» حتى تثبت في ذاكرتك.", "Some questions will come back in “Today’s review” so they stick.")}</p>
        <button type="button" onClick={() => { setI(0); firstRef.current = {}; setFirst({}); setQuizScore(null); setDone(false); }} className="btn btn-line mt-8">{L(lang, "أعد الدرس", "Replay lesson")}</button>
      </div>
    );
  }

  const s = steps[i];
  return (
    <div ref={root} className="scroll-mt-24" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="mb-8 flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-bone">
          <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${(i / steps.length) * 100}%` }} />
        </div>
        <span className="num text-sm text-slate">{i + 1}/{steps.length}</span>
      </div>
      <div key={i} className="rise">
        <StepView s={s} lang={lang} onNext={next} record={record} />
      </div>
    </div>
  );
}

function StepView({ s, lang, onNext, record }: { s: Step; lang: "ar" | "en"; onNext: (quiz?: number) => void; record: (q: Question, ok: boolean) => void }) {
  if (s.type === "say") return <SayStep s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "question") return <QuestionView q={s.q} lang={lang} onDone={(ok) => { record(s.q, ok); onNext(); }} />;
  if (s.type === "anim") return <AnimStep s={s} lang={lang} onNext={() => onNext()} record={record} />;
  if (s.type === "video") return <VideoStep s={s} lang={lang} onNext={() => onNext()} record={record} />;
  return <QuizStep s={s} lang={lang} onNext={onNext} record={record} />;
}

function SayStep({ s, lang, onNext }: { s: Extract<Step, { type: "say" }>; lang: "ar" | "en"; onNext: () => void }) {
  useEffect(() => { speak(s.say ?? s.text, lang, s.audio); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-8 md:p-12">
      {s.art ? <Art name={s.art} className="mx-auto aspect-[8/5] max-w-2xl overflow-hidden rounded-2xl" /> : s.image ? <img src={s.image} alt="" className="mx-auto max-h-72 rounded-2xl object-contain" /> : s.emoji ? <p className="text-center text-8xl">{s.emoji}</p> : null}
      {s.title && <h3 className="display mt-6 text-center text-4xl">{s.title}</h3>}
      <div className="mt-6 flex items-start justify-center gap-4">
        <SpeakButton text={s.say ?? s.text} lang={lang} audio={s.audio} />
        <p className="pt-1 text-2xl leading-[1.9] md:text-[1.7rem]">{s.text}</p>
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
      <div className="relative overflow-hidden rounded-3xl bg-night">
        <video ref={v} src={s.src} poster={s.poster} controls playsInline className="aspect-video w-full" onTimeUpdate={onTime} onSeeking={onSeek} onEnded={() => setEnded(true)} />
        {active !== null && (
          <div className="absolute inset-0 overflow-y-auto bg-paper/97 p-6 md:p-10">
            <p className="mb-4 text-sm text-gold">{L(lang, "وقفة: سؤال", "Pause: a question")}</p>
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
      <button type="button" onClick={() => setK(0)} className="btn btn-gold mt-8 !px-10 !py-3.5 text-lg">{L(lang, "ابدأ", "Start")}</button>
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
