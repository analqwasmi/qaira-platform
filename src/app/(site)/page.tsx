import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { IconPlay } from "@/components/HomeIcons";
import { G1_ARABIC_T1, GRADE_NAMES, GRADE_SAMPLES } from "@/content/curriculum";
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

      {/* HERO: the Grade 1 to Tawjihi ladder, with the real samples placed on it */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 md:grid-cols-[1.05fr_1fr] md:items-center md:px-10 md:pb-24 md:pt-16">
          <div>
            <p className="rise text-sm font-medium text-green">{t("المنهاج الأردني · عربي وإنجليزي", "Jordanian national curriculum · Arabic and English")}</p>
            <h1 className={`display rise rise-2 mt-5 ${locale === "ar" ? "text-[2.5rem] md:text-[3.6rem]" : "text-[2.6rem] md:text-[4rem]"}`}>
              {locale === "ar"
                ? (<>كل درس في الكتاب،<br />تفاعلي، من الصف الأول <span className="text-orange">للتوجيهي</span>.</>)
                : (<>Every lesson in the book, made interactive, from Grade 1 to <span className="text-orange">Tawjihi</span>.</>)}
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl text-[1.06rem] leading-8 text-slate">
              {t(
                "نحوّل كتب المنهاج إلى دروس يعيشها الطالب: فيديو يتوقف ويسأله، مختبر يجرّب فيه بيده، قصة يقرر فيها، ومراجعة ترجع له بعد أيام حتى يثبت. للمدارس الخاصة فقط، وبهوية مدرستك.",
                "We turn the curriculum books into lessons students live: a video that stops to ask them, a lab they run by hand, a story where they decide, and review that comes back days later until it sticks. For private schools only, in your school’s identity.",
              )}
            </p>
            <div className="rise rise-4 mt-9 flex flex-wrap items-center gap-3">
              <Link href="#try" className="btn btn-ink !px-7 !py-3.5 text-[1rem]"><IconPlay className="h-5 w-5" />{t("جرّب درساً الآن", "Try a lesson now")}</Link>
              <Link href="/contact" className="btn btn-orange !px-7 !py-3.5 text-[1rem]">{t("اطلب عرضاً لمدرستك", "Book a school demo")}</Link>
            </div>
          </div>

          <div className="rounded-[2rem] bg-mint p-5 md:p-7">
            <p className="mb-4 text-sm text-forest">{t("عيّنات منشورة الآن، كل واحدة عند صفها", "Samples live today, each at its grade")}</p>
            <ol className="relative" aria-label={t("الصفوف من الأول حتى التوجيهي", "Grades 1 to Tawjihi")}>
              <span aria-hidden className="stem-grow absolute bottom-3 top-3 w-1.5 rounded-full bg-leaf start-[calc(6.5rem-3px)] md:start-[calc(7rem-3px)]" />
              {GRADE_NAMES.map((g, i) => ({ g, n: i + 1 })).reverse().map(({ g, n }) => {
                const items = (GRADE_SAMPLES[n] ?? []).map((slug) => LABS.find((l) => l.slug === slug)!).filter(Boolean);
                const top = n === 12;
                return (
                  <li key={n} className={`relative grid grid-cols-[5rem_2rem_minmax(0,1fr)] items-center gap-2 md:grid-cols-[5.5rem_2rem_minmax(0,1fr)] ${items.length ? "py-1.5" : "py-0.5"}`}>
                    <span className={`text-end text-[13px] leading-5 ${items.length || top ? "font-semibold text-forest" : "text-slate"}`}>{g[locale]}</span>
                    <span className="relative z-10 grid place-items-center">
                      {top ? <span className="h-6 w-6 rounded-full bg-orange ring-4 ring-mint" /> : (
                        <svg viewBox="0 0 32 32" className="h-8 w-8 overflow-visible" aria-hidden>
                          <g style={{ transform: `scale(${0.7 + n * 0.04})`, transformOrigin: "16px 16px" }}>
                            {n % 2 ? <path d="M16 15C16 9 20 4 29 2C30 10 25 15 16 15Z" fill="var(--color-forest)" /> : <path d="M16 15C16 9 12 4 3 2C2 10 7 15 16 15Z" fill="var(--color-forest)" />}
                          </g>
                          <circle cx="16" cy="16" r={items.length ? 5.5 : 4} fill="var(--color-leaf)" stroke="var(--color-mint)" strokeWidth="2.5" />
                        </svg>
                      )}
                    </span>
                    <span className="flex min-w-0 flex-wrap gap-1.5">
                      {items.map((l) => (
                        <Link key={l.slug} href={l.sample ? `/labs/${l.slug}` : "/labs"} className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] text-ink shadow-[0_1px_0_var(--color-sage)] transition hover:bg-forest hover:text-white">
                          <span className={`h-2 w-2 shrink-0 rounded-full ${l.format === "lab" ? "bg-orange" : l.format === "lesson" ? "bg-leaf" : "bg-forest"}`} />
                          <span className="truncate">{l.title[locale]}</span>
                        </Link>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate">
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-leaf" />{t("درس", "Lesson")}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-orange" />{t("مختبر", "Lab")}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-forest" />{t("قصة، حفظ، خط زمني", "Story, memory, timeline")}</span>
            </p>
          </div>
        </div>
      </section>

      {/* LIVE LESSON */}
      <section id="try" className="scroll-mt-24 bg-forest text-snow">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <h2 className="display text-4xl md:text-5xl">{t("جرّبه بنفسك، هنا.", "Try it yourself, right here.")}</h2>
            <p className="max-w-lg leading-8 text-snow/75 md:justify-self-end">
              {t("هذه نفس الدروس التي يفتحها الطالب داخل المنصة. ابدأ بدرس الصف الأول، ثم جرّب مختبر قانون أوم أو قصة بيت الحكمة.", "These are the same lessons a student opens inside the platform. Start with the Grade 1 lesson, then try the Ohm’s law lab or the House of Wisdom story.")}
            </p>
          </div>
          <div className="mt-10 rounded-[2rem] bg-paper p-4 text-ink md:p-8"><LiveDemo /></div>
        </div>
      </section>

      {/* GRADE 1 ARABIC, TERM 1: the real table of contents */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-green">{t("اللغة العربية · الصف الأول · الفصل الأول", "Arabic · Grade 1 · Term 1")}</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">{t("الكتاب كاملاً: ٥ وحدات، ٤٩ درساً.", "The whole book: 5 units, 49 lessons.")}</h2>
            <p className="mt-4 leading-8 text-slate">{t("كل حرف في كتاب الطالب له درس: يسمعه الطفل بصوت واضح، يشوفه بأشكاله، يكتبه بإصبعه، ويرجع يراجعه. وكتاب التمارين إثراء فوقه.", "Every letter in the student book gets a lesson: the child hears it clearly, sees its forms, traces it with a finger, and meets it again in review. The exercise book adds enrichment on top.")}</p>
          </div>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {G1_ARABIC_T1.map((u, i) => (
            <article key={i} className="flex flex-col rounded-[1.5rem] border border-line bg-white p-5">
              <p className="text-xs text-slate">{t(`الوحدة ${["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة"][i]}`, `Unit ${i + 1}`)}</p>
              <h3 className="display mt-1 text-xl">{u.title[locale]}</h3>
              <div className="mt-4 grid grid-cols-5 gap-1.5" dir="rtl">
                {u.letters.map((l, j) => (
                  <span key={j} className={`display grid aspect-square place-items-center rounded-xl text-2xl ${j === 0 && i === 0 ? "bg-orange text-ink" : "bg-mint text-forest"}`} lang="ar">{l}</span>
                ))}
              </div>
              <ul className="mt-4 space-y-1 text-[13px] text-slate">
                {u.extras.map((x) => <li key={x.en}>{x[locale]}</li>)}
              </ul>
              <p className="mt-auto pt-4 text-sm font-medium text-forest">{t(`${u.lessons} دروس`, `${u.lessons} lessons`)}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* LESSON ANATOMY */}
      <section className="bg-mint">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <h2 className="display max-w-2xl text-4xl md:text-5xl">{t("هيك بنبني كل درس.", "How every lesson is built.")}</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {[
              { h: t("فيديو يوقف ويسأل", "A video that stops to ask"), p: t("الشرح متحرك، وكل شوي يوقف ويسأل الطالب قبل ما يكمّل.", "Animated explanation that pauses for a question before it carries on."),
                pic: <div className="relative mt-5 h-2 rounded-full bg-sage" dir="ltr"><div className="h-2 w-[58%] rounded-full bg-leaf" />{[22, 58, 84].map((x) => <span key={x} className="absolute -top-1.5 h-5 w-5 rounded-full border-4 border-white bg-orange" style={{ left: `calc(${x}% - 10px)` }} />)}</div> },
              { h: t("أسئلة بتنسمع", "Questions you can hear"), p: t("كل سؤال وكل خيار مقروء بصوت، ومعه مديح يفرّح الطفل: «برافو عليك!»", "Every question and option is read aloud, with praise that makes a child smile."),
                pic: <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm text-forest"><span className="grid h-6 w-6 place-items-center rounded-full bg-orange text-[11px] text-ink">▶</span>{t("برافو عليك!", "Brilliant!")}</p> },
              { h: t("كتابة بالإصبع", "Finger tracing"), p: t("الطفل يكتب الحرف أو الرقم على الشاشة، والمنصة تتأكد إنه غطّى الشكل.", "Children trace the letter or number on screen, and the platform checks the shape is covered."),
                pic: <svg viewBox="0 0 120 70" className="mt-4 h-16 w-auto" aria-hidden><path d="M12 12c0 22 14 30 48 30s48-8 48-30" fill="none" stroke="var(--color-sage)" strokeWidth="14" strokeLinecap="round" /><path d="M12 12c0 22 14 30 48 30s22-2 30-6" fill="none" stroke="var(--color-orange)" strokeWidth="7" strokeLinecap="round" /><circle cx="60" cy="60" r="6.5" fill="var(--color-forest)" /><circle cx="90" cy="36" r="7" fill="var(--color-orange)" stroke="#fff" strokeWidth="3" /></svg> },
              { h: t("بطاقة خروج", "Exit card"), p: t("سؤالين ثلاثة بآخر الدرس، والمعلم يشوف مين فهم ومين بدّه مساعدة.", "Two or three questions at the end, so the teacher sees who got it and who needs help."),
                pic: <div className="mt-5 flex gap-1.5">{["✓", "✓", "✗"].map((x, k) => <span key={k} className={`grid h-8 w-8 place-items-center rounded-lg text-sm font-semibold ${x === "✓" ? "bg-leaf text-white" : "bg-orange text-ink"}`}>{x}</span>)}</div> },
              { h: t("مراجعة متباعدة", "Spaced review"), p: t("الأسئلة ترجع للطالب بعد يوم، يومين، أربعة، وأسبوع حتى تثبت.", "Questions come back after one, two, four and seven days until they stick."),
                pic: <div className="mt-5 flex items-end gap-2" dir="ltr">{[1, 2, 4, 7].map((d) => <span key={d} className="grid place-items-end whitespace-nowrap rounded-lg bg-white px-2 pb-1 text-xs text-forest" style={{ height: 22 + d * 6 }}>{t(`يوم ${d}`, `Day ${d}`)}</span>)}</div> },
            ].map((s, i) => (
              <li key={i} className="flex flex-col rounded-[1.5rem] bg-white/70 p-5">
                <h3 className="text-lg font-semibold text-forest">{s.h}</h3>
                <p className="mt-2 text-sm leading-6 text-slate">{s.p}</p>
                <div className="mt-auto">{s.pic}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* LABS */}
      <section className="bg-mint">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>{t("المكتبة", "The library")}</Eyebrow>
              <h2 className="display mt-5 text-4xl md:text-6xl">{t("مكتبة تنمو كل فصل.", "A library that grows every term.")}</h2>
            </div>
            <Link href="/labs" className="inline-flex items-center gap-2 text-sm underline decoration-orange underline-offset-8">{t("المكتبة كاملة", "Full library")} <Arrow /></Link>
          </div>
          <ol className="mt-16 border-t border-ink/80">
            {LABS.map((l, i) => (
              <li key={l.slug} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-8 md:grid-cols-[4rem_1.2fr_2fr_auto] md:gap-8">
                <span className="display text-2xl text-leaf">{i + 1}</span>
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
        <Eyebrow>{t("المنصة", "Platform")}</Eyebrow>
        <h2 className="display mt-5 max-w-3xl text-4xl md:text-6xl">{t("ثلاث نوافذ على المحتوى نفسه.", "Three windows onto the same content.")}</h2>
        <div className="mt-16 grid gap-4 cards md:grid-cols-3">
          {[
            { r: t("الطالب", "Student"), h: t("مختبراته وتحدياته", "Their labs and challenges"), p: t("يرى ما خُصص لصفه فقط، يجري التجربة، ويحفظ قياساته ونتيجته.", "Sees only what's assigned to their grade, runs the experiment, and saves measurements and score."), rows: [[t("قانون أوم", "Ohm's law"), t("مكتمل", "Done"), "94"], [t("بيت الحكمة", "House of Wisdom"), t("قيد التنفيذ", "In progress"), "—"], [t("حفظ: المتنبي", "Memory: poetry"), t("جديد", "New"), "—"]] },
            { r: t("المعلم", "Teacher"), h: t("صورة الصف كاملة", "The whole class at a glance"), p: t("من أكمل، من تعثّر، وأين. نتائج كل طالب ومحاولاته في مكان واحد.", "Who finished, who struggled, and where. Every score and attempt in one place."), rows: [["10-A", "24 / 28", "81"], ["10-B", "19 / 27", "76"], ["11-A", "30 / 30", "88"]] },
            { r: t("إدارة المدرسة", "School leadership"), h: t("أثر يمكن قياسه", "Impact you can measure"), p: t("نسب الإنجاز حسب الصف والمادة، ونشاط المعلمين، وتقارير جاهزة للمراجعة.", "Completion by grade and subject, teacher activity, and reports ready for review."), rows: [[t("العلوم", "Sciences"), "87%", "↑"], [t("التاريخ", "History"), "79%", "↑"], [t("اللغة العربية", "Arabic"), "71%", "→"]] },
          ].map((c) => (
            <div key={c.r} className="flex flex-col bg-paper p-8">
              <p className="text-xs text-green">{c.r}</p>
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
      <section className="bg-forest text-snow grid-forest">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:grid-cols-[1fr_1.4fr] md:px-10 md:py-32">
          <div>
            <Eyebrow dark>{t("للمدارس", "For schools")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t("منصة مغلقة، بقرار.", "Closed by design.")}</h2>
            <p className="mt-6 max-w-md leading-8 text-snow/65">
              {t("لا يوجد تسجيل فردي للطلاب. تشترك المدرسة، وننشئ نحن حسابات طلابها ومعلميها، ونفتح لكل صف المحتوى المخصص له.", "There is no individual sign-up. A school subscribes; we create its students' and teachers' accounts and open each grade's content to it.")}
            </p>
            <Link href="/schools" className="mt-10 inline-flex items-center gap-2 text-sm text-peach underline underline-offset-8">{t("كيف يعمل الاشتراك", "How subscription works")} <Arrow /></Link>
          </div>
          <ol>
            {[
              [t("الاتفاق", "Agree"), t("نحدد مع المدرسة المواد والصفوف وعدد المقاعد.", "We agree subjects, grades and seats with the school.")],
              [t("التهيئة", "Configure"), t("نجهّز المحتوى وفق خطة المدرسة، ونلبس المنصة شعار المدرسة وألوانها.", "We prepare content around the school's plan and dress the platform in its logo and colours.")],
              [t("الحسابات", "Provision"), t("ننشئ حسابات الطلاب والمعلمين والإدارة، ونسلّم بيانات الدخول.", "We create student, teacher and admin accounts and hand over credentials.")],
              [t("المتابعة", "Support"), t("تقارير دورية للإدارة ودعم مستمر للمعلمين.", "Regular reports for leadership and ongoing support for teachers.")],
            ].map(([h, d], i) => (
              <li key={h} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-7">
                <span className="display text-3xl leading-none text-peach">{i + 1}</span>
                <div><h3 className="display text-2xl">{h}</h3><p className="mt-1 text-sm leading-7 text-snow/55">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHITE LABEL */}
      <Section>
        <div className="grid items-center gap-16 md:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>{t("بهوية مدرستك", "In your school’s identity")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t("طلابك يرون مدرستهم، لا منصة غريبة.", "Your students see their school, not someone else’s platform.")}</h2>
            <p className="mt-6 max-w-lg leading-8 text-slate">{t("حين تشترك، تظهر المنصة لطلابك ومعلميك بشعار مدرستك وألوانها واسمها. QAIRA تعمل في الخلفية، ومدرستك في الواجهة.", "When you subscribe, the platform appears to your students and teachers with your school’s logo, colours and name. QAIRA works behind the scenes; your school stays in front.")}</p>
            <ul className="mt-8 space-y-3 text-[0.96rem]">
              {[t("شعار المدرسة في البوابة", "Your logo across the portal"), t("ألوان المدرسة في كل الواجهات", "Your colours on every screen"), t("اسم المدرسة في كل صفحة", "Your school’s name on every page")].map((x) => (
                <li key={x} className="flex items-center gap-3"><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: t("مدرسة الريادة", "Al-Riyada School"), c: "#1E4E8C", a: "#F2C14E", init: t("ر", "R"), kid: t("ليان", "Layan"), g: t("الصف الأول", "Grade 1"), lesson: t("حرف الباء", "The letter Baa"), done: 62, rev: 4 },
              { name: t("أكاديمية الأفق", "Horizon Academy"), c: "#7A1F3D", a: "#F4A6B8", init: t("أ", "H"), kid: t("عمر", "Omar"), g: t("الصف العاشر", "Grade 10"), lesson: t("قانون أوم", "Ohm’s law"), done: 35, rev: 7 },
            ].map((s) => (
              <div key={s.name} className="overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-sm">
                <div className="flex items-center gap-2 p-4" style={{ background: s.c }}>
                  <span className="grid h-8 w-8 place-items-center rounded-full text-sm font-semibold" style={{ background: s.a, color: s.c }}>{s.init}</span>
                  <span className="text-sm text-white">{s.name}</span>
                </div>
                <div className="space-y-3 p-4 text-sm">
                  <p className="font-semibold">{t(`أهلاً يا ${s.kid}`, `Hi ${s.kid}`)} <span className="font-normal text-slate">· {s.g}</span></p>
                  <div className="rounded-xl border border-line p-3">
                    <p className="text-xs text-slate">{t("تكمل من حيث وقفت", "Pick up where you left off")}</p>
                    <p className="mt-1 font-medium">{s.lesson}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-sage"><div className="h-1.5 rounded-full" style={{ width: `${s.done}%`, background: s.c }} /></div>
                  </div>
                  <p className="flex items-center justify-between rounded-xl px-3 py-2 text-white" style={{ background: s.c }}>
                    {t("مراجعة اليوم", "Today’s review")}<span className="rounded-full bg-white/20 px-2 text-xs">{s.rev}</span>
                  </p>
                </div>
                <p className="border-t border-line px-4 py-2 text-[11px] text-slate">{t("بدعم من QAIRA", "Powered by QAIRA")}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ TEASER */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>{t("أسئلة شائعة", "Questions")}</Eyebrow>
            <h2 className="display mt-5 text-4xl md:text-5xl">{t("ما يسأله مديرو المدارس عادةً.", "What school leaders usually ask.")}</h2>
            <Link href="/faq" className="mt-8 inline-flex items-center gap-2 text-sm underline decoration-orange underline-offset-8">{t("كل الأسئلة", "All questions")} <Arrow /></Link>
          </div>
          <div className="border-t border-ink/80">
            {faqs.map((f) => (
              <details key={f.q.en} className="group border-b border-line py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg">
                  {f.q[locale]}
                  <span className="mt-1 text-green transition group-open:rotate-45">+</span>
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
          <h2 className="display mx-auto max-w-3xl text-4xl md:text-6xl">{t("خلّينا نوريك المنصة على كتب مدرستك.", "Let us show you the platform on your school’s own books.")}</h2>
          <p className="mx-auto mt-6 max-w-lg leading-8 text-slate">{t("احجز عرضاً لفريقك الأكاديمي، ونريكم المنصة على منهاجكم.", "Book a session for your academic team and we'll show you the platform on your own curriculum.")}</p>
          <Link href="/contact" className="btn btn-ink mt-10">{t("اطلب عرضاً", "Book a demo")}</Link>
        </div>
      </section>
    </main>
  );
}
