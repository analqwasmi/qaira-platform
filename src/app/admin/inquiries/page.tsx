import { requireProfile } from "@/lib/auth";
import { PageHead, Empty } from "@/components/AppShell";
import { markInquiry } from "../actions";

export default async function Inquiries() {
  const { supabase } = await requireProfile(["qaira_admin"]);
  const { data } = await supabase.from("inquiries").select("*").order("handled").order("created_at", { ascending: false });
  return (
    <>
      <PageHead eyebrow="من الموقع العام" title="طلبات العروض" />
      {(data ?? []).length === 0 ? <Empty>لا توجد طلبات بعد.</Empty> : (
        <div className="space-y-3">
          {(data ?? []).map((r) => (
            <article key={r.id} className={`border border-line bg-white p-5 ${r.handled ? "opacity-60" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg">{r.school_name} <span className="text-sm text-slate">· {r.city}</span></h3>
                  <p className="mt-1 text-sm text-slate">{r.contact_name}{r.role && ` · ${r.role}`}{r.students && ` · ${r.students} طالب`}</p>
                  <p className="mt-1 text-sm" dir="ltr" style={{ textAlign: "right" }}>{[r.email, r.phone].filter(Boolean).join(" · ")}</p>
                </div>
                <div className="text-left">
                  <p className="num text-xs text-slate">{new Date(r.created_at).toLocaleDateString("ar-JO")}</p>
                  <form action={markInquiry} className="mt-2"><input type="hidden" name="id" value={r.id} /><input type="hidden" name="handled" value={String(!r.handled)} />
                    <button className="btn btn-line !px-3 !py-1 text-xs">{r.handled ? "إعادة فتح" : "تمت المتابعة"}</button></form>
                </div>
              </div>
              {r.message && <p className="mt-4 border-t border-line pt-4 text-sm leading-7">{r.message}</p>}
            </article>
          ))}
        </div>
      )}
    </>
  );
}
