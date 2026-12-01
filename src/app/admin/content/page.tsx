import { requireProfile } from "@/lib/auth";
import { PageHead, SUBJECTS } from "@/components/AppShell";
import { LABS } from "@/labs/registry";
import { createContent, togglePublished } from "../actions";

const KIND: Record<string, string> = { lab: "مختبر", lesson: "درس", worksheet: "ورقة عمل", video: "فيديو" };

export default async function ContentPage() {
  const { supabase } = await requireProfile(["qaira_admin"]);
  const [{ data: items }, { data: map }] = await Promise.all([
    supabase.from("content_items").select("*").order("subject").order("title"),
    supabase.from("school_content").select("content_id"),
  ]);
  const schools = (id: string) => (map ?? []).filter((m) => m.content_id === id).length;
  return (
    <>
      <PageHead eyebrow="المكتبة" title="المحتوى" />
      <details className="mb-8 border border-line bg-white">
        <summary className="cursor-pointer px-5 py-4 text-sm">+ إضافة محتوى</summary>
        <form action={createContent} className="grid gap-4 border-t border-line p-5 sm:grid-cols-4">
          <label className="text-sm"><span className="text-slate">النوع</span>
            <select name="kind" className="field mt-1">{Object.entries(KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          </label>
          <label className="text-sm sm:col-span-2"><span className="text-slate">العنوان *</span><input name="title" required className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">المادة</span>
            <select name="subject" className="field mt-1">{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label className="text-sm"><span className="text-slate">من الصف</span><input name="grade_min" type="number" min={1} max={12} defaultValue={7} className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">إلى الصف</span><input name="grade_max" type="number" min={1} max={12} defaultValue={12} className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">المختبر التفاعلي (للنوع مختبر)</span>
            <select name="lab_slug" className="field mt-1"><option value="">—</option>{LABS.map((l) => <option key={l.slug} value={l.slug}>{l.title}</option>)}</select>
          </label>
          <label className="text-sm"><span className="text-slate">المدة (دقائق)</span><input name="minutes" type="number" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">ملخص</span><input name="summary" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">رابط (فيديو للتضمين أو ملف)</span><input name="url" dir="ltr" className="field mt-1" /></label>
          <label className="text-sm sm:col-span-4"><span className="text-slate">نص الدرس / ورقة العمل</span><textarea name="body" rows={6} className="field mt-1" /></label>
          <div><button className="btn btn-ink">حفظ</button></div>
        </form>
      </details>
      <div className="overflow-x-auto border border-line bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b border-line text-right text-xs text-slate">
            <th className="px-5 py-3 font-normal">العنوان</th><th className="px-3 py-3 font-normal">النوع</th><th className="px-3 py-3 font-normal">المادة</th>
            <th className="px-3 py-3 font-normal">الصفوف</th><th className="px-3 py-3 font-normal">مدارس</th><th className="px-3 py-3 font-normal">الحالة</th>
          </tr></thead>
          <tbody>
            {(items ?? []).map((c) => (
              <tr key={c.id} className="border-b border-line/60 last:border-0">
                <td className="px-5 py-3">{c.title}{c.is_public_sample && <span className="text-xs text-gold"> · عينة عامة</span>}</td>
                <td className="px-3 py-3">{KIND[c.kind]}</td><td className="px-3 py-3">{c.subject}</td>
                <td className="num px-3 py-3">{c.grade_min}–{c.grade_max}</td><td className="num px-3 py-3">{schools(c.id)}</td>
                <td className="px-3 py-3">
                  <form action={togglePublished}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="published" value={String(!c.published)} />
                    <button className={`text-xs ${c.published ? "text-ok" : "text-bad"}`}>{c.published ? "منشور" : "مخفي"}</button></form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
