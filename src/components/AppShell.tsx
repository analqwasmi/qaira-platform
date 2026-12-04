import Link from "next/link";
import { Monogram, Wordmark } from "./Logo";
import { signOut } from "@/app/login/actions";
import { getT } from "@/i18n/server";
import { LangSwitch } from "@/i18n/client";
import { brandVars, type Brand } from "@/lib/brand";

export const roleLabel = (t: (a: string, e: string) => string, r: string) =>
  ({ qaira_admin: t("فريق QAIRA", "QAIRA team"), school_admin: t("إدارة المدرسة", "School admin"), teacher: t("معلم", "Teacher"), student: t("طالب", "Student") } as Record<string, string>)[r] ?? r;

export async function AppShell({
  nav, name, role, schoolName, brand, children,
}: {
  nav: { href: string; label: string }[]; name: string; role: string; schoolName?: string | null; brand?: Brand | null; children: React.ReactNode;
}) {
  const { t } = await getT();
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[250px_1fr]" style={brandVars(brand)}>
      <aside className="flex flex-col bg-forest text-snow md:sticky md:top-0 md:h-screen">
        {brand ? (
          <div className="flex items-center gap-3 border-b border-white/10 p-5">
            {brand.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={brand.logo} alt="" className="h-11 w-11 shrink-0 rounded-xl bg-white object-contain p-1" />
            ) : (
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-peach text-lg text-forest">{brand.name.trim().charAt(0)}</span>
            )}
            <p className="text-sm leading-5">{brand.name}</p>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3 border-b border-white/10 p-5 md:block">
            <Link href="/" className="inline-flex items-center gap-2.5" dir="ltr">
              <Monogram className="h-8 w-8" tone="dark" />
              <Wordmark className="h-6 w-auto text-white" />
            </Link>
            {schoolName && <p className="text-xs text-snow/50 md:mt-5">{schoolName}</p>}
          </div>
        )}
        <nav className="flex gap-1 overflow-x-auto p-3 text-sm md:flex-1 md:flex-col">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-xl px-3 py-2 text-snow/70 transition hover:bg-white/5 hover:text-snow">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden border-t border-white/10 p-5 md:block">
          <p className="text-sm">{name}</p>
          <p className="mt-0.5 text-xs text-peach">{roleLabel(t, role)}</p>
          <div className="mt-4 flex items-center justify-between">
            <form action={signOut}><button className="text-xs text-snow/50 hover:text-snow">{t("تسجيل الخروج", "Sign out")}</button></form>
            <LangSwitch className="!text-xs text-snow/60" />
          </div>
          {brand && (
            <p className="mt-5 inline-flex items-center gap-1.5 text-[10px] text-snow/40" dir="ltr">
              <span>Powered by</span><Monogram className="h-4 w-4" tone="mono" /><Wordmark className="h-3 w-auto" sun="currentColor" />
            </p>
          )}
        </div>
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-12 md:py-12">
        <div className="mb-6 flex items-center justify-between text-xs text-slate md:hidden">
          <span>{name} · {roleLabel(t, role)}</span>
          <span className="flex gap-4"><LangSwitch className="!text-xs" /><form action={signOut}><button>{t("خروج", "Sign out")}</button></form></span>
        </div>
        {children}
      </main>
    </div>
  );
}

export function PageHead({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <div>
        {eyebrow && <p className="text-sm text-green">{eyebrow}</p>}
        <h1 className="display mt-3 text-4xl">{title}</h1>
      </div>
      {children}
    </div>
  );
}

export function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="border border-line bg-white p-5">
      <p className="text-xs text-slate">{label}</p>
      <p className="num mt-2 text-3xl font-light">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate">{hint}</p>}
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <div className="border border-dashed border-line p-10 text-center text-sm text-slate">{children}</div>;
}

export const SUBJECT_EN: Record<string, string> = {
  "فيزياء": "Physics", "كيمياء": "Chemistry", "أحياء": "Biology", "علوم": "Science", "رياضيات": "Mathematics",
  "لغة عربية": "Arabic", "لغة إنجليزية": "English", "لغة وأدب": "Language & literature", "تاريخ": "History", "جغرافيا": "Geography",
  "دراسات اجتماعية": "Social studies", "تربية إسلامية": "Islamic studies", "تربية وطنية": "Civics", "حاسوب": "Computing", "فنون": "Arts",
};
export const SUBJECTS = Object.keys(SUBJECT_EN);
