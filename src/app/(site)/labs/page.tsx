import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero, Arrow } from "@/components/ui";
import { LABS } from "@/labs/registry";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("المختبرات", "Labs") }; }

export default async function LabsPage() {
  const { t, locale } = await getT();
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow={t("المختبرات", "Labs")} title={t("جرّب بنفسك قبل أن تقرر.", "Try it yourself before you decide.")}
        lead={t("هذه عينات كاملة من مختبرات QAIRA، مفتوحة للزوار. في المنصة يحفظ الطالب قياساته ونتيجته، ويراها معلمه.", "These are complete QAIRA labs, open to visitors. Inside the platform, students' measurements and scores are saved and visible to their teacher.")} />
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-10">
        <div className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
          {LABS.map((l) => (
            <article key={l.slug} className="group flex flex-col bg-paper p-8 transition hover:bg-white">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gold">{l.subject[locale]}</span>
                <span className="num text-slate">{l.minutes} min</span>
              </div>
              <h2 className="display mt-8 text-3xl">{l.title[locale]}</h2>
              <p className="mt-3 flex-1 text-[0.94rem] leading-7 text-slate">{l.summary[locale]}</p>
              <p className="mt-6 text-xs text-slate">{l.grades[locale]}</p>
              <div className="mt-6 border-t border-line pt-5">
                {l.sample ? (
                  <Link href={`/labs/${l.slug}`} className="inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("افتح المختبر", "Open the lab")} <Arrow /></Link>
                ) : (
                  <span className="text-sm text-slate">{t("متاح للمدارس المشتركة", "Available to subscribed schools")}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
