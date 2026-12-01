import { SiteHeader } from "@/components/SiteHeader";
import { Eyebrow } from "@/components/ui";
import ContactForm from "./ContactForm";
import { getT } from "@/i18n/server";

export async function generateMetadata() { const { t } = await getT(); return { title: t("تواصل معنا", "Contact") }; }

export default async function ContactPage() {
  const { t } = await getT();
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-28 pt-12 md:grid-cols-[1fr_1.5fr] md:px-10 md:pt-20">
        <div>
          <Eyebrow>{t("للمدارس الخاصة", "For private schools")}</Eyebrow>
          <h1 className="display mt-6 text-5xl md:text-6xl">{t("اطلب عرضاً لمدرستك.", "Book a demo for your school.")}</h1>
          <p className="mt-6 leading-8 text-slate">
            {t("QAIRA متاحة للمدارس المشتركة فقط. أخبرنا عن مدرستك، وسنرتب جلسة نعرض فيها المختبرات على منهاجكم وصفوفكم.", "QAIRA is available to subscribed schools only. Tell us about your school and we'll arrange a session showing the labs on your own curriculum and grades.")}
          </p>
          <dl className="mt-12 space-y-6 border-t border-line pt-8 text-sm">
            <div><dt className="text-slate">{t("مدة الجلسة", "Session length")}</dt><dd className="mt-1">{t("45 دقيقة، عن بُعد أو في المدرسة", "45 minutes, online or on site")}</dd></div>
            <div><dt className="text-slate">{t("نرد خلال", "We reply within")}</dt><dd className="mt-1">{t("يومي عمل", "Two working days")}</dd></div>
            <div><dt className="text-slate">{t("طالب أو معلم؟", "Student or teacher?")}</dt><dd className="mt-1 leading-7">{t("بيانات دخولك تصلك من إدارة مدرستك.", "Your login details come from your school.")}</dd></div>
          </dl>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
