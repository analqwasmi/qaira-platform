"use server";
import { redirect } from "next/navigation";
import { createClient, hasSupabase } from "@/lib/supabase/server";
import { toLoginEmail, homeFor, type Role } from "@/lib/auth";
import { getT } from "@/i18n/server";

export async function signIn(_: string | null, fd: FormData): Promise<string | null> {
  const { t } = await getT();
  if (!hasSupabase()) return t("المنصة قيد التهيئة. حاول لاحقاً.", "The platform is being set up. Please try later.");
  const id = String(fd.get("id") ?? ""), password = String(fd.get("password") ?? "");
  if (!id || !password) return t("أدخل اسم المستخدم وكلمة المرور.", "Enter your username and password.");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email: toLoginEmail(id), password });
  if (error || !data.user) {
    console.error("[login] signIn failed", { id: id.includes("@") ? "email" : "username", code: error?.code, msg: error?.message });
    if (error?.code === "email_not_confirmed") return t("الحساب غير مفعّل بعد. تواصل مع إدارة مدرستك.", "This account isn’t activated yet. Contact your school.");
    if (error && error.code !== "invalid_credentials") return t(`تعذّر الدخول (${error.code ?? error.message}).`, `Sign-in failed (${error.code ?? error.message}).`);
    return t("بيانات الدخول غير صحيحة.", "Incorrect username or password.");
  }
  const { data: p, error: pErr } = await supabase.from("profiles").select("role, school:schools(status, ends_on)").eq("id", data.user.id).maybeSingle();
  if (!p) {
    console.error("[login] no profile", { user: data.user.id, err: pErr?.message });
    await supabase.auth.signOut();
    return pErr ? t(`تعذّر قراءة الحساب (${pErr.message}).`, `Couldn’t load the account (${pErr.message}).`) : t("هذا الحساب غير مرتبط بأي مدرسة أو دور. تواصل مع إدارة مدرستك.", "This account isn’t linked to a school or role. Contact your school.");
  }
  const school = p.school as unknown as { status: string; ends_on: string | null } | null;
  if (p.role !== "qaira_admin" && (!school || school.status !== "active" || (school.ends_on && school.ends_on < new Date().toISOString().slice(0, 10)))) {
    await supabase.auth.signOut();
    return t("اشتراك مدرستك غير فعّال حالياً. تواصل مع إدارة المدرسة.", "Your school’s subscription is not active. Contact your school.");
  }
  const next = String(fd.get("next") ?? "");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : homeFor(p.role as Role));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
