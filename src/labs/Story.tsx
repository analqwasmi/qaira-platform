"use client";
import { useState } from "react";
import type { LabProps } from "./types";
import { useLocale, useT } from "@/i18n/client";
import type { Bi } from "@/i18n/shared";

type Choice = { label: Bi; ok: boolean; feedback: Bi };
type Scene = { place: Bi; text: Bi; question?: Bi; choices?: Choice[] };

const SCENES: Scene[] = [
  {
    place: { ar: "بغداد، سنة 830م", en: "Baghdad, 830 CE" },
    text: {
      ar: "تستيقظ على صوت النواعير على دجلة. اليوم أول يوم لك مساعداً للمترجمين في بيت الحكمة. يستقبلك الشيخ حنين عند الباب ويسألك ليختبرك قبل أن تدخل.",
      en: "You wake to the creak of waterwheels on the Tigris. Today is your first day as an assistant translator at the House of Wisdom. Master Hunayn meets you at the door and tests you before you may enter.",
    },
    question: { ar: "«في عهد أي دولة ازدهر بيت الحكمة؟»", en: "“Under which dynasty did the House of Wisdom flourish?”" },
    choices: [
      { label: { ar: "الدولة العباسية", en: "The Abbasids" }, ok: true, feedback: { ar: "صحيح. ازدهر في عهد الخلفاء العباسيين، وبلغ ذروته زمن المأمون.", en: "Correct. It flourished under the Abbasid caliphs, peaking in the reign of al-Ma’mun." } },
      { label: { ar: "الدولة الأموية", en: "The Umayyads" }, ok: false, feedback: { ar: "ليس تماماً. عاصمة الأمويين كانت دمشق، أما بغداد فأسسها العباسيون سنة 762م.", en: "Not quite. The Umayyad capital was Damascus; Baghdad was founded by the Abbasids in 762 CE." } },
      { label: { ar: "الدولة الفاطمية", en: "The Fatimids" }, ok: false, feedback: { ar: "لا. الفاطميون حكموا من القاهرة لاحقاً.", en: "No. The Fatimids ruled later, from Cairo." } },
    ],
  },
  {
    place: { ar: "قاعة الترجمة", en: "The translation hall" },
    text: {
      ar: "على الطاولات مخطوطات قديمة لأرسطو وجالينوس وإقليدس. يناولك حنين مخطوطة ويقول: «سنترجم هذه اليوم إلى العربية».",
      en: "The tables are covered in old manuscripts by Aristotle, Galen and Euclid. Hunayn hands you one: “We translate this into Arabic today.”",
    },
    question: { ar: "من أي لغة تُرجمت معظم هذه الكتب؟", en: "From which language were most of these works translated?" },
    choices: [
      { label: { ar: "اليونانية", en: "Greek" }, ok: true, feedback: { ar: "أحسنت. تُرجمت أعمال الفلسفة والطب والرياضيات اليونانية، أحياناً عبر السريانية.", en: "Well done. Greek works of philosophy, medicine and mathematics were translated, sometimes via Syriac." } },
      { label: { ar: "اللاتينية", en: "Latin" }, ok: false, feedback: { ar: "اللاتينية جاءت لاحقاً بالاتجاه المعاكس، حين ترجمت أوروبا الكتب العربية.", en: "Latin came later, in the other direction, when Europe translated Arabic books." } },
      { label: { ar: "الصينية", en: "Chinese" }, ok: false, feedback: { ar: "لا. لكن الصين قدّمت شيئاً آخر مهماً لهذه القاعة، ستعرفه بعد قليل.", en: "No — though China gave this hall something else vital, as you’ll soon see." } },
    ],
  },
  {
    place: { ar: "سوق الورّاقين", en: "The booksellers’ market" },
    text: {
      ar: "يرسلك حنين لشراء أوراق جديدة. في السوق، يخبرك الورّاق أن صناعة الورق وصلت إلى العالم الإسلامي من الشرق، وأن الورق أرخص بكثير من الرق.",
      en: "Hunayn sends you to buy fresh paper. In the market, the stationer explains that papermaking reached the Islamic world from the East, and paper is far cheaper than parchment.",
    },
    question: { ar: "عبر أي مدينة دخلت صناعة الورق إلى العالم الإسلامي؟", en: "Through which city did papermaking enter the Islamic world?" },
    choices: [
      { label: { ar: "سمرقند", en: "Samarkand" }, ok: true, feedback: { ar: "صحيح. انتشرت من سمرقند في القرن الثامن، ثم أُنشئت مصانع ورق في بغداد.", en: "Correct. It spread from Samarkand in the 8th century, and paper mills soon opened in Baghdad." } },
      { label: { ar: "قرطبة", en: "Córdoba" }, ok: false, feedback: { ar: "قرطبة اشتهرت بمكتباتها، لكن الورق وصلها لاحقاً من الشرق.", en: "Córdoba was famed for its libraries, but paper reached it later, from the East." } },
      { label: { ar: "القاهرة", en: "Cairo" }, ok: false, feedback: { ar: "لا. القاهرة تأسست بعد ذلك بأكثر من قرن.", en: "No. Cairo was founded more than a century later." } },
    ],
  },
  {
    place: { ar: "مكتب الخوارزمي", en: "Al-Khwarizmi’s study" },
    text: {
      ar: "في المساء تحمل الأوراق إلى عالم رياضيات يكتب كتاباً عن «الجبر والمقابلة». يبتسم ويقول إن اسم هذا العلم سيبقى بعده قروناً.",
      en: "In the evening you carry the paper to a mathematician writing a book on “al-jabr wa’l-muqabala”. He smiles: the name of this science will outlive him by centuries.",
    },
    question: { ar: "أي علم ارتبط اسمه بكتاب الخوارزمي؟", en: "Which field takes its name from al-Khwarizmi’s book?" },
    choices: [
      { label: { ar: "الجبر", en: "Algebra" }, ok: true, feedback: { ar: "بالضبط. ومن اسمه جاءت كلمة «خوارزمية» أيضاً.", en: "Exactly — and his own name gave us the word “algorithm”." } },
      { label: { ar: "الفلك", en: "Astronomy" }, ok: false, feedback: { ar: "كتب في الفلك أيضاً، لكن كلمة «الجبر» هي التي انتقلت إلى كل لغات العالم.", en: "He wrote on astronomy too, but it was “al-jabr” that passed into every language." } },
      { label: { ar: "الكيمياء", en: "Chemistry" }, ok: false, feedback: { ar: "الكيمياء ترتبط أكثر باسم جابر بن حيان.", en: "Chemistry is linked more with Jabir ibn Hayyan." } },
    ],
  },
  {
    place: { ar: "نهاية اليوم", en: "End of the day" },
    text: {
      ar: "تعود إلى بيتك ومعك صفحة ترجمتها بنفسك. لقد صرت جزءاً من حركة نقلت علوم العالم القديم وحفظتها للأجيال.",
      en: "You walk home with a page you translated yourself. You are now part of a movement that carried the ancient world’s knowledge forward for generations.",
    },
  },
];

export default function StoryLab({ onComplete }: LabProps) {
  const locale = useLocale();
  const t = useT();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [log, setLog] = useState<boolean[]>([]);
  const s = SCENES[i];
  const total = SCENES.filter((x) => x.choices).length;
  const last = i === SCENES.length - 1;

  const choose = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
    const ok = s.choices![k].ok;
    setLog((l) => [...l, ok]);
    if (ok) setScore((v) => v + 1);
  };
  const next = () => {
    const ni = i + 1;
    setI(ni); setPicked(null);
    if (ni === SCENES.length - 1) onComplete?.({ score: Math.round((score / total) * 100), data: { answers: log } });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <article className="relative overflow-hidden bg-night p-8 text-mist grid-night md:p-12">
        <div className="flex items-center justify-between text-xs text-mist/50">
          <span className="text-gold-soft">{s.place[locale]}</span>
          <span className="num">{i + 1} / {SCENES.length}</span>
        </div>
        <div className="mt-2 h-px bg-white/10"><div className="h-px bg-gold-soft transition-all" style={{ width: `${((i + 1) / SCENES.length) * 100}%` }} /></div>
        <p key={i} className="display rise mt-10 text-2xl leading-relaxed md:text-[1.9rem]">{s.text[locale]}</p>
        {s.question && <p className="mt-8 text-lg text-gold-soft">{s.question[locale]}</p>}
        {s.choices && (
          <div className="mt-6 grid gap-2">
            {s.choices.map((c, k) => {
              const state = picked === null ? "" : c.ok ? "border-gold-soft bg-gold-soft/10" : picked === k ? "border-[#e7a59c] bg-[#e7a59c]/10" : "opacity-40";
              return (
                <button key={k} onClick={() => choose(k)} disabled={picked !== null}
                  className={`border border-white/15 px-5 py-3.5 text-start transition hover:border-gold-soft ${state}`}>
                  {c.label[locale]}
                </button>
              );
            })}
          </div>
        )}
        {picked !== null && <p className="rise mt-6 leading-8 text-mist/80">{s.choices![picked].feedback[locale]}</p>}
        {(picked !== null || (!s.choices && !last)) && (
          <button onClick={next} className="btn btn-gold mt-8">{t("تابع القصة", "Continue")}</button>
        )}
        {last && (
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-sm text-mist/60">{t("نتيجتك", "Your score")}</p>
            <p className="display mt-1 text-5xl text-gold-soft"><span className="num">{score}</span> / <span className="num">{total}</span></p>
            <button onClick={() => { setI(0); setScore(0); setLog([]); setPicked(null); }} className="mt-6 text-sm text-mist/60 underline">{t("أعد القصة", "Restart the story")}</button>
          </div>
        )}
      </article>
      <aside className="space-y-5">
        <div className="border border-line bg-white p-6">
          <p className="text-sm text-gold">{t("كيف تعمل القصة", "How the story works")}</p>
          <p className="mt-3 text-sm leading-7 text-slate">{t("يعيش الطالب الحدث بدل أن يقرأه. كل قرار سؤال فهم، وكل إجابة تحمل تغذية راجعة تشرح السبب، والنتيجة تُحفظ لمعلمه.", "Students live the event instead of reading about it. Every decision is a comprehension check, every answer explains why, and the score is saved for the teacher.")}</p>
        </div>
        <div className="border border-line bg-white p-6">
          <p className="text-xs text-slate">{t("قراراتك", "Your decisions")}</p>
          <div className="mt-3 flex gap-2">
            {Array.from({ length: total }).map((_, k) => (
              <span key={k} className={`h-2 flex-1 ${log[k] === undefined ? "bg-bone" : log[k] ? "bg-ok" : "bg-bad/70"}`} />
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
