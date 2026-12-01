"use server";
import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/auth";

export async function createClass(fd: FormData) {
  const { supabase, profile } = await requireProfile(["school_admin"]);
  await supabase.from("classes").insert({ school_id: profile.school_id, name: String(fd.get("name")).trim(), grade: Number(fd.get("grade")) });
  revalidatePath("/portal/classes");
}
export async function addMember(fd: FormData) {
  const { supabase } = await requireProfile(["school_admin"]);
  await supabase.from("class_members").upsert({ class_id: String(fd.get("class_id")), profile_id: String(fd.get("profile_id")) });
  revalidatePath("/portal/classes");
}
export async function removeMember(fd: FormData) {
  const { supabase } = await requireProfile(["school_admin"]);
  await supabase.from("class_members").delete().eq("class_id", String(fd.get("class_id"))).eq("profile_id", String(fd.get("profile_id")));
  revalidatePath("/portal/classes");
}
