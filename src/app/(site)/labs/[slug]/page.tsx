import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { BackArrow } from "@/components/ui";
import { labBySlug, FORMAT } from "@/labs/registry";
import LabRunner from "@/labs/LabRunner";
import { getT } from "@/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { locale } = await getT();
  const lab = labBySlug((await params).slug);
  return { title: lab ? lab.title[locale] : "Lab", description: lab?.summary[locale] };
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const { t, locale } = await getT();
  const lab = labBySlug((await params).slug);
  if (!lab || !lab.sample) notFound();
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-8 md:px-10">
        <Link href="/labs" className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><BackArrow /> {t("المكتبة", "Library")}</Link>
        <div className="mt-10 grid gap-10 border-b border-line pb-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-sm text-green">{FORMAT[lab.format][locale]} · {lab.subject[locale]} · {t("عينة مفتوحة", "Open sample")}</p>
            <h1 className="display mt-4 text-5xl md:text-7xl">{lab.title[locale]}</h1>
            <p className="mt-6 max-w-xl leading-8 text-slate">{lab.summary[locale]}</p>
          </div>
          <div className="md:pt-10">
            <p className="text-xs text-slate">{t("أهداف التعلم", "Learning objectives")}</p>
            <ul className="mt-4 space-y-3 text-[0.96rem]">
              {lab.objectives.map((o) => <li key={o.en} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-orange" />{o[locale]}</li>)}
            </ul>
            <p className="num mt-6 text-xs text-slate">{lab.grades[locale]} · {lab.minutes} min</p>
          </div>
        </div>
        <div id="runner" className="mt-10"><LabRunner slug={lab.slug} /></div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border border-line bg-mint p-8 md:p-10">
          <p className="display max-w-xl text-2xl">{t("في نسخة المدارس تُحفظ محاولة الطالب ونتيجته، ويراها معلمه، والمنصة بهوية مدرستك.", "In the school edition every attempt and score is saved for the teacher, on a platform in your school’s identity.")}</p>
          <Link href="/contact" className="btn btn-ink">{t("اطلب عرضاً لمدرستك", "Book a demo")}</Link>
        </div>
      </section>
    </main>
  );
}
