"use client";
import { useActionState } from "react";
import { resetPassword } from "../../actions";

export default function ResetPassword({ id }: { id: string }) {
  const [pw, action, pending] = useActionState(resetPassword, null);
  return pw ? <span className="num text-xs text-ok" dir="ltr">{pw}</span> : (
    <form action={action}><input type="hidden" name="id" value={id} />
      <button className="text-xs text-slate hover:text-ink" disabled={pending}>كلمة مرور جديدة</button>
    </form>
  );
}
