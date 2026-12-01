import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export type Content = {
  id: string; kind: string; title: string; subject: string; summary: string | null;
  lab_slug: string | null; minutes: number | null; grade_min: number; grade_max: number;
  term?: number | null; unit_no?: number | null; unit_title?: string | null; lesson_no?: number | null;
};

const BASE = "id, kind, title, subject, summary, lab_slug, minutes, grade_min, grade_max";
const n = (v?: number | null) => v ?? 999;

/** Curriculum content visible to the viewer, in book order. RLS limits students to their grade
 *  and everyone to active schools. Falls back gracefully if migration 0004 hasn't run yet. */
export async function schoolContent(sb: SupabaseClient, _schoolId?: string, grade?: number | null) {
  void _schoolId;
  let q = sb.from("content_items").select(`${BASE}, term, unit_no, unit_title, lesson_no`).eq("published", true);
  if (grade) q = q.lte("grade_min", grade).gte("grade_max", grade);
  const r1 = await q;
  let data = r1.data as Content[] | null;
  if (r1.error) {
    let q2 = sb.from("content_items").select(BASE).eq("published", true);
    if (grade) q2 = q2.lte("grade_min", grade).gte("grade_max", grade);
    data = (await q2).data as Content[] | null;
  }
  return ((data ?? []) as Content[]).sort((a, b) =>
    a.grade_min - b.grade_min || a.subject.localeCompare(b.subject, "ar") || n(a.term) - n(b.term) || n(a.unit_no) - n(b.unit_no) || n(a.lesson_no) - n(b.lesson_no) || a.title.localeCompare(b.title, "ar"));
}

/** Group content into subject -> unit, preserving order. */
export function bySubjectUnit(items: Content[]) {
  const out: { subject: string; units: { key: string; no: number | null; title: string | null; term: number | null; items: Content[] }[] }[] = [];
  for (const c of items) {
    let s = out.find((x) => x.subject === c.subject);
    if (!s) out.push((s = { subject: c.subject, units: [] }));
    const key = `${c.term ?? ""}-${c.unit_no ?? ""}-${c.unit_title ?? ""}`;
    let u = s.units.find((x) => x.key === key);
    if (!u) s.units.push((u = { key, no: c.unit_no ?? null, title: c.unit_title ?? null, term: c.term ?? null, items: [] }));
    u.items.push(c);
  }
  return out;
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
