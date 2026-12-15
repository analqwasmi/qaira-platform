import type { Metadata } from "next";
import "@fontsource/rubik/arabic-400.css";
import "@fontsource/rubik/arabic-500.css";
import "@fontsource/rubik/arabic-600.css";
import "@fontsource/rubik/arabic-700.css";
import "@fontsource/rubik/latin-400.css";
import "@fontsource/rubik/latin-500.css";
import "@fontsource/rubik/latin-600.css";
import "@fontsource/rubik/latin-700.css";
import "@fontsource/baloo-bhaijaan-2/arabic-600.css";
import "@fontsource/baloo-bhaijaan-2/arabic-700.css";
import "@fontsource/baloo-bhaijaan-2/arabic-800.css";
import "@fontsource/baloo-bhaijaan-2/latin-600.css";
import "@fontsource/baloo-bhaijaan-2/latin-700.css";
import "@fontsource/baloo-bhaijaan-2/latin-800.css";
import "./globals.css";
import { getT } from "@/i18n/server";
import { I18nProvider } from "@/i18n/client";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getT();
  const title = t("QAIRA — محتوى تعليمي تفاعلي لكل المواد", "QAIRA — Interactive learning for every subject");
  const description = t(
    "QAIRA تطوّر محتوى تعليمياً تفاعلياً للمدارس الخاصة في كل المواد: مختبرات افتراضية، قصص تفاعلية، ومدرّبات حفظ، على منصة بهوية المدرسة.",
    "QAIRA develops interactive learning content for private schools across every subject: virtual labs, interactive stories and memory trainers, on a platform branded as your school.",
  );
  return {
    metadataBase: new URL("https://qaira-platform.vercel.app"),
    title: { default: title, template: "%s · QAIRA" },
    description,
    openGraph: { title, description, siteName: "QAIRA", locale: locale === "ar" ? "ar_JO" : "en_US", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, dir } = await getT();
  return (
    <html lang={locale} dir={dir}>
      <body><I18nProvider locale={locale}>{children}</I18nProvider></body>
    </html>
  );
}
