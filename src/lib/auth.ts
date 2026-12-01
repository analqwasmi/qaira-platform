import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";

export const USERNAME_DOMAIN = "u.qaira.local";
export const toLoginEmail = (id: string) => (id.includes("@") ? id.trim().toLowerCase() : `${id.trim().toLowerCase()}@${USERNAME_DOMAIN}`);

export type Role = "qaira_admin" | "school_admin" | "teacher" | "student";
export type Profile = {
  id: string; full_name: string; username: string | null; role: Role; school_id: string | null; grade: number | null;
  school?: { id: string; name: string; status: string; ends_on: string | null } | null;
};

export async function requireProfile(roles?: Role[]) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, username, role, school_id, grade, school:schools(id, name, status, ends_on)")
    .eq("id", user.id)
    .single<Profile>();
  if (!profile) redirect("/login?e=noprofile");
  if (roles && !roles.includes(profile.role)) redirect(homeFor(profile.role));
  return { supabase, user, profile };
}

export const homeFor = (r: Role) => (r === "qaira_admin" ? "/admin" : "/portal");
