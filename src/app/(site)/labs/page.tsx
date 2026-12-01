import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { LABS } from "@/labs/registry";

export const metadata = { title: "المختبرات" };

export default function LabsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 pb-28 pt-12 md:px-10">
        <p className="eyebrow">المختبرات</p>
        <h1 className="mt-6 max-w-2xl text-4xl font-light leading-tight md:text-5xl">جرّب بنفسك قبل أن تقرر.</h1>
        <p className="mt-6 max-w-xl leading-8 text-slate">
          هذه عينات كاملة من مختبرات QAIRA، مفتوحة للزوار. في المنصة يحفظ الطالب قياساته ونتيجته، ويراها معلمه.
        </p>
        <div className="mt-16 grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
          {LABS.map((l) => (
            <article key={l.slug} className="flex flex-col bg-paper p-8">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gold">{l.subject}</span>
                <span className="num text-slate">{l.minutes} min</span>
              </div>
              <h2 className="mt-6 text-2xl font-light">{l.title}</h2>
              <p className="mt-3 flex-1 text-[0.93rem] leading-7 text-slate">{l.summary}</p>
              <p className="mt-6 text-xs text-slate">{l.grades}</p>
              <div className="mt-6 border-t border-line pt-5">
                {l.sample ? (
                  <Link href={`/labs/${l.slug}`} className="text-sm underline decoration-gold underline-offset-8">افتح المختبر</Link>
                ) : (
                  <span className="text-sm text-slate">متاح للمدارس المشتركة</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
