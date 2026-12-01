"use client";
import { createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { COOKIE, makeT, type Locale } from "./shared";

const Ctx = createContext<Locale>("ar");
export const I18nProvider = ({ locale, children }: { locale: Locale; children: React.ReactNode }) => (
  <Ctx.Provider value={locale}>{children}</Ctx.Provider>
);
export const useLocale = () => useContext(Ctx);
export const useT = () => makeT(useContext(Ctx));

export function LangSwitch({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const next: Locale = locale === "ar" ? "en" : "ar";
  return (
    <button
      type="button"
      className={`text-[0.85rem] opacity-75 transition hover:opacity-100 ${className}`}
      lang={next}
      onClick={() => {
        document.cookie = `${COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
        router.refresh();
      }}
      aria-label={next === "en" ? "Switch to English" : "التبديل إلى العربية"}
    >
      {next === "en" ? "English" : "العربية"}
    </button>
  );
}
