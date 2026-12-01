import { SiteHeader } from "@/components/SiteHeader";
import ContactForm from "./ContactForm";

export const metadata = { title: "تواصل معنا" };

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-28 pt-12 md:grid-cols-[1fr_1.5fr] md:px-10">
        <div>
          <p className="eyebrow">للمدارس الخاصة</p>
          <h1 className="mt-6 text-4xl font-light leading-tight md:text-5xl">اطلب عرضاً لمدرستك.</h1>
          <p className="mt-6 leading-8 text-slate">
            QAIRA متاحة للمدارس المشتركة فقط. أخبرنا عن مدرستك، وسنرتب جلسة نعرض فيها المختبرات على منهاجكم وصفوفكم.
          </p>
          <p className="mt-10 border-t border-line pt-6 text-sm leading-7 text-slate">
            أنت طالب أو معلم في مدرسة مشتركة؟ بيانات دخولك تصلك من إدارة مدرستك.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
