"use client";
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "./actions";

function F({ n, l, t = "text", req }: { n: string; l: string; t?: string; req?: boolean }) {
  return (
    <label className="block text-sm">
      <span className="text-ink/80">{l}{req && <span className="text-gold"> *</span>}</span>
      <input name={n} type={t} required={req} className="field mt-2" dir={t === "email" || t === "tel" ? "ltr" : undefined} />
    </label>
  )
}

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitInquiry, null);
  if (state?.ok)
    return (
      <div className="border border-line bg-white p-10">
        <p className="eyebrow">تم الاستلام</p>
        <p className="mt-4 text-2xl font-light">شكراً لك. سيتواصل معك فريق QAIRA خلال يومي عمل.</p>
      </div>
    );
  return (
    <form action={action} className="grid gap-5 border border-line bg-white p-8 sm:grid-cols-2">
      <F n="school_name" l="اسم المدرسة" req />
      <F n="city" l="المدينة" />
      <F n="contact_name" l="الاسم" req />
      <F n="role" l="المنصب" />
      <F n="email" l="البريد الإلكتروني" t="email" />
      <F n="phone" l="الهاتف" t="tel" />
      <F n="students" l="عدد الطلاب تقريباً" t="number" />
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block text-sm sm:col-span-2">
        <span className="text-ink/80">ما الذي تبحثون عنه؟</span>
        <textarea name="message" rows={4} className="field mt-2" />
      </label>
      {state?.error && <p className="text-sm text-bad sm:col-span-2">{state.error}</p>}
      <div className="sm:col-span-2"><button className="btn btn-ink" disabled={pending}>{pending ? "جارٍ الإرسال…" : "أرسل الطلب"}</button></div>
    </form>
  );
}
