import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PageHead, Stat, Empty } from "@/components/AppShell";
import { createSchool } from "./actions";

const STATUS: Record<string, string> = { active: "فعّال", paused: "موقوف", expired: "منتهٍ" };

export default async function AdminHome() {
  const { supabase } = await requireProfile(["qaira_admin"]);
  const [{ data: schools }, { data: people }, { count: newInq }, { count: attempts }] = await Promise.all([
    supabase.from("schools").select("id, name, city, status, seats, ends_on").order("created_at", { ascending: false }),
    supabase.from("profiles").select("school_id, role"),
    supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("handled", false),
    supabase.from("attempts").select("id", { count: "exact", head: true }),
  ]);
  const n = (sid: string, role: string) => (people ?? []).filter((p) => p.school_id === sid && p.role === role).length;
  const students = (people ?? []).filter((p) => p.role === "student").length;
  return (
    <>
      <PageHead eyebrow="لوحة التحكم المركزية" title="المدارس المشتركة" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="مدارس فعّالة" value={(schools ?? []).filter((s) => s.status === "active").length} />
        <Stat label="طلاب" value={students} />
        <Stat label="محاولات مختبرات" value={attempts ?? 0} />
        <Link href="/admin/inquiries"><Stat label="طلبات عروض جديدة" value={newInq ?? 0} /></Link>
      </div>

      <details className="mt-10 border border-line bg-white">
        <summary className="cursor-pointer px-5 py-4 text-sm">+ إضافة مدرسة مشتركة</summary>
        <form action={createSchool} className="grid gap-4 border-t border-line p-5 sm:grid-cols-3">
          <label className="text-sm"><span className="text-slate">اسم المدرسة *</span><input name="name" required className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">المدينة</span><input name="city" className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">عدد المقاعد (طلاب)</span><input name="seats" type="number" defaultValue={200} className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">المسؤول</span><input name="contact_name" className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">البريد</span><input name="contact_email" type="email" dir="ltr" className="field mt-1" /></label>
          <label className="text-sm"><span className="text-slate">ينتهي الاشتراك في</span><input name="ends_on" type="date" className="field mt-1" /></label>
          <div className="sm:col-span-3"><button className="btn btn-ink">إنشاء المدرسة</button></div>
        </form>
      </details>

      <div className="mt-6">
        {(schools ?? []).length === 0 ? <Empty>لا توجد مدارس بعد.</Empty> : (
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full min-w-[640px] text-sm">
              <thead><tr className="border-b border-line text-right text-xs text-slate">
                <th className="px-5 py-3 font-normal">المدرسة</th><th className="px-3 py-3 font-normal">الحالة</th>
                <th className="px-3 py-3 font-normal">الطلاب / المقاعد</th><th className="px-3 py-3 font-normal">المعلمون</th>
                <th className="px-3 py-3 font-normal">ينتهي</th>
              </tr></thead>
              <tbody>
                {(schools ?? []).map((s) => (
                  <tr key={s.id} className="border-b border-line/60 last:border-0 hover:bg-ivory">
                    <td className="px-5 py-3"><Link href={`/admin/schools/${s.id}`} className="hover:underline">{s.name}</Link><div className="text-xs text-slate">{s.city}</div></td>
                    <td className="px-3 py-3"><span className={s.status === "active" ? "text-ok" : "text-bad"}>{STATUS[s.status]}</span></td>
                    <td className="num px-3 py-3">{n(s.id, "student")} / {s.seats}</td>
                    <td className="num px-3 py-3">{n(s.id, "teacher")}</td>
                    <td className="num px-3 py-3 text-slate">{s.ends_on ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
