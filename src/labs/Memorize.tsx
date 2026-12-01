"use client";
import { useMemo, useState } from "react";
import type { LabProps } from "./types";
import { useLocale, useT } from "@/i18n/client";

const TEXT = {
  ar: {
    title: "أبو الطيب المتنبي",
    lines: [
      "الخَيلُ وَاللَيلُ وَالبَيداءُ تَعرِفُني",
      "وَالسَيفُ وَالرُمحُ وَالقِرطاسُ وَالقَلَمُ",
      "صَحِبتُ في الفَلَواتِ الوَحشَ مُنفَرِداً",
      "حَتّى تَعَجَّبَ مِنّي القورُ وَالأَكَمُ",
    ],
  },
  en: {
    title: "William Shakespeare, Sonnet 18",
    lines: [
      "Shall I compare thee to a summer’s day?",
      "Thou art more lovely and more temperate:",
      "Rough winds do shake the darling buds of May,",
      "And summer’s lease hath all too short a date.",
    ],
  },
};
const LEVELS = [0, 0.35, 0.7, 1];
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 2 ** 32; };

export default function MemorizeLab({ onComplete }: LabProps) {
  const locale = useLocale();
  const t = useT();
  const { lines, title } = TEXT[locale];
  const words = useMemo(() => lines.map((l, li) => l.split(" ").map((w, wi) => ({ w, key: `${li}-${wi}`, r: hash(`${li}-${wi}-${w}`) }))), [lines]);
  const flat = words.flat();
  const [level, setLevel] = useState(0);
  const [filled, setFilled] = useState<Set<string>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const cutoff = useMemo(() => { const rs = flat.map((x) => x.r).sort((a, b) => a - b); const n = Math.round(rs.length * LEVELS[level]); return n === 0 ? -1 : rs[n - 1]; }, [flat, level]);
  const hidden = (x: { r: number }) => x.r <= cutoff;
  const blanks = flat.filter((x) => hidden(x) && !filled.has(x.key));
  const active = blanks[0];
  const options = useMemo(() => {
    if (!active) return [];
    const pool = [...new Set(flat.map((x) => x.w).filter((w) => w !== active.w))].sort((a, b) => hash(a + active.key) - hash(b + active.key)).slice(0, 3);
    return [...pool, active.w].sort((a, b) => hash(a + "o" + active.key) - hash(b + "o" + active.key));
  }, [active, flat]);

  const pick = (w: string) => {
    if (!active) return;
    if (w === active.w) { setFilled((f) => new Set(f).add(active.key)); setWrong(null); }
    else { setMistakes((m) => m + 1); setWrong(w); }
  };
  const nextLevel = () => {
    if (level === LEVELS.length - 1) {
      setDone(true);
      onComplete?.({ score: Math.max(40, 100 - mistakes * 5), data: { mistakes } });
      return;
    }
    setLevel(level + 1); setFilled(new Set()); setWrong(null);
  };
  const stageName = [t("اقرأ", "Read"), t("أكمل الفراغات", "Fill some gaps"), t("أكمل أكثر", "Fill most gaps"), t("من الذاكرة", "From memory")];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="bg-night p-8 text-mist grid-night md:p-12">
        <div className="flex flex-wrap gap-2">
          {stageName.map((n, k) => (
            <span key={n} className={`border px-3 py-1 text-xs ${k === level ? "border-gold-soft text-gold-soft" : k < level ? "border-white/20 text-mist/60" : "border-white/10 text-mist/30"}`}>
              <span className="num">{k + 1}</span> · {n}
            </span>
          ))}
        </div>
        <div className={`mt-10 space-y-5 ${locale === "ar" ? "text-center" : ""}`}>
          {words.map((line, li) => (
            <p key={li} className="display text-2xl leading-loose md:text-[2rem]">
              {line.map((x) => {
                const isHidden = hidden(x) && !filled.has(x.key);
                const isActive = active?.key === x.key;
                return (
                  <span key={x.key} className="inline-block px-1">
                    {isHidden ? (
                      <span className={`inline-block min-w-[3.5rem] border-b-2 text-transparent ${isActive ? "border-gold-soft" : "border-white/25"}`}>{x.w}</span>
                    ) : (
                      <span className={hidden(x) ? "text-gold-soft" : ""}>{x.w}</span>
                    )}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-mist/40">{title}</p>
      </div>

      <div className="space-y-5">
        <div className="border border-line bg-white p-6">
          {done ? (
            <>
              <p className="text-sm text-ok">{t("حفظت الأبيات كاملة.", "You’ve memorised the full passage.")}</p>
              <p className="display mt-2 text-4xl"><span className="num">{Math.max(40, 100 - mistakes * 5)}</span></p>
              <button className="mt-4 text-sm text-slate underline" onClick={() => { setLevel(0); setFilled(new Set()); setMistakes(0); setDone(false); }}>{t("ابدأ من جديد", "Start again")}</button>
            </>
          ) : level === 0 ? (
            <>
              <p className="text-sm leading-7 text-slate">{t("اقرأ الأبيات بصوت عالٍ مرتين، ثم انتقل. في كل مرحلة تختفي كلمات أكثر حتى تكتبها كلها من ذاكرتك.", "Read the lines aloud twice, then continue. Each stage hides more words until you recall all of them.")}</p>
              <button className="btn btn-ink mt-5 w-full" onClick={nextLevel}>{t("أنا جاهز", "I’m ready")}</button>
            </>
          ) : active ? (
            <>
              <p className="text-sm text-slate">{t("اختر الكلمة المفقودة المضيئة", "Choose the highlighted missing word")}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {options.map((w) => (
                  <button key={w} onClick={() => pick(w)} className={`display border px-3 py-3 text-lg transition hover:border-ink ${wrong === w ? "border-bad text-bad" : "border-line"}`}>{w}</button>
                ))}
              </div>
              <p className="num mt-4 text-xs text-slate">{t("متبقٍ", "Remaining")}: {blanks.length} · {t("أخطاء", "Mistakes")}: {mistakes}</p>
            </>
          ) : (
            <>
              <p className="text-sm text-ok">{t("أحسنت، المرحلة مكتملة.", "Stage complete.")}</p>
              <button className="btn btn-ink mt-5 w-full" onClick={nextLevel}>{level === LEVELS.length - 1 ? t("إنهاء", "Finish") : t("المرحلة التالية", "Next stage")}</button>
            </>
          )}
        </div>
        <div className="border border-line bg-white p-6">
          <p className="text-sm text-gold">{t("لماذا ينجح", "Why it works")}</p>
          <p className="mt-3 text-sm leading-7 text-slate">{t("الاسترجاع المتدرج من الذاكرة أقوى من إعادة القراءة. يصلح للشعر والنصوص والتعريفات والمفردات وكل ما يُحفظ.", "Gradual retrieval beats re-reading. It works for poetry, texts, definitions, vocabulary — anything that must be memorised.")}</p>
        </div>
      </div>
    </div>
  );
}
