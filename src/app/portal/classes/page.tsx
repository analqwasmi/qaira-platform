import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PageHead, Empty } from "@/components/AppShell";
import { createClass, addMember, removeMember } from "./actions";
import { getT } from "@/i18n/server";

export default async function ClassesPage() {
  const { supabase, profile } = await requireProfile(["school_admin"]);
  const { t } = await getT();
  const sid = profile.school_id!;
  const [{ data: classes }, { data: people }, { data: members }] = await Promise.all([
    supabase.from("classes").select("id, name, grade").eq("school_id", sid).order("grade").order("name"),
    supabase.from("profiles").select("id, full_name, username, role, grade").eq("school_id", sid).in("role", ["student", "teacher"]).order("full_name"),
    supabase.from("class_members").select("class_id, profile_id"),
  ]);
  const P = new Map((people ?? []).map((p) => [p.id, p]));
  return (
    <>
      <PageHead eyebrow={t("إدارة المدرسة", "School admin")} title={t("الصفوف والطلاب", "Classes & students")} />
      <form action={createClass} className="mb-10 flex flex-wrap items-end gap-3 border border-line bg-white p-5">
        <label className="text-sm"><span className="text-slate">{t("اسم الشعبة", "Section name")}</span><input name="name" required placeholder={t("العاشر - أ", "10-A")} className="field mt-1" /></label>
        <label className="text-sm"><span className="text-slate">{t("الصف", "Grade")}</span>
          <select name="grade" className="field mt-1">{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
        </label>
        <button className="btn btn-ink">{t("إنشاء صف", "Create class")}</button>
      </form>
      {(classes ?? []).length === 0 ? <Empty>{t("لا توجد صفوف بعد.", "No classes yet.")}</Empty> : (
        <div className="space-y-6">
          {(classes ?? []).map((c) => {
            const inClass = (members ?? []).filter((m) => m.class_id === c.id).map((m) => P.get(m.profile_id)).filter(Boolean);
            const ids = new Set(inClass.map((p) => p!.id));
            const candidates = (people ?? []).filter((p) => !ids.has(p.id) && (p.role === "teacher" || p.grade === c.grade));
            return (
              <section key={c.id} className="border border-line bg-white">
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
                  <div><span className="text-lg">{c.name}</span> <span className="text-xs text-slate">· {t("الصف", "Grade")} {c.grade} · {inClass.length} {t("عضو", "members")}</span></div>
                  <Link href={`/portal/class/${c.id}`} className="text-sm underline decoration-orange underline-offset-4">{t("النتائج", "Results")}</Link>
                </header>
                <div className="flex flex-wrap gap-2 p-5">
                  {inClass.map((p) => (
                    <form key={p!.id} action={removeMember} className="flex items-center gap-2 border border-line px-3 py-1.5 text-sm">
                      <input type="hidden" name="class_id" value={c.id} /><input type="hidden" name="profile_id" value={p!.id} />
                      <span>{p!.full_name}</span>{p!.role === "teacher" && <span className="text-xs text-green">{t("معلم", "Teacher")}</span>}
                      <button className="text-slate hover:text-bad" aria-label={t("إزالة", "Remove")}>×</button>
                    </form>
                  ))}
                  {candidates.length > 0 && (
                    <form action={addMember} className="flex gap-2">
                      <input type="hidden" name="class_id" value={c.id} />
                      <select name="profile_id" className="field !py-1.5 text-sm">
                        {candidates.map((p) => <option key={p.id} value={p.id}>{p.full_name}{p.role === "teacher" ? ` (${t("معلم", "Teacher")})` : ""}</option>)}
                      </select>
                      <button className="btn btn-line !py-1.5 text-sm">{t("إضافة", "Add")}</button>
                    </form>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
