import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero, Section, Eyebrow, Arrow } from "@/components/ui";
import { Monogram } from "@/components/Logo";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("عن QAIRA", "About") }; }

export default async function About() {
  const { t } = await getT();
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow={t("عن QAIRA", "About QAIRA")}
        title={t("نؤمن أن الطالب يفهم العلم حين يلمسه.", "We believe students understand science when they can touch it.")}
        lead={t("QAIRA شركة تعليمية تطوّر محتوى تفاعلياً للمدارس الخاصة في كل المواد، من الفيزياء إلى الشعر. نعمل عند تقاطع ثلاثة أشياء: محتوى دقيق، تصميم هادئ، وتعليم يُقاس أثره.", "QAIRA is an education company developing interactive content for private schools in every subject, from physics to poetry. We work where three things meet: accurate content, calm design, and teaching whose impact can be measured.")} />

      <section className="bg-night text-mist grid-night">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 md:grid-cols-[1.3fr_1fr] md:px-10 md:py-32">
          <div>
            <Eyebrow dark>{t("لماذا بدأنا", "Why we started")}</Eyebrow>
            <p className="display mt-8 text-3xl leading-snug md:text-[2.6rem]">
              {t(
                "في كثير من المدارس، يقرأ الطالب عن التجربة أكثر مما يجريها، ويحفظ التاريخ والشعر دون أن يعيشه. أردنا أن يجرّب كل طالب بنفسه، ويقف داخل الحدث، ويسترجع ما حفظه حتى يثبت، ثم يفهم.",
                "In many schools, students read about experiments more than they perform them, and memorise history and poetry without ever living it. We wanted every student to experiment for themselves, stand inside the event, and retrieve what they learn until it sticks — and understand.",
              )}
            </p>
          </div>
          <Monogram className="mx-auto h-56 w-56 text-mist/15 md:h-80 md:w-80" gold="#D9BC85" />
        </div>
      </section>

      <Section>
        <Eyebrow>{t("ما نؤمن به", "What we hold to")}</Eyebrow>
        <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
          {[
            [t("الدقة أولاً", "Accuracy first"), t("لا نبسّط المادة إلى حد الخطأ. كل مختبر مراجَع رياضياً، وكل قصة ونص مراجَعان علمياً ولغوياً.", "We never simplify a subject into error. Every lab is mathematically checked; every story and text is reviewed for accuracy and language.")],
            [t("الهدوء في التصميم", "Calm design"), t("واجهات بلا ضجيج، كي ينشغل الطالب بالفكرة لا بالأزرار. نصمم كما يصمم صانعو الأجهزة العلمية.", "Interfaces without noise, so students focus on ideas, not buttons. We design the way instrument makers do.")],
            [t("الأثر يُقاس", "Impact is measured"), t("كل محاولة تُسجّل. المعلم يرى أين تعثّر الطالب، والإدارة ترى ما تغيّر عبر الفصل.", "Every attempt is recorded. Teachers see where a student stumbled; leaders see what changed over the term.")],
          ].map(([h, d]) => (
            <div key={h} className="bg-paper p-8 md:p-10">
              <h3 className="display text-3xl">{h}</h3>
              <p className="mt-4 leading-8 text-slate">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
          <div>
            <Eyebrow>{t("ما نقدمه", "What we do")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-5xl">{t("ثلاث صيغ، منصة واحدة بهويتك.", "Three forms, one platform in your identity.")}</h2>
          </div>
          <div className="space-y-10">
            <div className="border-t border-ink/80 pt-6">
              <h3 className="display text-2xl">{t("المختبرات الافتراضية", "Virtual laboratories")}</h3>
              <p className="mt-3 leading-8 text-slate">{t("تجارب تفاعلية في الفيزياء والكيمياء والأحياء، تعمل بمعادلاتها الحقيقية، مع تحديات وقياسات وتقارير.", "Interactive experiments in physics, chemistry and biology that run on real equations, with challenges, measurements and reporting.")}</p>
            </div>
            <div className="border-t border-ink/80 pt-6">
              <h3 className="display text-2xl">{t("القصص ومدرّبات الحفظ", "Stories and memory trainers")}</h3>
              <p className="mt-3 leading-8 text-slate">{t("للمواد الأدبية والحفظية: قصص تفاعلية يعيش فيها الطالب الحدث التاريخي أو الأدبي، ومدرّبات حفظ وخطوط زمنية للنصوص والشعر والتواريخ والمفردات.", "For literary and memorisation-heavy subjects: interactive stories that put students inside the historical or literary moment, plus memory trainers and timelines for texts, poetry, dates and vocabulary.")}</p>
            </div>
            <div className="border-t border-ink/80 pt-6">
              <h3 className="display text-2xl">{t("تطوير المحتوى التعليمي", "Learning content development")}</h3>
              <p className="mt-3 leading-8 text-slate">{t("دروس وأوراق عمل وأسئلة نصممها مع معلمي المدرسة وفق منهاجها، وتظهر للطلاب داخل المنصة نفسها بشعار المدرسة وألوانها.", "Lessons, worksheets and questions designed with the school's teachers around its curriculum, delivered inside the same platform — in the school's own logo and colours.")}</p>
            </div>
            <Link href="/contact" className="group inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("تحدث مع فريقنا", "Talk to our team")} <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
