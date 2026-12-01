"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Panel, Slider, Readout, Challenge, DataTable } from "./ui";
import type { LabProps } from "./types";
import { useT } from "@/i18n/client";

const RESISTORS = [
  { key: "r10", label: "10 Ω", R: 10 },
  { key: "r22", label: "22 Ω", R: 22 },
  { key: "r47", label: "47 Ω", R: 47 },
  { key: "rx", label: "R?", R: 0 },
];

export default function OhmsLawLab({ onComplete }: LabProps) {
  const t = useT();
  const unknownR = useMemo(() => [15, 33, 39, 56, 68][Math.floor(Math.random() * 5)], []);
  const [V, setV] = useState(3);
  const [res, setRes] = useState(RESISTORS[0]);
  const [points, setPoints] = useState<{ V: number; I: number; key: string }[]>([]);
  const [check, setCheck] = useState<null | { ok: boolean; msg: string }>(null);
  const R = res.key === "rx" ? unknownR : res.R;
  const noise = useMemo(() => 1 + (Math.random() - 0.5) * 0.02, [V, res]); // eslint-disable-line react-hooks/exhaustive-deps
  const I = (V / R) * noise; // amps
  const mA = I * 1000;

  // animate charge flow
  const [phase, setPhase] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    let prev = performance.now();
    const loop = (now: number) => {
      const dt = (now - prev) / 1000; prev = now;
      setPhase((p) => (p + dt * mA * 0.9) % 1000);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [mA]);

  // circuit path (rectangle) perimeter for dots
  const path = [[80, 70], [440, 70], [440, 290], [80, 290]] as const;
  const per = 2 * (360 + 220);
  const pointAt = (d: number) => {
    d = ((d % per) + per) % per;
    const segs = [[0, 1], [1, 2], [2, 3], [3, 0]];
    for (const [a, b] of segs) {
      const [x1, y1] = path[a], [x2, y2] = path[b];
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (d <= len) return [x1 + ((x2 - x1) * d) / len, y1 + ((y2 - y1) * d) / len];
      d -= len;
    }
    return path[0];
  };
  const dots = Array.from({ length: 28 }, (_, i) => pointAt(i * (per / 28) + phase));

  const mine = points.filter((p) => p.key === res.key);
  const maxI = Math.max(0.15, ...points.map((p) => p.I));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Panel>
        <svg viewBox="0 0 520 360" className="block w-full">
          <rect x="80" y="70" width="360" height="220" fill="none" stroke="#F3EEE4" strokeOpacity=".5" strokeWidth="2" />
          {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.2" fill="#D9BC85" fillOpacity={V === 0 ? 0 : 0.9} />)}
          {/* battery on left side */}
          <rect x="62" y="150" width="36" height="60" fill="#0C121C" />
          <line x1="64" y1="168" x2="96" y2="168" stroke="#F3EEE4" strokeWidth="3" />
          <line x1="70" y1="180" x2="90" y2="180" stroke="#F3EEE4" strokeWidth="3" />
          <line x1="64" y1="192" x2="96" y2="192" stroke="#F3EEE4" strokeWidth="3" />
          <text x="40" y="184" fill="#D9BC85" fontSize="13" textAnchor="end" className="num">{V.toFixed(1)}V</text>
          {/* resistor on top */}
          <rect x="210" y="56" width="100" height="28" fill="#0C121C" />
          <polyline points="210,70 220,58 235,82 250,58 265,82 280,58 295,82 310,70" fill="none" stroke="#D9BC85" strokeWidth="2" />
          <text x="260" y="44" fill="#F3EEE4" fontSize="13" textAnchor="middle">{res.key === "rx" ? "R = ?" : `R = ${R} Ω`}</text>
          {/* ammeter right side */}
          <circle cx="440" cy="180" r="24" fill="#0C121C" stroke="#F3EEE4" strokeOpacity=".7" />
          <text x="440" y="186" fill="#F3EEE4" fontSize="16" textAnchor="middle">A</text>
          {/* voltmeter across resistor */}
          <path d="M210 70 V130 H238 M310 70 V130 H282" fill="none" stroke="#F3EEE4" strokeOpacity=".35" strokeDasharray="4 4" />
          <circle cx="260" cy="130" r="22" fill="#0C121C" stroke="#F3EEE4" strokeOpacity=".7" />
          <text x="260" y="136" fill="#F3EEE4" fontSize="16" textAnchor="middle">V</text>
        </svg>
        <div className="grid grid-cols-3 gap-4 px-5 pb-5">
          <Readout label="voltmeter" value={(V * noise).toFixed(2)} unit="V" />
          <Readout label="ammeter" value={mA.toFixed(1)} unit="mA" />
          <Readout label="power" value={(V * I).toFixed(2)} unit="W" />
        </div>
      </Panel>

      <div className="space-y-5">
        <div className="space-y-5 border border-line bg-white p-5">
          <Slider label={t("جهد المصدر", "Supply voltage")} value={V} min={0} max={12} step={0.5} unit="V" onChange={setV} />
          <div>
            <div className="text-sm text-ink/80">{t("المقاومة", "Resistor")}</div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {RESISTORS.map((r) => (
                <button key={r.key} onClick={() => setRes(r)}
                  dir="ltr" className={`num border px-2 py-1.5 text-xs transition ${res.key === r.key ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-line w-full" onClick={() => setPoints((p) => [...p, { V: V * noise, I, key: res.key }])}>
            {t("سجّل القراءة", "Record reading")}
          </button>
          {/* V-I graph */}
          <svg viewBox="0 0 300 180" className="w-full" direction="ltr">
            <line x1="30" y1="160" x2="290" y2="160" stroke="#121C2B" strokeOpacity=".4" />
            <line x1="30" y1="10" x2="30" y2="160" stroke="#121C2B" strokeOpacity=".4" />
            <text x="290" y="175" fontSize="9" textAnchor="end" fill="#5B6575">I (A)</text>
            <text x="4" y="14" fontSize="9" fill="#5B6575">V</text>
            {points.map((p, i) => (
              <circle key={i} cx={30 + (p.I / maxI) * 250} cy={160 - (p.V / 12) * 145} r="3.2"
                fill={p.key === res.key ? "#B08D57" : "#121C2B"} fillOpacity={p.key === res.key ? 1 : 0.25} />
            ))}
          </svg>
        </div>
        <DataTable cols={["R", "V (V)", "I (mA)", "V/I (Ω)"]}
          rows={mine.slice(-6).map((p) => [res.label, p.V.toFixed(2), (p.I * 1000).toFixed(1), p.I > 0 ? (p.V / p.I).toFixed(1) : "—"])}
          empty={t("سجّل قراءات بجهود مختلفة لهذه المقاومة", "Record readings at several voltages for this resistor")} />
        <Challenge
          prompt={<>{t("اختر المقاومة المجهولة", "Select the unknown resistor")} <b className="num">R?</b>{t("، سجّل ثلاث قراءات على الأقل، واستنتج قيمتها من ميل الخط V–I.", ", record at least three readings, and deduce its value from the slope of V–I.")}</>}
          unit="Ω"
          result={check}
          onCheck={(v) => {
            const n = points.filter((p) => p.key === "rx").length;
            if (n < 3) return setCheck({ ok: false, msg: t(`سجّل ${3 - n} قراءات إضافية للمقاومة المجهولة أولاً.`, `Record ${3 - n} more reading(s) of the unknown resistor first.`) });
            const err = Math.abs(v - unknownR) / unknownR;
            const ok = err < 0.05;
            setCheck({ ok, msg: ok ? t(`صحيح، المقاومة ${unknownR} Ω.`, `Correct — it is ${unknownR} Ω.`) : t("قريب؟ احسب V ÷ I لكل قراءة ثم خذ المتوسط.", "Close? Compute V ÷ I for each reading and average them.") });
            if (ok) onComplete?.({ score: Math.round(100 - err * 600), data: { readings: n, answer: v } });
          }}
        />
      </div>
    </div>
  );
}
