"use client";
import { useMemo, useRef, useState } from "react";
import { Panel, Readout, Challenge } from "./ui";
import type { LabProps } from "./types";
import { useT } from "@/i18n/client";

const Va = 25; // mL acid
const Cb = 0.1; // M NaOH

function pHof(Ca: number, Vb: number) {
  const nA = Ca * Va, nB = Cb * Vb, Vt = (Va + Vb) / 1000;
  const d = (nA - nB) / 1000 / Vt;
  const H = (d + Math.sqrt(d * d + 4e-14)) / 2;
  return -Math.log10(H);
}

export default function TitrationLab({ onComplete }: LabProps) {
  const t = useT();
  const Ca = useMemo(() => [0.08, 0.09, 0.11, 0.12, 0.125][Math.floor(Math.random() * 5)], []);
  const [Vb, setVb] = useState(0);
  const [curve, setCurve] = useState<{ v: number; ph: number }[]>([{ v: 0, ph: pHof(Ca, 0) }]);
  const [check, setCheck] = useState<null | { ok: boolean; msg: string }>(null);
  const hold = useRef<ReturnType<typeof setInterval> | null>(null);
  const ph = pHof(Ca, Vb);

  const add = (dv: number) =>
    setVb((v) => {
      const nv = Math.min(50, +(v + dv).toFixed(2));
      setCurve((c) => [...c, { v: nv, ph: pHof(Ca, nv) }]);
      return nv;
    });
  const startHold = () => { stopHold(); hold.current = setInterval(() => add(0.1), 60); };
  const stopHold = () => { if (hold.current) clearInterval(hold.current); hold.current = null; };

  // phenolphthalein: colourless < 8.2, pink 8.2–10+
  const pink = Math.max(0, Math.min(1, (ph - 8.2) / 1.6));
  const liquid = `rgba(${Math.round(236 + 0 * pink)}, ${Math.round(235 - 150 * pink)}, ${Math.round(240 - 60 * pink)}, ${0.35 + 0.45 * pink})`;
  const level = 1 - Vb / 50;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Panel>
        <svg viewBox="0 0 520 400" className="block w-full">
          {/* stand */}
          <rect x="120" y="20" width="6" height="360" fill="#F3EEE4" fillOpacity=".25" />
          <rect x="60" y="374" width="200" height="8" fill="#F3EEE4" fillOpacity=".25" />
          <line x1="126" y1="120" x2="200" y2="120" stroke="#F3EEE4" strokeOpacity=".3" strokeWidth="4" />
          {/* burette */}
          <rect x="192" y="20" width="16" height="200" fill="none" stroke="#F3EEE4" strokeOpacity=".7" />
          <rect x="193" y={21 + 198 * (1 - level)} width="14" height={198 * level} fill="#9fb4d1" fillOpacity=".5" />
          {Array.from({ length: 11 }).map((_, i) => (
            <g key={i}>
              <line x1="208" y1={21 + i * 19.8} x2="214" y2={21 + i * 19.8} stroke="#F3EEE4" strokeOpacity=".5" />
              <text x="218" y={25 + i * 19.8} fontSize="8" fill="#F3EEE4" fillOpacity=".5" className="num">{i * 5}</text>
            </g>
          ))}
          <path d="M196 220 L204 220 L201 240 L199 240 Z" fill="#F3EEE4" fillOpacity=".6" />
          <rect x="188" y="226" width="24" height="5" fill="#B08D57" />
          {/* flask */}
          <path d="M184 270 L184 300 L146 368 L254 368 L216 300 L216 270 Z" fill="none" stroke="#F3EEE4" strokeOpacity=".8" strokeWidth="1.5" />
          <path d="M164 336 L236 336 L254 368 L146 368 Z" fill={liquid} />
          {/* pH meter */}
          <rect x="330" y="80" width="150" height="110" rx="4" fill="#0C121C" stroke="#F3EEE4" strokeOpacity=".3" />
          <text x="345" y="104" fontSize="10" fill="#F3EEE4" fillOpacity=".5" letterSpacing="2">PH METER</text>
          <text x="465" y="160" fontSize="40" fill="#D9BC85" textAnchor="end" className="num">{ph.toFixed(2)}</text>
          <path d="M405 190 C 405 250, 240 250, 228 330" fill="none" stroke="#F3EEE4" strokeOpacity=".3" />
        </svg>
        <div className="grid grid-cols-3 gap-4 px-5 pb-5">
          <Readout label="NaOH added" value={Vb.toFixed(2)} unit="mL" />
          <Readout label="pH" value={ph.toFixed(2)} />
          <Readout label="indicator" value={pink > 0.15 ? "pink" : "clear"} />
        </div>
      </Panel>

      <div className="space-y-5">
        <div className="space-y-4 border border-line bg-white p-5">
          <p className="text-sm leading-7 text-ink/80">
            {t("في الدورق", "The flask holds")} <span className="num">25 mL</span> {t("من حمض HCl مجهول التركيز مع قطرات فينولفثالين. في السحاحة NaOH بتركيز", "of HCl of unknown concentration with phenolphthalein. The burette holds NaOH at")} <span className="num">0.100 M</span>.
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button className="btn btn-line !px-2" onClick={() => add(1)}><span dir="ltr">+1 mL</span></button>
            <button className="btn btn-line !px-2" onClick={() => add(0.1)}><span dir="ltr">+0.1 mL</span></button>
            <button className="btn btn-ink !px-2 select-none"
              onPointerDown={startHold} onPointerUp={stopHold} onPointerLeave={stopHold}>{t("اضغط مطولاً", "Hold to pour")}</button>
          </div>
          <button className="text-xs text-slate underline" onClick={() => { setVb(0); setCurve([{ v: 0, ph: pHof(Ca, 0) }]); }}>
            {t("أعد ملء السحاحة", "Refill burette")}
          </button>
          <svg viewBox="0 0 300 180" className="w-full" direction="ltr">
            <line x1="30" y1="160" x2="290" y2="160" stroke="#121C2B" strokeOpacity=".4" />
            <line x1="30" y1="10" x2="30" y2="160" stroke="#121C2B" strokeOpacity=".4" />
            {[0, 7, 14].map((p) => (
              <text key={p} x="24" y={163 - (p / 14) * 150} fontSize="9" textAnchor="end" fill="#5B6575">{p}</text>
            ))}
            <line x1="30" x2="290" y1={160 - (7 / 14) * 150} y2={160 - (7 / 14) * 150} stroke="#B08D57" strokeOpacity=".3" strokeDasharray="3 4" />
            <polyline fill="none" stroke="#121C2B" strokeWidth="1.5"
              points={[...curve].sort((a, b) => a.v - b.v).map((c) => `${30 + (c.v / 50) * 260},${160 - (c.ph / 14) * 150}`).join(" ")} />
            <text x="290" y="175" fontSize="9" textAnchor="end" fill="#5B6575">V NaOH (mL)</text>
          </svg>
        </div>
        <Challenge
          prompt={<>{t("أضف القاعدة حتى نقطة التكافؤ (أول لون وردي ثابت)، ثم احسب تركيز الحمض:", "Titrate to the equivalence point (first permanent pink), then calculate the acid concentration:")} C<sub>a</sub> = C<sub>b</sub>·V<sub>b</sub> / V<sub>a</sub></>}
          unit="M"
          result={check}
          onCheck={(v) => {
            const err = Math.abs(v - Ca) / Ca;
            const ok = err < 0.04;
            setCheck({ ok, msg: ok ? t(`ممتاز، التركيز ${Ca.toFixed(3)} M.`, `Excellent — ${Ca.toFixed(3)} M.`) : t("راجع الحجم عند القفزة الحادة في المنحنى (حول pH = 7).", "Check the volume at the steep jump in the curve (around pH 7).") });
            if (ok) onComplete?.({ score: Math.round(100 - err * 800), data: { Vb, answer: v } });
          }}
        />
      </div>
    </div>
  );
}
