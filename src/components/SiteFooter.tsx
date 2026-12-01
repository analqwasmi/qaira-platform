import Link from "next/link";
import { Monogram, Wordmark } from "./Logo";
import { getT } from "@/i18n/server";
import { LangSwitch } from "@/i18n/client";

export async function SiteFooter() {
  const { t } = await getT();
  const cols = [
    { h: t("المنصة", "Platform"), links: [["/labs", t("المكتبة", "Library")], ["/schools", t("للمدارس", "For schools")], ["/schools#how", t("كيف يعمل الاشتراك", "How it works")]] },
    { h: t("الشركة", "Company"), links: [["/about", t("عن QAIRA", "About")], ["/faq", t("الأسئلة الشائعة", "FAQ")], ["/contact", t("تواصل معنا", "Contact")]] },
    { h: t("الثقة", "Trust"), links: [["/privacy", t("الخصوصية والأمان", "Privacy & security")], ["/login", t("دخول المدارس", "School login")]] },
  ];
  return (
    <footer className="bg-night text-mist">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-10">
        <div className="grid gap-14 border-b border-white/10 pb-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-3" dir="ltr">
              <Monogram className="h-10 w-10" gold="#D9BC85" />
              <Wordmark className="h-4 w-auto" />
            </div>
            <p className="display mt-8 max-w-xs text-2xl text-mist/90">{t("التعلّم يبقى حين يُعاش.", "Learning lasts when it’s lived.")}</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-mist/50">
              {t("محتوى تعليمي تفاعلي لكل المواد، على منصة تحمل هوية مدرستك. متاحة حصرياً للمدارس المشتركة.", "Interactive learning content for every subject, on a platform that wears your school’s identity. Available exclusively to subscribed schools.")}
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h} className="text-sm">
              <p className="text-xs tracking-wide text-gold-soft">{c.h}</p>
              <ul className="mt-5 space-y-3 text-mist/65">
                {c.links.map(([href, label]) => <li key={href}><Link href={href} className="transition hover:text-mist">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 py-7 text-xs text-mist/40">
          <span>© {new Date().getFullYear()} QAIRA. {t("جميع الحقوق محفوظة.", "All rights reserved.")}</span>
          <LangSwitch className="!text-xs" />
        </div>
      </div>
    </footer>
  );
}
