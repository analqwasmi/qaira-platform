import { requireProfile } from "@/lib/auth";
import { PageHead, SUBJECTS, SUBJECT_EN } from "@/components/AppShell";
import { ctitle } from "@/app/portal/data";
import { LABS, FORMAT } from "@/labs/registry";
import { createContent, togglePublished } from "../actions";
import { getT } from "@/i18n/server";


export default async function ContentPage() {
  const { supabase } = await requireProfile(["qaira_admin"]);
  const { t, locale } = await getT();
  const KIND: Record<string, string> = { lab: t("تفاعلي (مختبر/قصة/حفظ)", "Interactive (lab/story/memory)"), lesson: t("درس", "Lesson"), worksheet: t("ورقة عمل", "Worksheet"), video: t("فيديو", "Video") };
  const S = (s: string) => (locale === "en" ? SUBJECT_EN[s] ?? s : s);
  const [{ data: items }, { data: map }] = await Promise.all([
    supabase.from("content_items").select("*").order("subject").order("title"),
    supabase.from("school_content").select("content_id"),
  ]);
  const schools = (id: string) => (map ?? []).filter((m) => m.content_id === id).length;
  return (
    <>
      <PageHead eyebrow={t("المكتبة", "Library")} title={t("المحتوى", "Content")} />
      <details className="mb-8 border border-line bg-white">
        <summary className="cursor-pointer px-5 py-4 text-sm">{t("+ إضافة محتوى", "+ Add content")}</summary>
        <form action={createContent} className="grid gap-4 border-t border-line p-5 sm:grid-cols-4">
          <label className="text-sm"><span className="text-slate">{t("النوع", "Type")}</span>
            <select name="kind" className="field mt-1">{Object.entries(KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          </label>
          <label className="text-sm sm:col-span-2"><span className="text-slate">{t("العنوان *", "Title *")}</span><input name="title" required className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">{t("المادة", "Subject")}</span>
            <select name="subject" className="field mt-1">{SUBJECTS.map((s) => <option key={s} value={s}>{S(s)}</option>)}</select>
          </label>
          <label className="text-sm"><span className="text-slate">{t("من الصف", "From grade")}</span><input name="grade_min" type="number" min={1} max={12} defaultValue={7} className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">{t("إلى الصف", "To grade")}</span><input name="grade_max" type="number" min={1} max={12} defaultValue={12} className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">{t("المحتوى التفاعلي (للنوع تفاعلي)", "Interactive item (type Interactive)")}</span>
            <select name="lab_slug" className="field mt-1"><option value="">—</option>{LABS.map((l) => <option key={l.slug} value={l.slug}>{FORMAT[l.format][locale]} · {l.title[locale]}</option>)}</select>
          </label>
          <label className="text-sm"><span className="text-slate">{t("المدة (دقائق)", "Duration (min)")}</span><input name="minutes" type="number" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("ملخص", "Summary")}</span><input name="summary" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("رابط (فيديو للتضمين أو ملف)", "Link (embeddable video or file)")}</span><input name="url" dir="ltr" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">{t("نص الدرس / ورقة العمل", "Lesson / worksheet text")}</span><textarea name="body" rows={6} className="field mt-1" /></label>
          <div><button className="btn btn-ink">{t("حفظ", "Save")}</button></div>
        </form>
      </details>
      <div className="overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b border-line text-start text-xs text-slate">
            <th className="px-5 py-3 text-start font-normal">{t("العنوان", "Title")}</th><th className="px-3 py-3 text-start font-normal">{t("النوع", "Type")}</th><th className="px-3 py-3 text-start font-normal">{t("المادة", "Subject")}</th>
            <th className="px-3 py-3 text-start font-normal">{t("الصفوف", "Grades")}</th><th className="px-3 py-3 text-start font-normal">{t("مدارس", "Schools")}</th><th className="px-3 py-3 text-start font-normal">{t("الحالة", "Status")}</th>
          </tr></thead>
          <tbody>
            {(items ?? []).map((c) => (
              <tr key={c.id} className="border-b border-line/60 last:border-0">
                <td className="px-5 py-3">{ctitle(c, locale)}{c.is_public_sample && <span className="text-xs text-gold"> · {t("عينة عامة", "public sample")}</span>}</td>
                <td className="px-3 py-3">{KIND[c.kind]}</td><td className="px-3 py-3">{S(c.subject)}</td>
                <td className="num px-3 py-3">{c.grade_min}–{c.grade_max}</td><td className="num px-3 py-3">{schools(c.id)}</td>
                <td className="px-3 py-3">
                  <form action={togglePublished}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="published" value={String(!c.published)} />
                    <button className={`text-xs ${c.published ? "text-ok" : "text-bad"}`}>{c.published ? t("منشور", "Published") : t("مخفي", "Hidden")}</button></form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
