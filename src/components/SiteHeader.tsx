import Link from "next/link";
import { Lockup } from "./Logo";
import { getT } from "@/i18n/server";
import { LangSwitch } from "@/i18n/client";

export async function SiteHeader({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = await getT();
  const dark = tone === "dark";
  const nav = [
    { href: "/labs", label: t("المختبرات", "Labs") },
    { href: "/schools", label: t("للمدارس", "For schools") },
    { href: "/about", label: t("عن QAIRA", "About") },
    { href: "/faq", label: t("الأسئلة الشائعة", "FAQ") },
  ];
  return (
    <header className={`relative z-20 ${dark ? "text-mist" : "text-ink"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-6 md:px-10">
        <Link href="/" aria-label="QAIRA"><Lockup gold={dark ? "#D9BC85" : "#B08D57"} /></Link>
        <nav className="hidden items-center gap-9 text-[0.92rem] lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="opacity-75 transition hover:opacity-100">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-5 text-[0.9rem]">
          <LangSwitch />
          <Link href="/login" className="hidden opacity-75 transition hover:opacity-100 sm:inline">{t("دخول المدارس", "School login")}</Link>
          <Link href="/contact" className={`btn ${dark ? "btn-gold" : "btn-ink"} hidden md:inline-flex`}>{t("اطلب عرضاً", "Book a demo")}</Link>
          <details className="group relative lg:hidden">
            <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center" aria-label={t("القائمة", "Menu")}>
              <span className="block h-px w-5 bg-current shadow-[0_6px_0_currentColor,0_-6px_0_currentColor]" />
            </summary>
            <div className={`absolute end-0 top-12 w-60 border p-2 shadow-xl ${dark ? "border-white/10 bg-night" : "border-line bg-paper"}`}>
              {[...nav, { href: "/login", label: t("دخول المدارس", "School login") }, { href: "/contact", label: t("اطلب عرضاً", "Book a demo") }].map((n) => (
                <Link key={n.href} href={n.href} className="block px-3 py-2.5 text-sm opacity-80 hover:opacity-100">{n.label}</Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
