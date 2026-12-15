import Link from "next/link";
import { PageHead } from "@/components/AppShell";
import { getT } from "@/i18n/server";
import { LIB, LIB_SUBJECTS, GRADE_AR, SUBJECT_ICON, type LibLesson } from "./data";

/* Everything QAIRA has built, as the books are laid out: grade → term → subject → unit → lesson. Each lesson opens in the
 * same player the students use. The list comes from the lesson files in the repository (src/lessons/library.json). */
export default async function LibraryPage({ searchParams }: { searchParams: Promise<{ g?: string; t?: string; s?: string }> }) {
  const sp = await searchParams;
  const { t: tr, locale } = await getT();
  const grades = [...new Set(LIB.map((x) => x.g))].sort((a, b) => a - b);
  const g = grades.includes(Number(sp.g)) ? Number(sp.g) : grades[0];
  const term = sp.t === "2" ? 2 : 1;
  const inGT = LIB.filter((x) => x.g === g && x.t === term);
  const subjects = Object.keys(LIB_SUBJECTS).filter((s) => inGT.some((x) => x.s === s));
  const s = subjects.includes(sp.s ?? "") ? sp.s! : subjects[0];
  const rows = inGT.filter((x) => x.s === s);
  const units: { u: number; title: string; items: LibLesson[] }[] = [];
  for (const x of rows) { const last = units.at(-1); if (last && last.u === x.u) last.items.push(x); else units.push({ u: x.u, title: x.ut, items: [x] }); }
  const SN = (k: string) => LIB_SUBJECTS[k]?.[locale === "en" ? 1 : 0] ?? k;
  const href = (o: { g?: number; t?: number; s?: string }) => `/admin/library?g=${o.g ?? g}&t=${o.t ?? term}${o.s ? `&s=${o.s}` : ""}`;
  const films = LIB.filter((x) => x.life).length;

  return (
    <>
      <PageHead eyebrow={tr("كل ما بنيناه", "Everything built")} title={tr("مكتبة الدروس", "Lesson library")} />
      <div className="-mt-4 mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[[tr("درس", "lessons"), LIB.length], [tr("صفوف", "grades"), grades.length], [tr("فيلم «من حياتنا العملية»", "real-life films"), films], [tr("مختبر ونشاط بيدك", "hands-on labs"), LIB.filter((x) => x.lab).length]].map(([k, v]) => (
          <div key={String(k)} className="rounded-2xl border border-line bg-white px-4 py-3"><p className="num text-2xl font-bold">{Number(v).toLocaleString(locale === "en" ? "en" : "ar-EG")}</p><p className="text-xs text-slate">{k}</p></div>
        ))}
      </div>

      {/* grade × term at a glance */}
      <div className="mb-8 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[36rem] text-sm">
          <thead><tr className="border-b border-line bg-mint text-xs text-slate"><th className="px-4 py-2 text-start">{tr("الصف", "Grade")}</th>{Object.keys(LIB_SUBJECTS).map((k) => <th key={k} className="px-2 py-2">{SUBJECT_ICON[k]} {SN(k)}</th>)}<th className="px-3 py-2">{tr("المجموع", "Total")}</th></tr></thead>
          <tbody className="divide-y divide-line">
            {grades.flatMap((gg) => [1, 2].map((tt) => {
              const r = LIB.filter((x) => x.g === gg && x.t === tt);
              const on = gg === g && tt === term;
              return (
                <tr key={`${gg}-${tt}`} className={on ? "bg-gold-soft/25" : "hover:bg-mint/50"}>
                  <td className="px-4 py-2"><Link href={href({ g: gg, t: tt })} className="font-semibold hover:underline">{tr(`الصف ${GRADE_AR[gg]} · الفصل ${tt === 1 ? "الأول" : "الثاني"}`, `Grade ${gg} · Term ${tt}`)}</Link></td>
                  {Object.keys(LIB_SUBJECTS).map((k) => { const c = r.filter((x) => x.s === k).length; return <td key={k} className="num px-2 py-2 text-center">{c ? <Link href={href({ g: gg, t: tt, s: k })} className="hover:underline">{c}</Link> : <span className="text-slate/50">–</span>}</td>; })}
                  <td className="num px-3 py-2 text-center font-bold">{r.length}</td>
                </tr>
              );
            }))}
          </tbody>
        </table>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {grades.map((gg) => <Link key={gg} href={href({ g: gg })} className={`rounded-full border px-4 py-1.5 text-sm ${gg === g ? "border-ink bg-ink text-paper" : "border-line bg-white hover:border-ink"}`}>{tr(`الصف ${GRADE_AR[gg]}`, `Grade ${gg}`)}</Link>)}
        <span className="mx-2 w-px bg-line" />
        {[1, 2].map((tt) => <Link key={tt} href={href({ t: tt })} className={`rounded-full border px-4 py-1.5 text-sm ${tt === term ? "border-orange bg-orange text-ink" : "border-line bg-white hover:border-ink"}`}>{tr(`الفصل ${tt === 1 ? "الأول" : "الثاني"}`, `Term ${tt}`)}</Link>)}
      </div>
      <div className="mb-8 flex flex-wrap gap-1.5">
        {subjects.map((k) => (
          <Link key={k} href={href({ s: k })} className={`rounded-2xl border px-4 py-2 text-sm ${k === s ? "border-green bg-mint font-bold" : "border-line bg-white hover:border-green"}`}>
            {SUBJECT_ICON[k]} {SN(k)} <span className="num text-xs text-slate">({inGT.filter((x) => x.s === k).length})</span>
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {units.map((un) => (
          <details key={un.u} open className="overflow-hidden rounded-2xl border border-line bg-white">
            <summary className="flex cursor-pointer items-center gap-3 bg-mint px-5 py-3">
              <span className="num grid h-8 w-8 place-items-center rounded-full bg-white text-sm font-bold">{un.u}</span>
              <span className="flex-1 font-semibold">{tr(`الوحدة ${un.u}`, `Unit ${un.u}`)}{un.title ? `: ${un.title}` : ""}</span>
              <span className="num text-xs text-slate">{tr(`${un.items.length} دروس`, `${un.items.length} lessons`)}</span>
            </summary>
            <ul className="divide-y divide-line text-sm">
              {un.items.map((x) => (
                <li key={x.stem}>
                  <Link href={`/admin/library/${x.dir}/${x.stem}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 hover:bg-paper">
                    <span className="num w-6 text-slate">{x.n}</span>
                    <span className="min-w-0 flex-1 font-medium" dir="auto">{x.title}</span>
                    <span className="flex flex-wrap gap-1.5 text-xs">
                      <span className="rounded-full bg-forest px-2 py-0.5 text-snow">🎬 {tr("فيديو", "video")}</span>
                      {x.life && <span className="rounded-full bg-[#ffe0c2] px-2 py-0.5">🎞️ {x.life}</span>}
                      {x.lab && <span className="rounded-full bg-[#cfe6ff] px-2 py-0.5">🔬 {tr("مختبر", "lab")}</span>}
                      {x.song && <span className="rounded-full bg-[#f1d2fb] px-2 py-0.5">🎵 {tr("نشيد", "song")}</span>}
                      {x.quran && <span className="rounded-full bg-[#d8edcc] px-2 py-0.5">📖 {tr("تلاوة", "recitation")}</span>}
                      <span className="num rounded-full bg-mint px-2 py-0.5">{tr(`${x.q} سؤال`, `${x.q} questions`)}</span>
                    </span>
                    <span className="text-green">{locale === "en" ? "→" : "←"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
