import { SiteHeader } from "@/components/SiteHeader";
import { PageHero } from "@/components/ui";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("الخصوصية والأمان", "Privacy & security") }; }

export default async function Privacy() {
  const { t } = await getT();
  const blocks = [
    [t("ما نجمعه", "What we collect"), t("نجمع الحد الأدنى اللازم للتعليم: اسم الطالب، صفه، اسم المستخدم، ونتائج المختبرات وقياساتها. لا نطلب بريداً إلكترونياً شخصياً للطالب.", "Only what teaching needs: the student's name, grade, username, and lab results and measurements. We do not require a student's personal email.")],
    [t("من يرى البيانات", "Who sees the data"), t("الطالب يرى بياناته فقط. المعلم يرى طلاب مدرسته. إدارة المدرسة ترى مدرستها فقط. فريق QAIRA يصل للبيانات لأغراض الدعم والتشغيل فقط.", "Students see only their own data. Teachers see their school's students. School leadership sees only its own school. The QAIRA team accesses data only to operate and support the service.")],
    [t("كيف نحميها", "How we protect it"), t("الصلاحيات مفروضة على مستوى قاعدة البيانات لكل صف من البيانات، والاتصال مشفّر بالكامل، وكلمات المرور مخزّنة بتشفير أحادي الاتجاه، ولا يمكن لأي طالب إنشاء حساب بنفسه.", "Permissions are enforced in the database row by row, all traffic is encrypted, passwords are stored with one-way hashing, and no one can self-register.")],
    [t("لا إعلانات، لا بيع", "No ads, no selling"), t("لا نعرض إعلانات، ولا نبيع البيانات أو نشاركها مع أي طرف لأغراض تسويقية.", "We show no advertising and never sell or share data for marketing.")],
    [t("الاحتفاظ والحذف", "Retention & deletion"), t("تبقى البيانات طوال مدة الاشتراك ولفترة متفق عليها بعده، ويمكن للمدرسة طلب تصديرها أو حذفها في أي وقت.", "Data is kept for the subscription and an agreed period afterwards. Schools can request export or deletion at any time.")],
    [t("التواصل", "Contact"), t("لأي سؤال عن الخصوصية، تواصل معنا عبر صفحة التواصل وسنرد خلال يومي عمل.", "For any privacy question, reach us through the contact page and we'll reply within two working days.")],
  ];
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow={t("الثقة", "Trust")} title={t("بيانات الطلاب أمانة.", "Student data is a trust.")}
        lead={t("هكذا نتعامل مع بيانات المدارس والطلاب، بلغة واضحة.", "How we handle school and student data, in plain language.")} />
      <section className="mx-auto max-w-4xl px-5 pb-28 md:px-10">
        {blocks.map(([h, d]) => (
          <div key={h} className="grid gap-4 border-t border-line py-10 md:grid-cols-[14rem_1fr]">
            <h2 className="display text-2xl">{h}</h2>
            <p className="leading-8 text-slate">{d}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
