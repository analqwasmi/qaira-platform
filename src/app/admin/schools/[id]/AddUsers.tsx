"use client";
import { useActionState, useState } from "react";
import { addUsers, type UsersState } from "../../actions";

const ROLE: Record<string, string> = { student: "طالب", teacher: "معلم", school_admin: "إدارة" };
const SAMPLE = "full_name,username,role,grade,class\nليان أحمد,layan.a,student,10,العاشر - أ\nعمر خالد,,student,10,العاشر - أ\nأ. سارة يوسف,sara.y,teacher,,العاشر - أ";

export default function AddUsers({ schoolId, classes }: { schoolId: string; classes: string[] }) {
  const [tab, setTab] = useState<"one" | "csv">("one");
  const [state, action, pending] = useActionState<UsersState, FormData>(addUsers, null);
  const [csv, setCsv] = useState("");

  const download = () => {
    if (!state?.creds.length) return;
    const rows = [["الاسم", "اسم المستخدم", "كلمة المرور", "الدور", "الصف", "الشعبة", "ملاحظة"],
      ...state.creds.map((c) => [c.full_name, c.username, c.error ? "" : c.password, ROLE[c.role], c.grade ?? "", c.class ?? "", c.error ?? ""])];
    const blob = new Blob(["﻿" + rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "qaira-accounts.csv"; a.click();
  };

  return (
    <div className="border border-line bg-white">
      <div className="flex border-b border-line text-sm">
        {(["one", "csv"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)}
            className={`px-5 py-3 ${tab === t ? "border-b-2 border-ink" : "text-slate"}`}>{t === "one" ? "إضافة حساب" : "استيراد ملف CSV"}</button>
        ))}
      </div>
      <form action={action} className="p-5">
        <input type="hidden" name="school_id" value={schoolId} />
        {tab === "one" ? (
          <div className="grid gap-4 sm:grid-cols-5 sm:items-end">
            <label className="text-sm sm:col-span-2"><span className="text-slate">الاسم الكامل</span><input name="full_name" required className="field mt-1" /></label>
            <label className="text-sm"><span className="text-slate">الدور</span>
              <select name="role" className="field mt-1"><option value="student">طالب</option><option value="teacher">معلم</option><option value="school_admin">إدارة المدرسة</option></select>
            </label>
            <label className="text-sm"><span className="text-slate">الصف (للطالب)</span>
              <select name="grade" className="field mt-1"><option value="">—</option>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
            </label>
            <label className="text-sm"><span className="text-slate">الشعبة</span>
              <select name="class" className="field mt-1"><option value="">—</option>{classes.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label className="text-sm sm:col-span-2"><span className="text-slate">اسم المستخدم (اختياري)</span><input name="username" dir="ltr" placeholder="تلقائي" className="field mt-1" /></label>
            <div className="sm:col-span-3"><button className="btn btn-ink" disabled={pending}>{pending ? "جارٍ الإنشاء…" : "إنشاء الحساب"}</button></div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm leading-7 text-slate">
              الأعمدة: <code className="num text-ink">full_name, username, role, grade, class</code>. الدور: student أو teacher أو school_admin.
              اسم المستخدم اختياري، وكلمات المرور تُولّد تلقائياً. الشعبة غير الموجودة تُنشأ تلقائياً.
            </p>
            <input type="file" accept=".csv,text/csv" className="text-sm"
              onChange={async (e) => { const f = e.target.files?.[0]; if (f) setCsv(await f.text()); }} />
            <textarea name="csv" rows={7} value={csv} onChange={(e) => setCsv(e.target.value)} dir="ltr" placeholder={SAMPLE} className="field num text-xs" />
            <button className="btn btn-ink" disabled={pending || !csv.trim()}>{pending ? "جارٍ الاستيراد…" : "استيراد"}</button>
          </div>
        )}
      </form>
      {state && (
        <div className="border-t border-line p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">{state.message}</p>
            {state.creds.some((c) => !c.error) && <button onClick={download} className="btn btn-gold !py-2 text-sm">تنزيل بيانات الدخول (CSV)</button>}
          </div>
          {state.creds.length > 0 && (
            <>
              <p className="mt-2 text-xs text-bad">كلمات المرور تظهر الآن فقط. نزّل الملف وسلّمه للمدرسة.</p>
              <table className="mt-4 w-full text-sm">
                <tbody>
                  {state.creds.map((c, i) => (
                    <tr key={i} className="border-b border-line/60 last:border-0">
                      <td className="py-2">{c.full_name}</td><td className="text-xs text-slate">{ROLE[c.role]}</td>
                      <td className="num" dir="ltr">{c.username}</td>
                      <td className="num" dir="ltr">{c.error ? <span className="text-bad" dir="rtl">{c.error}</span> : c.password}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      )}
    </div>
  );
}
