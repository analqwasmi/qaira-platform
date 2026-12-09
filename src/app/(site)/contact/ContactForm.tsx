"use client";
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "./actions";
import { useT } from "@/i18n/client";

function F({ n, l, t = "text", req }: { n: string; l: string; t?: string; req?: boolean }) {
  return (
    <label className="block text-sm">
      <span className="text-ink/80">{l}{req && <span className="text-green"> *</span>}</span>
      <input name={n} type={t} required={req} className="field mt-2" dir={t === "email" || t === "tel" ? "ltr" : undefined} />
    </label>
  );
}

export default function ContactForm() {
  const t = useT();
  const [state, action, pending] = useActionState<ContactState, FormData>(submitInquiry, null);
  if (state?.ok)
    return (
      <div className="border border-line bg-white p-10">
        <p className="text-sm text-green">{t("تم الاستلام", "Received")}</p>
        <p className="display mt-4 text-3xl">{t("شكراً لك. سيتواصل معك فريق QAIRA خلال يومي عمل.", "Thank you. The QAIRA team will be in touch within two working days.")}</p>
      </div>
    );
  return (
    <form action={action} className="grid gap-5 border border-line bg-white p-8 sm:grid-cols-2">
      <F n="school_name" l={t("اسم المدرسة", "School name")} req />
      <F n="city" l={t("المدينة", "City")} />
      <F n="contact_name" l={t("الاسم", "Your name")} req />
      <F n="role" l={t("المنصب", "Role")} />
      <F n="email" l={t("البريد الإلكتروني", "Email")} t="email" />
      <F n="phone" l={t("الهاتف", "Phone")} t="tel" />
      <F n="students" l={t("عدد الطلاب تقريباً", "Approx. number of students")} t="number" />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block text-sm sm:col-span-2">
        <span className="text-ink/80">{t("ما الذي تبحثون عنه؟", "What are you looking for?")}</span>
        <textarea name="message" rows={4} className="field mt-2" />
      </label>
      {state?.error && <p className="text-sm text-bad sm:col-span-2">{state.error}</p>}
      <div className="sm:col-span-2"><button className="btn btn-ink" disabled={pending}>{pending ? t("جارٍ الإرسال…", "Sending…") : t("أرسل الطلب", "Send request")}</button></div>
    </form>
  );
}
