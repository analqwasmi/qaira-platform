import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/ui";
import { FAQ } from "@/content/faq";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("الأسئلة الشائعة", "FAQ") }; }

export default async function Faq() {
  const { t, locale } = await getT();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQ.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
  };
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow={t("الأسئلة الشائعة", "FAQ")} title={t("أسئلة، وإجابات واضحة.", "Questions, answered plainly.")} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-28 md:grid-cols-[14rem_1fr] md:px-10">
        <nav className="hidden md:block">
          <ul className="sticky top-10 space-y-3 text-sm">
            {FAQ.map((g, i) => <li key={g.title.en}><a href={`#g${i}`} className="text-slate hover:text-ink">{g.title[locale]}</a></li>)}
          </ul>
        </nav>
        <div className="space-y-16">
          {FAQ.map((g, i) => (
            <div key={g.title.en} id={`g${i}`} className="scroll-mt-8">
              <h2 className="display text-3xl">{g.title[locale]}</h2>
              <div className="mt-6 border-t border-ink/80">
                {g.items.map((f) => (
                  <details key={f.q.en} className="group border-b border-line py-6">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg">
                      {f.q[locale]}<span className="mt-1 text-green transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 max-w-2xl leading-8 text-slate">{f.a[locale]}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <div className="border border-line bg-mint p-8">
            <p className="display text-2xl">{t("لم تجد سؤالك؟", "Didn't find your question?")}</p>
            <Link href="/contact" className="btn btn-ink mt-6">{t("اسألنا مباشرة", "Ask us directly")}</Link>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
