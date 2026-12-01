import Link from "next/link";
import { requireProfile } from "@/lib/auth";
import { PageHead, Empty } from "@/components/AppShell";
import { BackArrow } from "@/components/ui";
import { allQuestions, type Lesson, type Question } from "@/lessons/schema";
import ReviewClient from "./ReviewClient";
import { getT } from "@/i18n/server";

export const dynamic = "force-dynamic";

export default async function ReviewPage() {
  const { supabase } = await requireProfile(["student"]);
  const { t } = await getT();
  const today = new Date().toISOString().slice(0, 10);
  const { data: cards } = await supabase.from("review_cards").select("id, content_id, item_key, box").lte("due_on", today).order("due_on").limit(20);
  const ids = [...new Set((cards ?? []).map((c) => c.content_id))];
  const { data: items } = ids.length ? await supabase.from("content_items").select("id, title, lesson").in("id", ids) : { data: [] };
  const byId = new Map((items ?? []).map((c) => [c.id, c as { id: string; title: string; lesson: Lesson | null }]));
  const queue: { id: string; title: string; lang: "ar" | "en"; q: Question }[] = [];
  for (const c of cards ?? []) {
    const item = byId.get(c.content_id); const l = item?.lesson;
    const q = l ? allQuestions(l).find((x) => x.id === c.item_key) : undefined;
    if (item && l && q) queue.push({ id: c.id, title: item.title, lang: l.lang, q });
  }
  return (
    <>
      <Link href="/portal" className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><BackArrow /> {t("رجوع", "Back")}</Link>
      <div className="mt-6"><PageHead eyebrow={t("مراجعة متباعدة", "Spaced review")} title={t("مراجعة اليوم", "Today’s review")} /></div>
      {queue.length === 0 ? <Empty>{t("لا توجد مراجعة اليوم. أحسنت! 🌟", "Nothing to review today. Well done! 🌟")}</Empty> : <ReviewClient queue={queue} />}
    </>
  );
}
