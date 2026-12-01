import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans/300.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/500.css";
import "./globals.css";
import { getT } from "@/i18n/server";
import { I18nProvider } from "@/i18n/client";

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getT();
  const title = t("QAIRA — مختبرات افتراضية ومحتوى تعليمي", "QAIRA — Virtual labs & learning content");
  const description = t(
    "QAIRA تبني مختبرات علمية افتراضية ومحتوى تعليمياً للمدارس الخاصة: تجارب تفاعلية دقيقة، متابعة للمعلم، وتقارير للإدارة.",
    "QAIRA builds virtual science labs and learning content for private schools: rigorous interactive experiments, teacher insight and school-level reporting.",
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
