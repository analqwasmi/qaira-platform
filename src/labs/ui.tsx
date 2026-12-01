"use client";
import { ReactNode } from "react";
import { useT } from "@/i18n/client";

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[3px] bg-night text-mist grid-night ${className}`} dir="ltr">
      {children}
    </div>
  );
}

export function Slider({
  label, value, min, max, step, unit, onChange, disabled,
}: {
  label: string; value: number; min: number; max: number; step: number; unit?: string;
  onChange: (v: number) => void; disabled?: boolean;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-ink/80">{label}</span>
        <span className="num text-ink" dir="ltr">{value.toFixed(step < 1 ? (step < 0.1 ? 2 : 1) : 0)} {unit}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value} disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-2 w-full" dir="ltr"
      />
    </label>
  );
}

export function Readout({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="border-t border-white/10 pt-2">
      <div className="text-[10px] uppercase tracking-[0.18em] text-mist/45">{label}</div>
      <div className="num text-lg text-mist">
        {value} <span className="text-xs text-gold-soft">{unit}</span>
      </div>
    </div>
  );
}

export function Challenge({
  prompt, unit, onCheck, result,
}: {
  prompt: ReactNode; unit: string; onCheck: (v: number) => void; result: null | { ok: boolean; msg: string };
}) {
  const t = useT();
  return (
    <form
      className="border border-line bg-white p-5"
      onSubmit={(e) => {
        e.preventDefault();
        const v = parseFloat(new FormData(e.currentTarget).get("answer") as string);
        if (!Number.isNaN(v)) onCheck(v);
      }}
    >
      <p className="eyebrow">{t("سؤال التحدي", "Challenge")}</p>
      <div className="mt-3 text-[0.95rem] leading-7">{prompt}</div>
      <div className="mt-4 flex gap-2" dir="ltr">
        <input name="answer" inputMode="decimal" className="field num max-w-40" placeholder="0.00" />
        <span className="self-center text-sm text-slate">{unit}</span>
        <button className="btn btn-ink" style={{ marginLeft: "auto" }}>{t("تحقق", "Check")}</button>
      </div>
      {result && (
        <p className={`mt-3 text-sm ${result.ok ? "text-ok" : "text-bad"}`}>{result.msg}</p>
      )}
    </form>
  );
}

export function DataTable({ cols, rows, empty }: { cols: string[]; rows: (string | number)[][]; empty: string }) {
  return (
    <div className="border border-line bg-white">
      <table className="w-full text-sm" dir="ltr">
        <thead>
          <tr className="border-b border-line text-left text-xs text-slate">
            {cols.map((c) => <th key={c} className="px-3 py-2 font-normal">{c}</th>)}
          </tr>
        </thead>
        <tbody className="num">
          {rows.length === 0 ? (
            <tr><td colSpan={cols.length} className="px-3 py-4 text-center font-sans text-slate" dir="auto">{empty}</td></tr>
          ) : rows.map((r, i) => (
            <tr key={i} className="border-b border-line/60 last:border-0">
              {r.map((c, j) => <td key={j} className="px-3 py-2">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
