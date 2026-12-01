"use server";
import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/auth";

export async function addAssignment(fd: FormData) {
  const { supabase, profile } = await requireProfile(["teacher"]);
  const class_id = String(fd.get("class_id")), content_id = String(fd.get("content_id"));
  const due = String(fd.get("due_at") || "");
  await supabase.from("assignments").insert({
    class_id, content_id, due_at: due ? new Date(due).toISOString() : null,
    note: String(fd.get("note") || "") || null, created_by: profile.id,
  });
  revalidatePath(`/portal/class/${class_id}`);
}

export async function removeAssignment(fd: FormData) {
  const { supabase } = await requireProfile(["teacher"]);
  const id = String(fd.get("id")), class_id = String(fd.get("class_id"));
  await supabase.from("assignments").delete().eq("id", id);
  revalidatePath(`/portal/class/${class_id}`);
}
