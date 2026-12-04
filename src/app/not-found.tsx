import Link from "next/link";
import { Monogram } from "@/components/Logo";
import { getT } from "@/i18n/server";

export default async function NotFound() {
  const { t } = await getT();
  return (
    <main className="grid min-h-screen place-items-center bg-forest px-5 text-center text-snow grid-forest">
      <div>
        <Monogram className="mx-auto h-20 w-20" tone="dark" />
        <p className="num mt-10 text-sm text-peach">404</p>
        <h1 className="display mt-4 text-5xl">{t("هذه التجربة غير موجودة.", "This experiment doesn't exist.")}</h1>
        <p className="mt-4 text-snow/60">{t("ربما نُقلت الصفحة أو كُتب الرابط بشكل مختلف.", "The page may have moved, or the link may be mistyped.")}</p>
        <Link href="/" className="btn btn-orange mt-10">{t("العودة للرئيسية", "Back to home")}</Link>
      </div>
    </main>
  );
}
