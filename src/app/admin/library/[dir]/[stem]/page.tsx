import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import LessonPlayer from "@/lessons/LessonPlayer";
import type { Lesson } from "@/lessons/schema";
import { getT } from "@/i18n/server";
import { LIB, LIB_SUBJECTS, GRADE_AR } from "../../data";

/* One lesson of the library, played exactly as a student sees it. */
export default async function LibraryLesson({ params }: { params: Promise<{ dir: string; stem: string }> }) {
  const { dir, stem } = await params;
  const { t: tr, locale } = await getT();
  const k = LIB.findIndex((x) => x.dir === dir && x.stem === stem);
  if (k < 0) notFound();
  const x = LIB[k];
  const lesson = JSON.parse(await readFile(path.join(process.cwd(), "content", x.dir, `${x.stem}.json`), "utf-8")) as Lesson;
  const sib = LIB.filter((y) => y.dir === x.dir);
  const j = sib.indexOf(x);
  const prev = sib[j - 1], next = sib[j + 1];
  const SN = LIB_SUBJECTS[x.s]?.[locale === "en" ? 1 : 0] ?? x.s;
  const back = `/admin/library?g=${x.g}&t=${x.t}&s=${x.s}`;
  return (
    <>
      <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate">
        <Link href="/admin/library" className="hover:text-ink">{tr("مكتبة الدروس", "Library")}</Link><span>/</span>
        <Link href={`/admin/library?g=${x.g}&t=${x.t}`} className="hover:text-ink">{tr(`الصف ${GRADE_AR[x.g]} · الفصل ${x.t === 1 ? "الأول" : "الثاني"}`, `Grade ${x.g} · Term ${x.t}`)}</Link><span>/</span>
        <Link href={back} className="hover:text-ink">{SN}</Link><span>/</span>
        <span>{tr(`الوحدة ${x.u}`, `Unit ${x.u}`)}{x.ut ? `: ${x.ut}` : ""}</span>
      </nav>
      <h1 className="display mb-8 text-3xl md:text-4xl" dir="auto">{x.n}. {x.title}</h1>
      <LessonPlayer key={`${x.dir}/${x.stem}`} lesson={lesson} lessonKey={`admin:${x.dir}/${x.stem}`} />
      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm">
        {prev ? <Link href={`/admin/library/${prev.dir}/${prev.stem}`} className="btn btn-line">{locale === "en" ? "←" : "→"} {prev.title}</Link> : <span />}
        {next ? <Link href={`/admin/library/${next.dir}/${next.stem}`} className="btn btn-ink">{next.title} {locale === "en" ? "→" : "←"}</Link> : <Link href={back} className="btn btn-line">{tr("رجوع للقائمة", "Back to the list")}</Link>}
      </div>
    </>
  );
}
