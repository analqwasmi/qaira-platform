import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import Harmonograph from "@/components/Harmonograph";
import { LABS } from "@/labs/registry";
import LabRunner from "@/labs/LabRunner";
import { FAQ } from "@/content/faq";
import { getT } from "@/i18n/server";
import { Arrow, Section, Eyebrow } from "@/components/ui";

export default async function Home() {
  const { t, locale } = await getT();
  const faqs = FAQ.flatMap((g) => g.items).slice(0, 4);
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-night text-mist grid-night">
        <SiteHeader tone="dark" />
        <Harmonograph className="pointer-events-none absolute inset-y-0 end-0 h-full w-full opacity-30 md:w-[58%] md:opacity-90" />
        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-10 md:pb-40 md:pt-24">
          <p className="rise text-sm text-gold-soft">{t("مختبرات افتراضية · محتوى تعليمي", "Virtual labs · Learning content")}</p>
          <h1 className="display rise rise-2 mt-8 max-w-4xl text-[3.1rem] md:text-[6.2rem]">
            {locale === "ar" ? (<>العلم يُفهم<br />حين <em className="text-gold-soft">يُجرَّب</em>.</>) : (<>Science is understood<br /><em className="text-gold-soft">when it&rsquo;s tried.</em></>)}
          </h1>
          <p className="rise rise-3 mt-8 max-w-xl text-[1.06rem] leading-8 text-mist/70">
            {t(
              "تبني QAIRA مختبرات علمية افتراضية ومحتوى تعليمياً للمدارس الخاصة. كل تجربة محسوبة بمعادلاتها الحقيقية، يقيس فيها الطالب ويخطئ ويعيد، ويرى المعلم ما حدث خطوة بخطوة.",
              "QAIRA builds virtual science labs and learning content for private schools. Every experiment runs on its real equations: students measure, make mistakes and try again, while teachers see exactly what happened.",
            )}
          </p>
          <div className="rise rise-4 mt-12 flex flex-wrap items-center gap-6">
            <Link href="#try" className="btn btn-gold">{t("جرّب مختبراً الآن", "Try a lab now")}</Link>
            <Link href="/contact" className="group inline-flex items-center gap-2 border-b border-mist/30 pb-1 text-sm text-mist/80 transition hover:border-gold-soft hover:text-mist">
              {t("اطلب عرضاً لمدرستك", "Book a demo for your school")} <Arrow />
            </Link>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 md:px-10">
            {[
              [t("مختبرات تفاعلية", "Interactive labs"), `${LABS.length}+`, t("فيزياء · كيمياء · أحياء", "Physics · Chemistry · Biology")],
              [t("محرك المحاكاة", "Simulation engine"), "RK4", t("تكامل عددي للمعادلات", "Numerical integration")],
              [t("الوصول", "Access"), t("مغلق", "Closed"), t("للمدارس المشتركة فقط", "Subscribed schools only")],
              [t("اللغات", "Languages"), "AR · EN", t("عربي وإنجليزي", "Arabic & English")],
            ].map(([k, v, s], i) => (
              <div key={k} className={`py-7 ${i > 0 ? "md:border-s md:border-white/10 md:ps-8" : ""} ${i === 2 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 3 ? "border-t border-white/10 md:border-t-0" : ""}`}>
                <dt className="text-xs text-mist/45">{k}</dt>
                <dd className="display mt-2 text-3xl text-mist"><bdi dir="ltr">{v}</bdi></dd>
                <dd className="mt-1 text-xs text-mist/45">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* LIVE LAB */}
      <section id="try" className="scroll-mt-6 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-end">
            <div>
              <Eyebrow n="01">{t("جرّبه هنا", "Try it here")}</Eyebrow>
              <h2 className="display mt-5 text-4xl md:text-6xl">{t("مختبر حقيقي، لا صورة عنه.", "A real lab, not a picture of one.")}</h2>
            </div>
            <p className="max-w-lg leading-8 text-slate md:justify-self-end">
              {t(
                "هذه دائرة قانون أوم تعمل الآن في متصفحك. غيّر الجهد، بدّل المقاومة، سجّل القراءات، ثم اكشف المقاومة المجهولة. هكذا يتعلم طلاب مدارسنا.",
                "This Ohm's-law circuit is running live in your browser. Change the voltage, swap resistors, record readings, then unmask the unknown resistor. This is how our schools' students learn.",
              )}
            </p>
          </div>
          <div className="mt-14"><LabRunner slug="ohms-law" /></div>
        </div>
      </section>

      {/* APPROACH */}
      <Section>
        <div className="grid gap-16 md:grid-cols-[1fr_1.6fr]">
          <div className="md:sticky md:top-10 md:self-start">
            <Eyebrow n="02">{t("المنهجية", "Approach")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t("لا نصوّر التجربة. نبنيها.", "We don't film the experiment. We build it.")}</h2>
          </div>
          <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
            {[
              [t("فيزياء حقيقية خلف كل شاشة", "Real science behind every screen"), t("البندول يتأرجح وفق معادلته التفاضلية، والمعايرة تحسب الـ pH من التراكيز. حين يغيّر الطالب متغيراً، تتغير النتيجة كما ستتغير في المختبر.", "The pendulum swings by its differential equation; the titration computes pH from concentrations. When a student changes a variable, the result changes exactly as it would in the lab.")],
              [t("مساحة آمنة للخطأ", "A safe place to be wrong"), t("أحماض مركزة، دوائر كهربائية، جاذبية المشتري. يجرّب الطالب ما لا يسمح به مختبر المدرسة، ويعيد المحاولة دون تكلفة.", "Concentrated acids, live circuits, Jupiter's gravity. Students try what a school lab can't allow, and repeat at no cost.")],
              [t("قياس قبل الإجابة", "Measure before you answer"), t("كل مختبر ينتهي بتحدٍّ قيمه عشوائية لكل طالب. لا تُنسخ الإجابة، بل تُستنتج من البيانات التي جمعها بنفسه.", "Every lab ends in a challenge with values randomised per student. Answers can't be copied — only derived from data they gathered themselves.")],
              [t("مصمم مع المنهاج", "Designed around your curriculum"), t("ننتج المحتوى مع معلمي المدرسة: أوراق العمل، الأسئلة، وتسلسل التجارب بما يتوافق مع الخطة الدراسية لكل صف.", "We build content with your teachers — worksheets, questions and lab sequences — aligned to each grade's scheme of work.")],
            ].map(([h, d], i) => (
              <div key={h} className="border-t border-line pt-6">
                <span className="num text-xs text-gold">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-medium">{h}</h3>
                <p className="mt-3 text-[0.96rem] leading-8 text-slate">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* LABS */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow n="03">{t("المكتبة", "The library")}</Eyebrow>
              <h2 className="display mt-5 text-4xl md:text-6xl">{t("مختبرات تنمو كل فصل.", "A library that grows every term.")}</h2>
            </div>
            <Link href="/labs" className="inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("كل المختبرات", "All labs")} <Arrow /></Link>
          </div>
          <ol className="mt-16 border-t border-ink/80">
            {LABS.map((l, i) => (
              <li key={l.slug} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-8 md:grid-cols-[4rem_1.2fr_2fr_auto] md:gap-8">
                <span className="num text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-2xl">{l.title[locale]}</h3>
                  <p className="mt-1 text-xs text-slate">{l.subject[locale]} · {l.grades[locale]}</p>
                </div>
                <p className="col-start-2 text-[0.95rem] leading-7 text-slate md:col-start-auto">{l.summary[locale]}</p>
                <div className="col-start-2 md:col-start-auto">
                  {l.sample ? (
                    <Link href={`/labs/${l.slug}`} className="btn btn-line !py-2 text-sm">{t("جرّب", "Open")}</Link>
                  ) : (
                    <span className="text-xs text-slate">{t("للمشتركين", "Subscribers")}</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PLATFORM */}
      <Section>
        <Eyebrow n="04">{t("المنصة", "Platform")}</Eyebrow>
        <h2 className="display mt-5 max-w-3xl text-4xl md:text-6xl">{t("ثلاث نوافذ على المختبر نفسه.", "Three windows onto the same lab.")}</h2>
        <div className="mt-16 grid gap-px bg-line md:grid-cols-3">
          {[
            { r: t("الطالب", "Student"), h: t("مختبراته وتحدياته", "Their labs and challenges"), p: t("يرى ما خُصص لصفه فقط، يجري التجربة، ويحفظ قياساته ونتيجته.", "Sees only what's assigned to their grade, runs the experiment, and saves measurements and score."), rows: [[t("قانون أوم", "Ohm's law"), t("مكتمل", "Done"), "94"], [t("المعايرة", "Titration"), t("قيد التنفيذ", "In progress"), "—"], [t("البندول", "Pendulum"), t("جديد", "New"), "—"]] },
            { r: t("المعلم", "Teacher"), h: t("صورة الصف كاملة", "The whole class at a glance"), p: t("من أكمل، من تعثّر، وأين. نتائج كل طالب ومحاولاته في مكان واحد.", "Who finished, who struggled, and where. Every score and attempt in one place."), rows: [["10-A", "24 / 28", "81"], ["10-B", "19 / 27", "76"], ["11-A", "30 / 30", "88"]] },
            { r: t("إدارة المدرسة", "School leadership"), h: t("أثر يمكن قياسه", "Impact you can measure"), p: t("نسب الإنجاز حسب الصف والمادة، ونشاط المعلمين، وتقارير جاهزة للمراجعة.", "Completion by grade and subject, teacher activity, and reports ready for review."), rows: [[t("فيزياء", "Physics"), "87%", "↑"], [t("كيمياء", "Chemistry"), "72%", "↑"], [t("أحياء", "Biology"), "64%", "→"]] },
          ].map((c) => (
            <div key={c.r} className="flex flex-col bg-paper p-8">
              <p className="text-xs text-gold">{c.r}</p>
              <h3 className="display mt-3 text-2xl">{c.h}</h3>
              <p className="mt-3 text-[0.93rem] leading-7 text-slate">{c.p}</p>
              <div className="mt-auto pt-8">
                <div className="border border-line bg-white text-sm">
                  {c.rows.map((r) => (
                    <div key={r[0]} className="flex justify-between border-b border-line/70 px-4 py-2.5 last:border-0">
                      <span>{r[0]}</span>
                      <span className="flex gap-6 text-slate"><span>{r[1]}</span><span className="num w-6 text-end text-ink">{r[2]}</span></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SCHOOLS */}
      <section className="bg-night text-mist grid-night">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:grid-cols-[1fr_1.4fr] md:px-10 md:py-32">
          <div>
            <Eyebrow n="05" dark>{t("للمدارس", "For schools")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t("منصة مغلقة، بقرار.", "Closed by design.")}</h2>
            <p className="mt-6 max-w-md leading-8 text-mist/65">
              {t("لا يوجد تسجيل فردي للطلاب. تشترك المدرسة، وننشئ نحن حسابات طلابها ومعلميها، ونفتح لكل صف المحتوى المخصص له.", "There is no individual sign-up. A school subscribes; we create its students' and teachers' accounts and open each grade's content to it.")}
            </p>
            <Link href="/schools" className="mt-10 inline-flex items-center gap-2 text-sm text-gold-soft underline underline-offset-8">{t("كيف يعمل الاشتراك", "How subscription works")} <Arrow /></Link>
          </div>
          <ol>
            {[
              [t("الاتفاق", "Agree"), t("نحدد مع المدرسة المواد والصفوف وعدد المقاعد.", "We agree subjects, grades and seats with the school.")],
              [t("التهيئة", "Configure"), t("نجهّز المختبرات والمحتوى وفق خطة المدرسة الدراسية.", "We prepare labs and content around the school's scheme of work.")],
              [t("الحسابات", "Provision"), t("ننشئ حسابات الطلاب والمعلمين والإدارة، ونسلّم بيانات الدخول.", "We create student, teacher and admin accounts and hand over credentials.")],
              [t("المتابعة", "Support"), t("تقارير دورية للإدارة ودعم مستمر للمعلمين.", "Regular reports for leadership and ongoing support for teachers.")],
            ].map(([h, d], i) => (
              <li key={h} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-7">
                <span className="num text-gold-soft">{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="display text-2xl">{h}</h3><p className="mt-1 text-sm leading-7 text-mist/55">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ TEASER */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow n="06">{t("أسئلة شائعة", "Questions")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-5xl">{t("ما يسأله مديرو المدارس عادةً.", "What school leaders usually ask.")}</h2>
            <Link href="/faq" className="mt-8 inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("كل الأسئلة", "All questions")} <Arrow /></Link>
          </div>
          <div className="border-t border-ink/80">
            {faqs.map((f) => (
              <details key={f.q.en} className="group border-b border-line py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg">
                  {f.q[locale]}
                  <span className="mt-1 text-gold transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-8 text-slate">{f.a[locale]}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-28 text-center md:px-10">
          <h2 className="display mx-auto max-w-3xl text-4xl md:text-6xl">{t("لنصمم مختبرات مدرستك معاً.", "Let's design your school's labs together.")}</h2>
          <p className="mx-auto mt-6 max-w-lg leading-8 text-slate">{t("احجز عرضاً لفريقك الأكاديمي، ونريكم المنصة على منهاجكم.", "Book a session for your academic team and we'll show you the platform on your own curriculum.")}</p>
          <Link href="/contact" className="btn btn-ink mt-10">{t("اطلب عرضاً", "Book a demo")}</Link>
        </div>
      </section>
    </main>
  );
}
