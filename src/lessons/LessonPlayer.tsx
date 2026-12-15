"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { MathText } from "./math/Frac";
import type { Lesson, Question, Step } from "./schema";
import { allQuestions, reviewable } from "./schema";
import QuestionView, { SpeakButton } from "./Question";
import { speak, stopSpeaking, setQuiet, isQuiet } from "./speak";
import AnimStep from "./AnimVideo";
import { QuranStepView, qshow } from "./quran/Quran";
import { LabStepView } from "./science/Labs";
import SongStep from "./SongVideo";
import LifeFilm from "./life/LifeFilm";
import { Mixed } from "./life/Over";
import LessonMap, { type MapPart } from "./LessonMap";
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
    else if (s.type === "film") add(s.title, "🎬", s.shots.map((x) => x.say.slice(0, 40)));
    else if (s.type === "quiz") add(s.title ?? "الاختبار", "📝");
    else if (s.type === "say" && s.title && (!last || strip(last.title) !== strip(s.title))) add(s.title, i === steps.length - 1 ? "🏁" : "📖");
    else if (s.type === "question" && last?.icon === "🎬") add("تدريبات", "✏️");
    else if (!last) add("البداية", "📖");
  });
  return out;
}
const UNLOCK = (k: string) => `qaira-unlocked:${k}`;
const DONE = (k: string) => `qaira-parts:${k}`;

/** the lesson's parts for the map: sections with their end, the welcome line before the video taken out as the greeting */
function partsOf(steps: Step[]): { parts: MapPart[]; hello?: Extract<Step, { type: "say" }>; title?: string } {
  const secs = sectionsOf(steps);
  const parts: MapPart[] = secs.map((x, n) => {
    const end = n + 1 < secs.length ? secs[n + 1].start : steps.length;
    return { title: x.title, icon: x.icon, start: x.start, end, shots: x.shots, kinds: steps.slice(x.start, end).map((s) => s.type) };
  });
  const v = parts.findIndex((p) => p.kinds[0] === "anim" || p.kinds[0] === "video" || p.kinds[0] === "film");
  if (v === 1 && parts[0].kinds.length === 1 && parts[0].kinds[0] === "say") {
    const hello = steps[0] as Extract<Step, { type: "say" }>;
    return { parts: parts.slice(1), hello, title: hello.title };
  }
  return { parts };
}

export default function LessonPlayer({ lesson, onComplete, lessonKey }: { lesson: Lesson; lessonKey?: string } & LabProps) {
  const lang = lesson.lang;
  // the Mushaf's open tanween drawn with the glyphs the Quran font has (only these three marks change)
  const steps = useMemo(() => { const js = JSON.stringify(lesson.steps); return /[\u0656\u0657\u065E]/.test(js) ? (JSON.parse(qshow(js)) as Step[]) : lesson.steps; }, [lesson.steps]);
  const { parts, hello, title } = useMemo(() => partsOf(steps), [steps]);
  const [mode, setMode] = useState<"map" | "play">("map");
  const [cur, setCur] = useState(0);
  const [i, setI] = useState(0);
  const [doneParts, setDoneParts] = useState<Set<number>>(new Set());
  const [unlocked, setUnlocked] = useState(false);   // finished once: every part (and every video shot) can be opened
  const [shot, setShot] = useState<number | undefined>(undefined);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const firstRef = useRef<Record<string, boolean>>({});
  const root = useRef<HTMLDivElement>(null);
  // Keep the lesson in view without jumping to the top of the page: scroll only if its top went above the screen.
  const keepInView = () => { const r = root.current?.getBoundingClientRect(); if (r && r.top < 0) root.current!.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const record = (q: Question, ok: boolean) => { if (!(q.id in firstRef.current)) firstRef.current = { ...firstRef.current, [q.id]: ok }; setFirst(firstRef.current); };

  useEffect(() => () => stopSpeaking(), []);
  useEffect(() => { setQuiet(!!lesson.quiet); return () => setQuiet(false); }, [lesson.quiet]);
  useEffect(() => {
    try {
      if (!lessonKey) return;
      if (localStorage.getItem(UNLOCK(lessonKey))) setUnlocked(true);
      const d = JSON.parse(localStorage.getItem(DONE(lessonKey)) ?? "[]");
      if (Array.isArray(d)) setDoneParts(new Set(d.filter((n) => typeof n === "number" && n < parts.length)));
    } catch { /* ignore */ }
  }, [lessonKey, parts.length]);
  const nextPart = parts.findIndex((_, n) => !doneParts.has(n));

  const openPart = (n: number, sh?: number) => { stopSpeaking(); setDone(false); setCur(n); setI(parts[n].start); setShot(sh); setMode("play"); keepInView(); };
  const toMap = () => { stopSpeaking(); setMode("map"); setShot(undefined); keepInView(); };

  const finish = (finalQuiz?: number) => {
    setUnlocked(true);
    try { if (lessonKey) localStorage.setItem(UNLOCK(lessonKey), "1"); } catch { /* ignore */ }
    const qs = allQuestions(lesson);
    if (finalQuiz !== undefined) setQuizScore(finalQuiz);
    const firstTry = { ...firstRef.current };
    const pct = finalQuiz ?? quizScore ?? (qs.length ? Math.round((qs.filter((q) => firstTry[q.id]).length / qs.length) * 100) : 100);
    setDone(true);
    onComplete?.({ score: pct, data: { firstTry, review: qs.filter(reviewable).map((q) => q.id) } });
  };

  const next = (finalQuiz?: number) => nextFrom(i, finalQuiz);
  const nextFrom = (at: number, finalQuiz?: number) => {
    stopSpeaking();
    if (finalQuiz !== undefined) setQuizScore(finalQuiz);
    if (at + 1 < parts[cur].end) { setI(at + 1); setShot(undefined); keepInView(); return; }
    // the part is over: mark it, then back to the lesson's map (or the finish card after the last part)
    const d = new Set(doneParts).add(cur);
    setDoneParts(d);
    try { if (lessonKey) localStorage.setItem(DONE(lessonKey), JSON.stringify([...d])); } catch { /* ignore */ }
    if (d.size >= parts.length && doneParts.size < parts.length) { setMode("map"); finish(finalQuiz); return; }
    toMap();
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
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setDone(false)} className="btn btn-ink">{L(lang, "كل أجزاء الدرس", "All lesson parts")}</button>
          <button type="button" onClick={() => { firstRef.current = {}; setFirst({}); setQuizScore(null); setDoneParts(new Set()); setDone(false); openPart(0); }} className="btn btn-line">{L(lang, "أعد الدرس", "Replay lesson")}</button>
        </div>
      </div>
    );
  }

  if (mode === "map") return (
    <div ref={root} className="scroll-mt-24" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <LessonMap title={title} hello={hello} lang={lang} parts={parts} done={doneParts} next={nextPart} unlocked={unlocked} onOpen={openPart} />
    </div>
  );

  const s = steps[i];
  const p = parts[cur];
  const inPart = p.end - p.start;
  /* a task's words right before its question are not a page of their own: they become the task card on top of it */
  const nx = steps[i + 1];
  const lead = s.type === "say" && i + 1 < p.end && (nx?.type === "question" || nx?.type === "lab") ? s : null;
  return (
    <div ref={root} className="scroll-mt-24" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="mb-8 flex items-center gap-3">
        <button type="button" onClick={toMap} className="shrink-0 rounded-full border-2 border-line bg-white px-4 py-1.5 text-sm font-semibold transition hover:border-ink">
          {lang === "ar" ? "→" : "←"} {L(lang, "أجزاء الدرس", "Lesson parts")}
        </button>
        <p className="min-w-0 truncate text-sm font-semibold">{p.icon} {p.title}</p>
        {inPart > 1 && (
          <>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-sage"><div className="h-full rounded-full bg-orange transition-all duration-500" style={{ width: `${((i - p.start) / inPart) * 100}%` }} /></div>
            <span className="num text-sm text-slate">{i - p.start + 1}/{inPart}</span>
          </>
        )}
      </div>
      <div key={`${i}-${shot ?? ""}`} className="rise">
        {lead && nx?.type === "question" ? (
          <div className="mx-auto max-w-3xl space-y-5">
            <TaskCard s={lead} lang={lang} also={nx.q.prompt} />
            <QuestionView q={nx.q} lang={lang} autoSpeak={false} onDone={(ok) => { record(nx.q, ok); nextFrom(i + 1); }} />
          </div>
        ) : lead && nx?.type === "lab" ? (
          <div className="space-y-5">
            <div className="mx-auto max-w-3xl"><TaskCard s={lead} lang={lang} /></div>
            <StepView s={nx} lang={lang} onNext={() => nextFrom(i + 1)} record={record} shot={shot} unlocked={unlocked} />
          </div>
        ) : (
          <StepView s={s} lang={lang} onNext={next} record={record} shot={shot} unlocked={unlocked} />
        )}
      </div>
    </div>
  );
}

function StepView({ s, lang, onNext, record, shot, unlocked }: { s: Step; lang: "ar" | "en"; onNext: (quiz?: number) => void; record: (q: Question, ok: boolean) => void; shot?: number; unlocked?: boolean }) {
  if (s.type === "say") return <SayStep s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "question") return <QuestionView q={s.q} lang={lang} onDone={(ok) => { record(s.q, ok); onNext(); }} />;
  if (s.type === "anim") return <AnimStep s={s} lang={lang} onNext={() => onNext()} record={record} start={shot} unlocked={unlocked} />;
  if (s.type === "song") return <SongStep s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "life" || s.type === "film") return <LifeFilm s={s} onNext={() => onNext()} record={record} unlocked={unlocked} />;
  if (s.type === "quran") return <QuranStepView s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "lab") return <LabStepView s={s} lang={lang} onNext={() => onNext()} />;
  if (s.type === "video") return <VideoStep s={s} lang={lang} onNext={() => onNext()} record={record} />;
  return <QuizStep s={s} lang={lang} onNext={onNext} record={record} />;
}

const isWordCard = (t: string) => t.trim().split(/\s+/).filter((w) => /\p{L}/u.test(w)).length <= 4 && !/[:!؟?.،]/.test(t);

/* the colour and picture of a task card, from the section it belongs to */
const TASK_LOOK: [RegExp, string, string, string][] = [
  /* grades 5–8 */
  [/السؤال الكبير/, "#0f3d5e", "#e6f0f7", "❓"],
  [/جرّب قبل|جرب قبل/, "#7c3aed", "#f1eafe", "🧪"],
  [/المستوى الأساسي/, "#15803d", "#e8f6ec", "①"],
  [/المستوى المتقدّم|المستوى المتقدم/, "#b45309", "#fff4e0", "②"],
  [/التحدّي|التحدي/, "#b91c1c", "#fdecec", "③"],
  [/أفكّر|أفكر|اكتشف الخطأ|أكتشف الخطأ/, "#1d4ed8", "#e8efff", "💡"],
  [/أستكشف|استكشف|explore/i, "#2f80ed", "#e8f1ff", "🔍"],
  [/أتعلّم|أتعلم|أطبّق|أطبق|learn/i, "#f2994a", "#fff2e6", "✏️"],
  [/أتحدّث|أتحدث|talk|speak/i, "#eb5c8c", "#ffe9f1", "🗣️"],
  [/أتحقّق|أتحقق|check/i, "#27ae60", "#e7f7ee", "✅"],
  [/الحياة|life/i, "#16a085", "#e3f6f2", "🌍"],
  [/المسألة|problem/i, "#8e44ad", "#f3e8fb", "🧠"],
  [/تمارين|تدريب|practi|exercis/i, "#d4a017", "#fff8dc", "⭐"],
];
function TaskCard({ s, lang, also }: { s: Extract<Step, { type: "say" }>; lang: "ar" | "en"; also?: string }) {
  const [, tone, bg, icon] = TASK_LOOK.find(([re]) => re.test(s.title ?? "")) ?? [/./, "#0f766e", "#e6f5f3", "📌"];
  const said = s.say ?? s.text;
  useEffect(() => { if (!isQuiet()) speak(also ? `${said} ${also}` : said, lang, also ? undefined : s.audio); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="relative overflow-hidden rounded-[28px] p-5 shadow-[0_10px_30px_rgba(15,23,42,.08)] md:p-7" style={{ background: `linear-gradient(135deg, ${bg}, #ffffff 70%)`, boxShadow: `inset 0 0 0 2px ${tone}33` }}>
      <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full opacity-20" style={{ background: tone }} />
      <div className="relative flex items-start gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-4xl shadow-md md:h-20 md:w-20 md:text-5xl" style={{ background: "#fff", boxShadow: `0 6px 0 ${tone}40` }}>
          {s.emoji ?? icon}
        </div>
        <div className="min-w-0 flex-1">
          {s.title && <span className="inline-block rounded-full px-3 py-1 text-sm font-extrabold text-white" style={{ background: tone }}>{s.title}</span>}
          <p dir="auto" className="mt-2 text-xl font-semibold leading-[1.9] text-ink md:text-2xl">{s.text.includes("/") ? <MathText text={s.text} /> : <Mixed text={s.text} />}</p>
        </div>
        <SpeakButton text={also ? `${said} ${also}` : said} lang={lang} audio={also ? undefined : s.audio} />
      </div>
    </div>
  );
}

function SayStep({ s, lang, onNext }: { s: Extract<Step, { type: "say" }>; lang: "ar" | "en"; onNext: () => void }) {
  useEffect(() => { if (!isQuiet()) speak(s.say ?? s.text, lang, s.audio); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-8 md:p-12">
      {s.art ? <Art name={s.art} className="mx-auto aspect-[8/5] max-w-2xl overflow-hidden rounded-2xl" /> : s.image ? <img src={s.image} alt="" className="mx-auto max-h-72 rounded-2xl object-contain" /> : s.emoji ? <p className="text-center text-8xl">{s.emoji}</p> : null}
      {s.title && <h3 className="display mt-6 text-center text-4xl">{s.title}</h3>}
      <div className="mt-6 flex items-start justify-center gap-4">
        <SpeakButton text={s.say ?? s.text} lang={lang} audio={s.audio} />
        <p dir="auto" className={isWordCard(s.text) ? "kv-font pt-1 text-5xl font-bold leading-[1.6] md:text-6xl" : "pt-1 text-2xl leading-[1.9] md:text-[1.7rem]"} style={{ "--kv-hi": "#ff3d8b" } as CSSProperties}>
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
