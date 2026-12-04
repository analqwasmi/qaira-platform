"use client";
import { useEffect, useState } from "react";
import LessonPlayer from "../LessonPlayer";
import type { LabProps } from "@/labs/types";
import type { Lesson } from "../schema";

/** A textbook's lessons as a browsable book: the index (فهرس) by unit with progress, and each lesson in book order.
 *  The open lesson lives in the URL hash (#u0-l3) so back/forward and shared links land on it. Used by every subject. */
export type BookLesson = { unit: number; unitTitle: string; no: number; title: string; slug: string; pages?: string; summary?: string; lesson: Lesson };
export type BookMeta = { id: string; subtitle: string; unitPages?: Record<number, string>; kindOf?: (l: BookLesson) => { icon: string; label: string } };

const UNIT_COLOR = ["#ff9f1c", "#ff6b9a", "#2f9bff", "#3ec7a6", "#9b5de5", "#e85d04"];
const keyOf = (l: BookLesson) => `u${l.unit}-l${l.no}`;
const unitName = (u: number, t: string) => (u === 0 ? `الوحدة التمهيدية: ${t}` : `الوحدة ${u}: ${t}`);

export default function Book({ lessons, meta, onComplete }: { lessons: BookLesson[]; meta: BookMeta } & LabProps) {
  const DONE_KEY = `qaira-done:${meta.id}`;
  const read = (): Set<string> => { try { return new Set(JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]")); } catch { return new Set(); } };
  const [open, setOpen] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => {
    setDone(read());
    const sync = () => { const h = location.hash.slice(1); setOpen(lessons.some((l) => keyOf(l) === h) ? h : null); };
    sync(); window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (k: string | null) => {
    if (k) location.hash = k; else history.pushState(null, "", location.pathname + location.search);
    setOpen(k); document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const markDone = (k: string) => { const s = read(); s.add(k); try { localStorage.setItem(DONE_KEY, JSON.stringify([...s])); } catch { /* private mode */ } setDone(new Set(s)); };
  const units = [...new Map(lessons.map((l) => [l.unit, l.unitTitle])).entries()];
  const idx = lessons.findIndex((l) => keyOf(l) === open), cur = idx >= 0 ? lessons[idx] : null;
  const color = (u: number) => UNIT_COLOR[u % UNIT_COLOR.length];

  if (cur) {
    const prev = lessons[idx - 1], next = lessons[idx + 1];
    return (
      <div id="book" dir="rtl" className="scroll-mt-24">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          <button type="button" onClick={() => go(null)} className="rounded-full border-2 border-ink bg-ink px-4 py-1.5 font-semibold text-paper">📑 فهرس الكتاب</button>
          <span className="text-slate">›</span>
          <span className="rounded-full px-3 py-1.5 font-semibold text-white" style={{ background: color(cur.unit) }}>{unitName(cur.unit, cur.unitTitle)}</span>
          <span className="text-slate">›</span>
          <span className="font-semibold">{cur.title}</span>
          {cur.pages && <span className="text-slate">(كتاب الطالب ص {cur.pages})</span>}
        </nav>
        <LessonPlayer key={open} lessonKey={`${meta.id}:${open}`} lesson={cur.lesson} onComplete={(r) => { markDone(open!); onComplete?.(r); }} />
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6">
          {prev ? <button type="button" onClick={() => go(keyOf(prev))} className="btn btn-line">→ الدرس السابق: {prev.title}</button> : <span />}
          {next && <button type="button" onClick={() => go(keyOf(next))} className="btn btn-line">الدرس التالي: {next.title} ←</button>}
        </div>
      </div>
    );
  }
  const total = lessons.length, nDone = lessons.filter((l) => done.has(keyOf(l))).length, resume = lessons.find((l) => !done.has(keyOf(l)));
  return (
    <div id="book" dir="rtl" className="scroll-mt-24">
      <header className="mb-8 rounded-3xl bg-white p-6 ring-1 ring-line md:p-8">
        <p className="text-sm text-slate">{meta.subtitle}</p>
        <h2 className="display mt-1 text-4xl">فهرس الكتاب</h2>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <div className="h-3 min-w-48 flex-1 overflow-hidden rounded-full bg-bone"><div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(nDone / total) * 100}%` }} /></div>
          <span className="text-sm text-slate">أنهيت {nDone} من {total} درساً</span>
          {resume && <button type="button" onClick={() => go(keyOf(resume))} className="btn btn-gold !py-2">{nDone ? "تابع من حيث توقّفت" : "ابدأ من أوّل درس"} ←</button>}
        </div>
      </header>
      <div className="grid gap-6 lg:grid-cols-2">
        {units.map(([u, t]) => {
          const ls = lessons.filter((l) => l.unit === u), ud = ls.filter((l) => done.has(keyOf(l))).length;
          return (
            <section key={u} className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
              <div className="flex items-center gap-4 px-6 py-4 text-white" style={{ background: color(u) }}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/25 text-2xl font-bold">{u}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{unitName(u, t)}</h3>
                  <p className="text-sm opacity-90">{meta.unitPages?.[u] ? `كتاب الطالب ص ${meta.unitPages[u]} · ` : ""}{ls.length} دروس · أنهيت {ud}</p>
                </div>
              </div>
              <ol className="divide-y divide-line">
                {ls.map((l) => {
                  const k = keyOf(l), kd = meta.kindOf?.(l) ?? { icon: "📘", label: "درس" }, ok = done.has(k);
                  return (
                    <li key={k}>
                      <a href={`#${k}`} onClick={(e) => { e.preventDefault(); go(k); }} className="flex items-center gap-3 px-6 py-3 transition hover:bg-paper">
                        <span className="w-6 text-center text-sm text-slate">{l.no}</span>
                        <span className="text-xl" aria-hidden>{kd.icon}</span>
                        <span className="flex-1"><span className="block font-semibold">{l.title}</span><span className="text-xs text-slate">{l.summary ?? kd.label}</span></span>
                        {ok ? <span className="rounded-full bg-[#3ec7a6] px-2.5 py-0.5 text-xs font-bold text-white">✓ أنهيته</span> : <span className="text-slate" aria-hidden>←</span>}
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
