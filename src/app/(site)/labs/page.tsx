import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero, Arrow } from "@/components/ui";
import { LABS, FORMAT, type Format } from "@/labs/registry";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("المكتبة", "Library") }; }

const ORDER: Format[] = ["lesson", "lab", "story", "memory", "timeline"];

export default async function LibraryPage() {
  const { t, locale } = await getT();
  const groups = ORDER.map((f) => ({ f, items: LABS.filter((l) => l.format === f) })).filter((g) => g.items.length);
  const note: Record<Format, [string, string]> = {
    lesson: ["لكل المواد والصفوف: شرح مسموع، فيديو بوقفات، أسئلة، اختبار، ومراجعة متباعدة.", "For every subject and grade: narration, video with pauses, questions, a quiz and spaced review."],
    lab: ["للعلوم: تجارب تعمل بمعادلاتها الحقيقية.", "For the sciences: experiments that run on real equations."],
    story: ["للتاريخ والأدب: الطالب داخل الحدث ويتخذ القرار.", "For history and literature: students inside the event, making the calls."],
    memory: ["للنصوص والشعر والتعريفات: حفظ بالاسترجاع المتدرج.", "For texts, poetry and definitions: memorisation by gradual retrieval."],
    timeline: ["للتواريخ والتسلسل: رتّب واكتشف العلاقة.", "For dates and sequences: order them and see the connections."],
  };
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow={t("المكتبة", "Library")} title={t("كل مادة لها شكلها التفاعلي.", "Every subject, its own interactive form.")}
        lead={t("مختبرات للعلوم، قصص تفاعلية للتاريخ والأدب، ومدرّبات حفظ للمواد الحفظية. بعضها مفتوح هنا كعينة، والباقي داخل المنصة للمدارس المشتركة.", "Labs for the sciences, interactive stories for history and literature, and memory trainers for memorisation-heavy subjects. Some are open here as samples; the rest live inside the platform for subscribed schools.")} />
      <section className="mx-auto max-w-7xl space-y-20 px-5 pb-28 md:px-10">
        {groups.map(({ f, items }) => (
          <div key={f}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <h2 className="display text-3xl md:text-4xl">{FORMAT[f][locale]}</h2>
              <p className="text-sm text-slate">{t(...note[f])}</p>
            </div>
            <div className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
              {items.map((l) => (
                <article key={l.slug} className="group flex flex-col bg-paper p-8 transition hover:bg-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gold">{l.subject[locale]}</span>
                    <span className="num text-slate">{l.minutes} min</span>
                  </div>
                  <h3 className="display mt-8 text-3xl">{l.title[locale]}</h3>
                  <p className="mt-3 flex-1 text-[0.94rem] leading-7 text-slate">{l.summary[locale]}</p>
                  <p className="mt-6 text-xs text-slate">{l.grades[locale]}</p>
                  <div className="mt-6 border-t border-line pt-5">
                    {l.sample ? (
                      <Link href={`/labs/${l.slug}`} className="inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("جرّبها", "Try it")} <Arrow /></Link>
                    ) : (
                      <span className="text-sm text-slate">{t("متاح للمدارس المشتركة", "Available to subscribed schools")}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
