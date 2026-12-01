import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export type Content = {
  id: string; kind: string; title: string; subject: string; summary: string | null;
  lab_slug: string | null; minutes: number | null; grade_min: number; grade_max: number;
};

/** Content mapped to the viewer's school; RLS removes items outside a student's grade. */
export async function schoolContent(sb: SupabaseClient, schoolId: string) {
  const { data } = await sb
    .from("school_content")
    .select("grades, content:content_items!inner(id, kind, title, subject, summary, lab_slug, minutes, grade_min, grade_max)")
    .eq("school_id", schoolId);
  return (data ?? []).map((r) => r.content as unknown as Content).sort((a, b) => a.subject.localeCompare(b.subject));
}

export const KIND_LABEL: Record<string, string> = { lab: "مختبر", lesson: "درس", worksheet: "ورقة عمل", video: "فيديو" };
export const fmtDate = (d: string | null) => (d ? new Date(d).toLocaleDateString("ar-JO", { day: "numeric", month: "short" }) : "");
