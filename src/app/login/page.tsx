import Link from "next/link";
import { Monogram, Wordmark } from "@/components/Logo";
import LoginForm from "./LoginForm";
import { getT } from "@/i18n/server";
import { LangSwitch } from "@/i18n/client";

export async function generateMetadata() { const { t } = await getT(); return { title: t("دخول المدارس", "School login") }; }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const { t } = await getT();
  return (
    <main className="grid min-h-screen bg-forest text-snow grid-forest md:grid-cols-[1fr_1.1fr]">
      <section className="flex flex-col justify-between p-8 md:p-14">
        <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3" dir="ltr">
          <Monogram className="h-10 w-10" tone="dark" />
          <Wordmark className="h-7 w-auto text-white" />
        </Link>
        <LangSwitch />
        </div>
        <div className="mx-auto w-full max-w-sm py-16">
          <p className="text-sm text-peach">{t("بوابة المدارس", "Schools portal")}</p>
          <h1 className="display mt-5 text-4xl">{t("دخول المدارس المشتركة", "Sign in to your school")}</h1>
          <p className="mt-3 text-sm leading-7 text-snow/55">{t("للطلاب والمعلمين وإدارات المدارس. بيانات الدخول تصلك من مدرستك، ولا يوجد تسجيل ذاتي.", "For students, teachers and school leaders. Your credentials come from your school — there is no self sign-up.")}</p>
          <div className="mt-10"><LoginForm next={next} /></div>
        </div>
        <p className="text-xs text-snow/35">{t("نسيت كلمة المرور؟ تواصل مع إدارة مدرستك لإعادة تعيينها.", "Forgot your password? Ask your school to reset it.")}</p>
      </section>
      <aside className="relative hidden items-center justify-center border-s border-white/10 md:flex">
        <Monogram className="h-[46%] w-[46%]" tone="dark" />
      </aside>
    </main>
  );
}
