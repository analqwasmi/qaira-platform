"use client";
/* The lesson's home: the lesson video first (a big cinema card), then «من حياتنا العملية», then every other part of the
 * lesson as a card in book order (explanation, practice, lab, song, recitation, quiz). A card opens its part; when the part
 * ends the child comes back here and the next card is lit. Parts open in order until the lesson is finished once. */
import type { ReactNode } from "react";
import { SpeakButton } from "./Question";
import { SetDefs, SetView, Classroom } from "./life/sets";
import { Person } from "./life/People";

export type MapPart = { title: string; icon: string; start: number; end: number; kinds: string[]; shots?: string[] };

const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const num = (n: number, lang: "ar" | "en") => n.toLocaleString(lang === "ar" ? "ar-EG" : "en");

/** what a card is called and how it looks, from the kinds of steps inside it */
function look(p: MapPart, lang: "ar" | "en"): { tag: string; tone: string; ring: string } {
  const has = (k: string) => p.kinds.includes(k);
  if (has("quiz")) return { tag: L(lang, "اختبار", "Quiz"), tone: "from-[#fff1e3] to-[#ffe0c2]", ring: "text-[#c25e00]" };
  if (has("lab")) return { tag: L(lang, "نشاط بيدك", "Hands-on"), tone: "from-[#e6f4ff] to-[#cfe6ff]", ring: "text-[#1d5fa8]" };
  if (has("song")) return { tag: L(lang, "نشيد", "Song"), tone: "from-[#fbe9ff] to-[#f1d2fb]", ring: "text-[#8a2fa8]" };
  if (has("quran")) return { tag: L(lang, "تلاوة", "Recitation"), tone: "from-[#eef7e9] to-[#d8edcc]", ring: "text-[#3f7a1f]" };
  if (p.kinds.every((k) => k === "question")) return { tag: L(lang, "تدريب", "Practice"), tone: "from-[#fff8dc] to-[#ffefb0]", ring: "text-[#8a6a00]" };
  /* after the lesson video every part is practice: a task with its questions, or an activity */
  if (has("question")) return { tag: L(lang, "تمرين", "Exercise"), tone: "from-[#fff8dc] to-[#ffefb0]", ring: "text-[#8a6a00]" };
  return { tag: L(lang, "نشاط", "Activity"), tone: "from-mint to-sage", ring: "text-green" };
}

function Thumb({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <SetDefs />
      {children}
    </svg>
  );
}

function State({ state, lang }: { state: "done" | "next" | "open" | "locked"; lang: "ar" | "en" }) {
  if (state === "done") return <span className="rounded-full bg-ok px-2.5 py-0.5 text-xs font-bold text-white">✓ {L(lang, "تمّ", "Done")}</span>;
  if (state === "next") return <span className="rounded-full bg-orange px-2.5 py-0.5 text-xs font-bold text-ink">▶ {L(lang, "التالي", "Next")}</span>;
  if (state === "locked") return <span className="text-sm" aria-label={L(lang, "مقفل", "Locked")}>🔒</span>;
  return null;
}

export default function LessonMap({ title, hello, lang, parts, done, next, unlocked, onOpen }: {
  title?: string; hello?: { text: string; say?: string; audio?: string }; lang: "ar" | "en";
  parts: MapPart[]; done: Set<number>; next: number; unlocked: boolean; onOpen: (part: number, shot?: number) => void;
}) {
  const video = parts.findIndex((p) => p.kinds[0] === "anim" || p.kinds[0] === "video" || p.kinds[0] === "film");
  const life = parts.findIndex((p) => p.kinds[0] === "life");
  /* the lesson video and the real-life film can always be watched, even when they come after the opening question */
  const state = (n: number) => (done.has(n) ? "done" : n === next ? "next" : unlocked || n < next || n === video || n === life ? "open" : "locked") as "done" | "next" | "open" | "locked";
  const rest = parts.map((_, n) => n).filter((n) => n !== video && n !== life);
  const pct = Math.round((done.size / Math.max(1, parts.length)) * 100);
  const open = (n: number, shot?: number) => { if (state(n) !== "locked") onOpen(n, shot); };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          {title && <h2 className="display text-3xl md:text-4xl">{title}</h2>}
          {hello && (
            <div className="mt-3 flex max-w-2xl items-start gap-3">
              <SpeakButton text={hello.say ?? hello.text} lang={lang} audio={hello.audio} />
              <p dir="auto" className="pt-1 text-lg leading-8 text-slate">{hello.text}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="h-2.5 w-36 overflow-hidden rounded-full bg-sage"><div className="h-full rounded-full bg-orange transition-all" style={{ width: `${pct}%` }} /></div>
          <span className="num text-sm text-slate">{num(done.size, lang)}/{num(parts.length, lang)}</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        {video >= 0 && (
          <button type="button" onClick={() => open(video)} disabled={state(video) === "locked"}
            className={`group relative aspect-video overflow-hidden rounded-3xl bg-forest text-start shadow-lg ring-2 transition hover:-translate-y-0.5 hover:shadow-2xl ${life >= 0 ? "md:col-span-3" : "md:col-span-5"} ${state(video) === "next" ? "ring-orange" : "ring-transparent"}`}>
            <Thumb>
              <Classroom v={0} t={0} />
              <rect x="606" y="126" width="708" height="418" rx="10" fill="#fdfcf8" />
              <Person who="girl" x={250} y={830} t={0} flip />
              <Person who="boy" x={400} y={830} t={0} pose="think" flip />
              <Person who="teacher" x={1440} y={830} t={0} pose="point" />
            </Thumb>
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute grid place-items-center px-[2%] text-center" style={{ left: "37.9%", width: "44.2%", top: "14%", height: "46.4%" }}>
              <p className="kv-font line-clamp-3 text-[clamp(.9rem,2.1vw,1.5rem)] font-extrabold leading-snug text-[#1d2b5c]">{parts[video].title.replace(/^(فيديو|Video)\s*:\s*/, "")}</p>
            </div>
            <span className="absolute left-1/2 top-[58%] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-orange text-2xl text-ink shadow-xl transition group-hover:scale-110 md:h-20 md:w-20">▶</span>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
              <div>
                <p className="text-xs font-semibold text-peach">🎬 {L(lang, "فيديو الدرس", "Lesson video")}</p>
                <p className="text-sm text-white/85">{parts[video].shots?.length ? L(lang, `${num(parts[video].shots!.length, lang)} مشاهد`, `${parts[video].shots!.length} scenes`) : ""}</p>
              </div>
              <State state={state(video)} lang={lang} />
            </div>
          </button>
        )}
        {life >= 0 && (
          <button type="button" onClick={() => open(life)} disabled={state(life) === "locked"}
            className={`group relative aspect-video overflow-hidden rounded-3xl bg-[#3b2a1a] text-start shadow-lg ring-2 transition hover:-translate-y-0.5 hover:shadow-2xl md:col-span-2 md:aspect-auto ${state(life) === "next" ? "ring-orange" : "ring-transparent"} ${state(life) === "locked" ? "opacity-70" : ""}`}>
            <Thumb>
              <SetView name="street" t={0} />
              <Person who="girl" x={470} y={790} t={0} pose="wave" />
              <Person who="boy" x={610} y={790} t={0} pose="cheer" />
              <Person who="dad" x={1000} y={790} t={0} pose="point" />
            </Thumb>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5" />
            <span className="absolute left-1/2 top-[42%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl text-ink shadow-xl transition group-hover:scale-110">▶</span>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-peach">🎞️ {L(lang, "من حياتنا العملية", "From our daily life")}</p>
                <p className="display truncate text-xl text-white md:text-2xl">{parts[life].title}</p>
              </div>
              <State state={state(life)} lang={lang} />
            </div>
          </button>
        )}
      </div>

      {video >= 0 && unlocked && parts[video].shots && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate">{L(lang, "اقفز لمشهد:", "Jump to a scene:")}</span>
          {parts[video].shots!.map((t, k) => (
            <button key={k} type="button" onClick={() => open(video, k)} className="max-w-[14rem] truncate rounded-full bg-mint px-2.5 py-1 hover:bg-gold-soft">{t}</button>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((n) => {
          const p = parts[n], st = state(n), lk = look(p, lang);
          const q = p.kinds.filter((x) => x === "question").length;
          return (
            <button key={n} type="button" onClick={() => open(n)} disabled={st === "locked"}
              className={`group relative flex min-h-[9.5rem] flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${lk.tone} p-5 text-start ring-2 transition hover:-translate-y-0.5 hover:shadow-xl ${st === "next" ? "shadow-lg ring-orange" : "ring-transparent"} ${st === "locked" ? "opacity-55 grayscale-[.4]" : ""}`}>
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/80 text-2xl shadow-sm">{p.icon}</span>
                <State state={st} lang={lang} />
              </div>
              <p className={`mt-3 text-xs font-bold ${lk.ring}`}>{lk.tag}</p>
              <p className="mt-1 line-clamp-2 text-lg font-bold leading-snug text-ink">{p.title}</p>
              {q > 0 && <p className="mt-auto pt-2 text-xs text-slate">{L(lang, q === 1 ? "سؤال واحد" : q === 2 ? "سؤالان" : q <= 10 ? `${num(q, lang)} أسئلة` : `${num(q, lang)} سؤالاً`, q === 1 ? "1 question" : `${q} questions`)}</p>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
