import Link from "next/link";
import { notFound } from "next/navigation";
import { requireProfile } from "@/lib/auth";
import { labBySlug } from "@/labs/registry";
import { kindLabel, subj, ctitle, csummary } from "../../data";
import { BackArrow } from "@/components/ui";
import LabClient from "./LabClient";
import { getT } from "@/i18n/server";

export default async function PortalLab({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile(["student", "teacher", "school_admin"]);
  const { t, locale } = await getT();
  const { data: c } = await supabase.from("content_items").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();
  const meta = c.lab_slug ? labBySlug(c.lab_slug) : null;
  const { data: mine } = profile.role === "student"
    ? await supabase.from("attempts").select("score, completed_at").eq("content_id", id).eq("student_id", profile.id).order("completed_at", { ascending: false })
    : { data: null };
  return (
    <>
      <Link href="/portal" className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><BackArrow /> {t("رجوع", "Back")}</Link>
      <div className="mt-6 grid gap-8 border-b border-line pb-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm text-green">{subj(locale, c.subject)} · {kindLabel(t, c.kind, c.lab_slug)}</p>
          <h1 className="display mt-3 text-4xl md:text-6xl">{ctitle(c, locale)}</h1>
          <p className="mt-4 max-w-xl leading-8 text-slate">{csummary(c, locale)}</p>
        </div>
        {meta && (
          <div>
            <p className="text-xs text-slate">{t("أهداف التعلم", "Learning objectives")}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {meta.objectives.map((o) => <li key={o.en} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-orange" />{o[locale]}</li>)}
            </ul>
            {mine && mine.length > 0 && (
              <p className="mt-5 text-xs text-slate">{t("محاولاتك:", "Your attempts:")} <span className="num text-ink">{mine.length}</span> · {t("أفضل نتيجة", "best score")} <span className="num text-ink">{Math.max(...mine.map((m) => m.score ?? 0))}</span></p>
            )}
          </div>
        )}
      </div>
      <div className="mt-8">
        {c.lesson ? (
          <LabClient contentId={c.id} lesson={c.lesson} canSave={profile.role === "student"} />
        ) : c.kind === "lab" && c.lab_slug ? (
          <LabClient contentId={c.id} slug={c.lab_slug} canSave={profile.role === "student"} />
        ) : c.kind === "video" && c.url ? (
          <div className="aspect-video w-full max-w-4xl bg-forest">
            <iframe src={c.url} className="h-full w-full" allowFullScreen />
          </div>
        ) : (
          <article className="max-w-3xl space-y-4 text-[1.02rem] leading-9">
            {(c.body ?? "").split(/\n{2,}/).map((para: string, i: number) => <p key={i} className="whitespace-pre-line">{para}</p>)}
            {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="btn btn-line">{t("فتح الملف", "Open file")}</a>}
          </article>
        )}
      </div>
    </>
  );
}
