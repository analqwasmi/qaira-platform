import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PageHead, SUBJECTS, SUBJECT_EN, Empty } from "@/components/AppShell";
import { ctitle, bySubjectUnit, type Content } from "@/app/portal/data";
import { LABS, FORMAT } from "@/labs/registry";
import { createContent, togglePublished } from "../actions";
import { getT } from "@/i18n/server";

type Row = Content & { published: boolean; is_public_sample: boolean };

export default async function ContentPage({ searchParams }: { searchParams: Promise<{ grade?: string; subject?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireProfile(["qaira_admin"]);
  const { t, locale } = await getT();
  const grade = Math.min(12, Math.max(1, Number(sp.grade) || 7));
  const subject = sp.subject && SUBJECTS.includes(sp.subject) ? sp.subject : "";
  const KIND: Record<string, string> = { lab: t("تفاعلي (مختبر/قصة/حفظ/خط زمني)", "Interactive (lab/story/memory/timeline)"), lesson: t("درس", "Lesson"), worksheet: t("ورقة عمل", "Worksheet"), video: t("فيديو", "Video") };
  const S = (s: string) => (locale === "en" ? SUBJECT_EN[s] ?? s : s);

  let q = supabase.from("content_items").select("*").lte("grade_min", grade).gte("grade_max", grade);
  if (subject) q = q.eq("subject", subject);
  const { data } = await q;
  const n = (v?: number | null) => v ?? 999;
  const items = ((data ?? []) as Row[]).sort((a, b) => a.subject.localeCompare(b.subject, "ar") || n(a.term) - n(b.term) || n(a.unit_no) - n(b.unit_no) || n(a.lesson_no) - n(b.lesson_no));
  const groups = bySubjectUnit(items);
  // Suggest the next lesson number in the selected subject
  const last = items.filter((c) => !subject || c.subject === subject).at(-1);

  return (
    <>
      <PageHead eyebrow={t("المنهاج الأردني", "Jordanian curriculum")} title={t("المحتوى", "Content")} />
      <p className="-mt-4 mb-8 max-w-2xl text-sm leading-7 text-slate">
        {t("المحتوى واحد لكل المدارس المشتركة. أضِفه بالترتيب: الصف ← المادة ← الوحدة ← الدرس، ويظهر تلقائياً لكل طالب في صفه فور نشره.", "Content is the same for every subscribed school. Add it in order — grade → subject → unit → lesson — and it appears automatically for every student in that grade once published.")}
      </p>

      <div className="mb-6 flex flex-wrap gap-1.5">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
          <Link key={g} href={`/admin/content?grade=${g}${subject ? `&subject=${encodeURIComponent(subject)}` : ""}`}
            className={`num grid h-9 min-w-9 place-items-center rounded-full border px-3 text-sm ${g === grade ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}>{g}</Link>
        ))}
      </div>
      <div className="mb-8 flex flex-wrap gap-1.5 text-sm">
        <Link href={`/admin/content?grade=${grade}`} className={`rounded-full border px-3 py-1.5 ${!subject ? "border-ink bg-ink text-paper" : "border-line bg-white"}`}>{t("كل المواد", "All subjects")}</Link>
        {SUBJECTS.map((s) => (
          <Link key={s} href={`/admin/content?grade=${grade}&subject=${encodeURIComponent(s)}`} className={`rounded-full border px-3 py-1.5 ${subject === s ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}>{S(s)}</Link>
        ))}
      </div>

      <details className="mb-10 rounded-xl border border-line bg-white" open={items.length === 0}>
        <summary className="cursor-pointer px-5 py-4 text-sm">{t(`+ إضافة درس للصف ${grade}`, `+ Add a lesson to grade ${grade}`)}</summary>
        <form action={createContent} className="grid gap-4 border-t border-line p-5 sm:grid-cols-4">
          <input type="hidden" name="grade" value={grade} />
          <label className="text-sm"><span className="text-slate">{t("المادة", "Subject")}</span>
            <select name="subject" defaultValue={subject || last?.subject || SUBJECTS[0]} className="field mt-1">{SUBJECTS.map((s) => <option key={s} value={s}>{S(s)}</option>)}</select>
          </label>
          <label className="text-sm"><span className="text-slate">{t("الفصل الدراسي", "Term")}</span>
            <select name="term" defaultValue={last?.term ?? 1} className="field mt-1"><option value="1">{t("الأول", "First")}</option><option value="2">{t("الثاني", "Second")}</option></select>
          </label>
          <label className="text-sm"><span className="text-slate">{t("رقم الوحدة", "Unit no.")}</span><input name="unit_no" type="number" min={1} defaultValue={last?.unit_no ?? 1} className="field num mt-1" /></label>
          <label className="text-sm"><span className="text-slate">{t("رقم الدرس", "Lesson no.")}</span><input name="lesson_no" type="number" min={1} defaultValue={(last?.lesson_no ?? 0) + 1} className="field num mt-1" /></label>
          <label className="text-sm sm:col-span-2"><span className="text-slate">{t("عنوان الوحدة", "Unit title")}</span><input name="unit_title" defaultValue={last?.unit_title ?? ""} className="field mt-1" /></label>
          <label className="text-sm sm:col-span-2"><span className="text-slate">{t("عنوان الدرس *", "Lesson title *")}</span><input name="title" required className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">{t("النوع", "Type")}</span>
            <select name="kind" className="field mt-1">{Object.entries(KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          </label>
          <label className="text-sm sm:col-span-2"><span className="text-slate">{t("المحتوى التفاعلي (للنوع تفاعلي)", "Interactive item (type Interactive)")}</span>
            <select name="lab_slug" className="field mt-1"><option value="">—</option>{LABS.map((l) => <option key={l.slug} value={l.slug}>{FORMAT[l.format][locale]} · {l.title[locale]}</option>)}</select>
          </label>
          <label className="text-sm"><span className="text-slate">{t("المدة (دقائق)", "Duration (min)")}</span><input name="minutes" type="number" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("ملخص", "Summary")}</span><input name="summary" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("رابط (فيديو للتضمين أو ملف)", "Link (embeddable video or file)")}</span><input name="url" dir="ltr" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("نص الدرس / ورقة العمل", "Lesson / worksheet text")}</span><textarea name="body" rows={4} className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("الدرس التفاعلي (JSON): شرح مسموع، فيديو بوقفات، أسئلة، اختبار", "Interactive lesson (JSON): narration, video with stops, questions, quiz")}</span>
            <textarea name="lesson" rows={6} dir="ltr" placeholder='{"v":1,"lang":"ar","steps":[...]}' className="field num mt-1 text-xs" /></label>
          <label className="flex items-center gap-2 text-sm sm:col-span-3"><input type="checkbox" name="published" defaultChecked /> {t("انشره للطلاب فوراً", "Publish to students now")}</label>
          <div className="sm:text-end"><button className="btn btn-ink">{t("حفظ الدرس", "Save lesson")}</button></div>
        </form>
      </details>

      {groups.length === 0 ? (
        <Empty>{t(`لا يوجد محتوى للصف ${grade} بعد.`, `No content for grade ${grade} yet.`)}</Empty>
      ) : (
        <div className="space-y-10">
          {groups.map((g) => (
            <div key={g.subject}>
              <h2 className="display border-b border-line pb-2 text-2xl">{S(g.subject)}</h2>
              <div className="mt-4 space-y-4">
                {g.units.map((u) => (
                  <div key={u.key} className="overflow-hidden rounded-xl border border-line bg-white">
                    <p className="border-b border-line bg-mint px-5 py-2.5 text-sm">
                      {u.no ? t(`الوحدة ${u.no}`, `Unit ${u.no}`) : t("بدون وحدة", "No unit")}{u.title ? `: ${u.title}` : ""}
                      {u.term && <span className="text-xs text-slate"> · {t(`الفصل ${u.term === 1 ? "الأول" : "الثاني"}`, `Term ${u.term}`)}</span>}
                    </p>
                    <ul className="divide-y divide-line text-sm">
                      {(u.items as Row[]).map((c) => (
                        <li key={c.id} className="flex items-center gap-4 px-5 py-3">
                          <span className="num w-6 text-slate">{c.lesson_no ?? "–"}</span>
                          <span className="min-w-0 flex-1">{ctitle(c, locale)} <span className="text-xs text-slate">· {KIND[c.kind]?.split(" (")[0]}{c.grade_min !== c.grade_max ? ` · ${c.grade_min}–${c.grade_max}` : ""}</span>{c.is_public_sample && <span className="text-xs text-green"> · {t("عينة عامة", "public sample")}</span>}</span>
                          <form action={togglePublished}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="published" value={String(!c.published)} />
                            <button className={`text-xs ${c.published ? "text-ok" : "text-bad"}`}>{c.published ? t("منشور", "Published") : t("مخفي", "Hidden")}</button></form>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
