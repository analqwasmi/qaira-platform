import { AppShell } from "@/components/AppShell";
import { requireProfile } from "@/lib/auth";
import { getT } from "@/i18n/server";
import type { Brand } from "@/lib/brand";

export const dynamic = "force-dynamic";


export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const { profile, supabase } = await requireProfile(["student", "teacher", "school_admin"]);
  // Branding columns come from migration 0003; if it hasn't run yet, fall back to the QAIRA look.
  const { data: b } = profile.school_id
    ? await supabase.from("schools").select("logo_url, brand_primary, brand_accent").eq("id", profile.school_id).maybeSingle()
    : { data: null };
  const brand: Brand | null = profile.school ? { name: profile.school.name, logo: b?.logo_url ?? null, primary: b?.brand_primary ?? null, accent: b?.brand_accent ?? null } : null;
  const { t } = await getT();
  const NAV = {
    student: [{ href: "/portal", label: t("محتواي", "My content") }],
    teacher: [{ href: "/portal", label: t("صفوفي", "My classes") }],
    school_admin: [
      { href: "/portal", label: t("نظرة عامة", "Overview") },
      { href: "/portal/classes", label: t("الصفوف والطلاب", "Classes & students") },
    ],
  };
  return (
    <AppShell nav={[...NAV[profile.role as keyof typeof NAV]]} name={profile.full_name} role={profile.role} schoolName={profile.school?.name} brand={brand}>
      {children}
    </AppShell>
  );
}
