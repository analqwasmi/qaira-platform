"use server";
import { requireProfile } from "@/lib/auth";

export async function saveAttempt(contentId: string, score: number, data: Record<string, unknown>) {
  const { supabase, profile } = await requireProfile(["student"]);
  const { error } = await supabase.from("attempts").insert({
    student_id: profile.id, school_id: profile.school_id, content_id: contentId,
    score: Math.max(0, Math.min(100, Math.round(score))), data,
  });
  // Spaced review: schedule each reviewable question for tomorrow (existing cards keep their schedule).
  const keys = Array.isArray(data.review) ? (data.review as unknown[]).filter((k): k is string => typeof k === "string").slice(0, 200) : [];
  if (!error && keys.length) {
    const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    const { error: rErr } = await supabase.from("review_cards").upsert(
      keys.map((item_key) => ({ student_id: profile.id, content_id: contentId, item_key, due_on: tomorrow })),
      { onConflict: "student_id,content_id,item_key", ignoreDuplicates: true },
    );
    if (rErr) console.error("review cards", rErr);
  }
  return { ok: !error };
}
