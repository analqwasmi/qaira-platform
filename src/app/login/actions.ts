"use server";
import { redirect } from "next/navigation";
import { createClient, hasSupabase } from "@/lib/supabase/server";
import { toLoginEmail, homeFor, type Role } from "@/lib/auth";

export async function signIn(_: string | null, fd: FormData): Promise<string | null> {
  if (!hasSupabase()) return "المنصة قيد التهيئة. حاول لاحقاً.";
  const id = String(fd.get("id") ?? ""), password = String(fd.get("password") ?? "");
  if (!id || !password) return "أدخل اسم المستخدم وكلمة المرور.";
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: toLoginEmail(id), password });
  if (error || !data.user) {
    console.error("[login] signIn failed", { id: id.includes("@") ? "email" : "username", code: error?.code, msg: error?.message });
    if (error?.code === "email_not_confirmed") return "الحساب غير مفعّل بعد. فعّله من لوحة Supabase (Confirm user).";
    if (error && error.code !== "invalid_credentials") return `تعذّر الدخول (${error.code ?? error.message}).`;
    return "بيانات الدخول غير صحيحة.";
  }
  const { data: p, error: pErr } = await supabase.from("profiles").select("role, school:schools(status, ends_on)").eq("id", data.user.id).maybeSingle();
  if (!p) {
    console.error("[login] no profile", { user: data.user.id, err: pErr?.message });
    await supabase.auth.signOut();
    return pErr ? `تعذّر قراءة الحساب (${pErr.message}).` : "هذا الحساب غير مرتبط بأي مدرسة أو دور. تواصل مع إدارة مدرستك.";
  }
  const school = p.school as unknown as { status: string; ends_on: string | null } | null;
  if (p.role !== "qaira_admin" && (!school || school.status !== "active" || (school.ends_on && school.ends_on < new Date().toISOString().slice(0, 10)))) {
    await supabase.auth.signOut();
    return "اشتراك مدرستك غير فعّال حالياً. تواصل مع إدارة المدرسة.";
  }
  const next = String(fd.get("next") ?? "");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : homeFor(p.role as Role));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
