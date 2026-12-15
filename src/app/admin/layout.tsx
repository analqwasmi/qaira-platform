import { AppShell } from "@/components/AppShell";
import { requireProfile } from "@/lib/auth";
import { getT } from "@/i18n/server";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await requireProfile(["qaira_admin"]);
  const { t } = await getT();
  return (
    <AppShell
      nav={[
        { href: "/admin", label: t("المدارس", "Schools") },
        { href: "/admin/library", label: t("مكتبة الدروس", "Lesson library") },
        { href: "/admin/content", label: t("المحتوى", "Content") },
        { href: "/admin/inquiries", label: t("طلبات العروض", "Demo requests") },
      ]}
      name={profile.full_name} role={profile.role} schoolName={t("لوحة التحكم المركزية", "Central dashboard")}>
      {children}
    </AppShell>
  );
}
