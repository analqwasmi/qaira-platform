import { AppShell } from "@/components/AppShell";
import { requireProfile } from "@/lib/auth";

export const dynamic = "force-dynamic";

const NAV = {
  student: [{ href: "/portal", label: "مختبراتي" }],
  teacher: [{ href: "/portal", label: "صفوفي" }],
  school_admin: [
    { href: "/portal", label: "نظرة عامة" },
    { href: "/portal/classes", label: "الصفوف والطلاب" },
  ],
} as const;

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireProfile(["student", "teacher", "school_admin"]);
  return (
    <AppShell nav={[...NAV[profile.role as keyof typeof NAV]]} name={profile.full_name} role={profile.role} schoolName={profile.school?.name}>
      {children}
    </AppShell>
  );
}
