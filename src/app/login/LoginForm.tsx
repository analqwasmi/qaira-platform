"use client";
import { useActionState } from "react";
import { signIn } from "./actions";
import { useT } from "@/i18n/client";

export default function LoginForm({ next }: { next?: string }) {
  const t = useT();
  const [err, action, pending] = useActionState(signIn, null);
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next ?? ""} />
      <label className="block text-sm">
        <span className="text-snow/70">{t("اسم المستخدم أو البريد الإلكتروني", "Username or email")}</span>
        <input name="id" autoComplete="username" dir="ltr" required
          className="mt-2 w-full border border-white/15 bg-white/5 px-3 py-2.5 text-snow outline-none transition focus:border-peach" />
      </label>
      <label className="block text-sm">
        <span className="text-snow/70">{t("كلمة المرور", "Password")}</span>
        <input name="password" type="password" autoComplete="current-password" dir="ltr" required
          className="mt-2 w-full border border-white/15 bg-white/5 px-3 py-2.5 text-snow outline-none transition focus:border-peach" />
      </label>
      {err && <p className="text-sm text-[#e7a59c]">{err}</p>}
      <button className="btn btn-orange w-full" disabled={pending}>{pending ? t("جارٍ الدخول…", "Signing in…") : t("دخول", "Sign in")}</button>
    </form>
  );
}
