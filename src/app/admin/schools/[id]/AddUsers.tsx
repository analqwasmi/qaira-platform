"use client";
import { useActionState, useState } from "react";
import { addUsers, type UsersState } from "../../actions";
import { useT } from "@/i18n/client";

const SAMPLE = "full_name,username,role,grade,class\nليان أحمد,layan.a,student,10,العاشر - أ\nعمر خالد,,student,10,العاشر - أ\nأ. سارة يوسف,sara.y,teacher,,العاشر - أ";

export default function AddUsers({ schoolId, classes }: { schoolId: string; classes: string[] }) {
  const t = useT();
  const ROLE: Record<string, string> = { student: t("طالب", "Student"), teacher: t("معلم", "Teacher"), school_admin: t("إدارة", "Admin") };
  const [tab, setTab] = useState<"one" | "csv">("one");
  const [state, action, pending] = useActionState<UsersState, FormData>(addUsers, null);
  const [csv, setCsv] = useState("");

  const download = () => {
    if (!state?.creds.length) return;
    const rows = [[t("الاسم", "Name"), t("اسم المستخدم", "Username"), t("كلمة المرور", "Password"), t("الدور", "Role"), t("الصف", "Grade"), t("الشعبة", "Class"), t("ملاحظة", "Note")],
      ...state.creds.map((c) => [c.full_name, c.username, c.error ? "" : c.password, ROLE[c.role], c.grade ?? "", c.class ?? "", c.error ?? ""])];
    const blob = new Blob(["﻿" + rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "qaira-accounts.csv"; a.click();
  };

  return (
    <div className="border border-line bg-white">
      <div className="flex border-b border-line text-sm">
        {(["one", "csv"] as const).map((k) => (
          <button key={k} type="button" onClick={() => setTab(k)}
            className={`px-5 py-3 ${tab === k ? "border-b-2 border-ink" : "text-slate"}`}>{k === "one" ? t("إضافة حساب", "Add one account") : t("استيراد ملف CSV", "Import CSV")}</button>
        ))}
      </div>
      <form action={action} className="p-5">
        <input type="hidden" name="school_id" value={schoolId} />
        {tab === "one" ? (
          <div className="grid gap-4 sm:grid-cols-5 sm:items-end">
            <label className="text-sm sm:col-span-2"><span className="text-slate">{t("الاسم الكامل", "Full name")}</span><input name="full_name" required className="field mt-1" /></label>
            <label className="text-sm"><span className="text-slate">{t("الدور", "Role")}</span>
              <select name="role" className="field mt-1"><option value="student">{t("طالب", "Student")}</option><option value="teacher">{t("معلم", "Teacher")}</option><option value="school_admin">{t("إدارة المدرسة", "School admin")}</option></select>
            </label>
            <label className="text-sm"><span className="text-slate">{t("الصف (للطالب)", "Grade (students)")}</span>
              <select name="grade" className="field mt-1"><option value="">—</option>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}</select>
            </label>
            <label className="text-sm"><span className="text-slate">{t("الشعبة", "Class")}</span>
              <select name="class" className="field mt-1"><option value="">—</option>{classes.map((c) => <option key={c}>{c}</option>)}</select>
            </label>
            <label className="text-sm sm:col-span-2"><span className="text-slate">{t("اسم المستخدم (اختياري)", "Username (optional)")}</span><input name="username" dir="ltr" placeholder={t("تلقائي", "auto")} className="field mt-1" /></label>
            <div className="sm:col-span-3"><button className="btn btn-ink" disabled={pending}>{pending ? t("جارٍ الإنشاء…", "Creating…") : t("إنشاء الحساب", "Create account")}</button></div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm leading-7 text-slate">
              {t("الأعمدة:", "Columns:")} <code className="num text-ink">full_name, username, role, grade, class</code>. {t("الدور: student أو teacher أو school_admin. اسم المستخدم اختياري، وكلمات المرور تُولّد تلقائياً. الشعبة غير الموجودة تُنشأ تلقائياً.", "role: student, teacher or school_admin. Username is optional and passwords are generated. Missing classes are created automatically.")}
            </p>
            <input type="file" accept=".csv,text/csv" className="text-sm"
              onChange={async (e) => { const f = e.target.files?.[0]; if (f) setCsv(await f.text()); }} />
            <textarea name="csv" rows={7} value={csv} onChange={(e) => setCsv(e.target.value)} dir="ltr" placeholder={SAMPLE} className="field num text-xs" />
            <button className="btn btn-ink" disabled={pending || !csv.trim()}>{pending ? t("جارٍ الاستيراد…", "Importing…") : t("استيراد", "Import")}</button>
          </div>
        )}
      </form>
      {state && (
        <div className="border-t border-line p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">{state.message}</p>
            {state.creds.some((c) => !c.error) && <button onClick={download} className="btn btn-orange !py-2 text-sm">{t("تنزيل بيانات الدخول (CSV)", "Download credentials (CSV)")}</button>}
          </div>
          {state.creds.length > 0 && (
            <>
              <p className="mt-2 text-xs text-bad">{t("كلمات المرور تظهر الآن فقط. نزّل الملف وسلّمه للمدرسة.", "Passwords are shown only now. Download the file and hand it to the school.")}</p>
              <table className="mt-4 w-full text-sm">
                <tbody>
                  {state.creds.map((c, i) => (
                    <tr key={i} className="border-b border-line/60 last:border-0">
                      <td className="py-2">{c.full_name}</td><td className="text-xs text-slate">{ROLE[c.role]}</td>
                      <td className="num" dir="ltr">{c.username}</td>
                      <td className="num" dir="ltr">{c.error ? <span className="text-bad">{c.error}</span> : c.password}</td>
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
