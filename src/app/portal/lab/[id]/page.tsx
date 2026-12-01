import Link from "next/link";
import { notFound } from "next/navigation";
import { requireProfile } from "@/lib/auth";
import { labBySlug } from "@/labs/registry";
import { KIND_LABEL } from "../../data";
import LabClient from "./LabClient";

export default async function PortalLab({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase, profile } = await requireProfile(["student", "teacher", "school_admin"]);
  const { data: c } = await supabase.from("content_items").select("*").eq("id", id).maybeSingle();
  if (!c) notFound();
  const meta = c.lab_slug ? labBySlug(c.lab_slug) : null;
  const { data: mine } = profile.role === "student"
    ? await supabase.from("attempts").select("score, completed_at").eq("content_id", id).eq("student_id", profile.id).order("completed_at", { ascending: false })
    : { data: null };
  return (
    <>
      <Link href="/portal" className="text-sm text-slate hover:text-ink">← رجوع</Link>
      <div className="mt-6 grid gap-8 border-b border-line pb-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow">{c.subject} · {KIND_LABEL[c.kind]}</p>
          <h1 className="mt-3 text-3xl font-light md:text-4xl">{c.title}</h1>
          <p className="mt-4 max-w-xl leading-8 text-slate">{meta?.summary ?? c.summary}</p>
        </div>
        {meta && (
          <div>
            <p className="text-xs text-slate">أهداف التعلم</p>
            <ul className="mt-3 space-y-2 text-sm">
              {meta.objectives.map((o) => <li key={o} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />{o}</li>)}
            </ul>
            {mine && mine.length > 0 && (
              <p className="mt-5 text-xs text-slate">محاولاتك: <span className="num text-ink">{mine.length}</span> · أفضل نتيجة <span className="num text-ink">{Math.max(...mine.map((m) => m.score ?? 0))}</span></p>
            )}
          </div>
        )}
      </div>
      <div className="mt-8">
        {c.kind === "lab" && c.lab_slug ? (
          <LabClient contentId={c.id} slug={c.lab_slug} canSave={profile.role === "student"} />
        ) : c.kind === "video" && c.url ? (
          <div className="aspect-video w-full max-w-4xl bg-night">
            <iframe src={c.url} className="h-full w-full" allowFullScreen />
          </div>
        ) : (
          <article className="max-w-3xl space-y-4 text-[1.02rem] leading-9">
            {(c.body ?? "").split(/\n{2,}/).map((para: string, i: number) => <p key={i} className="whitespace-pre-line">{para}</p>)}
            {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="btn btn-line">فتح الملف</a>}
          </article>
        )}
      </div>
    </>
  );
}
