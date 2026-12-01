import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans-arabic/200.css";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "QAIRA — مختبرات افتراضية ومحتوى تعليمي", template: "%s · QAIRA" },
  description:
    "QAIRA تبني مختبرات علمية افتراضية ومحتوى تعليمي للمدارس الخاصة: تجارب تفاعلية دقيقة، متابعة للمعلم، وتقارير للإدارة.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
