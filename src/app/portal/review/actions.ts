"use server";
import { requireProfile } from "@/lib/auth";
import { INTERVALS } from "@/lessons/schema";

export async function gradeCard(id: string, correct: boolean) {
  const { supabase, profile } = await requireProfile(["student"]);
  const { data: c } = await supabase.from("review_cards").select("box, reviews, lapses").eq("id", id).eq("student_id", profile.id).maybeSingle();
  if (!c) return { ok: false };
  const box = correct ? Math.min(INTERVALS.length - 1, c.box + 1) : 0;
  const days = correct ? INTERVALS[box] : 1;
  const due = new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);
  const { error } = await supabase.from("review_cards").update({
    box, due_on: due, reviews: c.reviews + 1, lapses: c.lapses + (correct ? 0 : 1), last_seen: new Date().toISOString(),
  }).eq("id", id);
  return { ok: !error, days };
}
