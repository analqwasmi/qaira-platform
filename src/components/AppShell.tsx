import Link from "next/link";
import { Monogram, Wordmark } from "./Logo";
import { signOut } from "@/app/login/actions";
import { getT } from "@/i18n/server";
import { LangSwitch } from "@/i18n/client";

export const roleLabel = (t: (a: string, e: string) => string, r: string) =>
  ({ qaira_admin: t("فريق QAIRA", "QAIRA team"), school_admin: t("إدارة المدرسة", "School admin"), teacher: t("معلم", "Teacher"), student: t("طالب", "Student") } as Record<string, string>)[r] ?? r;

export async function AppShell({
  nav, name, role, schoolName, children,
}: {
  nav: { href: string; label: string }[]; name: string; role: string; schoolName?: string | null; children: React.ReactNode;
}) {
  const { t } = await getT();
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[250px_1fr]">
      <aside className="flex flex-col bg-night text-mist md:sticky md:top-0 md:h-screen">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 p-5 md:block">
          <Link href="/" className="inline-flex items-center gap-2.5" dir="ltr">
            <Monogram className="h-7 w-7" gold="#D9BC85" />
            <Wordmark className="h-3 w-auto" />
          </Link>
          {schoolName && <p className="text-xs text-mist/50 md:mt-5">{schoolName}</p>}
        </div>
        <nav className="flex gap-1 overflow-x-auto p-3 text-sm md:flex-1 md:flex-col">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-[2px] px-3 py-2 text-mist/70 transition hover:bg-white/5 hover:text-mist">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden border-t border-white/10 p-5 md:block">
          <p className="text-sm">{name}</p>
          <p className="mt-0.5 text-xs text-gold-soft">{roleLabel(t, role)}</p>
          <div className="mt-4 flex items-center justify-between">
            <form action={signOut}><button className="text-xs text-mist/50 hover:text-mist">{t("تسجيل الخروج", "Sign out")}</button></form>
            <LangSwitch className="!text-xs text-mist/60" />
          </div>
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
        {eyebrow && <p className="text-sm text-gold">{eyebrow}</p>}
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

export const SUBJECTS = ["فيزياء", "كيمياء", "أحياء", "علوم", "رياضيات"];
export const SUBJECT_EN: Record<string, string> = { "فيزياء": "Physics", "كيمياء": "Chemistry", "أحياء": "Biology", "علوم": "Science", "رياضيات": "Mathematics" };
