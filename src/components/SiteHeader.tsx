import Link from "next/link";
import { AnimatedLogo } from "./Logo";
import NavLinks from "./NavLinks";
import { getT } from "@/i18n/server";
import { LangSwitch } from "@/i18n/client";

export async function SiteHeader() {
  const { t } = await getT();
  const nav = [
    { href: "/", label: t("الرئيسية", "Home") },
    { href: "/labs", label: t("المكتبة", "Library") },
    { href: "/schools", label: t("للمدارس", "For schools") },
    { href: "/about", label: t("عن QAIRA", "About") },
    { href: "/faq", label: t("الأسئلة الشائعة", "FAQ") },
    { href: "/contact", label: t("تواصل معنا", "Contact") },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 text-ink backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" aria-label="QAIRA" className="flex items-center gap-4">
          <AnimatedLogo className="h-10 w-auto" foldOnScroll />
          <span className="hidden border-s border-line ps-4 text-[11px] leading-4 text-slate xl:block">{t("محتوى تعليمي تفاعلي", "Interactive learning")}<br />{t("للمدارس الخاصة", "for private schools")}</span>
        </Link>
        <nav className="hidden items-center gap-7 text-[0.92rem] lg:flex"><NavLinks items={nav} /></nav>
        <div className="flex items-center gap-3 text-[0.9rem]">
          <LangSwitch className="px-2 text-ink/65 hover:text-ink" />
          <Link href="/contact" className="btn btn-line hidden !py-2 md:inline-flex">{t("اطلب عرضاً", "Book a demo")}</Link>
          <Link href="/login" className="btn btn-orange hidden !py-2 sm:inline-flex">{t("دخول المدارس", "School login")}</Link>
          <details className="group relative lg:hidden">
            <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center" aria-label={t("القائمة", "Menu")}>
              <span className="block h-px w-5 bg-current shadow-[0_6px_0_currentColor,0_-6px_0_currentColor]" />
            </summary>
            <div className="absolute end-0 top-12 w-60 rounded-xl border border-line bg-white p-2 shadow-xl">
              {[...nav, { href: "/login", label: t("دخول المدارس", "School login") }].map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2.5 text-sm text-ink/80 hover:bg-mint hover:text-ink">{n.label}</Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
