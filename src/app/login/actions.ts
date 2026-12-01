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
  if (error || !data.user) return "بيانات الدخول غير صحيحة.";
  const { data: p } = await supabase.from("profiles").select("role, school:schools(status, ends_on)").eq("id", data.user.id).single();
  if (!p) { await supabase.auth.signOut(); return "هذا الحساب غير مرتبط بأي مدرسة. تواصل مع إدارة مدرستك."; }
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
