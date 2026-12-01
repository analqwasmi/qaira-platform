import Link from "next/link";
import { Monogram, Wordmark } from "@/components/Logo";
import LoginForm from "./LoginForm";

export const metadata = { title: "دخول المدارس" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="grid min-h-screen bg-night text-mist grid-night md:grid-cols-[1fr_1.1fr]">
      <section className="flex flex-col justify-between p-8 md:p-14">
        <Link href="/" className="flex items-center gap-3 self-start" dir="ltr">
          <Monogram className="h-9 w-9" gold="#D9BC85" />
          <Wordmark className="h-4 w-auto" />
        </Link>
        <div className="mx-auto w-full max-w-sm py-16">
          <p className="eyebrow !text-gold-soft">بوابة المدارس</p>
          <h1 className="mt-5 text-3xl font-extralight">دخول المدارس المشتركة</h1>
          <p className="mt-3 text-sm leading-7 text-mist/55">للطلاب والمعلمين وإدارات المدارس. بيانات الدخول تصلك من مدرستك، ولا يوجد تسجيل ذاتي.</p>
          <div className="mt-10"><LoginForm next={next} /></div>
        </div>
        <p className="text-xs text-mist/35">نسيت كلمة المرور؟ تواصل مع إدارة مدرستك لإعادة تعيينها.</p>
      </section>
      <aside className="relative hidden items-center justify-center border-r border-white/10 md:flex">
        <Monogram className="h-[46%] w-[46%] text-mist/[0.07]" gold="rgba(217,188,133,0.35)" />
      </aside>
    </main>
  );
}
