import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHero, Section, Eyebrow } from "@/components/ui";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("للمدارس", "For schools") }; }

export default async function Schools() {
  const { t } = await getT();
  const included = [
    [t("المكتبة التفاعلية", "The interactive library"), t("مختبرات وقصص ومدرّبات حفظ لكل المواد المناسبة لصفوفكم، مع التحديثات والإضافات طوال مدة الاشتراك.", "Labs, stories and memory trainers across every subject for your grades, with updates and additions throughout the subscription.")],
    [t("بهوية مدرستك", "In your school’s identity"), t("المنصة تظهر لطلابكم ومعلميكم بشعار مدرستكم وألوانها واسمها، لا بشعارنا.", "The platform appears to your students and teachers with your school’s logo, colours and name, not ours.")],
    [t("بوابة الطالب", "Student portal"), t("حساب لكل طالب يرى فيه محتوى صفه وتكليفاته ونتائجه.", "An account per student showing their grade's content, assignments and results.")],
    [t("لوحة المعلم", "Teacher dashboard"), t("تكليف الصفوف بمواعيد تسليم، وجدول نتائج لكل طالب ومحاولاته.", "Assign any content with due dates, with a results table for every student and attempt.")],
    [t("تقارير الإدارة", "Leadership reporting"), t("نسب النشاط والإنجاز حسب المادة والصف، والمحتوى الأكثر استخداماً.", "Activity and completion by subject and grade, and the most-used content.")],
    [t("محتوى مخصص", "Tailored content"), t("دروس وأوراق عمل نطورها مع معلميكم وفق خطتكم الدراسية.", "Lessons and worksheets developed with your teachers to your scheme of work.")],
    [t("تهيئة ودعم", "Onboarding & support"), t("ننشئ الحسابات، وندرّب المعلمين، ونبقى على تواصل طوال العام.", "We create the accounts, train your teachers, and stay in touch all year.")],
  ];
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow={t("للمدارس الخاصة", "For private schools")}
        title={t("محتوى تفاعلي لكل مادة، بهوية مدرستك.", "Interactive content for every subject, in your school’s identity.")}
        lead={t("QAIRA اشتراك سنوي للمدرسة يشمل المكتبة التفاعلية لكل المواد، والمنصة بشعار مدرستكم وألوانها، وحسابات الطلاب والمعلمين والإدارة، مع تهيئة كاملة من فريقنا.", "QAIRA is an annual school subscription covering the interactive library for every subject, a platform in your school’s logo and colours, and accounts for students, teachers and leadership, fully set up by our team.")} />

      <Section className="!pt-0">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {included.map(([h, d], i) => (
            <div key={h} className={`bg-paper p-8 ${i === included.length - 1 && included.length % 3 === 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
              <span className="num text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-4 text-2xl">{h}</h3>
              <p className="mt-3 leading-7 text-slate">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <section id="how" className="scroll-mt-6 bg-night text-mist grid-night">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <Eyebrow dark>{t("كيف يعمل", "How it works")}</Eyebrow>
          <h2 className="display mt-5 max-w-3xl text-4xl md:text-6xl">{t("من أول اتصال إلى أول تجربة، خلال أسبوعين.", "From first call to first experiment in two weeks.")}</h2>
          <ol className="mt-16 grid gap-px bg-white/10 md:grid-cols-4">
            {[
              [t("الأسبوع 1", "Week 1"), t("جلسة تعارف", "Discovery"), t("نفهم منهاجكم وصفوفكم وأهدافكم، ونعرض المنصة على فريقكم الأكاديمي.", "We learn your curriculum, grades and goals, and demo the platform to your academic team.")],
              [t("الأسبوع 1", "Week 1"), t("الاتفاق", "Agreement"), t("نحدد المواد والصفوف وعدد المقاعد ومدة الاشتراك.", "We fix subjects, grades, seats and term.")],
              [t("الأسبوع 2", "Week 2"), t("التهيئة", "Setup"), t("ننشئ الصفوف والحسابات ونفتح المحتوى لكل صف، وندرّب المعلمين.", "We create classes and accounts, open content per grade, and train teachers.")],
              [t("بعدها", "Ongoing"), t("الانطلاق", "Launch"), t("يبدأ الطلاب، وتصلكم تقارير دورية، ونضيف محتوى طوال العام.", "Students begin, you receive regular reports, and content keeps arriving.")],
            ].map(([w, h, d]) => (
              <li key={h} className="bg-night p-8">
                <p className="num text-xs text-gold-soft">{w}</p>
                <h3 className="display mt-4 text-2xl">{h}</h3>
                <p className="mt-3 text-sm leading-7 text-mist/60">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <Eyebrow>{t("التسعير", "Pricing")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-5xl">{t("سعر واضح، حسب حجم مدرستك.", "Clear pricing, sized to your school.")}</h2>
            <p className="mt-6 max-w-lg leading-8 text-slate">{t("الاشتراك سنوي ويُحسب حسب عدد الطلاب والمواد. لا رسوم تثبيت ولا تكاليف أجهزة. نرسل عرض السعر بعد جلسة التعارف.", "Subscriptions are annual and priced by students and subjects. No setup fees, no hardware. We send a quote after the discovery session.")}</p>
          </div>
          <div className="border border-line bg-white p-8 md:p-10">
            <ul className="space-y-4 text-[0.96rem]">
              {[t("مقاعد طلاب غير محدودة للمعلمين والإدارة", "Unlimited teacher and leadership seats"), t("كل المحتوى للصفوف المشتركة", "All content for subscribed grades"), t("المنصة بشعار مدرستكم وألوانها", "Platform in your school’s logo and colours"), t("تحديثات ومحتوى جديد دون تكلفة إضافية", "New content and updates at no extra cost"), t("دعم وتدريب طوال العام", "Support and training all year"), t("المنصة بالعربية والإنجليزية", "Arabic and English platform")].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-gold" />{x}</li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-ink mt-10 w-full">{t("اطلب عرض سعر", "Request a quote")}</Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
