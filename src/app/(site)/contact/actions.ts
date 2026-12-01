"use server";
import { createServiceClient, hasSupabase } from "@/lib/supabase/server";
import { getT } from "@/i18n/server";

export type ContactState = { ok: boolean; error?: string } | null;

export async function submitInquiry(_: ContactState, fd: FormData): Promise<ContactState> {
  const { t } = await getT();
  const get = (k: string) => String(fd.get(k) ?? "").trim().slice(0, 2000);
  if (get("website")) return { ok: true }; // honeypot
  const row = {
    school_name: get("school_name"), contact_name: get("contact_name"), role: get("role"),
    email: get("email"), phone: get("phone"), city: get("city"),
    students: parseInt(get("students")) || null, message: get("message"),
  };
  if (!row.school_name || !row.contact_name || (!row.email && !row.phone))
    return { ok: false, error: t("يرجى تعبئة اسم المدرسة واسمك ووسيلة تواصل واحدة على الأقل.", "Please provide the school name, your name and at least one way to reach you.") };
  if (!hasSupabase()) return { ok: true };
  const { error } = await createServiceClient().from("inquiries").insert(row);
  if (error) return { ok: false, error: t("تعذّر الإرسال، حاول مرة أخرى.", "Couldn’t send. Please try again.") };
  return { ok: true };
}
