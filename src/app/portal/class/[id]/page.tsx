import Link from "next/link";
import { notFound } from "next/navigation";
import { requireProfile } from "@/lib/auth";
import { PageHead, Empty } from "@/components/AppShell";
import { schoolContent, fmtDate, subj, ctitle } from "../../data";
import { BackArrow } from "@/components/ui";
import { addAssignment, removeAssignment } from "../actions";
import { getT } from "@/i18n/server";

export default async function ClassPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile(["teacher", "school_admin"]);
  const { t, locale } = await getT();
  const { data: cls } = await supabase.from("classes").select("id, name, grade").eq("id", id).maybeSingle();
  if (!cls) notFound();
  const [{ data: members }, { data: assignments }, content] = await Promise.all([
    supabase.from("class_members").select("profile:profiles!inner(id, full_name, username, role)").eq("class_id", id),
    supabase.from("assignments").select("id, content_id, due_at, note").eq("class_id", id).order("created_at"),
    schoolContent(supabase, profile.school_id!),
  ]);
  const students = (members ?? []).map((m) => m.profile as unknown as { id: string; full_name: string; username: string; role: string })
    .filter((p) => p.role === "student").sort((a, b) => a.full_name.localeCompare(b.full_name, "ar"));
  const cols = (assignments ?? []).map((a) => ({ ...a, c: content.find((c) => c.id === a.content_id) })).filter((a) => a.c);
  const { data: attempts } = students.length && cols.length
    ? await supabase.from("attempts").select("student_id, content_id, score").in("student_id", students.map((s) => s.id)).in("content_id", cols.map((c) => c.content_id))
    : { data: [] };
  const best = (s: string, c: string) => {
    const xs = (attempts ?? []).filter((a) => a.student_id === s && a.content_id === c).map((a) => a.score ?? 0);
    return xs.length ? Math.max(...xs) : null;
  };
  const eligible = content.filter((c) => cls.grade >= c.grade_min && cls.grade <= c.grade_max);
  const isTeacher = profile.role === "teacher";

  return (
    <>
      <Link href="/portal" className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><BackArrow /> {t("رجوع", "Back")}</Link>
      <div className="mt-6"><PageHead eyebrow={`${t("الصف", "Grade")} ${cls.grade}`} title={cls.name}><p className="text-sm text-slate"><span className="num">{students.length}</span> {t("طالب", "students")}</p></PageHead></div>

      {isTeacher && (
        <form action={addAssignment} className="mb-10 grid gap-3 border border-line bg-white p-5 md:grid-cols-[2fr_1fr_2fr_auto] md:items-end">
          <input type="hidden" name="class_id" value={cls.id} />
          <label className="text-sm"><span className="text-slate">{t("كلّف الصف بـ", "Assign")}</span>
            <select name="content_id" required className="field mt-1">
              {eligible.map((c) => <option key={c.id} value={c.id}>{ctitle(c, locale)} · {subj(locale, c.subject)}</option>)}
            </select>
          </label>
          <label className="text-sm"><span className="text-slate">{t("موعد التسليم", "Due date")}</span><input type="date" name="due_at" className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">{t("ملاحظة", "Note")}</span><input name="note" className="field mt-1" /></label>
          <button className="btn btn-ink">{t("إضافة", "Add")}</button>
        </form>
      )}

      {students.length === 0 ? <Empty>{t("لا يوجد طلاب في هذا الصف بعد.", "No students in this class yet.")}</Empty> : (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-line text-start text-xs text-slate">
                <th className="px-4 py-3 text-start font-normal">{t("الطالب", "Student")}</th>
                {cols.map((a) => (
                  <th key={a.id} className="px-3 py-3 text-center font-normal">
                    <div className="text-ink">{ctitle(a.c!, locale)}</div>
                    <div className="mt-0.5">{a.due_at ? `${t("حتى", "due")} ${fmtDate(a.due_at, locale)}` : ""}</div>
                    {isTeacher && (
                      <form action={removeAssignment} className="mt-1">
                        <input type="hidden" name="id" value={a.id} /><input type="hidden" name="class_id" value={cls.id} />
                        <button className="text-[10px] text-bad/70 hover:text-bad">{t("إزالة", "Remove")}</button>
                      </form>
                    )}
                  </th>
                ))}
                <th className="px-3 py-3 text-center font-normal">{t("الإنجاز", "Progress")}</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const scores = cols.map((a) => best(s.id, a.content_id));
                const done = scores.filter((x) => x !== null).length;
                return (
                  <tr key={s.id} className="border-b border-line/60 last:border-0">
                    <td className="px-4 py-3">{s.full_name}<div className="text-xs text-slate">{s.username}</div></td>
                    {scores.map((x, i) => (
                      <td key={i} className="num px-3 py-3 text-center">
                        {x === null ? <span className="text-line">—</span> : <span className={x >= 70 ? "text-ok" : "text-green"}>{x}</span>}
                      </td>
                    ))}
                    <td className="num px-3 py-3 text-center text-slate">{cols.length ? `${done}/${cols.length}` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
