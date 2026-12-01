"use client";
import { useActionState, useState } from "react";
import { updateBranding, type BrandState } from "../../actions";
import { useT } from "@/i18n/client";
import { brandVars } from "@/lib/brand";

export default function Branding({ id, name, logo, primary, accent }: { id: string; name: string; logo: string | null; primary: string | null; accent: string | null }) {
  const t = useT();
  const [state, action, pending] = useActionState<BrandState, FormData>(updateBranding, {});
  const [p, setP] = useState(primary ?? "#1F4D3A");
  const [a, setA] = useState(accent ?? "#C9A24B");
  const [use, setUse] = useState(Boolean(primary && accent));
  const [preview, setPreview] = useState<string | null>(logo);
  const vars = use ? brandVars({ name, logo: null, primary: p, accent: a }) : undefined;

  return (
    <form action={action} className="mt-4 grid gap-6 border border-line bg-white p-5 lg:grid-cols-[1fr_260px]">
      <input type="hidden" name="id" value={id} />
      <div className="space-y-5">
        <label className="block text-sm">
          <span className="text-slate">{t("شعار المدرسة", "School logo")}</span>
          <input name="logo" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="field mt-1 !py-2 text-sm"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) setPreview(URL.createObjectURL(f)); }} />
          <span className="mt-1 block text-xs text-slate">{t("PNG أو SVG بخلفية شفافة، حتى 1 ميغابايت.", "PNG or SVG with a transparent background, up to 1 MB.")}</span>
        </label>
        {logo && (
          <label className="flex items-center gap-2 text-sm text-slate">
            <input type="checkbox" name="remove_logo" onChange={(e) => setPreview(e.target.checked ? null : logo)} /> {t("إزالة الشعار الحالي", "Remove current logo")}
          </label>
        )}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="use_colors" checked={use} onChange={(e) => setUse(e.target.checked)} /> {t("استخدم ألوان المدرسة", "Use the school’s colours")}
        </label>
        <div className={`grid grid-cols-2 gap-4 ${use ? "" : "pointer-events-none opacity-40"}`}>
          {([[t("اللون الأساسي", "Primary colour"), "brand_primary", p, setP], [t("اللون المميز", "Accent colour"), "brand_accent", a, setA]] as const).map(([label, n, v, set]) => (
            <label key={n} className="text-sm">
              <span className="text-slate">{label}</span>
              <span className="mt-1 flex items-center gap-2">
                <input type="color" value={v} onChange={(e) => set(e.target.value)} className="h-10 w-12 cursor-pointer border border-line bg-white p-1" />
                <input name={n} value={v} onChange={(e) => set(e.target.value)} dir="ltr" className="field num !py-2" pattern="#[0-9a-fA-F]{6}" />
              </span>
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button disabled={pending} className="btn btn-ink !py-2 text-sm">{pending ? t("جارٍ الحفظ…", "Saving…") : t("حفظ الهوية", "Save identity")}</button>
          {state.ok && <p className="text-sm text-ok">{state.ok}</p>}
          {state.error && <p className="text-sm text-bad">{state.error}</p>}
        </div>
      </div>

      <div style={vars} aria-hidden>
        <p className="mb-2 text-xs text-slate">{t("معاينة البوابة", "Portal preview")}</p>
        <div className="overflow-hidden border border-line">
          <div className="flex items-center gap-2.5 bg-night p-3 text-mist">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="h-8 w-8 rounded-[3px] bg-white object-contain p-0.5" />
            ) : (
              <span className="grid h-8 w-8 place-items-center rounded-[3px] bg-gold-soft text-sm text-night">{name.trim().charAt(0)}</span>
            )}
            <span className="truncate text-xs">{name}</span>
          </div>
          <div className="space-y-2 bg-paper p-3">
            <p className="text-[10px] text-gold">{t("الصف 8", "Grade 8")}</p>
            <div className="h-2 w-2/3 bg-bone" />
            <div className="grid grid-cols-2 gap-1.5 pt-1"><div className="h-10 border border-line bg-white" /><div className="h-10 border border-line bg-white" /></div>
            <div className="mt-1 h-6 w-16 bg-ink" />
          </div>
        </div>
      </div>
    </form>
  );
}
