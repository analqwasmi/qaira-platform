"use client";
import { useEffect, useMemo, useState } from "react";
import LessonPlayer from "../LessonPlayer";
import { HlProvider } from "../Hl";
import type { LabProps } from "@/labs/types";
import { G1AR_T1, type G1Lesson } from "./g1ar-t1";
import SONGS from "../../../content/grade1-arabic-t1/songs.json";
import type { Lesson, Step } from "../schema";

/** Grade 1 · العربية لغتي · term 1: the book's index (فهرس) by unit, and each lesson in book order.
 *  The open lesson lives in the URL hash (#u2-l3), so back/forward and shared links land on the same lesson. */
const UNITS = [...new Map(G1AR_T1.map((l) => [l.unit, l.unitTitle])).entries()];
const PAGES: Record<number, string> = { 1: "٨–٢٩", 2: "٣٢–٦٣", 3: "٦٦–٩٧", 4: "١٠٠–١٣١", 5: "١٣٤–١٥٨" };
const UNIT_COLOR = ["#ff6b9a", "#2f9bff", "#3ec7a6", "#9b5de5", "#ff9f1c"];
const AR_NUM = (n: number) => n.toLocaleString("ar-EG");
const keyOf = (l: G1Lesson) => `u${l.unit}-l${l.no}`;
const DONE_KEY = "qaira-done:g1ar-t1";
/** The letter each lesson teaches (by the end of its slug): its text colors that letter in every word. */
const LETTERS: Record<string, string> = {
  alif: "اى", "u1-04-waw": "و", yaa: "ي", baa: "ب", mim: "م", lam: "ل", dal: "د", nun: "ن", raa: "ر", sin: "س",
  fa: "ف", sad: "ص", qaf: "ق", ha: "ح", zay: "ز", ta: "ت", "ta-marbuta": "ة", shin: "ش", taa: "ط", jim: "ج",
  dad: "ض", ain: "ع", kaf: "ك", "u5-07-waw": "و", ya: "ي",
};
type SongData = { kind: "lesson" | "unit"; lesson: string; title: string; bpm: number; lines: { t: string; chorus?: boolean }[]; audio?: string; times?: number[] };
const songStep = (x: SongData): Step => ({ type: "song", title: x.title, kind: x.kind, lines: x.lines, bpm: x.bpm, audio: x.audio, times: x.times });
/** Each lesson opens with its song; a unit's last lesson ends with the unit song that reviews the whole unit. */
function withSongs(l: G1Lesson): Lesson {
  const songs = Object.values(SONGS as Record<string, SongData>).filter((x) => x.lesson === l.slug);
  const open = songs.find((x) => x.kind === "lesson"), unit = songs.find((x) => x.kind === "unit");
  const steps = [...(open ? [songStep(open)] : []), ...l.lesson.steps];
  if (unit) steps.splice(steps.length - 1, 0, songStep(unit)); // before the closing card
  return { ...l.lesson, steps };
}
const lettersOf = (slug: string) => LETTERS[slug] ?? LETTERS[slug.replace(/^u\d-\d\d-/, "")];

function kindOf(title: string): { icon: string; label: string } {
  if (title.startsWith("أستمع")) return { icon: "🎧", label: "استماع" };
  if (title.startsWith("أتحدّث")) return { icon: "🗣️", label: "تحدّث" };
  if (title.startsWith("أنشد")) return { icon: "🎵", label: "نشيد" };
  if (title.includes("تنوين") || title.includes("الحركات")) return { icon: "✨", label: "حركات وتنوين" };
  if (title.includes("هيا نلعب") || title.includes("بطاقة خروج")) return { icon: "🎲", label: "مراجعة الوحدة" };
  if (title.includes("حرف")) return { icon: "🔤", label: "حرف" };
  return { icon: "📘", label: "درس" };
}

function readDone(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]")); } catch { return new Set(); }
}

export default function G1ArabicBook(p: LabProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    setDone(readDone());
    const sync = () => { const h = location.hash.slice(1); setOpen(G1AR_T1.some((l) => keyOf(l) === h) ? h : null); };
    sync(); window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = (k: string | null) => {
    if (k) location.hash = k; else history.pushState(null, "", location.pathname + location.search);
    setOpen(k);
    document.getElementById("g1-book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const markDone = (k: string) => {
    const s = readDone(); s.add(k);
    try { localStorage.setItem(DONE_KEY, JSON.stringify([...s])); } catch { /* private mode */ }
    setDone(new Set(s));
  };

  const idx = G1AR_T1.findIndex((l) => keyOf(l) === open);
  const cur = idx >= 0 ? G1AR_T1[idx] : null;
  const curLesson = useMemo(() => (cur ? withSongs(cur) : null), [cur]);

  if (cur) {
    const prev = G1AR_T1[idx - 1], next = G1AR_T1[idx + 1];
    return (
      <div id="g1-book" dir="rtl" className="scroll-mt-24">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          <button type="button" onClick={() => go(null)} className="rounded-full border-2 border-ink bg-ink px-4 py-1.5 font-semibold text-paper">📑 فهرس الكتاب</button>
          <span className="text-slate">›</span>
          <span className="rounded-full px-3 py-1.5 font-semibold text-white" style={{ background: UNIT_COLOR[(cur.unit - 1) % 5] }}>الوحدة {AR_NUM(cur.unit)}: {cur.unitTitle}</span>
          <span className="text-slate">›</span>
          <span className="font-semibold">{cur.title}</span>
        </nav>
        <HlProvider letters={lettersOf(cur.slug)}>
          <LessonPlayer key={open} lessonKey={`g1ar-t1:${open}`} lesson={curLesson!}
            onComplete={(r) => { markDone(open!); p.onComplete?.(r); }} />
        </HlProvider>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
          {prev ? <button type="button" onClick={() => go(keyOf(prev))} className="btn btn-line">→ الدرس السابق: {prev.title}</button> : <span />}
          {next && <button type="button" onClick={() => go(keyOf(next))} className="btn btn-line">الدرس التالي: {next.title} ←</button>}
        </div>
      </div>
    );
  }

  const total = G1AR_T1.length, nDone = G1AR_T1.filter((l) => done.has(keyOf(l))).length;
  const resume = G1AR_T1.find((l) => !done.has(keyOf(l)));
  return (
    <div id="g1-book" dir="rtl" className="scroll-mt-24">
      <header className="mb-8 rounded-3xl bg-white p-6 ring-1 ring-line md:p-8">
        <p className="text-sm text-slate">الصفّ الأوّل · العربيّة لغتي · الفصل الدراسيّ الأوّل</p>
        <h2 className="display mt-1 text-4xl">فهرس الكتاب</h2>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <div className="h-3 min-w-48 flex-1 overflow-hidden rounded-full bg-bone">
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(nDone / total) * 100}%` }} />
          </div>
          <span className="num text-sm text-slate">أنهيت {AR_NUM(nDone)} من {AR_NUM(total)} درساً</span>
          {resume && <button type="button" onClick={() => go(keyOf(resume))} className="btn btn-gold !py-2">{nDone ? "تابع من حيث توقّفت" : "ابدأ من أوّل درس"} ←</button>}
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        {UNITS.map(([u, t]) => {
          const ls = G1AR_T1.filter((l) => l.unit === u), c = UNIT_COLOR[(u - 1) % 5];
          const ud = ls.filter((l) => done.has(keyOf(l))).length;
          return (
            <section key={u} className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
              <div className="flex items-center gap-4 px-6 py-4 text-white" style={{ background: c }}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/25 text-2xl font-bold">{AR_NUM(u)}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">الوحدة {AR_NUM(u)}: {t}</h3>
                  <p className="text-sm opacity-90">كتاب الطالب ص {PAGES[u]} · {AR_NUM(ls.length)} دروس · أنهيت {AR_NUM(ud)}</p>
                </div>
              </div>
              <ol className="divide-y divide-line">
                {ls.map((l) => {
                  const k = keyOf(l), kd = kindOf(l.title), ok = done.has(k);
                  return (
                    <li key={k}>
                      <a href={`#${k}`} onClick={(e) => { e.preventDefault(); go(k); }} aria-label={l.title}
                        className="flex items-center gap-3 px-6 py-3 transition hover:bg-paper">
                        <span className="num w-6 text-center text-sm text-slate">{AR_NUM(l.no)}</span>
                        <span className="text-xl" aria-hidden>{kd.icon}</span>
                        <span className="flex-1">
                          <span className="block font-semibold">{l.title}</span>
                          <span className="text-xs text-slate">{kd.label}</span>
                        </span>
                        {ok ? <span className="rounded-full bg-[#3ec7a6] px-2.5 py-0.5 text-xs font-bold text-white">✓ أنهيته</span>
                          : <span className="text-slate" aria-hidden>←</span>}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
