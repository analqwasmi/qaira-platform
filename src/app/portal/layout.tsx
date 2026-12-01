import { AppShell } from "@/components/AppShell";
import { requireProfile } from "@/lib/auth";
import { getT } from "@/i18n/server";

export const dynamic = "force-dynamic";


export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireProfile(["student", "teacher", "school_admin"]);
  const { t } = await getT();
  const NAV = {
    student: [{ href: "/portal", label: t("مختبراتي", "My labs") }],
    teacher: [{ href: "/portal", label: t("صفوفي", "My classes") }],
    school_admin: [
      { href: "/portal", label: t("نظرة عامة", "Overview") },
      { href: "/portal/classes", label: t("الصفوف والطلاب", "Classes & students") },
    ],
  };
  return (
    <AppShell nav={[...NAV[profile.role as keyof typeof NAV]]} name={profile.full_name} role={profile.role} schoolName={profile.school?.name}>
      {children}
    </AppShell>
  );
}
