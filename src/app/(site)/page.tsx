import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import Harmonograph from "@/components/Harmonograph";
import { LABS } from "@/labs/registry";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-night text-mist grid-night">
        <SiteHeader tone="dark" />
        <Harmonograph className="pointer-events-none absolute inset-y-0 left-0 h-full w-full opacity-90 md:w-[60%]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-10 md:pb-40 md:pt-28">
          <p className="eyebrow rise !text-gold-soft">مختبرات افتراضية · محتوى تعليمي</p>
          <h1 className="rise rise-2 mt-8 max-w-3xl text-[2.6rem] font-extralight leading-[1.25] md:text-[4.6rem]">
            العلم يُفهم
            <br />
            حين <span className="text-gold-soft">يُجرَّب</span>.
          </h1>
          <p className="rise rise-3 mt-8 max-w-xl text-[1.05rem] leading-8 text-mist/70">
            تبني QAIRA مختبرات علمية افتراضية ومحتوى تعليمياً للمدارس الخاصة. كل تجربة محسوبة بمعادلاتها الحقيقية،
            يقيس فيها الطالب ويخطئ ويعيد، ويرى المعلم ما حدث خطوة بخطوة.
          </p>
          <div className="rise rise-4 mt-12 flex flex-wrap items-center gap-6">
            <Link href="/labs" className="btn btn-gold">جرّب مختبراً الآن</Link>
            <Link href="/contact" className="border-b border-mist/30 pb-1 text-sm text-mist/80 transition hover:border-gold-soft hover:text-mist">
              اطلب عرضاً لمدرستك
            </Link>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 md:px-10">
            {[
              ["مختبرات", `${LABS.length}+`, "فيزياء، كيمياء، أحياء"],
              ["دقة المحاكاة", "RK4", "تكامل عددي للمعادلات"],
              ["الوصول", "مغلق", "للمدارس المشتركة فقط"],
              ["الأجهزة", "أي متصفح", "حاسوب، لوحي، هاتف"],
            ].map(([k, v, s], i) => (
              <div key={k} className={`py-7 ${i > 0 ? "md:border-r md:border-white/10 md:pr-8" : ""}`}>
                <dt className="text-xs text-mist/45">{k}</dt>
                <dd className="mt-2 text-2xl font-light text-mist">{v}</dd>
                <dd className="mt-1 text-xs text-mist/45">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <div className="grid gap-16 md:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">01 — المنهجية</p>
            <h2 className="mt-6 text-3xl font-light leading-snug md:text-[2.6rem]">
              لا نصوّر التجربة.
              <br />
              نبنيها.
            </h2>
          </div>
          <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
            {[
              ["فيزياء حقيقية خلف كل شاشة", "البندول يتأرجح وفق معادلته التفاضلية، والمعايرة تحسب الـ pH من التراكيز. حين يغيّر الطالب متغيراً، تتغير النتيجة كما ستتغير في المختبر."],
              ["مساحة آمنة للخطأ", "أحماض مركزة، دوائر كهربائية، جاذبية المشتري. يجرّب الطالب ما لا يسمح به مختبر المدرسة، ويعيد المحاولة دون تكلفة."],
              ["قياس قبل الإجابة", "كل مختبر ينتهي بتحدٍّ قيمه عشوائية لكل طالب. لا تُنسخ الإجابة، بل تُستنتج من البيانات التي جمعها بنفسه."],
              ["مصمم مع المنهاج", "ننتج المحتوى مع معلمي المدرسة: أوراق العمل، الأسئلة، وتسلسل التجارب بما يتوافق مع الخطة الدراسية لكل صف."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-line pt-6">
                <h3 className="text-lg font-medium">{t}</h3>
                <p className="mt-3 text-[0.95rem] leading-8 text-slate">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LABS */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">02 — المختبرات</p>
              <h2 className="mt-6 text-3xl font-light md:text-[2.6rem]">عينات مفتوحة للتجربة</h2>
            </div>
            <Link href="/labs" className="text-sm underline underline-offset-8 decoration-gold">كل المختبرات</Link>
          </div>
          <ol className="mt-16 border-t border-ink/80">
            {LABS.map((l, i) => (
              <li key={l.slug} className="group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-8 md:grid-cols-[4rem_1.2fr_2fr_auto] md:gap-8">
                <span className="num text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-normal">{l.title}</h3>
                  <p className="mt-1 text-xs text-slate">{l.subject} · {l.grades}</p>
                </div>
                <p className="col-start-2 text-[0.95rem] leading-7 text-slate md:col-start-auto">{l.summary}</p>
                <div className="col-start-2 md:col-start-auto">
                  {l.sample ? (
                    <Link href={`/labs/${l.slug}`} className="btn btn-line !py-2 text-sm">جرّب</Link>
                  ) : (
                    <span className="text-xs text-slate">للمشتركين</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PLATFORM */}
      <section id="platform" className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <p className="eyebrow">03 — المنصة</p>
        <h2 className="mt-6 max-w-2xl text-3xl font-light leading-snug md:text-[2.6rem]">
          ثلاث نوافذ على المختبر نفسه.
        </h2>
        <div className="mt-16 grid gap-px bg-line md:grid-cols-3">
          {[
            { r: "الطالب", h: "مختبراته وتحدياته", p: "يرى ما خُصص لصفه فقط، يجري التجربة، ويحفظ قياساته ونتيجته.", rows: [["قانون أوم", "مكتمل", "94"], ["المعايرة", "قيد التنفيذ", "—"], ["البندول", "جديد", "—"]] },
            { r: "المعلم", h: "صورة الصف كاملة", p: "من أكمل، من تعثّر، وأين. نتائج كل طالب ومحاولاته في مكان واحد.", rows: [["10-أ", "24 / 28", "81"], ["10-ب", "19 / 27", "76"], ["11-أ", "30 / 30", "88"]] },
            { r: "إدارة المدرسة", h: "أثر يمكن قياسه", p: "نسب الإنجاز حسب الصف والمادة، ونشاط المعلمين، وتقارير جاهزة للمراجعة.", rows: [["فيزياء", "87%", "↑"], ["كيمياء", "72%", "↑"], ["أحياء", "64%", "→"]] },
          ].map((c) => (
            <div key={c.r} className="flex flex-col bg-paper p-8">
              <p className="text-xs text-gold">{c.r}</p>
              <h3 className="mt-3 text-xl font-normal">{c.h}</h3>
              <p className="mt-3 text-[0.92rem] leading-7 text-slate">{c.p}</p>
              <div className="mt-8 border border-line bg-white text-sm">
                {c.rows.map((r) => (
                  <div key={r[0]} className="flex justify-between border-b border-line/70 px-4 py-2.5 last:border-0">
                    <span>{r[0]}</span>
                    <span className="flex gap-6 text-slate"><span>{r[1]}</span><span className="num w-6 text-left text-ink">{r[2]}</span></span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SCHOOLS */}
      <section id="schools" className="bg-night text-mist grid-night">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 md:grid-cols-[1fr_1.4fr] md:px-10 md:py-36">
          <div>
            <p className="eyebrow !text-gold-soft">04 — للمدارس</p>
            <h2 className="mt-6 text-3xl font-light leading-snug md:text-[2.6rem]">منصة مغلقة، بقرار.</h2>
            <p className="mt-6 max-w-md leading-8 text-mist/65">
              لا يوجد تسجيل فردي للطلاب. تشترك المدرسة، وننشئ نحن حسابات طلابها ومعلميها، ونفتح لكل صف المحتوى المخصص له.
            </p>
          </div>
          <ol className="space-y-0">
            {[
              ["الاتفاق", "نحدد مع المدرسة المواد والصفوف وعدد المقاعد."],
              ["التهيئة", "نجهّز المختبرات والمحتوى وفق خطة المدرسة الدراسية."],
              ["الحسابات", "ننشئ حسابات الطلاب والمعلمين والإدارة، ونسلّم بيانات الدخول."],
              ["المتابعة", "تقارير دورية للإدارة ودعم مستمر للمعلمين."],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-7">
                <span className="num text-gold-soft">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg">{t}</h3>
                  <p className="mt-1 text-sm leading-7 text-mist/55">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-28 text-center md:px-10">
        <h2 className="mx-auto max-w-2xl text-3xl font-light leading-snug md:text-[2.4rem]">
          لنصمم مختبرات مدرستك معاً.
        </h2>
        <p className="mx-auto mt-5 max-w-lg leading-8 text-slate">احجز عرضاً لفريقك الأكاديمي، ونريكم المنصة على منهاجكم.</p>
        <Link href="/contact" className="btn btn-ink mt-10">اطلب عرضاً</Link>
      </section>
    </main>
  );
}
