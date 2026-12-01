"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomInt } from "crypto";
import { requireProfile, toLoginEmail, type Role } from "@/lib/auth";
import { createServiceClient } from "@/lib/supabase/server";
import { getT } from "@/i18n/server";
import { validateLesson } from "@/lessons/schema";

const guard = () => requireProfile(["qaira_admin"]);
const ALPHA = "abcdefghjkmnpqrstuvwxyz23456789";
const genPassword = () => Array.from({ length: 10 }, () => ALPHA[randomInt(ALPHA.length)]).join("");
const cleanUsername = (u: string) => u.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");

export type Cred = { full_name: string; username: string; password: string; role: string; grade: number | null; class?: string; error?: string };

/* ---------- schools ---------- */
export async function createSchool(fd: FormData) {
  const { supabase } = await guard();
  const { data, error } = await supabase.from("schools").insert({
    name: String(fd.get("name")).trim(), city: String(fd.get("city") || "") || null,
    contact_name: String(fd.get("contact_name") || "") || null, contact_email: String(fd.get("contact_email") || "") || null,
    contact_phone: String(fd.get("contact_phone") || "") || null,
    seats: Number(fd.get("seats") || 100), ends_on: String(fd.get("ends_on") || "") || null,
  }).select("id").single();
  if (error) throw new Error(error.message);
  redirect(`/admin/schools/${data.id}`);
}

export async function updateSchool(fd: FormData) {
  const { supabase } = await guard();
  const id = String(fd.get("id"));
  await supabase.from("schools").update({
    name: String(fd.get("name")).trim(), city: String(fd.get("city") || "") || null,
    status: String(fd.get("status")), seats: Number(fd.get("seats") || 0), ends_on: String(fd.get("ends_on") || "") || null,
  }).eq("id", id);
  revalidatePath(`/admin/schools/${id}`);
}

export async function setSchoolContent(fd: FormData) {
  const { supabase } = await guard();
  const school_id = String(fd.get("school_id"));
  const ids = fd.getAll("content").map(String);
  await supabase.from("school_content").delete().eq("school_id", school_id).not("content_id", "in", `(${ids.join(",") || "00000000-0000-0000-0000-000000000000"})`);
  if (ids.length) await supabase.from("school_content").upsert(ids.map((content_id) => ({ school_id, content_id })), { ignoreDuplicates: true });
  revalidatePath(`/admin/schools/${school_id}`);
}

export async function createClassAdmin(fd: FormData) {
  const { supabase } = await guard();
  const school_id = String(fd.get("school_id"));
  await supabase.from("classes").insert({ school_id, name: String(fd.get("name")).trim(), grade: Number(fd.get("grade")) });
  revalidatePath(`/admin/schools/${school_id}`);
}

/* ---------- users ---------- */
async function createOne(
  t: (a: string, e: string) => string,
  schoolId: string, row: { full_name: string; username?: string; role: Role; grade?: number | null; class?: string; password?: string },
  classes: Map<string, string>,
): Promise<Cred> {
  const admin = createServiceClient();
  const username = cleanUsername(row.username || "") || `${row.role === "student" ? "s" : "t"}${randomInt(100000, 999999)}`;
  const password = row.password && row.password.length >= 8 ? row.password : genPassword();
  const base: Cred = { full_name: row.full_name, username, password, role: row.role, grade: row.grade ?? null, class: row.class };
  if (!row.full_name) return { ...base, error: t("الاسم مفقود", "Missing name") };
  if (row.role === "student" && !row.grade) return { ...base, error: t("الصف مطلوب للطالب", "Grade is required for students") };
  const { data, error } = await admin.auth.admin.createUser({
    email: toLoginEmail(username), password, email_confirm: true, user_metadata: { full_name: row.full_name },
  });
  if (error || !data.user) return { ...base, error: error?.message.includes("already") ? t("اسم المستخدم مستخدم", "Username taken") : error?.message ?? t("خطأ", "Error") };
  const { error: pErr } = await admin.from("profiles").insert({
    id: data.user.id, full_name: row.full_name, username, role: row.role, school_id: schoolId, grade: row.role === "student" ? row.grade : null,
  });
  if (pErr) { await admin.auth.admin.deleteUser(data.user.id); return { ...base, error: pErr.message }; }
  if (row.class) {
    let cid = classes.get(row.class);
    if (!cid && row.grade) {
      const { data: c } = await admin.from("classes").insert({ school_id: schoolId, name: row.class, grade: row.grade }).select("id").single();
      if (c) { cid = c.id; classes.set(row.class, c.id); }
    }
    if (cid) await admin.from("class_members").insert({ class_id: cid, profile_id: data.user.id });
  }
  return base;
}

async function seatsLeft(schoolId: string) {
  const admin = createServiceClient();
  const [{ data: s }, { count }] = await Promise.all([
    admin.from("schools").select("seats").eq("id", schoolId).single(),
    admin.from("profiles").select("id", { count: "exact", head: true }).eq("school_id", schoolId).eq("role", "student"),
  ]);
  return (s?.seats ?? 0) - (count ?? 0);
}

async function classMap(schoolId: string) {
  const { data } = await createServiceClient().from("classes").select("id, name").eq("school_id", schoolId);
  return new Map((data ?? []).map((c) => [c.name, c.id]));
}

export type UsersState = { creds: Cred[]; message?: string } | null;

export async function addUsers(_: UsersState, fd: FormData): Promise<UsersState> {
  await guard();
  const { t } = await getT();
  const schoolId = String(fd.get("school_id"));
  let rows: { full_name: string; username?: string; role: Role; grade?: number | null; class?: string; password?: string }[] = [];
  const csv = String(fd.get("csv") || "").trim();
  if (csv) {
    const Papa = (await import("papaparse")).default;
    const parsed = Papa.parse<Record<string, string>>(csv, { header: true, skipEmptyLines: true, transformHeader: (h) => h.trim().toLowerCase() });
    const roleOf = (r: string): Role => {
      const x = (r || "").trim();
      if (["teacher", "معلم", "معلمة"].includes(x)) return "teacher";
      if (["school_admin", "admin", "إدارة", "ادارة", "مدير"].includes(x)) return "school_admin";
      return "student";
    };
    rows = parsed.data.map((r) => ({
      full_name: (r.full_name || r.name || r["الاسم"] || "").trim(),
      username: r.username || r["اسم المستخدم"] || "",
      role: roleOf(r.role || r["الدور"] || ""),
      grade: parseInt(r.grade || r["الصف"] || "") || null,
      class: (r.class || r["الشعبة"] || "").trim() || undefined,
      password: r.password || "",
    }));
  } else {
    rows = [{
      full_name: String(fd.get("full_name") || "").trim(), username: String(fd.get("username") || ""),
      role: String(fd.get("role") || "student") as Role, grade: parseInt(String(fd.get("grade") || "")) || null,
      class: String(fd.get("class") || "") || undefined,
    }];
  }
  if (!rows.length) return { creds: [], message: t("لا توجد صفوف صالحة في الملف.", "No valid rows in the file.") };
  const newStudents = rows.filter((r) => r.role === "student").length;
  const left = await seatsLeft(schoolId);
  if (newStudents > left) return { creds: [], message: t(`عدد المقاعد المتبقية ${left} فقط، والملف يضيف ${newStudents} طالباً. زد المقاعد أولاً.`, `Only ${left} seats left but this adds ${newStudents} students. Increase seats first.`) };
  const classes = await classMap(schoolId);
  const creds: Cred[] = [];
  for (const r of rows) creds.push(await createOne(t, schoolId, r, classes));
  revalidatePath(`/admin/schools/${schoolId}`);
  const ok = creds.filter((c) => !c.error).length;
  return { creds, message: t(`أُنشئ ${ok} حساب${creds.length - ok ? `، وفشل ${creds.length - ok}` : ""}.`, `Created ${ok} account(s)${creds.length - ok ? `, ${creds.length - ok} failed` : ""}.`) };
}

export async function resetPassword(_: string | null, fd: FormData): Promise<string | null> {
  await guard();
  const password = genPassword();
  const { error } = await createServiceClient().auth.admin.updateUserById(String(fd.get("id")), { password });
  return error ? `Error: ${error.message}` : password;
}

export async function deleteUser(fd: FormData) {
  await guard();
  await createServiceClient().auth.admin.deleteUser(String(fd.get("id")));
  revalidatePath(`/admin/schools/${String(fd.get("school_id"))}`);
}

/* ---------- content ---------- */
export async function createContent(fd: FormData) {
  const { supabase } = await guard();
  const raw = String(fd.get("lesson") || "").trim();
  let lesson: unknown = null;
  if (raw) {
    try { lesson = JSON.parse(raw); } catch { throw new Error("Lesson JSON is not valid JSON"); }
    const err = validateLesson(lesson);
    if (err) throw new Error(`Lesson JSON: ${err}`);
  }
  const num = (k: string) => { const v = Number(fd.get(k)); return Number.isFinite(v) && v > 0 ? v : null; };
  const grade = Math.min(12, Math.max(1, Number(fd.get("grade")) || 1));
  const base = {
    kind: String(fd.get("kind")), title: String(fd.get("title")).trim(), subject: String(fd.get("subject")),
    summary: String(fd.get("summary") || "") || null, body: String(fd.get("body") || "") || null,
    url: String(fd.get("url") || "") || null, lab_slug: String(fd.get("lab_slug") || "") || null,
    grade_min: grade, grade_max: grade, minutes: num("minutes"), published: fd.get("published") === "on",
  };
  const full = { ...base, ...(lesson ? { lesson, kind: "lesson" } : {}), term: num("term"), unit_no: num("unit_no"), unit_title: String(fd.get("unit_title") || "").trim() || null, lesson_no: num("lesson_no") };
  const { error } = await supabase.from("content_items").insert(full);
  if (error) {
    console.error("createContent", error);
    // Migration 0004 not run yet: save without the curriculum fields.
    await supabase.from("content_items").insert(base);
  }
  revalidatePath("/admin/content");
  revalidatePath("/portal");
}

export async function togglePublished(fd: FormData) {
  const { supabase } = await guard();
  await supabase.from("content_items").update({ published: fd.get("published") === "true" }).eq("id", String(fd.get("id")));
  revalidatePath("/admin/content");
}

export async function markInquiry(fd: FormData) {
  const { supabase } = await guard();
  await supabase.from("inquiries").update({ handled: fd.get("handled") === "true" }).eq("id", String(fd.get("id")));
  revalidatePath("/admin/inquiries");
}

/* ---------- branding (white-label) ---------- */
export type BrandState = { ok?: string; error?: string };
const LOGO_TYPES: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/svg+xml": "svg" };

export async function updateBranding(_: BrandState, fd: FormData): Promise<BrandState> {
  const { supabase } = await guard();
  const { t } = await getT();
  const id = String(fd.get("id"));
  const hex = /^#[0-9a-fA-F]{6}$/;
  const primary = String(fd.get("brand_primary") || "").trim();
  const accent = String(fd.get("brand_accent") || "").trim();
  const useColors = fd.get("use_colors") === "on";
  if (useColors && (!hex.test(primary) || !hex.test(accent))) return { error: t("صيغة اللون غير صحيحة.", "Invalid colour format.") };

  const patch: Record<string, string | null> = { brand_primary: useColors ? primary : null, brand_accent: useColors ? accent : null };

  const file = fd.get("logo");
  if (fd.get("remove_logo") === "on") patch.logo_url = null;
  else if (file instanceof File && file.size > 0) {
    const ext = LOGO_TYPES[file.type];
    if (!ext) return { error: t("الشعار يجب أن يكون PNG أو JPG أو WEBP أو SVG.", "Logo must be PNG, JPG, WEBP or SVG.") };
    if (file.size > 1024 * 1024) return { error: t("حجم الشعار أكبر من 1 ميغابايت.", "Logo is larger than 1 MB.") };
    const admin = createServiceClient();
    const path = `${id}/logo-${Date.now()}.${ext}`;
    const { error: upErr } = await admin.storage.from("school-logos").upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type, upsert: true });
    if (upErr) {
      console.error("logo upload", upErr);
      return { error: t("تعذّر رفع الشعار. تأكد من تشغيل ملف 0003_branding.sql في Supabase.", "Logo upload failed. Make sure 0003_branding.sql has been run in Supabase.") };
    }
    patch.logo_url = admin.storage.from("school-logos").getPublicUrl(path).data.publicUrl;
  }

  const { error } = await supabase.from("schools").update(patch).eq("id", id);
  if (error) {
    console.error("branding update", error);
    return { error: t("تعذّر الحفظ. تأكد من تشغيل ملف 0003_branding.sql في Supabase.", "Couldn't save. Make sure 0003_branding.sql has been run in Supabase.") };
  }
  revalidatePath(`/admin/schools/${id}`);
  revalidatePath("/portal", "layout");
  return { ok: t("تم حفظ هوية المدرسة.", "School identity saved.") };
}
