import Link from "next/link";
import { notFound } from "next/navigation";
import { requireProfile } from "@/lib/auth";
import { PageHead, Stat } from "@/components/AppShell";
import { updateSchool, setSchoolContent, createClassAdmin, deleteUser } from "../../actions";
import AddUsers from "./AddUsers";
import ResetPassword from "./ResetPassword";
import Branding from "./Branding";
import { BackArrow } from "@/components/ui";
import { roleLabel } from "@/components/AppShell";
import { ctitle, subj } from "@/app/portal/data";
import { getT } from "@/i18n/server";


export default async function SchoolAdminPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ q?: string; role?: string }> }) {
  const { id } = await params;
  const { q, role } = await searchParams;
  const { supabase } = await requireProfile(["qaira_admin"]);
  const { t, locale } = await getT();
  const { data: school } = await supabase.from("schools").select("*").eq("id", id).maybeSingle();
  if (!school) notFound();
  const [{ data: people }, { data: classes }, { data: content }, { data: mapped }, { count: attempts }] = await Promise.all([
    supabase.from("profiles").select("id, full_name, username, role, grade, created_at").eq("school_id", id).order("role").order("full_name"),
    supabase.from("classes").select("id, name, grade").eq("school_id", id).order("grade"),
    supabase.from("content_items").select("id, title, subject, kind, grade_min, grade_max, published").order("subject"),
    supabase.from("school_content").select("content_id").eq("school_id", id),
    supabase.from("attempts").select("id", { count: "exact", head: true }).eq("school_id", id),
  ]);
  const on = new Set((mapped ?? []).map((m) => m.content_id));
  const students = (people ?? []).filter((p) => p.role === "student");
  const list = (people ?? []).filter((p) => (!role || p.role === role) && (!q || p.full_name.includes(q) || (p.username ?? "").includes(q.toLowerCase())));

  return (
    <>
      <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><BackArrow /> {t("المدارس", "Schools")}</Link>
      <div className="mt-6"><PageHead eyebrow={school.city ?? t("مدرسة", "School")} title={school.name} /></div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label={t("الطلاب", "Students")} value={`${students.length} / ${school.seats}`} />
        <Stat label={t("المعلمون", "Teachers")} value={(people ?? []).filter((p) => p.role === "teacher").length} />
        <Stat label={t("الصفوف", "Classes")} value={classes?.length ?? 0} />
        <Stat label={t("محاولات", "Attempts")} value={attempts ?? 0} />
      </div>

      <section className="mt-12">
        <h2 className="text-lg">{t("هوية المدرسة في البوابة", "School identity in the portal")}</h2>
        <p className="mt-1 text-sm text-slate">{t("يرى طلاب المدرسة ومعلموها البوابة بهذا الشعار وهذه الألوان.", "Students and teachers at this school see the portal with this logo and these colours.")}</p>
        <Branding id={school.id} name={school.name} logo={school.logo_url ?? null} primary={school.brand_primary ?? null} accent={school.brand_accent ?? null} />
      </section>

      <section className="mt-12 grid gap-8 xl:grid-cols-2">
        <div>
          <h2 className="text-lg">{t("الاشتراك", "Subscription")}</h2>
          <form action={updateSchool} className="mt-4 grid gap-4 border border-line bg-white p-5 sm:grid-cols-2">
            <input type="hidden" name="id" value={school.id} />
            <label className="text-sm"><span className="text-slate">{t("الاسم", "Name")}</span><input name="name" defaultValue={school.name} className="field mt-1" /></label>
            <label className="text-sm"><span className="text-slate">{t("المدينة", "City")}</span><input name="city" defaultValue={school.city ?? ""} className="field mt-1" /></label>
            <label className="text-sm"><span className="text-slate">{t("الحالة", "Status")}</span>
              <select name="status" defaultValue={school.status} className="field mt-1">
                <option value="active">{t("فعّال", "Active")}</option><option value="paused">{t("موقوف", "Paused")}</option><option value="expired">{t("منتهٍ", "Expired")}</option>
              </select>
            </label>
            <label className="text-sm"><span className="text-slate">{t("المقاعد", "Seats")}</span><input name="seats" type="number" defaultValue={school.seats} className="field mt-1" /></label>
            <label className="text-sm"><span className="text-slate">{t("ينتهي في", "Ends on")}</span><input name="ends_on" type="date" defaultValue={school.ends_on ?? ""} className="field mt-1" /></label>
            <div className="self-end"><button className="btn btn-line w-full">{t("حفظ", "Save")}</button></div>
            {(school.contact_name || school.contact_email) && (
              <p className="text-xs text-slate sm:col-span-2">{t("المسؤول:", "Contact:")} {school.contact_name} {school.contact_email && <span dir="ltr">· {school.contact_email}</span>}</p>
            )}
          </form>
        </div>
        <div>
          <h2 className="text-lg">{t("المحتوى المفتوح للمدرسة", "Content open to this school")}</h2>
          <form action={setSchoolContent} className="mt-4 border border-line bg-white">
            <input type="hidden" name="school_id" value={school.id} />
            <ul className="max-h-72 divide-y divide-line overflow-y-auto">
              {(content ?? []).map((c) => (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-center gap-3 px-5 py-2.5 text-sm hover:bg-ivory">
                    <input type="checkbox" name="content" value={c.id} defaultChecked={on.has(c.id)} className="accent-[#121C2B]" />
                    <span className="flex-1">{ctitle(c, locale)}{!c.published && <span className="text-xs text-bad"> · {t("غير منشور", "unpublished")}</span>}</span>
                    <span className="text-xs text-slate">{subj(locale, c.subject)} · {c.grade_min}–{c.grade_max}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="border-t border-line p-4"><button className="btn btn-ink !py-2 text-sm">{t("حفظ المحتوى", "Save content")}</button></div>
          </form>
        </div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-lg">{t("الصفوف", "Classes")}</h2>
          <form action={createClassAdmin} className="flex gap-2">
            <input type="hidden" name="school_id" value={school.id} />
            <input name="name" required placeholder={t("العاشر - أ", "10-A")} className="field !py-1.5 text-sm" />
            <select name="grade" className="field !w-20 !py-1.5 text-sm">{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
            <button className="btn btn-line !py-1.5 text-sm">{t("إضافة", "Add")}</button>
          </form>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(classes ?? []).map((c) => <span key={c.id} className="border border-line bg-white px-3 py-1.5 text-sm">{c.name} <span className="text-xs text-slate">· {c.grade}</span></span>)}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-lg">{t("إضافة طلاب ومعلمين", "Add students & teachers")}</h2>
        <div className="mt-4"><AddUsers schoolId={school.id} classes={(classes ?? []).map((c) => c.name)} /></div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-lg">{t("الحسابات", "Accounts")} <span className="num text-sm text-slate">({people?.length ?? 0})</span></h2>
          <form className="flex gap-2">
            <input name="q" defaultValue={q} placeholder={t("بحث بالاسم أو المستخدم", "Search name or username")} className="field !py-1.5 text-sm" />
            <select name="role" defaultValue={role ?? ""} className="field !w-28 !py-1.5 text-sm">
              <option value="">{t("الكل", "All")}</option><option value="student">{t("طلاب", "Students")}</option><option value="teacher">{t("معلمون", "Teachers")}</option><option value="school_admin">{t("إدارة", "Admins")}</option>
            </select>
            <button className="btn btn-line !py-1.5 text-sm">{t("تصفية", "Filter")}</button>
          </form>
        </div>
        <div className="mt-4 overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead><tr className="border-b border-line text-start text-xs text-slate">
              <th className="px-5 py-3 text-start font-normal">{t("الاسم", "Name")}</th><th className="px-3 py-3 text-start font-normal">{t("المستخدم", "Username")}</th>
              <th className="px-3 py-3 text-start font-normal">{t("الدور", "Role")}</th><th className="px-3 py-3 text-start font-normal">{t("الصف", "Grade")}</th><th className="px-3 py-3" />
            </tr></thead>
            <tbody>
              {list.map((p) => (
                <tr key={p.id} className="border-b border-line/60 last:border-0">
                  <td className="px-5 py-2.5">{p.full_name}</td>
                  <td className="num px-3 py-2.5 text-slate">{p.username}</td>
                  <td className="px-3 py-2.5">{roleLabel(t, p.role)}</td>
                  <td className="num px-3 py-2.5">{p.grade ?? "—"}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center justify-end gap-4">
                      <ResetPassword id={p.id} />
                      <form action={deleteUser}><input type="hidden" name="id" value={p.id} /><input type="hidden" name="school_id" value={school.id} />
                        <button className="text-xs text-bad/70 hover:text-bad">{t("حذف", "Delete")}</button></form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
