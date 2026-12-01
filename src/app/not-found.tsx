import Link from "next/link";
import { Monogram } from "@/components/Logo";
import { getT } from "@/i18n/server";

export default async function NotFound() {
  const { t } = await getT();
  return (
    <main className="grid min-h-screen place-items-center bg-night px-5 text-center text-mist grid-night">
      <div>
        <Monogram className="mx-auto h-16 w-16" gold="#D9BC85" />
        <p className="num mt-10 text-sm text-gold-soft">404</p>
        <h1 className="display mt-4 text-5xl">{t("هذه التجربة غير موجودة.", "This experiment doesn't exist.")}</h1>
        <p className="mt-4 text-mist/60">{t("ربما نُقلت الصفحة أو كُتب الرابط بشكل مختلف.", "The page may have moved, or the link may be mistyped.")}</p>
        <Link href="/" className="btn btn-gold mt-10">{t("العودة للرئيسية", "Back to home")}</Link>
      </div>
    </main>
  );
}
