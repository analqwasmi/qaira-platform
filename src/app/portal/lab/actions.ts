"use server";
import { requireProfile } from "@/lib/auth";

export async function saveAttempt(contentId: string, score: number, data: Record<string, unknown>) {
  const { supabase, profile } = await requireProfile(["student"]);
  const { error } = await supabase.from("attempts").insert({
    student_id: profile.id, school_id: profile.school_id, content_id: contentId,
    score: Math.max(0, Math.min(100, Math.round(score))), data,
  });
  return { ok: !error };
}
