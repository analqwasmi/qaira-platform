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
        lead={t("QAIRA شركة تعليمية تصمم مختبرات علمية افتراضية ومحتوى تعليمياً للمدارس الخاصة. نعمل عند تقاطع ثلاثة أشياء: علم دقيق، تصميم هادئ، وتعليم يُقاس أثره.", "QAIRA is an education company designing virtual science labs and learning content for private schools. We work where three things meet: rigorous science, calm design, and teaching whose impact can be measured.")} />

      <section className="bg-night text-mist grid-night">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 md:grid-cols-[1.3fr_1fr] md:px-10 md:py-32">
          <div>
            <Eyebrow dark>{t("لماذا بدأنا", "Why we started")}</Eyebrow>
            <p className="display mt-8 text-3xl leading-snug md:text-[2.6rem]">
              {t(
                "في كثير من المدارس، يقرأ الطالب عن التجربة أكثر مما يجريها. المختبرات مكلفة، والمواد خطرة، ووقت الحصة قصير. أردنا أن يجري كل طالب التجربة بنفسه، ويخطئ فيها، ويعيدها، ثم يفهم.",
                "In many schools, students read about experiments more than they perform them. Labs are expensive, materials are hazardous, and lessons are short. We wanted every student to run the experiment themselves, get it wrong, try again — and understand.",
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
            [t("الدقة أولاً", "Accuracy first"), t("لا نبسّط العلم إلى حد الخطأ. كل نموذج نبنيه مراجَع رياضياً ويتصرف كما يتصرف العالم الحقيقي.", "We never simplify science into error. Every model is mathematically checked and behaves the way the real world does.")],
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
            <h2 className="display mt-5 text-4xl md:text-5xl">{t("خدمتان، منصة واحدة.", "Two services, one platform.")}</h2>
          </div>
          <div className="space-y-10">
            <div className="border-t border-ink/80 pt-6">
              <h3 className="display text-2xl">{t("المختبرات الافتراضية", "Virtual laboratories")}</h3>
              <p className="mt-3 leading-8 text-slate">{t("مكتبة متنامية من التجارب التفاعلية في الفيزياء والكيمياء والأحياء، مع تحديات وقياسات وتقارير.", "A growing library of interactive experiments in physics, chemistry and biology, with challenges, measurements and reporting.")}</p>
            </div>
            <div className="border-t border-ink/80 pt-6">
              <h3 className="display text-2xl">{t("تطوير المحتوى التعليمي", "Learning content development")}</h3>
              <p className="mt-3 leading-8 text-slate">{t("دروس وأوراق عمل وأسئلة نصممها مع معلمي المدرسة وفق منهاجها، وتظهر للطلاب داخل المنصة نفسها.", "Lessons, worksheets and questions designed with the school's teachers around its curriculum, delivered to students inside the same platform.")}</p>
            </div>
            <Link href="/contact" className="group inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("تحدث مع فريقنا", "Talk to our team")} <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
