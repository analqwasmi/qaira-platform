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

export const kindLabel = (t: (a: string, e: string) => string, k: string, slug?: string | null) => {
  const f = slug ? labBySlug(slug)?.format : undefined;
  if (f) return t(FORMAT[f].ar, FORMAT[f].en);
  return ({ lab: t("تفاعلي", "Interactive"), lesson: t("درس", "Lesson"), worksheet: t("ورقة عمل", "Worksheet"), video: t("فيديو", "Video") } as Record<string, string>)[k] ?? k;
};
export const subj = (locale: string, s: string) => (locale === "en" ? SUBJECT_EN[s] ?? s : s);
export const fmtDate = (d: string | null, locale = "ar") => (d ? new Date(d).toLocaleDateString(locale === "ar" ? "ar-JO" : "en-GB", { day: "numeric", month: "short" }) : "");

import { labBySlug, FORMAT } from "@/labs/registry";
import { SUBJECT_EN } from "@/components/AppShell";
/** Lab items show their bilingual registry title; custom content shows what the admin typed. */
export const ctitle = (c: { title: string; lab_slug?: string | null }, locale: "ar" | "en") => {
  const l = c.lab_slug ? labBySlug(c.lab_slug) : null;
  return l ? l.title[locale] : c.title;
};
export const csummary = (c: { summary: string | null; lab_slug?: string | null }, locale: "ar" | "en") => {
  const l = c.lab_slug ? labBySlug(c.lab_slug) : null;
  return l ? l.summary[locale] : c.summary;
};
