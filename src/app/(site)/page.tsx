import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { IconFlask, IconStory, IconMemory, IconIdentity, IconDash, IconGrades, IconGlobe, IconPlay } from "@/components/HomeIcons";
import { LABS } from "@/labs/registry";
import LiveDemo from "@/components/LiveDemo";
import { FORMAT } from "@/labs/registry";
import { FAQ } from "@/content/faq";
import { getT } from "@/i18n/server";
import { Arrow, Section, Eyebrow } from "@/components/ui";

export default async function Home() {
  const { t, locale } = await getT();
  const faqs = FAQ.flatMap((g) => g.items).slice(0, 4);
  return (
    <main>
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-night text-mist md:bg-ivory">
        {/* navy panel with a curved gold edge (mirrors for RTL) */}
        <svg className="pointer-events-none absolute inset-y-0 start-0 hidden h-full w-[60%] rtl:-scale-x-100 md:block" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden>
          <path d="M0 0H900C780 170 1010 460 880 700H0Z" fill="var(--color-night)" />
          <path d="M900 0C780 170 1010 460 880 700" fill="none" stroke="var(--color-gold)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="pointer-events-none absolute start-6 top-8 hidden grid-cols-6 gap-3 opacity-60 md:grid" aria-hidden>
          {Array.from({ length: 24 }).map((_, i) => <span key={i} className="h-1 w-1 rounded-full bg-gold" />)}
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-32 pt-14 md:grid-cols-[1fr_1.05fr] md:px-10 md:pb-36 md:pt-20">
          <div className="md:pe-10">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-gold-soft/30 px-3 py-1 text-xs text-gold-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-soft" />{t("لكل المواد · من الصف الأول حتى الثاني عشر", "Every subject · Grades 1 to 12")}
            </p>
            <h1 className={`display rise rise-2 mt-7 ${locale === "ar" ? "text-[2.6rem] md:text-[3.9rem]" : "text-[2.9rem] md:text-[4.6rem]"}`}>
              {locale === "ar"
                ? (<>منصة تعليمية تفاعلية<br /><span className="text-gold-soft">بهوية مدرستك</span></>)
                : (<>Interactive learning,<br /><span className="text-gold-soft">in your school’s colours</span></>)}
            </h1>
            <p className="rise rise-3 mt-7 max-w-xl text-[1.06rem] leading-8 text-mist/75">
              {t(
                "مختبرات افتراضية للعلوم، قصص تفاعلية للتاريخ والأدب، ومدرّبات حفظ للمواد الحفظية. تصل لطلابك على منصة تحمل شعار مدرستك وألوانها، ويتابع فيها المعلم أثر كل طالب.",
                "Virtual labs for the sciences, interactive stories for history and literature, and memory trainers for memorisation-heavy subjects — delivered on a platform that carries your school’s logo and colours, where teachers follow every student.",
              )}
            </p>
            <div className="rise rise-4 mt-10 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-gold !px-7 !py-3.5 text-[1rem]">{t("اطلب عرضاً تجريبياً", "Book a live demo")}</Link>
              <Link href="#try" className="btn !border !border-mist/40 !px-6 !py-3.5 text-mist hover:!border-gold-soft hover:text-gold-soft">
                <IconPlay className="h-5 w-5" />{t("جرّب نموذجاً الآن", "Try a sample now")}
              </Link>
            </div>
          </div>

          {/* Real product UI, not stock imagery */}
          <div className="relative mx-auto w-full max-w-[640px]">
            <div className="rounded-t-[18px] border border-[#2a3444] bg-[#18202c] p-2.5 pb-3 shadow-[0_40px_80px_-30px_rgba(12,18,28,.55)]">
              <div className="mb-2 flex items-center gap-1.5 px-1" dir="ltr">
                <span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" /><span className="h-2 w-2 rounded-full bg-white/15" />
              </div>
              <div className="aspect-[16/10] overflow-hidden rounded-md bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/hero/lab-${locale}.png`} alt={t("مختبر قانون أوم داخل منصة QAIRA", "Ohm’s law lab inside QAIRA")} className="h-full w-full object-cover object-top" />
              </div>
            </div>
            <div className="relative -mx-[3%] h-3.5 md:-mx-[6%] rounded-b-[14px] bg-gradient-to-b from-[#c9ced6] to-[#9aa1ab]">
              <span className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-[#8b929c]" />
            </div>
            <div className="absolute -bottom-16 end-[-6px] hidden w-[24%] sm:block min-w-[104px] rounded-[20px] border border-[#2a3444] bg-[#18202c] p-1.5 shadow-2xl md:end-[-34px]">
              <div className="aspect-[9/17] overflow-hidden rounded-[17px] bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/hero/story-${locale}.png`} alt={t("قصة تفاعلية: يوم في بيت الحكمة", "Interactive story: A Day at the House of Wisdom")} className="h-full w-full object-cover object-top" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACTS STRIP — true statements, no inflated numbers */}
      <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-5 md:px-10">
        <dl className="grid grid-cols-2 rounded-2xl border border-line bg-white shadow-[0_20px_50px_-25px_rgba(12,18,28,.35)] md:grid-cols-4">
          {[
            [IconFlask, "4", t("صيغ تفاعلية: مختبر، قصة، حفظ، خط زمني", "Interactive formats: lab, story, memory, timeline")],
            [IconStory, t("كل المواد", "Every subject"), t("علمية وأدبية وحفظية", "Sciences, humanities, languages")],
            [IconGrades, "1–12", t("من الصف الأول حتى الثاني عشر", "From grade 1 to grade 12")],
            [IconGlobe, "AR · EN", t("المنصة كاملة بالعربي والإنجليزي", "Fully Arabic and English")],
          ].map(([Ic, v, s], i) => {
            const I = Ic as typeof IconFlask;
            return (
              <div key={i} className={`flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:gap-4 md:p-7 ${i % 2 ? "border-s border-line" : ""} ${i === 2 ? "md:border-s" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
                <I className="h-9 w-9 shrink-0 text-ink sm:h-11 sm:w-11" />
                <div>
                  <dd className="text-2xl font-semibold leading-none text-ink"><bdi dir="ltr">{v as string}</bdi></dd>
                  <dt className="mt-1.5 text-xs leading-5 text-slate">{s as string}</dt>
                </div>
              </div>
            );
          })}
        </dl>
      </div>

      {/* WHAT THE PLATFORM OFFERS */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-24 md:px-10">
        <div className="flex items-center justify-center gap-5">
          <span className="h-px w-16 bg-gold md:w-24" />
          <h2 className="display text-center text-3xl md:text-5xl">{t("ماذا تقدم المنصة؟", "What the platform offers")}</h2>
          <span className="h-px w-16 bg-gold md:w-24" />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5">
          {[
            [IconFlask, t("مختبرات افتراضية", "Virtual labs"), t("تجارب علمية تعمل بمعادلاتها الحقيقية، آمنة ومتاحة في كل حصة.", "Science experiments running on real equations — safe, and there for every lesson.")],
            [IconStory, t("قصص تفاعلية", "Interactive stories"), t("التاريخ والأدب يعيشه الطالب من الداخل ويتخذ فيه القرار.", "History and literature lived from the inside, with the student making the calls.")],
            [IconMemory, t("مدرّبات حفظ", "Memory trainers"), t("للشعر والنصوص والتعريفات: استرجاع متدرج حتى يثبت الحفظ.", "For poetry, texts and definitions: gradual retrieval until it sticks.")],
            [IconIdentity, t("بهوية مدرستك", "In your identity"), t("البوابة بشعار مدرستك وألوانها واسمها، لا بشعارنا.", "The portal carries your logo, colours and name — not ours.")],
            [IconDash, t("متابعة وتقارير", "Insight & reports"), t("تكليفات للمعلم، نتائج كل طالب، وتقارير للإدارة حسب المادة.", "Teacher assignments, every student’s results, and subject-level reports for leaders.")],
          ].map(([Ic, h, d], i) => {
            const I = Ic as typeof IconFlask;
            return (
              <div key={i} className="group rounded-2xl border border-line bg-white p-5 text-center last:col-span-2 md:p-7 lg:last:col-span-1 transition hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-[0_18px_40px_-24px_rgba(12,18,28,.35)]">
                <I className="mx-auto h-11 w-11 text-ink md:h-14 md:w-14" />
                <h3 className="mt-5 text-[1.05rem] font-medium">{h as string}</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* LIVE LAB */}
      <section id="try" className="scroll-mt-6 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-end">
            <div>
              <Eyebrow n="01">{t("جرّبها هنا", "Try it here")}</Eyebrow>
              <h2 className="display mt-5 text-4xl md:text-6xl">{t("تجربة حقيقية، لا صورة عنها.", "The real thing, not a picture of it.")}</h2>
            </div>
            <p className="max-w-lg leading-8 text-slate md:justify-self-end">
              {t(
                "ثلاث عينات تعمل الآن في متصفحك: مختبر فيزياء، قصة تاريخية تفاعلية، ومدرّب لحفظ الشعر. هذا ما يجده طلاب مدارسنا داخل المنصة، في كل مادة.",
                "Three samples running live in your browser: a physics lab, an interactive history story, and a poetry memory trainer. This is what our schools’ students find inside the platform, in every subject.",
              )}
            </p>
          </div>
          <div className="mt-14"><LiveDemo /></div>
        </div>
      </section>

      {/* APPROACH */}
      <Section>
        <div className="grid gap-16 md:grid-cols-[1fr_1.6fr]">
          <div className="md:sticky md:top-10 md:self-start">
            <Eyebrow n="02">{t("المنهجية", "Approach")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t("كل مادة لها طريقتها في أن تُفهم.", "Every subject has its own way to be understood.")}</h2>
          </div>
          <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
            {[
              [t("العلوم: نجرّب", "Sciences: experiment"), t("مختبرات تعمل بمعادلاتها الحقيقية. البندول يتأرجح وفق معادلته، والمعايرة تحسب الـ pH من التراكيز، والطالب يجرّب ما لا يسمح به مختبر المدرسة.", "Labs that run on real equations. The pendulum obeys its physics, the titration computes pH from concentrations, and students try what a school lab can’t allow.")],
              [t("التاريخ والأدب: نعيش", "History & literature: live it"), t("قصص تفاعلية يكون فيها الطالب داخل الحدث. يتخذ قرارات، ويتلقى تغذية راجعة تشرح السبب، فيتذكر لأنه عاش لا لأنه كرر.", "Interactive stories that put students inside the event. They make decisions and get feedback that explains why, so they remember because they lived it, not because they repeated it.")],
              [t("المواد الحفظية: نسترجع", "Memory subjects: retrieve"), t("مدرّبات حفظ بالاسترجاع المتدرج وخطوط زمنية للترتيب. تصلح للشعر والنصوص والتعريفات والتواريخ والمفردات.", "Memory trainers built on gradual retrieval, and timelines for sequencing. For poetry, set texts, definitions, dates and vocabulary.")],
              [t("قياس قبل الإجابة", "Measure before you answer"), t("كل مختبر ينتهي بتحدٍّ قيمه عشوائية لكل طالب. لا تُنسخ الإجابة، بل تُستنتج من البيانات التي جمعها بنفسه.", "Every lab ends in a challenge with values randomised per student. Answers can't be copied — only derived from data they gathered themselves.")],
              [t("مصمم مع منهاجك", "Built around your curriculum"), t("نطوّر المحتوى مع معلمي المدرسة لكل مادة وصف، ونقيس الفهم بتحديات قيمها مختلفة لكل طالب فلا تُنسخ الإجابة.", "We develop content with your teachers for every subject and grade, and check understanding with challenges randomised per student so answers can’t be copied.")],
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
              <h2 className="display mt-5 text-4xl md:text-6xl">{t("مكتبة تنمو كل فصل.", "A library that grows every term.")}</h2>
            </div>
            <Link href="/labs" className="inline-flex items-center gap-2 text-sm underline decoration-gold underline-offset-8">{t("المكتبة كاملة", "Full library")} <Arrow /></Link>
          </div>
          <ol className="mt-16 border-t border-ink/80">
            {LABS.map((l, i) => (
              <li key={l.slug} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-8 md:grid-cols-[4rem_1.2fr_2fr_auto] md:gap-8">
                <span className="num text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-2xl">{l.title[locale]}</h3>
                  <p className="mt-1 text-xs text-slate">{FORMAT[l.format][locale]} · {l.subject[locale]} · {l.grades[locale]}</p>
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
        <h2 className="display mt-5 max-w-3xl text-4xl md:text-6xl">{t("ثلاث نوافذ على المحتوى نفسه.", "Three windows onto the same content.")}</h2>
        <div className="mt-16 grid gap-px bg-line md:grid-cols-3">
          {[
            { r: t("الطالب", "Student"), h: t("مختبراته وتحدياته", "Their labs and challenges"), p: t("يرى ما خُصص لصفه فقط، يجري التجربة، ويحفظ قياساته ونتيجته.", "Sees only what's assigned to their grade, runs the experiment, and saves measurements and score."), rows: [[t("قانون أوم", "Ohm's law"), t("مكتمل", "Done"), "94"], [t("بيت الحكمة", "House of Wisdom"), t("قيد التنفيذ", "In progress"), "—"], [t("حفظ: المتنبي", "Memory: poetry"), t("جديد", "New"), "—"]] },
            { r: t("المعلم", "Teacher"), h: t("صورة الصف كاملة", "The whole class at a glance"), p: t("من أكمل، من تعثّر، وأين. نتائج كل طالب ومحاولاته في مكان واحد.", "Who finished, who struggled, and where. Every score and attempt in one place."), rows: [["10-A", "24 / 28", "81"], ["10-B", "19 / 27", "76"], ["11-A", "30 / 30", "88"]] },
            { r: t("إدارة المدرسة", "School leadership"), h: t("أثر يمكن قياسه", "Impact you can measure"), p: t("نسب الإنجاز حسب الصف والمادة، ونشاط المعلمين، وتقارير جاهزة للمراجعة.", "Completion by grade and subject, teacher activity, and reports ready for review."), rows: [[t("العلوم", "Sciences"), "87%", "↑"], [t("التاريخ", "History"), "79%", "↑"], [t("اللغة العربية", "Arabic"), "71%", "→"]] },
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
              [t("التهيئة", "Configure"), t("نجهّز المحتوى وفق خطة المدرسة، ونلبس المنصة شعار المدرسة وألوانها.", "We prepare content around the school's plan and dress the platform in its logo and colours.")],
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

      {/* WHITE LABEL */}
      <Section>
        <div className="grid items-center gap-16 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow n="06">{t("بهوية مدرستك", "In your school’s identity")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t("طلابك يرون مدرستهم، لا منصة غريبة.", "Your students see their school, not someone else’s platform.")}</h2>
            <p className="mt-6 max-w-lg leading-8 text-slate">{t("حين تشترك، تظهر المنصة لطلابك ومعلميك بشعار مدرستك وألوانها واسمها. QAIRA تعمل في الخلفية، ومدرستك في الواجهة.", "When you subscribe, the platform appears to your students and teachers with your school’s logo, colours and name. QAIRA works behind the scenes; your school stays in front.")}</p>
            <ul className="mt-8 space-y-3 text-[0.96rem]">
              {[t("شعار المدرسة في البوابة", "Your logo across the portal"), t("ألوان المدرسة في كل الواجهات", "Your colours on every screen"), t("اسم المدرسة في كل صفحة", "Your school’s name on every page")].map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-gold" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: t("مدرسة الريادة", "Al-Riyada School"), c: "#1F4D3A", a: "#C9A24B", init: "R" },
              { name: t("أكاديمية الأفق", "Horizon Academy"), c: "#5A1E2B", a: "#E0B07A", init: "H" },
            ].map((s) => (
              <div key={s.init} className="overflow-hidden border border-line bg-white shadow-sm">
                <div className="flex items-center gap-2 p-4" style={{ background: s.c }}>
                  <span className="grid h-7 w-7 place-items-center rounded-full text-xs font-medium" style={{ background: s.a, color: s.c }}>{s.init}</span>
                  <span className="text-xs text-white/90">{s.name}</span>
                </div>
                <div className="space-y-2 p-4">
                  <div className="h-2 w-2/3 bg-bone" />
                  <div className="h-2 w-1/2 bg-bone" />
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="h-12 border border-line" /><div className="h-12 border border-line" />
                  </div>
                  <div className="mt-3 h-7 w-20" style={{ background: s.c }} />
                </div>
                <p className="border-t border-line px-4 py-2 text-[10px] text-slate">{t("بدعم من QAIRA", "Powered by QAIRA")}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ TEASER */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow n="07">{t("أسئلة شائعة", "Questions")}</Eyebrow>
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
