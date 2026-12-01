import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { LABS, labBySlug } from "@/labs/registry";
import LabRunner from "@/labs/LabRunner";

export function generateStaticParams() {
  return LABS.filter((l) => l.sample).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const lab = labBySlug((await params).slug);
  return { title: lab?.title ?? "مختبر" };
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const lab = labBySlug((await params).slug);
  if (!lab || !lab.sample) notFound();
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-8 md:px-10">
        <Link href="/labs" className="text-sm text-slate hover:text-ink">← كل المختبرات</Link>
        <div className="mt-8 grid gap-8 border-b border-line pb-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="eyebrow">{lab.subject} · عينة مفتوحة</p>
            <h1 className="mt-4 text-4xl font-light md:text-5xl">{lab.title}</h1>
            <p className="mt-5 max-w-xl leading-8 text-slate">{lab.summary}</p>
          </div>
          <div>
            <p className="text-xs text-slate">أهداف التعلم</p>
            <ul className="mt-3 space-y-2 text-[0.95rem]">
              {lab.objectives.map((o) => <li key={o} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />{o}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10"><LabRunner slug={lab.slug} /></div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-line bg-ivory p-8">
          <p className="max-w-xl leading-8">في نسخة المدارس تُحفظ قياسات الطالب ونتيجته، ويراها معلمه في لوحة الصف.</p>
          <Link href="/contact" className="btn btn-ink">اطلب عرضاً لمدرستك</Link>
        </div>
      </section>
    </main>
  );
}
