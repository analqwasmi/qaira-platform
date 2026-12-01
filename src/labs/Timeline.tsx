"use client";
import { useMemo, useState } from "react";
import type { LabProps } from "./types";
import { useLocale, useT } from "@/i18n/client";

const EVENTS = [
  { y: 622, ar: "الهجرة النبوية إلى المدينة", en: "The Hijra to Medina" },
  { y: 762, ar: "تأسيس مدينة بغداد", en: "Baghdad is founded" },
  { y: 830, ar: "ازدهار بيت الحكمة", en: "The House of Wisdom flourishes" },
  { y: 1187, ar: "معركة حطين", en: "The Battle of Hattin" },
  { y: 1453, ar: "فتح القسطنطينية", en: "The conquest of Constantinople" },
  { y: 1916, ar: "الثورة العربية الكبرى", en: "The Great Arab Revolt" },
  { y: 1946, ar: "استقلال الأردن", en: "Jordan’s independence" },
];

export default function TimelineLab({ onComplete }: LabProps) {
  const locale = useLocale();
  const t = useT();
  const shuffled = useMemo(() => [...EVENTS].sort(() => Math.random() - 0.5), []);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState<null | boolean[]>(null);
  const [tries, setTries] = useState(0);
  const placed = order.map((y) => EVENTS.find((e) => e.y === y)!);
  const pool = shuffled.filter((e) => !order.includes(e.y));

  const check = () => {
    const res = order.map((y, i) => y === [...EVENTS].sort((a, b) => a.y - b.y)[i].y);
    setChecked(res); const n = tries + 1; setTries(n);
    if (res.every(Boolean)) onComplete?.({ score: Math.max(40, 100 - (n - 1) * 15), data: { tries: n } });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="bg-night p-8 text-mist grid-night md:p-12">
        <p className="text-sm text-gold-soft">{t("رتّب الأحداث من الأقدم إلى الأحدث", "Order the events from earliest to latest")}</p>
        <ol className="relative mt-8 space-y-3 border-s border-white/15 ps-6">
          {Array.from({ length: EVENTS.length }).map((_, i) => {
            const e = placed[i];
            const st = checked?.[i];
            return (
              <li key={i} className="relative">
                <span className={`absolute -start-[1.85rem] top-4 h-2.5 w-2.5 rounded-full ${e ? (st === undefined ? "bg-gold-soft" : st ? "bg-[#7fc4a0]" : "bg-[#e7a59c]") : "bg-white/20"}`} />
                {e ? (
                  <button onClick={() => { if (checked?.every(Boolean)) return; setOrder(order.filter((y) => y !== e.y)); setChecked(null); }}
                    className={`flex w-full items-center justify-between border px-4 py-3 text-start ${st === false ? "border-[#e7a59c]/60" : "border-white/15"} hover:border-gold-soft`}>
                    <span>{e[locale]}</span>
                    {checked?.every(Boolean) && <span className="num text-sm text-gold-soft">{e.y}</span>}
                  </button>
                ) : (
                  <div className="border border-dashed border-white/10 px-4 py-3 text-sm text-mist/25"><span className="num">{i + 1}</span></div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <div className="space-y-5">
        <div className="border border-line bg-white p-6">
          {pool.length > 0 ? (
            <>
              <p className="text-xs text-slate">{t("اضغط على الحدث التالي في الترتيب", "Tap the next event in sequence")}</p>
              <div className="mt-4 grid gap-2">
                {pool.map((e) => (
                  <button key={e.y} onClick={() => { setOrder([...order, e.y]); setChecked(null); }} className="border border-line px-4 py-3 text-start text-sm transition hover:border-ink">{e[locale]}</button>
                ))}
              </div>
            </>
          ) : checked?.every(Boolean) ? (
            <p className="text-sm text-ok">{t(`ترتيب صحيح من المحاولة ${tries}.`, `Correct order on attempt ${tries}.`)}</p>
          ) : (
            <>
              <button className="btn btn-ink w-full" onClick={check}>{t("تحقق من الترتيب", "Check order")}</button>
              {checked && <p className="mt-3 text-sm text-bad">{t("بعض الأحداث في غير مكانها. اضغط عليها لإعادتها ثم رتّب من جديد.", "Some events are misplaced. Tap them to take them back, then reorder.")}</p>}
            </>
          )}
        </div>
        <div className="border border-line bg-white p-6">
          <p className="text-sm text-gold">{t("للمواد الحفظية", "For memory-heavy subjects")}</p>
          <p className="mt-3 text-sm leading-7 text-slate">{t("الخط الزمني يحوّل حفظ التواريخ إلى بناء صورة. نفس الفكرة تصلح للعصور الأدبية، ومراحل السيرة، وتسلسل أي أحداث.", "Timelines turn memorising dates into building a picture. The same format works for literary eras, biographies and any sequence of events.")}</p>
        </div>
      </div>
    </div>
  );
}
