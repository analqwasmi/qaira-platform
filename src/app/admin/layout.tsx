import { AppShell } from "@/components/AppShell";
import { requireProfile } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireProfile(["qaira_admin"]);
  return (
    <AppShell
      nav={[
        { href: "/admin", label: "المدارس" },
        { href: "/admin/content", label: "المحتوى" },
        { href: "/admin/inquiries", label: "طلبات العروض" },
      ]}
      name={profile.full_name} role={profile.role} schoolName="لوحة التحكم المركزية">
      {children}
    </AppShell>
  );
}
